/*
 * Certificates. Claimed by signed-in learners only: account.claimCertificate()
 * records one in their account, where the Firestore rules check that the course
 * is finished. Guests who finish a course are invited to sign in.
 * "Verified" status can only come from a trusted server.
 */
import { $, esc, formatDate, toast, icon, copyText, plural, brandMark } from "../core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "../data/loader.js";
import { certificateStatus, courseFinished, noteCompletion } from "../core/progress.js";
import { checkFingerprint, certificateChecklist, tidyCertificateId, CERT_ID_PATTERN } from "../core/certificate.js";
import { courseStats } from "../core/schema.js";
import { breadcrumbs, arrow } from "../components/ui.js";
import { bloom } from "../components/bloom.js";
import { courseCompleteHTML, wireCourseComplete } from "../components/course-complete.js";
import * as account from "../services/account.js";

/** What the platform observed, line by line (records issued from 2026-12 only). */
function evidenceList(e) {
  if (!e) return "";
  const rows = [
    ["Lessons", `${e.lessonsCompleted} of ${e.lessonsTotal} marked complete by the learner`],
    ["Practice", `${e.exercisesAttempted} of ${e.exercisesTotal} exercises tried, ${e.exercisesPassed} of ${e.exercisesGraded} automatically checked ones passed; questions answered in ${e.checksAnswered} of ${e.checksTotal} lessons`],
    ["Assessments", `${e.assessmentsPassed} of ${e.assessmentsTotal} passed, marked automatically${e.finalBest !== null ? `; best final score ${e.finalBest}% in ${plural(e.finalAttempts, "attempt")}` : ""}`],
    ["Capstone", `${e.milestonesSelfReported} of ${e.milestonesTotal} milestones checked off by the learner (self-assessed, not reviewed)`],
  ];
  return `<section class="cert-block"><h2>What was completed</h2><dl class="cert-evidence">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>`;
}

function certificateArticle(cert, { verified = false } = {}) {
  const size = cert.name.length > 44 ? " is-small" : cert.name.length > 24 ? " is-medium" : "";
  return `<article class="certificate" aria-label="Course completion record">
    ${bloom({ percent: 100, size: 420, className: "cert-bloom" })}
    <header class="cert-top">${brandMark}<span class="cert-brand">DevFoundy<span class="dot">.</span> Academy</span></header>
    <div class="cert-main">
      <p class="cert-kind">Course completion record</p>
      <p class="cert-name${size}">${esc(cert.name)}</p>
      <p class="cert-did">completed</p>
      <h1 class="cert-course">${esc(cert.courseTitle)}</h1>
    </div>
    <div class="cert-detail${cert.evidence ? "" : " is-single"}">
      ${evidenceList(cert.evidence)}
      ${cert.skills?.length ? `<section class="cert-block"><h2>Topics in the course</h2><ul class="cert-skills">${cert.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></section>` : ""}
    </div>
    <footer class="cert-foot">
      <dl>
        <div><dt>Issued</dt><dd>${formatDate(cert.issuedAt)}</dd></div>
        <div><dt>Certificate ID</dt><dd class="cert-id">${esc(cert.id)}</dd></div>
        <div><dt>Record type</dt><dd>${verified ? "Server-verified" : cert.kind === "account" ? "Account completion record" : "Self-issued"}</dd></div>
      </dl>
      <p>${
        verified
          ? "Issued by DevFoundy Academy's verification service. "
          : cert.kind === "account"
            ? "Issued to a signed-in Academy account whose saved progress shows the course finished. Not independently verified. It records that the course was completed, not how well the skills were learned. "
            : "Issued in the learner's own browser and not independently verified. It records that the course was completed, not how well the skills were learned. "
      }DevFoundy Academy is not an accredited institution, and this is not an academic or professional qualification.</p>
    </footer>
  </article>`;
}

/** One row per requirement: how far along it is, how it is judged, and links to what is left. */
function checklistHTML(items) {
  const SHOWN = 4;
  const link = (x) => `<li><a href="${esc(x.href)}">${esc(x.title)}</a>${x.note ? ` <span class="muted">${esc(x.note)}</span>` : ""}</li>`;
  return `<ol class="cert-list">${items
    .map((i) => {
      const done = !i.left.length;
      return `<li class="${done ? "is-done" : ""}">
        ${bloom({ percent: (i.done / i.total) * 100, size: 44 })}
        <div>
          <h2>${esc(i.title)}</h2>
          <p class="small muted">${esc(i.basis)}.</p>
          ${done ? "" : `<ul class="link-list">${i.left.slice(0, SHOWN).map(link).join("")}</ul>${i.left.length > SHOWN ? `<details><summary>${i.left.length - SHOWN} more</summary><ul class="link-list">${i.left.slice(SHOWN).map(link).join("")}</ul></details>` : ""}`}
        </div>
        <p class="cert-count">${done ? `${icon.check}<span>Done</span>` : `${i.done} of ${i.total}`}</p>
      </li>`;
    })
    .join("")}</ol>`;
}

export async function certificatePage({ main, params, store, setTitle, isCurrent = () => true }) {
  const entry = CATALOG_BY_ID.get(params.course);
  if (!entry || entry.status !== "published") {
    const { notFound } = await import("./about.js");
    return notFound({ main, path: `/certificate/${params.course}`, message: "Certificates are only available for published courses." });
  }
  const course = await loadCourse(entry.id);
  if (!isCurrent()) return;
  noteCompletion(course, store);
  setTitle(`Certificate · ${course.title}`);
  // Certificates belong to accounts. Accounts off entirely: keep showing ones issued before, but issue none.
  const canView = () => account.access() === "member";
  const crumbs = breadcrumbs([{ label: "Home", href: "#/" }, { label: course.title, href: `#/course/${course.id}` }, { label: "Certificate" }]);
  const draw = () => {
    const state = store.get();
    const cstate = state.courses[course.id];
    const existing = state.certificates[course.id];

    if (existing && canView()) {
      // The page rule lives here so that only a certificate prints edge to edge in landscape.
      main.innerHTML = `<style media="print">@page { size: A4 landscape; margin: 0; }</style>
      <div class="wrap page-head no-print">${crumbs}</div>
      <div class="wrap cert-wrap">
        <div class="cert-bar no-print">
          <button class="btn btn-primary" type="button" data-print>${icon.print} Print or save as PDF</button>
          <button class="btn btn-outline" type="button" data-copy>${icon.copy} Copy the ID</button>
          <a class="btn btn-ghost" href="#/verify/${esc(existing.id)}">What a check can prove</a>
        </div>
        <div class="no-print" role="status" data-intact></div>
        ${certificateArticle(existing)}
        <p class="small muted no-print">For a PDF, choose “Save as PDF” in the print window, with background graphics on. The certificate is kept with your learning data; an <a href="#/account">export</a> includes it.</p>
      </div>`;
      $("[data-print]", main).addEventListener("click", () => window.print());
      $("[data-copy]", main).addEventListener("click", () => copyText(existing.id));
      checkFingerprint(existing).then((intact) => {
        const el = $("[data-intact]", main);
        if (!intact && el && isCurrent()) el.innerHTML = `<div class="notice warn"><p>This record's contents no longer match the fingerprint made when it was issued, so it has been changed since.</p></div>`;
      });
      return;
    }

    const status = certificateStatus(course, cstate);
    if (!existing && !courseFinished(course, cstate)) {
      const items = certificateChecklist(course, cstate);
      const next = items.find((i) => i.left.length)?.left[0];
      const { percent } = status.progress;
      main.innerHTML = `<div class="wrap page-head">${crumbs}</div>
      <div class="wrap cert-locked">
        <div class="cert-intro">
          ${bloom({ percent, size: 148, label: `${percent}% of the course complete` })}
          <h1>${percent ? "Your certificate is growing" : "Earn a certificate"}</h1>
          <p class="lead">${esc(course.title)} certificates need ${items.length === 1 ? "one thing" : `all ${["", "", "two", "three", "four"][items.length] || items.length} of these`}. There's no time limit and you can retake every assessment.${canView() ? "" : " Everything is open without an account; you only sign in to claim the certificate."}</p>
          ${next ? `<div class="actions"><a class="btn btn-primary" href="${esc(next.href)}">${percent ? "Continue" : "Start"}: ${esc(next.title)} ${arrow}</a></div>` : ""}
          <p class="small muted">It's a completion record, not a qualification. <a href="#/verify">What that means</a></p>
        </div>
        ${checklistHTML(items)}
      </div>`;
      return;
    }

    if (!account.canClaim()) {
      main.innerHTML = `<div class="wrap page-head">${crumbs}</div><div class="wrap auth-page auth-single">${courseCompleteHTML(course)}</div>`;
      return wireCourseComplete(main, course);
    }

    main.innerHTML = `<div class="wrap page-head">${crumbs}</div>
    <div class="wrap cert-locked">
      <div class="cert-intro">
        ${bloom({ percent: 100, size: 148, className: "is-new" })}
        <h1>You finished ${esc(course.title)}</h1>
        <p class="lead">Choose the name to put on your certificate.</p>
        <form data-issue>
          <label class="field"><span>Name on the certificate</span><input name="name" required maxlength="80" value="${esc(state.profile.displayName || account.currentUser()?.displayName || "")}" autocomplete="name" /><span class="hint">Any name you like. Check the spelling: it can't be changed once the certificate is issued.</span></label>
          <div role="alert" data-claim-error></div>
          <div class="actions"><button class="btn btn-primary" type="submit">Claim my certificate</button></div>
        </form>
        <p class="small muted">This is recorded in your account as a <strong>completion record</strong>. It lists what you completed and how the assessments went. It isn't independently verified, and it isn't a qualification.</p>
      </div>
      ${checklistHTML(certificateChecklist(course, cstate))}
    </div>`;
    $("[data-issue]", main).addEventListener("submit", async (e) => {
      e.preventDefault();
      const button = $("[type=submit]", e.target);
      const name = e.target.name.value.trim();
      if (!name) return e.target.name.focus();
      if (button.disabled) return; // one press, one certificate
      const problem = $("[data-claim-error]", e.target);
      problem.innerHTML = "";
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.textContent = "Issuing your certificate…";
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
        problem.innerHTML = `<div class="notice err"><p>${esc(String(err.code).startsWith("academy/") ? err.message : "Your certificate couldn't be issued just now. Please try again.")}</p></div>`;
        button.disabled = false;
        button.removeAttribute("aria-busy");
        button.textContent = "Claim my certificate";
      }
    });
  };
  return draw();
}

/* ------------------------------------------------------------------ verify */

/** A result with its limits: what was found, what that shows, and what it doesn't. */
const verdict = (tone, title, found, limit, extra = "") => `<section class="verify-result is-${tone}" aria-labelledby="verify-h">
  <h2 id="verify-h">${title}</h2><p>${found}</p><p><strong>What this doesn't prove.</strong> ${limit}</p>${extra}</section>`;

export async function verifyPage({ main, params, store, setTitle, isCurrent = () => true }) {
  setTitle("Verify a certificate");
  const id = tidyCertificateId(params.id);
  const valid = CERT_ID_PATTERN.test(id);
  main.innerHTML = `
  <div class="wrap page-head">${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Verify a certificate" }])}
    <h1>Verify a certificate</h1>
    <p class="lead">Enter the ID printed on a DevFoundy Academy certificate, and we'll say what we can and can't confirm.</p>
    <form class="verify-form" data-verify>
      <label class="field"><span>Certificate ID</span><input name="id" value="${esc(id)}" placeholder="DFA-XXXXX-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" /></label>
      <button class="btn btn-primary" type="submit">Check this ID</button>
    </form>
    <div role="status" aria-live="polite" data-result>${valid ? `<p class="muted">Checking…</p>` : id ? `<div class="notice err"><p>That isn't a complete certificate ID. It should look like DFA-7K2QD-M4X9T-0HB3W: DFA, then three groups of five.</p></div>` : ""}</div>
  </div>
  <div class="wrap about-body verify-about" id="how">
    <section aria-labelledby="v1"><h2 id="v1">What a certificate records</h2><div class="prose">
      <p>Courses are open to everyone, but a certificate is issued only to a signed-in learner. They can claim one when every lesson is marked complete, every module assessment and the final assessment is passed, and every capstone milestone is checked off. Assessments are marked automatically and can be retaken. Lessons and milestones are marked by the learner.</p></div></section>
    <section aria-labelledby="v2"><h2 id="v2">What a check can prove</h2><div class="prose">
      <p>Certificates are recorded in the learner's own account, which accepts one only if the progress saved there shows the course finished. That progress is reported by the learner's browser, and only they can open the account, so an ID can be checked fully only by the person who holds the certificate. Certificates from before accounts recorded them say “Self-issued” and stay valid. There, a fingerprint (SHA-256) shows whether the record was edited after it was issued. It isn't a signature, and it can't show who did the work.</p>
      <p>If you need to rely on someone's skills, ask to see their capstone project and talk it through with them.</p></div></section>
    <section aria-labelledby="v3"><h2 id="v3">What it isn't</h2><div class="prose">
      <p>A certificate is a completion record, not an academic or professional qualification. DevFoundy Academy isn't an accredited institution.</p></div></section>
  </div>`;
  $("[data-verify]", main).addEventListener("submit", (e) => {
    e.preventDefault();
    const v = tidyCertificateId(e.target.id.value);
    location.hash = v ? `#/verify/${encodeURIComponent(v)}` : "#/verify";
  });
  if (!valid) return;

  // Draw the page first: the account service can be slow or blocked, and most answers don't need it.
  const local = Object.values(store.get().certificates).find((c) => c.id === id);
  checkCertificate(id, local).then((html) => {
    const el = $("[data-result]", main);
    if (el && isCurrent()) el.innerHTML = html;
  });
}

async function checkCertificate(id, local) {
  let service = "off"; // off | checked | failed
  let remote = null;
  if (account.isConfigured()) {
    try {
      remote = (await account.lookupVerifiedCertificate(id)).record;
      service = "checked";
    } catch {
      service = "failed";
    }
  }
  if (remote) return verdict("ok", "Verified record found", `Issued to ${esc(remote.name)} for “${esc(remote.courseTitle)}” on ${formatDate(remote.issuedAt)}.`, "Capstone milestones are self-assessed, and this isn't a qualification.");
  if (local) {
    const own = local.kind === "account";
    const about = `${own ? "A" : "A self-issued"} completion record for “${esc(local.courseTitle)}”, issued to ${esc(local.name)} on ${formatDate(local.issuedAt)}.`;
    const open = CATALOG_BY_ID.has(local.courseId) ? `<p><a href="#/certificate/${esc(local.courseId)}">Open the certificate</a></p>` : "";
    return (await checkFingerprint(local))
      ? verdict("ok", "This certificate is in this browser, unchanged", `${about} Its contents match the fingerprint made when it was issued.`, `${own ? "It was issued to an account from progress reported by a browser" : "It was issued in a browser"}, so it isn't independently verified: it can't show who took the course.`, open)
      : verdict("warn", "This certificate has been changed", `${about} Its contents don't match the fingerprint made when it was issued.`, "We can't tell what was changed, or by whom.", open);
  }
  const why = "Certificates are kept in the learner's own browser and private account, where we can't look them up, so not finding one is normal.";
  if (service === "failed") return verdict("none", "We couldn't finish the check", `The ID is written correctly, but the verification service didn't answer. Check your connection and try again. ${why}`, "This doesn't mean that the certificate is false, or that it's genuine.");
  return verdict("none", "No record we can confirm", `The ID is written correctly, but there's no matching certificate ${service === "checked" ? "in our verification service or " : ""}in this browser. ${why}`, "This doesn't mean that the certificate is false, or that it's genuine. Treat it as the learner's own statement.");
}
