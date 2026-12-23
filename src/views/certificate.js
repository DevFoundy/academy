/*
 * Certificates. Claimed by signed-in learners only: account.claimCertificate()
 * records one in their account, where the Firestore rules check that the course
 * is finished. Guests who finish a course are invited to sign in.
 * "Verified" status can only come from a trusted server.
 */
import { $, esc, formatDate, toast, icon, copyText } from "../core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "../data/loader.js";
import { certificateStatus, courseFinished } from "../core/progress.js";
import { checkFingerprint, CERT_ID_PATTERN } from "../core/certificate.js";
import { courseStats } from "../core/schema.js";
import { breadcrumbs, arrow } from "../components/ui.js";
import { courseCompleteHTML, wireCourseComplete } from "../components/course-complete.js";
import { brandMark } from "../core/dom.js";
import * as account from "../services/account.js";

function certificateArticle(cert, { verified = false } = {}) {
  return `<article class="certificate" aria-label="Certificate of completion">
    <div class="cert-inner">
      <div class="cert-top">${brandMark}<span class="cert-brand">DevFoundy<span class="dot">.</span> Academy</span><span class="cert-id">${esc(cert.id)}</span></div>
      <p class="cert-kicker">Certificate of completion</p>
      <p class="cert-presented">This records that</p>
      <p class="cert-name">${esc(cert.name)}</p>
      <p class="cert-presented">completed the course</p>
      <h1 class="cert-course">${esc(cert.courseTitle)}</h1>
      ${cert.skills?.length ? `<ul class="cert-skills">${cert.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
      <div class="cert-foot">
        <div><span class="cert-label">Completed</span><strong>${formatDate(cert.issuedAt)}</strong></div>
        <div><span class="cert-label">Issued by</span><strong>DevFoundy Academy</strong><span class="cert-small">devfoundy.github.io/academy</span></div>
        <div><span class="cert-label">Record type</span><strong>${verified ? "Server-verified record" : cert.kind === "account" ? "Account completion record" : "Self-issued completion record"}</strong></div>
      </div>
      <p class="cert-disclaimer">${
        verified
          ? "This record was issued by DevFoundy Academy's verification service. DevFoundy Academy is not an accredited institution; this certificate is not an academic or professional qualification."
          : cert.kind === "account"
          ? "Issued to a signed-in DevFoundy Academy account whose saved progress shows every lesson completed and every assessment passed, with capstone milestones self-reported. It has not been independently verified. DevFoundy Academy is not an accredited institution; this certificate is not an academic or professional qualification."
          : "Issued in the learner's browser after they completed all lessons, passed every assessment and self-reported completion of the capstone milestones. It has not been independently verified. DevFoundy Academy is not an accredited institution; this certificate is not an academic or professional qualification."
      }</p>
    </div>
  </article>`;
}

export async function certificatePage({ main, params, store, setTitle, isCurrent }) {
  const entry = CATALOG_BY_ID.get(params.course);
  if (!entry || entry.status !== "published") {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: `/certificate/${params.course}`, message: "Certificates are only available for published courses." });
  }
  const course = await loadCourse(entry.id);
  setTitle(`Certificate · ${course.title}`);
  // Accounts off entirely: keep showing certificates issued before, but issue none.
  const canView = () => account.canClaim() || !account.isConfigured();
  const draw = () => {
    const state = store.get();
    const cstate = state.courses[course.id];
    const status = certificateStatus(course, cstate);
    const existing = state.certificates[course.id];
    const head = `<div class="wrap page-head no-print">${breadcrumbs([{ label: "Home", href: "#/" }, { label: course.title, href: `#/course/${course.id}` }, { label: "Certificate" }])}</div>`;

    if (existing && canView()) {
      main.innerHTML = `${head}
      <div class="wrap cert-wrap">${certificateArticle(existing)}
        <div class="cert-actions no-print">
          <button class="btn" type="button" data-print>${icon.print} Print or save as PDF</button>
          <button class="btn btn-outline" type="button" data-copy>${icon.copy} Copy certificate ID</button>
          <a class="btn btn-ghost" href="#/verify/${esc(existing.id)}">How verification works</a>
        </div>
        <p class="small muted no-print">The ID identifies this record in your Academy data. Your progress is reported by your browser, so anyone checking it should treat it as self-reported.</p>
      </div>`;
      $("[data-print]", main).addEventListener("click", () => window.print());
      $("[data-copy]", main).addEventListener("click", () => copyText(existing.id));
      return;
    }

    if (!existing && !courseFinished(course, cstate)) {
      main.innerHTML = `${head}<div class="wrap narrow">
        <p class="label">${icon.lock} Not yet available</p>
        <h1>Your certificate for <em>${esc(course.title)}</em></h1>
        <p class="lead">Certificates are issued once you've completed the whole course.${account.canClaim() || !account.isConfigured() ? "" : " Every lesson and assessment is open without an account; you only need to sign in to claim the certificate."}</p>
        <div class="card-flat"><h2 class="aside-h">Still to do</h2><ul>${status.missing.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        <a class="btn" href="#/learn/${course.id}">Continue the course ${arrow}</a></div>
      </div>`;
      return;
    }

    if (!account.canClaim()) {
      main.innerHTML = `${head}<div class="wrap auth-page">${courseCompleteHTML(course)}</div>`;
      return wireCourseComplete(main, course);
    }

    main.innerHTML = `${head}<div class="wrap narrow">
      <p class="label"><span class="star" aria-hidden="true"></span>Course complete</p>
      <h1>Congratulations — you've finished <em>${esc(course.title)}.</em></h1>
      <p class="lead">Choose the name to print on your certificate. You can use any display name.</p>
      <form class="card" data-issue>
        <label class="field"><span>Name on certificate</span><input name="name" required maxlength="80" value="${esc(state.profile.displayName || account.currentUser()?.displayName || "")}" autocomplete="name" /></label>
        <p class="small muted">Your certificate is recorded in your account and can't be changed afterwards. It will say it is an <strong>account completion record</strong> that has not been independently verified. DevFoundy Academy is not an accredited institution.</p>
        <div class="actions"><button class="btn btn-primary" type="submit">Claim my certificate</button></div>
        <div role="alert" data-claim-error></div>
      </form>
    </div>`;
    $("[data-issue]", main).addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = e.target.name.value.trim();
      const btn = $("[type=submit]", e.target);
      if (!name || btn.disabled) return;
      const errorBox = $("[data-claim-error]", e.target);
      errorBox.innerHTML = "";
      btn.disabled = true;
      btn.setAttribute("aria-busy", "true");
      btn.textContent = "Issuing your certificate…";
      if (!store.get().profile.displayName) store.setDisplayName(name);
      try {
        await account.claimCertificate({ course, name, hours: courseStats(course).hours });
        if (!isCurrent()) return;
        toast("Certificate issued");
        draw();
        const h1 = $("h1", main);
        h1.tabIndex = -1;
        h1.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      } catch (err) {
        if (!isCurrent()) return;
        errorBox.innerHTML = `<div class="notice err"><p>${esc(String(err.code).startsWith("academy/") ? err.message : "Your certificate couldn't be issued just now. Please try again.")}</p></div>`;
        btn.disabled = false;
        btn.removeAttribute("aria-busy");
        btn.textContent = "Claim my certificate";
      }
    });
  };
  return draw();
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
              ? `<div class="notice ${intact ? "" : "err"}"><p><strong>This certificate is stored in this browser.</strong> It's a completion record for “${esc(local.courseTitle)}”, issued to ${esc(local.name)} on ${formatDate(local.issuedAt)}. ${intact ? "Its contents match its fingerprint (they haven't been edited since issue)." : "Its contents don't match its fingerprint — it may have been edited."} Completion records are not independently verified.</p></div>`
              : `<div class="notice"><p>No ${remoteChecked ? "verified " : ""}record with this ID ${remoteChecked ? "exists in the Academy's verification service" : "is available to check here"}. Learners' completion records are private to their own account and can't be confirmed by a third party, so treat them as self-reported.</p></div>`
    }
    <section id="how" style="margin-top:2.5rem" class="prose">
      <h2>How Academy certificates work</h2>
      <p>Courses are open to everyone, but certificates are only issued to signed-in learners. When someone has completed every lesson, passed every assessment and checked off the capstone milestones, they can claim a certificate. It gets a random ID and is recorded in their account, which accepts it only if the progress saved there shows the course finished. Certificates also carry a SHA-256 fingerprint of their contents. The fingerprint shows whether the record was edited after issue. It is <strong>not</strong> a digital signature, and it doesn't prove who earned the certificate.</p>
      <p>Answers are marked in the learner's own browser and milestones are self-reported, so a certificate shows what an account recorded, not independently checked work. Verified certificates would need a trusted service that marks the work itself; the Academy doesn't run one yet. Certificates issued before accounts recorded them are labelled “self-issued completion record” and stay valid.</p>
      <p>DevFoundy Academy is not an accredited institution, and its certificates are not academic or professional qualifications.</p>
    </section>
  </div>`;
  $("[data-verify]", main).addEventListener("submit", (e) => {
    e.preventDefault();
    const v = e.target.id.value.trim().toUpperCase();
    location.hash = v ? `#/verify/${encodeURIComponent(v)}` : "#/verify";
  });
}
