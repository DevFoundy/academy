/*
 * Certificates. A certificate is issued in the browser only when the course's
 * completion criteria are met. It is clearly labelled as a self-issued
 * completion record; "verified" status can only come from a trusted server.
 */
import { $, esc, formatDate, toast, icon, copyText } from "../core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "../data/loader.js";
import { certificateStatus } from "../core/progress.js";
import { createCertificate, checkFingerprint, CERT_ID_PATTERN } from "../core/certificate.js";
import { completionEvidence } from "../core/assessment-policy.js";
import { courseStats } from "../core/schema.js";
import { breadcrumbs, arrow } from "../components/ui.js";
import { brandMark } from "../core/dom.js";
import * as account from "../services/account.js";

/** What the platform observed, line by line (records issued from 2026-12 only). */
function evidenceList(e) {
  if (!e) return "";
  const rows = [
    ["Lessons", `${e.lessonsCompleted} of ${e.lessonsTotal} marked complete after attempting their activities`],
    ["Practice", `${e.exercisesAttempted} of ${e.exercisesTotal} exercises attempted (${e.exercisesPassed} passed); knowledge checks answered in ${e.checksAnswered} of ${e.checksTotal} lessons`],
    ["Assessments", `${e.assessmentsPassed} of ${e.assessmentsTotal} passed${e.finalBest !== null ? `; final best ${e.finalBest}% in ${e.finalAttempts} attempt${e.finalAttempts === 1 ? "" : "s"}` : ""} (automatically marked)`],
    ["Capstone", `${e.milestonesSelfReported} of ${e.milestonesTotal} milestones self-reported; not reviewed`],
    ["Competency", "Not independently assessed"],
  ];
  return `<dl class="cert-evidence">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
}

function certificateArticle(cert, { verified = false } = {}) {
  return `<article class="certificate" aria-label="Course completion record">
    <div class="cert-inner">
      <div class="cert-top">${brandMark}<span class="cert-brand">DevFoundy<span class="dot">.</span> Academy</span><span class="cert-id">${esc(cert.id)}</span></div>
      <p class="cert-kicker">Course completion record</p>
      <p class="cert-presented">This records that</p>
      <p class="cert-name">${esc(cert.name)}</p>
      <p class="cert-presented">completed the course</p>
      <h1 class="cert-course">${esc(cert.courseTitle)}</h1>
      ${cert.skills?.length ? `<p class="cert-label">Course topics</p><ul class="cert-skills">${cert.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
      ${evidenceList(cert.evidence)}
      <div class="cert-foot">
        <div><span class="cert-label">Completed</span><strong>${formatDate(cert.issuedAt)}</strong></div>
        <div><span class="cert-label">Issued by</span><strong>DevFoundy Academy</strong><span class="cert-small">devfoundy.github.io/academy</span></div>
        <div><span class="cert-label">Record type</span><strong>${verified ? "Server-verified record" : "Self-issued completion record"}</strong></div>
      </div>
      <p class="cert-disclaimer">${
        verified
          ? "This record was issued by DevFoundy Academy's verification service. DevFoundy Academy is not an accredited institution; this certificate is not an academic or professional qualification."
          : "Issued in the learner's browser after they completed all lessons, passed every automatically marked assessment and self-reported completion of the capstone milestones. It records course completion, not demonstrated competency, and has not been independently verified. DevFoundy Academy is not an accredited institution; this record is not an academic or professional qualification."
      }</p>
    </div>
  </article>`;
}

export async function certificatePage({ main, params, store, setTitle }) {
  const entry = CATALOG_BY_ID.get(params.course);
  if (!entry || entry.status !== "published") {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: `/certificate/${params.course}`, message: "Certificates are only available for published courses." });
  }
  const course = await loadCourse(entry.id);
  setTitle(`Certificate · ${course.title}`);
  const draw = () => {
    const state = store.get();
    const cstate = state.courses[course.id];
    const status = certificateStatus(course, cstate);
    const existing = state.certificates[course.id];
    const head = `<div class="wrap page-head no-print">${breadcrumbs([{ label: "Home", href: "#/" }, { label: course.title, href: `#/course/${course.id}` }, { label: "Certificate" }])}</div>`;

    if (existing) {
      main.innerHTML = `${head}
      <div class="wrap cert-wrap">${certificateArticle(existing)}
        <div class="cert-actions no-print">
          <button class="btn" type="button" data-print>${icon.print} Print or save as PDF</button>
          <button class="btn btn-outline" type="button" data-copy>${icon.copy} Copy certificate ID</button>
          <a class="btn btn-ghost" href="#/verify/${esc(existing.id)}">How verification works</a>
        </div>
        <p class="small muted no-print">The ID identifies this record in your Academy data. Because it was issued in your browser, anyone checking it should treat it as self-reported.</p>
      </div>`;
      $("[data-print]", main).addEventListener("click", () => window.print());
      $("[data-copy]", main).addEventListener("click", () => copyText(existing.id));
      return;
    }

    if (!status.eligible) {
      main.innerHTML = `${head}<div class="wrap narrow">
        <p class="label">${icon.lock} Not yet available</p>
        <h1>Your certificate for <em>${esc(course.title)}</em></h1>
        <p class="lead">Certificates are issued once you've completed the whole course.</p>
        <div class="card-flat"><h2 class="aside-h">Still to do</h2><ul>${status.missing.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        <a class="btn" href="#/learn/${course.id}">Continue the course ${arrow}</a></div>
      </div>`;
      return;
    }

    main.innerHTML = `${head}<div class="wrap narrow">
      <p class="label"><span class="star" aria-hidden="true"></span>Course complete</p>
      <h1>Congratulations — you've finished <em>${esc(course.title)}.</em></h1>
      <p class="lead">Choose the name to print on your certificate. You can use any display name.</p>
      <form class="card" data-issue>
        <label class="field"><span>Name on certificate</span><input name="name" required maxlength="80" value="${esc(state.profile.displayName || account.currentUser()?.displayName || "")}" autocomplete="name" /></label>
        <p class="small muted">This is a <strong>self-issued course completion record</strong>: it lists what you completed and how assessments went, was generated in your browser and has not been independently verified. It does not certify competency, and DevFoundy Academy is not an accredited institution.</p>
        <div class="actions"><button class="btn btn-primary" type="submit">Issue my certificate</button></div>
      </form>
    </div>`;
    $("[data-issue]", main).addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = e.target.name.value.trim();
      if (!name) return;
      if (!store.get().profile.displayName) store.setDisplayName(name);
      const cert = await createCertificate({ course, name, hours: courseStats(course).hours, evidence: completionEvidence(course, store.get().courses[course.id]) });
      store.saveCertificate(cert);
      toast("Certificate issued");
      draw();
    });
  };
  draw();
}

export async function verifyPage({ main, params, store, setTitle }) {
  setTitle("Verify a certificate");
  const id = (params.id || "").toUpperCase();
  const local = Object.values(store.get().certificates).find((c) => c.id === id);
  let remote = null;
  let remoteChecked = false;
  if (id && CERT_ID_PATTERN.test(id) && account.isConfigured()) {
    try {
      const r = await account.lookupVerifiedCertificate(id);
      remoteChecked = r.available;
      remote = r.record;
    } catch {}
  }
  const intact = local ? await checkFingerprint(local) : false;
  main.innerHTML = `
  <div class="wrap page-head">${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Verify a certificate" }])}
    <h1 style="margin-top:1rem">Verify a <em>certificate.</em></h1>
    <p class="lead">DevFoundy Academy certificates have IDs like <code>DFA-XXXXX-XXXXX-XXXXX</code>.</p>
    <form class="row" data-verify style="max-width:560px"><label class="field" style="flex:1"><span class="sr-only">Certificate ID</span><input name="id" value="${esc(id)}" placeholder="DFA-…" autocomplete="off" spellcheck="false" /></label><button class="btn" type="submit">Check</button></form>
  </div>
  <div class="wrap narrow">
    ${
      !id
        ? ""
        : !CERT_ID_PATTERN.test(id)
          ? `<div class="notice err"><p>That doesn't look like a DevFoundy Academy certificate ID.</p></div>`
          : remote
            ? `<div class="notice ok"><p><strong>Verified record found.</strong> Issued to ${esc(remote.name)} for “${esc(remote.courseTitle)}” on ${formatDate(remote.issuedAt)}.</p></div>`
            : local
              ? `<div class="notice ${intact ? "" : "err"}"><p><strong>This certificate is stored in this browser.</strong> It's a self-issued completion record for “${esc(local.courseTitle)}”, issued to ${esc(local.name)} on ${formatDate(local.issuedAt)}. ${intact ? "Its contents match its fingerprint (they haven't been edited since issue)." : "Its contents don't match its fingerprint — it may have been edited."} Self-issued records are not independently verified.</p></div>`
              : `<div class="notice"><p>No ${remoteChecked ? "verified " : ""}record with this ID ${remoteChecked ? "exists in the Academy's verification service" : "is available to check here"}. Certificates issued in a learner's browser can't be confirmed by a third party, so treat them as self-reported.</p></div>`
    }
    <section id="how" style="margin-top:2.5rem" class="prose">
      <h2>How Academy certificates work</h2>
      <p>The Academy is a free, static website. When a learner completes every lesson, passes every assessment and checks off the capstone milestones, their browser generates a certificate with a random ID and a SHA-256 fingerprint of its contents. The fingerprint shows whether the record was edited after issue. It is <strong>not</strong> a digital signature, and it doesn't prove who earned the certificate.</p>
      <p>Server-verified certificates need a trusted backend that checks completion and writes the record where learners can't edit it. The verification architecture is built into the Academy (Firestore <code>certificates/{id}</code>, writable only by a server). Until that service is deployed, every certificate is a self-issued completion record.</p>
      <p>DevFoundy Academy is not an accredited institution, and its certificates are not academic or professional qualifications.</p>
    </section>
  </div>`;
  $("[data-verify]", main).addEventListener("submit", (e) => {
    e.preventDefault();
    const v = e.target.id.value.trim().toUpperCase();
    location.hash = v ? `#/verify/${encodeURIComponent(v)}` : "#/verify";
  });
}
