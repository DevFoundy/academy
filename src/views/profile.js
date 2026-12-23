/*
 * Student profile (#/profile): the learner's courses as a garden, their
 * achievements, learning days and certificates, all from data the Academy
 * already tracks, plus the profile editor (photo/crop, preset avatars,
 * name, bio, accent, subjects, banner, mascot outfit/expression/animations).
 *
 * Text fields sync through the existing learner-state document (profile/prefs
 * maps). Photos stay on this device: see services/profile-media.js.
 */
import { $, $$, esc, toast, formatDate, plural, icon } from "../core/dom.js";
import { SCHOOLS } from "../data/schools.js";
import { courseProgress } from "../core/progress.js";
import { achievements, learningStats, learningWeeks } from "../core/achievements.js";
import { progressBar, arrow } from "../components/ui.js";
import { bloom } from "../components/bloom.js";
import { avatarHtml, bannerHtml, accentStyle } from "../components/avatar.js";
import { ACCENTS, OUTFITS, BANNERS, FAVOURITE_EXPRESSIONS, MASCOT_MODES, BIO_MAX, NAME_MAX, MAX_SUBJECTS, normalizeProfile } from "../core/profile.js";
import * as media from "../services/profile-media.js";
import * as account from "../services/account.js";

const SCHOOL_BY_ID = Object.fromEntries(SCHOOLS.map((s) => [s.id, s]));
const MODE_LABEL = { full: "Animated", still: "Still", off: "Hidden" };

/* ------------------------------------------------------------ rendering */

function context(store) {
  const user = account.currentUser();
  const signedIn = !!user && account.syncStatus().auth === "signed-in";
  const bucket = store.key();
  return { user, signedIn, bucket, googleUrl: signedIn ? user.photoURL : null };
}

function identityHtml(profile, ctx, { photoUrl, bannerUrl, editable = true, size = 120, totals = "" }) {
  const name = profile.displayName || ctx.user?.displayName || "";
  return `
    <div class="profile-identity" style="${accentStyle(profile)}">
      ${bannerHtml(profile, { photoUrl: bannerUrl })}
      <div class="profile-id-row">
        <div class="profile-avatar-wrap">${avatarHtml({ profile, name, photoUrl, googleUrl: ctx.googleUrl, size, className: "profile-avatar", alt: name ? `${name}'s profile picture` : "Profile picture" })}</div>
        <div class="profile-id-text">
          <h1 class="profile-name">${name ? esc(name) : `<span class="muted">Your name</span>`}</h1>
          ${profile.bio ? `<p class="profile-bio">${esc(profile.bio)}</p>` : editable ? `<p class="profile-bio muted">Add a short bio so your profile feels like yours.</p>` : ""}
          ${profile.subjects.length ? `<ul class="profile-tags" aria-label="Learning interests">${profile.subjects.map((s) => `<li style="--chip:${SCHOOL_BY_ID[s].hex}">${esc(SCHOOL_BY_ID[s].short)}</li>`).join("")}</ul>` : ""}
          ${totals ? `<p class="profile-totals">${totals}</p>` : ""}
        </div>
        ${editable ? `<div class="profile-id-actions"><button class="btn" type="button" data-edit>${icon.note} Edit profile</button><a class="btn btn-ghost btn-sm" href="#/account">${ctx.signedIn ? "Account &amp; sign out" : "Your data"}</a></div>` : ""}
      </div>
    </div>`;
}

/** The totals in one sentence; anything still at zero is left out. */
function totalsText(st) {
  const parts = [
    st.lessonsDone && `${plural(st.lessonsDone, "lesson")} finished`,
    st.exercisesPassed && `${plural(st.exercisesPassed, "exercise")} finished`,
    st.passed && `${plural(st.passed, "assessment")} passed${st.avgBest !== null ? `, averaging ${st.avgBest}%` : ""}`,
  ].filter(Boolean);
  return parts.join(" · ");
}

/** Every course the learner has started, as a flower. It grows taller and fuller with each lesson. */
function gardenHtml(st) {
  const plants = [...st.inProgress, ...[...st.completed].sort((a, b) => b.c.completedAt - a.c.completedAt)];
  if (!plants.length)
    return `<div class="garden is-empty"><div class="plant"><span class="plant-grow" style="--g:0">${bloom({ size: 96 })}<span class="stem"></span></span></div>
      <div><p>Each course you start grows a flower here. Its petals fill as you finish lessons.</p><a class="btn" href="#/courses">Choose a first course ${arrow}</a></div></div>`;
  return `<ul class="garden">${plants
    .map(({ entry, c }) => {
      const p = courseProgress(entry, c);
      const done = !!c.completedAt;
      const share = done ? 100 : p.lessonPercent;
      return `<li class="plant"><a href="#/course/${entry.id}"><span class="plant-grow" style="--g:${share / 100}">${bloom({ percent: share, size: 96 })}<span class="stem"></span></span><span class="plant-name"><strong>${esc(entry.title)}</strong><span class="small muted">${done ? `${icon.check} Finished` : `${p.lessonsDone} of ${plural(p.lessonsTotal, "lesson")}`}</span></span></a></li>`;
    })
    .join("")}</ul>`;
}

function achievementsHtml(list) {
  const got = list.filter((x) => x.got);
  // Closest to being earned first.
  const next = list.filter((x) => !x.got).sort((a, b) => b.have / b.need - a.have / a.need);
  const text = (x) => `<span class="ach-text"><strong>${esc(x.title)}</strong><span class="small muted">${esc(x.desc)}</span></span>`;
  return `${got.length ? `<h3 class="ach-h">Earned</h3><ul class="ach-got">${got.map((x) => `<li><span class="ach-medal" aria-hidden="true">${esc(x.glyph)}</span>${text(x)}</li>`).join("")}</ul>` : ""}
    ${next.length ? `<h3 class="ach-h">${got.length ? "Still to come" : "What you can earn"}</h3><ul class="ach-next">${next.map((x) => `<li>${text(x)}<span class="ach-progress small">${x.have ? progressBar((x.have / x.need) * 100, `${x.title} progress`) : ""}<span>${x.have} of ${x.need}</span></span></li>`).join("")}</ul>` : ""}`;
}

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const asDate = (key) => new Date(`${key}T12:00`);

function daysHtml(state, st) {
  const weeks = learningWeeks(state.labs.activity);
  const month = (w) => asDate(w[0].key).toLocaleDateString(undefined, { month: "short" });
  const recent = weeks.flat().filter((d) => d.active).length;
  const intro = st.days ? `${plural(st.days, "learning day")} in all, ${recent} in the last 12 weeks. Longest run: ${plural(st.longestRun, "day")}.` : "Days when you finish a lesson, practise or review show up here.";
  const busy = weeks.filter((w) => w.some((d) => d.active)).reverse();
  return `<p>${intro}</p>
    <div class="cal" aria-hidden="true">${weeks.map((w, i) => `<div class="cal-week"><span class="cal-month">${!i || month(w) !== month(weeks[i - 1]) ? esc(month(w)) : ""}</span>${w.map((d) => `<i class="${d.active ? "is-on" : ""}${d.today ? " is-today" : ""}${d.future ? " is-future" : ""}"></i>`).join("")}</div>`).join("")}</div>
    ${busy.length ? `<details class="cal-text"><summary>Read as a list</summary><ul class="small">${busy.map((w) => `<li>Week of ${esc(formatDate(asDate(w[0].key), { day: "numeric", month: "long" }))}: ${w.map((d, i) => d.active && DAY_NAMES[i]).filter(Boolean).join(", ")}</li>`).join("")}</ul></details>` : ""}`;
}

function certificatesHtml(st) {
  const waiting = st.completed.filter((x) => !st.certificates.some((c) => c.courseId === x.entry.id));
  const rows = [
    ...st.certificates.map((c) => `<li><a class="cert-row" href="#/certificate/${esc(c.courseId || "")}"><strong>${esc(c.courseTitle || "Certificate")}</strong><span class="small muted">${c.issuedAt ? `Issued ${formatDate(c.issuedAt)}` : ""}</span></a></li>`),
    ...waiting.map(({ entry }) => `<li><a class="cert-row" href="#/certificate/${entry.id}"><strong>${esc(entry.title)}</strong><span class="small">Ready to claim ${arrow}</span></a></li>`),
  ];
  return rows.length ? `<ul class="cert-rows">${rows.join("")}</ul>` : `<p>Finish every lesson, pass the assessments and tick off the project milestones of a course to get its certificate.</p>`;
}

export default async function profileView({ main, store, query, setTitle }) {
  setTitle("Your profile");
  const cleanups = [];
  let player = null;

  const render = () => {
    const state = store.get();
    const profile = state.profile;
    const ctx = context(store);
    const photoUrl = profile.avatar === "photo" ? media.mediaUrl(ctx.bucket, "avatar") : null;
    const bannerUrl = profile.banner === "photo" ? media.mediaUrl(ctx.bucket, "banner") : null;
    const st = learningStats(state);
    const ach = achievements(st);
    const mode = state.prefs.mascot;
    const outfit = OUTFITS.find((o) => o.id === profile.outfit) || OUTFITS[0];

    main.innerHTML = `
    <div class="wrap profile-page" style="${accentStyle(profile)}">
      ${identityHtml(profile, ctx, { photoUrl, bannerUrl, totals: totalsText(st) })}
      ${profile.avatar === "photo" && !photoUrl ? `<p class="small muted profile-note">Your profile photo was added on another device. Photos are stored on the device you upload them from.</p>` : ""}

      <section class="profile-section" aria-labelledby="garden-h">
        <div class="profile-head"><h2 id="garden-h">Your garden</h2>${st.enrolled.length ? `<p class="muted">${[st.inProgress.length && `${plural(st.inProgress.length, "course")} growing`, st.completed.length && `${st.completed.length} in full bloom`].filter(Boolean).join(", ")}</p>` : ""}</div>
        ${gardenHtml(st)}
      </section>

      <div class="profile-grid">
        <section class="profile-section" aria-labelledby="ach-h">
          <div class="profile-head"><h2 id="ach-h">Achievements</h2><p class="muted">${ach.filter((x) => x.got).length} of ${ach.length}. They never expire.</p></div>
          ${achievementsHtml(ach)}
        </section>
        <div class="profile-side">
          <section aria-labelledby="days-h"><h2 id="days-h">Learning days</h2>${daysHtml(state, st)}</section>
          <section aria-labelledby="cert-h"><h2 id="cert-h">Certificates</h2>${certificatesHtml(st)}</section>
          <section class="companion-set" aria-labelledby="masc-h">
            <div class="mascot-stage${mode === "off" ? " is-off" : ""}"><svg data-profile-mascot></svg></div>
            <div>
              <h2 id="masc-h">Your companion</h2>
              <p class="small muted">${esc(outfit.label)} outfit, ${esc((FAVOURITE_EXPRESSIONS.find((e) => e.id === profile.expression)?.label || "Happy").toLowerCase())}</p>
              <div class="seg" role="radiogroup" aria-label="Mascot animations">${MASCOT_MODES.map((m) => `<button type="button" role="radio" aria-checked="${m === mode}" data-mode="${m}" tabindex="${m === mode ? 0 : -1}">${MODE_LABEL[m]}</button>`).join("")}</div>
              <p class="small muted">${mode === "off" ? "The mascot is hidden. The study helper still works as a plain button." : mode === "still" ? "The mascot stays still but still reacts with expressions." : "Animations follow your device's reduced-motion setting."}</p>
              <button class="btn btn-outline" type="button" data-edit="mascot">Change outfit</button>
            </div>
          </section>
        </div>
      </div>
    </div>`;

    // Live mascot in the companion card.
    player?.destroy();
    player = null;
    if (mode !== "off") {
      import("../mascot/player.js").then(({ MascotPlayer }) => {
        const svg = $("[data-profile-mascot]", main);
        if (!svg || !svg.isConnected) return;
        const label = `Your DevFoundy mascot, ${outfit.label} outfit`;
        player = new MascotPlayer(svg, { costume: profile.outfit, motion: "DF-01", still: mode === "still", expression: profile.expression, label });
        if (mode === "full") player.play("DF-03", { then: "DF-01", thenExpression: profile.expression });
      });
    }
  };

  render();

  // Quick mascot-mode switch (keyboard: arrow keys move within the radio group).
  const onClick = (e) => {
    const m = e.target.closest("[data-mode]");
    if (m) {
      store.setMascotMode(m.dataset.mode);
      render();
      $(`[data-mode="${m.dataset.mode}"]`, main)?.focus();
      toast(`Mascot: ${MODE_LABEL[m.dataset.mode].toLowerCase()}`);
      return;
    }
    const ed = e.target.closest("[data-edit]");
    if (ed) openEditor(store, { focusSection: ed.dataset.edit || null, onSaved: render });
  };
  const onKey = (e) => {
    const m = e.target.closest("[data-mode]");
    if (!m || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const i = MASCOT_MODES.indexOf(m.dataset.mode);
    const next = MASCOT_MODES[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : MASCOT_MODES.length - 1)) % MASCOT_MODES.length];
    store.setMascotMode(next);
    render();
    $(`[data-mode="${next}"]`, main)?.focus();
  };
  main.addEventListener("click", onClick);
  main.addEventListener("keydown", onKey);
  cleanups.push(() => main.removeEventListener("click", onClick), () => main.removeEventListener("keydown", onKey));
  // Re-render when a photo finishes loading or the profile changes on another device.
  cleanups.push(media.onMediaChange(() => !document.querySelector("dialog.profile-editor[open]") && render()));
  let last = JSON.stringify([store.get().profile, store.get().prefs.mascot]);
  cleanups.push(
    store.subscribe((s) => {
      const now = JSON.stringify([s.profile, s.prefs.mascot]);
      if (now !== last && !document.querySelector("dialog.profile-editor[open]")) render();
      last = now;
    }),
  );

  if (query.edit) openEditor(store, { focusSection: query.edit, onSaved: render });
  return () => {
    cleanups.forEach((fn) => fn());
    player?.destroy();
    document.querySelector("dialog.profile-editor")?.close();
  };
}

/* ------------------------------------------------------------ editor */

function radioCards(name, items, current, render) {
  return items.map((it) => `<label class="pick"><input type="radio" name="${name}" value="${esc(it.id)}"${it.id === current ? " checked" : ""}><span class="pick-face">${render(it)}</span></label>`).join("");
}

async function openEditor(store, { focusSection = null, onSaved } = {}) {
  document.querySelector("dialog.profile-editor")?.remove();
  const { mascotStill } = await import("../mascot/player.js");
  const ctx = context(store);
  const saved = store.get().profile;
  let draft = { ...saved, subjects: [...saved.subjects] };
  let mode = store.get().prefs.mascot;
  // Pending image changes: Blob (new), "remove", or undefined (unchanged). Object URLs are revoked on close.
  const pending = { avatar: undefined, banner: undefined };
  const pendingUrl = { avatar: null, banner: null };
  const currentUrl = (kind) => (pending[kind] instanceof Blob ? pendingUrl[kind] : pending[kind] === "remove" ? null : media.mediaUrl(ctx.bucket, kind));

  const dlg = document.createElement("dialog");
  dlg.className = "profile-editor";
  dlg.setAttribute("aria-labelledby", "pe-title");
  dlg.innerHTML = `
    <form method="dialog" class="pe-form" novalidate>
      <header class="pe-head">
        <h2 id="pe-title">Edit profile</h2>
        <button type="button" class="icon-btn" data-cancel aria-label="Close without saving">${icon.close}</button>
      </header>
      <div class="pe-body">
        <div class="pe-preview" aria-live="off" data-preview></div>
        <nav class="pe-jump small" aria-label="Profile editor sections"><a href="#pe-photo">Photo</a><a href="#pe-about">About</a><a href="#pe-look">Look</a><a href="#pe-interests">Interests</a><a href="#pe-mascot">Mascot</a></nav>

        <section id="pe-photo" class="pe-section" aria-labelledby="pe-photo-h">
          <h3 id="pe-photo-h">Profile picture</h3>
          <div class="pe-photo-row">
            <div class="pe-file">
              <label class="btn btn-outline btn-sm" for="pe-avatar-file">${icon.up} Upload photo</label>
              <input id="pe-avatar-file" class="sr-only" type="file" accept="image/jpeg,image/png,image/webp" data-file="avatar" />
              <button class="btn btn-ghost btn-sm" type="button" data-remove="avatar">Remove photo</button>
            </div>
            <p class="small muted">JPEG, PNG or WebP, up to 10 MB. We crop and shrink it before saving. Photos are stored on this device only.</p>
          </div>
          <div data-crop="avatar"></div>
          <fieldset class="pe-picks">
            <legend class="small">Or choose an avatar</legend>
            <div class="pick-row">
              ${ctx.googleUrl ? `<label class="pick"><input type="radio" name="avatar" value="google"><span class="pick-face"><img src="${esc(ctx.googleUrl)}" alt="" width="56" height="56" referrerpolicy="no-referrer" class="pick-img round"/><span class="small">Google</span></span></label>` : ""}
              <label class="pick"><input type="radio" name="avatar" value="initial"><span class="pick-face"><span class="pick-initial" data-initial></span><span class="small">Initial</span></span></label>
              ${OUTFITS.map((o) => `<label class="pick"><input type="radio" name="avatar" value="mascot:${o.id}"><span class="pick-face"><img src="assets/mascot/outfit-${o.id}.svg" alt="" width="56" height="56" class="pick-img round"/><span class="small">${esc(o.label)}</span></span></label>`).join("")}
              <label class="pick" data-photo-pick><input type="radio" name="avatar" value="photo"><span class="pick-face"><span class="pick-photo" data-photo-thumb></span><span class="small">My photo</span></span></label>
            </div>
          </fieldset>
        </section>

        <section id="pe-about" class="pe-section" aria-labelledby="pe-about-h">
          <h3 id="pe-about-h">About you</h3>
          <label class="field"><span>Display name</span><input name="displayName" maxlength="${NAME_MAX}" autocomplete="name" value="${esc(draft.displayName)}" placeholder="${esc(ctx.user?.displayName || "e.g. Sam Rivera")}" /></label>
          <label class="field"><span>Short bio <span class="muted small" data-bio-count></span></span><textarea name="bio" rows="3" maxlength="${BIO_MAX}" placeholder="What are you learning, and why?">${esc(draft.bio)}</textarea></label>
        </section>

        <section id="pe-look" class="pe-section" aria-labelledby="pe-look-h">
          <h3 id="pe-look-h">Look</h3>
          <fieldset><legend class="small">Accent colour</legend><div class="swatches">${ACCENTS.map((a) => `<label class="swatch" title="${esc(a.label)}"><input type="radio" name="accent" value="${a.id}"${a.id === draft.accent ? " checked" : ""}><span style="--sw:${a.hex}"></span><span class="sr-only">${esc(a.label)}</span></label>`).join("")}</div></fieldset>
          <fieldset><legend class="small">Banner</legend>
            <div class="pick-row banners">${radioCards("banner", BANNERS, draft.banner || "spokes", (b) => `<span class="banner-thumb profile-banner banner-${b.id}" style="${accentStyle(draft)}"></span><span class="small">${esc(b.label)}</span>`)}
              <label class="pick" data-banner-photo-pick><input type="radio" name="banner" value="photo"${draft.banner === "photo" ? " checked" : ""}><span class="pick-face"><span class="banner-thumb" data-banner-thumb></span><span class="small">My image</span></span></label>
            </div>
            <div class="pe-file"><label class="btn btn-outline btn-sm" for="pe-banner-file">${icon.up} Upload banner</label><input id="pe-banner-file" class="sr-only" type="file" accept="image/jpeg,image/png,image/webp" data-file="banner" /><button class="btn btn-ghost btn-sm" type="button" data-remove="banner">Remove image</button></div>
            <div data-crop="banner"></div>
          </fieldset>
        </section>

        <section id="pe-interests" class="pe-section" aria-labelledby="pe-int-h">
          <h3 id="pe-int-h">Learning interests</h3>
          <p class="small muted">Pick up to ${MAX_SUBJECTS}. They appear as tags on your profile.</p>
          <div class="chip-picks">${SCHOOLS.map((s) => `<label class="chip-pick" style="--chip:${s.hex}"><input type="checkbox" name="subjects" value="${s.id}"${draft.subjects.includes(s.id) ? " checked" : ""}><span>${esc(s.short)}</span></label>`).join("")}</div>
        </section>

        <section id="pe-mascot" class="pe-section" aria-labelledby="pe-mascot-h">
          <h3 id="pe-mascot-h">Mascot</h3>
          <p class="small muted">Purely cosmetic. Your companion wears this outfit in lessons.</p>
          <fieldset><legend class="small">Outfit</legend><div class="pick-row">${radioCards("outfit", OUTFITS, draft.outfit, (o) => `<img src="assets/mascot/outfit-${o.id}.svg" alt="" width="64" height="64" class="pick-img"/><span class="small">${esc(o.label)}</span>`)}</div></fieldset>
          <fieldset><legend class="small">Favourite expression</legend><div class="pick-row" data-expressions></div></fieldset>
          <fieldset><legend class="small">Animations</legend><div class="seg">${MASCOT_MODES.map((m) => `<label><input type="radio" name="mode" value="${m}"${m === mode ? " checked" : ""}><span>${MODE_LABEL[m]}</span></label>`).join("")}</div>
          <p class="small muted">“Hidden” removes the character; the study helper stays available as a plain button.</p></fieldset>
        </section>
      </div>
      <footer class="pe-foot">
        <p class="small" data-status role="status" aria-live="polite"></p>
        <button type="button" class="btn btn-ghost" data-cancel>Cancel</button>
        <button type="submit" class="btn btn-primary" data-save>Save profile</button>
      </footer>
    </form>`;
  document.body.appendChild(dlg);
  const status = $("[data-status]", dlg);
  const form = $("form", dlg);

  const expressionsHtml = () =>
    radioCards("expression", FAVOURITE_EXPRESSIONS, draft.expression, (x) => `<span class="pick-svg">${mascotStill(draft.outfit, { expression: x.id, size: 56, label: "" })}</span><span class="small">${esc(x.label)}</span>`);

  function drawPreview() {
    const name = draft.displayName || ctx.user?.displayName || "";
    $("[data-preview]", dlg).innerHTML = identityHtml(normalizeProfile(draft), ctx, { photoUrl: currentUrl("avatar"), bannerUrl: currentUrl("banner"), editable: false, size: 84 }).replace(/<h1 /, "<p ").replace(/<\/h1>/, "</p>");
    $("[data-initial]", dlg).textContent = (name.trim().charAt(0) || "?").toUpperCase();
    $("[data-initial]", dlg).setAttribute("style", accentStyle(draft));
    const thumb = currentUrl("avatar");
    $("[data-photo-pick]", dlg).hidden = !thumb;
    $("[data-photo-thumb]", dlg).innerHTML = thumb ? `<img src="${esc(thumb)}" alt="" width="56" height="56" class="pick-img round"/>` : "";
    const bthumb = currentUrl("banner");
    $("[data-banner-photo-pick]", dlg).hidden = !bthumb;
    $("[data-banner-thumb]", dlg).innerHTML = bthumb ? `<img src="${esc(bthumb)}" alt=""/>` : "";
    $$('[data-remove="avatar"]', dlg).forEach((b) => (b.hidden = !thumb));
    $$('[data-remove="banner"]', dlg).forEach((b) => (b.hidden = !bthumb));
    $$(".banners .banner-thumb.profile-banner", dlg).forEach((el) => el.setAttribute("style", accentStyle(draft)));
    $("[data-bio-count]", dlg).textContent = `${draft.bio.length}/${BIO_MAX}`;
    const auto = draft.avatar || (ctx.googleUrl ? "google" : "initial");
    $$('input[name="avatar"]', dlg).forEach((r) => (r.checked = r.value === auto || (auto === "photo" && r.value === "photo" && !!thumb)));
  }
  $("[data-expressions]", dlg).innerHTML = expressionsHtml();
  drawPreview();

  form.addEventListener("input", (e) => {
    const t = e.target;
    if (t.name === "displayName") draft.displayName = t.value;
    else if (t.name === "bio") draft.bio = t.value.slice(0, BIO_MAX);
    else if (t.name === "accent") draft.accent = t.value;
    else if (t.name === "banner") draft.banner = t.value;
    else if (t.name === "avatar") draft.avatar = t.value;
    else if (t.name === "outfit") {
      draft.outfit = t.value;
      $("[data-expressions]", dlg).innerHTML = expressionsHtml();
    } else if (t.name === "expression") draft.expression = t.value;
    else if (t.name === "mode") mode = t.value;
    else if (t.name === "subjects") {
      const picked = $$('input[name="subjects"]:checked', dlg).map((x) => x.value);
      if (picked.length > MAX_SUBJECTS) {
        t.checked = false;
        status.textContent = `You can pick up to ${MAX_SUBJECTS} interests.`;
        return;
      }
      draft.subjects = picked;
    } else return;
    drawPreview();
  });

  /* ---- image pick → validate → crop → compress */
  let cropper = null;
  dlg.addEventListener("change", async (e) => {
    const input = e.target.closest("[data-file]");
    if (!input || !input.files?.[0]) return;
    const kind = input.dataset.file;
    const file = input.files[0];
    input.value = "";
    cropper?.cancel();
    const slot = $(`[data-crop="${kind}"]`, dlg);
    slot.innerHTML = `<div class="crop-progress"><progress max="3" value="0"></progress><span class="small" data-step>Checking the file…</span></div>`;
    const step = (n, text) => {
      slot.querySelector("progress")?.setAttribute("value", String(n));
      const s = slot.querySelector("[data-step]");
      if (s) s.textContent = text;
    };
    try {
      const v = await media.validateImageFile(file);
      if (!v.ok) throw new Error(v.error);
      step(1, "Reading the image…");
      let bitmap;
      try {
        bitmap = await media.decodeImage(file);
      } catch {
        throw new Error("That image couldn't be read. It may be damaged or in an unsupported format.");
      }
      if (bitmap.width < 64 || bitmap.height < 64) {
        bitmap.close?.();
        throw new Error("That image is too small. Use one at least 64 × 64 pixels.");
      }
      step(2, "Ready to crop");
      cropper = mountCropper(slot, bitmap, kind, {
        onDone: async (view) => {
          step(2.5, "Shrinking and compressing…");
          const blob = await media.renderCrop(bitmap, kind, view);
          bitmap.close?.();
          if (pendingUrl[kind]) URL.revokeObjectURL(pendingUrl[kind]);
          pending[kind] = blob;
          pendingUrl[kind] = URL.createObjectURL(blob);
          if (kind === "avatar") draft.avatar = "photo";
          else draft.banner = "photo";
          slot.innerHTML = `<p class="small ok-text">${icon.check} ${kind === "avatar" ? "Photo" : "Banner"} ready (${Math.round(blob.size / 1024)} KB). Save to keep it.</p>`;
          cropper = null;
          drawPreview();
        },
        onCancel: () => {
          bitmap.close?.();
          slot.innerHTML = "";
          cropper = null;
        },
      });
    } catch (err) {
      slot.innerHTML = `<p class="small err-text" role="alert">${esc(err.message || "Something went wrong with that image.")}</p>`;
    }
  });

  dlg.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      const kind = rm.dataset.remove;
      if (pendingUrl[kind]) URL.revokeObjectURL(pendingUrl[kind]);
      pendingUrl[kind] = null;
      pending[kind] = "remove";
      if (kind === "avatar" && draft.avatar === "photo") draft.avatar = "";
      if (kind === "banner" && draft.banner === "photo") draft.banner = "";
      status.textContent = kind === "avatar" ? "Photo will be removed when you save." : "Banner image will be removed when you save.";
      drawPreview();
    }
    if (e.target.closest("[data-cancel]")) dlg.close("cancel");
    const jump = e.target.closest(".pe-jump a");
    if (jump) {
      e.preventDefault();
      $(jump.getAttribute("href"), dlg)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (cropper) {
      status.textContent = "Finish or cancel the crop first.";
      return;
    }
    const btn = $("[data-save]", dlg);
    btn.disabled = true;
    status.textContent = "Saving…";
    try {
      for (const kind of ["avatar", "banner"]) {
        if (pending[kind] instanceof Blob) await media.putMedia(ctx.bucket, kind, pending[kind]);
        else if (pending[kind] === "remove") await media.removeMedia(ctx.bucket, kind);
      }
      const clean = normalizeProfile(draft);
      store.setProfile({ displayName: clean.displayName, bio: clean.bio, accent: clean.accent, avatar: clean.avatar, banner: clean.banner === "spokes" && !saved.banner ? "" : clean.banner, subjects: clean.subjects, outfit: clean.outfit, expression: clean.expression });
      if (mode !== store.get().prefs.mascot) store.setMascotMode(mode);
      dlg.close("saved");
      toast(account.syncStatus().auth === "signed-in" ? "Profile saved and syncing" : "Profile saved");
      onSaved?.();
    } catch (err) {
      console.warn(err);
      status.textContent = /quota|storage|private/i.test(err?.message || "") ? "This browser couldn't store the image (storage full or private mode). Your other changes weren't saved yet; try again without the image." : err?.message || "Couldn't save. Try again.";
      btn.disabled = false;
    }
  });

  dlg.addEventListener("close", () => {
    cropper?.cancel();
    for (const k of ["avatar", "banner"]) if (pendingUrl[k]) URL.revokeObjectURL(pendingUrl[k]);
    dlg.remove();
    $("[data-edit]")?.focus();
  });
  dlg.addEventListener("cancel", (e) => {
    if (cropper) {
      e.preventDefault();
      cropper.cancel();
    }
  });

  dlg.showModal();
  if (focusSection) {
    const sec = $(`#pe-${focusSection}`, dlg);
    sec?.scrollIntoView({ block: "start" });
    sec?.querySelector("input")?.focus({ preventScroll: true });
  } else $('[name="displayName"]', dlg).focus();
}

/* ------------------------------------------------------------ cropper */

function mountCropper(slot, bitmap, kind, { onDone, onCancel }) {
  const round = kind === "avatar";
  const vw = round ? 240 : Math.min(480, slot.clientWidth || 480);
  const vh = round ? 240 : Math.round(vw / 3);
  let view = { vw, vh, zoom: 1, ox: 0, oy: 0 };
  slot.innerHTML = `
    <div class="cropper">
      <div class="crop-view${round ? " is-round" : ""}" style="width:${vw}px;height:${vh}px" tabindex="0" role="group" aria-label="Crop area. Drag or use the arrow keys to reposition; plus and minus to zoom." aria-describedby="crop-help-${kind}">
        <canvas width="${vw * 2}" height="${vh * 2}" style="width:${vw}px;height:${vh}px"></canvas>
      </div>
      <div class="crop-tools">
        <label class="field small"><span>Zoom</span><input type="range" min="1" max="3" step="0.01" value="1" data-zoom /></label>
        <p class="small muted" id="crop-help-${kind}">Drag to reposition. Arrow keys move, + and − zoom.</p>
        <div class="actions"><button type="button" class="btn btn-sm" data-crop-ok>Use this ${round ? "photo" : "banner"}</button><button type="button" class="btn btn-ghost btn-sm" data-crop-cancel>Cancel</button></div>
      </div>
    </div>`;
  const canvas = slot.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const area = slot.querySelector(".crop-view");
  const zoomEl = slot.querySelector("[data-zoom]");
  let raf = 0;
  const draw = () => {
    raf = 0;
    const r = media.cropRect({ iw: bitmap.width, ih: bitmap.height, ...view });
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, r.sx, r.sy, r.sw, r.sh, 0, 0, canvas.width, canvas.height);
  };
  const update = (patch) => {
    view = { ...view, ...patch };
    Object.assign(view, media.clampOffset({ iw: bitmap.width, ih: bitmap.height, ...view }));
    if (!raf) raf = requestAnimationFrame(draw);
  };
  draw();
  let drag = null;
  area.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, y: e.clientY, ox: view.ox, oy: view.oy };
    area.setPointerCapture(e.pointerId);
  });
  area.addEventListener("pointermove", (e) => drag && update({ ox: drag.ox + (e.clientX - drag.x), oy: drag.oy + (e.clientY - drag.y) }));
  const end = () => (drag = null);
  area.addEventListener("pointerup", end);
  area.addEventListener("pointercancel", end);
  area.addEventListener("keydown", (e) => {
    const s = e.shiftKey ? 20 : 6;
    const moves = { ArrowLeft: [s, 0], ArrowRight: [-s, 0], ArrowUp: [0, s], ArrowDown: [0, -s] };
    if (moves[e.key]) {
      e.preventDefault();
      update({ ox: view.ox + moves[e.key][0], oy: view.oy + moves[e.key][1] });
    } else if (e.key === "+" || e.key === "=" || e.key === "-") {
      e.preventDefault();
      const z = Math.min(3, Math.max(1, view.zoom + (e.key === "-" ? -0.1 : 0.1)));
      zoomEl.value = String(z);
      update({ zoom: z });
    } else if (e.key === "Enter") {
      e.preventDefault();
      finish();
    }
  });
  zoomEl.addEventListener("input", () => update({ zoom: Number(zoomEl.value) }));
  let finished = false;
  const finish = async () => {
    if (finished) return;
    finished = true;
    slot.querySelectorAll("button").forEach((b) => (b.disabled = true));
    try {
      await onDone({ ...view });
    } catch (err) {
      finished = false;
      slot.querySelectorAll("button").forEach((b) => (b.disabled = false));
      slot.insertAdjacentHTML("beforeend", `<p class="small err-text" role="alert">${esc(err.message)}</p>`);
    }
  };
  slot.querySelector("[data-crop-ok]").addEventListener("click", finish);
  const cancel = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    onCancel();
  };
  slot.querySelector("[data-crop-cancel]").addEventListener("click", cancel);
  area.focus();
  return { cancel };
}
