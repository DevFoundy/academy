/*
 * Optional spaced review (#/review): a short session of knowledge-check
 * questions from lessons already done. The schedule is in core/review.js and
 * the choice of cards in core/review-session.js; this file is the screen.
 *
 * A session lives in its own element, kept in `session` when the page goes
 * away. Following the link to a lesson, or a redraw because data arrived,
 * therefore brings back the same question with the same answer in it.
 */
import { $, esc, plural, icon } from "../core/dom.js";
import { loadCourse, CourseNotFound, CATALOG_BY_ID } from "../data/loader.js";
import { reviewSummary, unpack, SESSION_SIZE, INTERVALS } from "../core/review.js";
import { sessionOrder, resolveCards, setAside, upcoming, dueLabel } from "../core/review-session.js";
import { dayKey } from "../core/activity.js";
import { questionHtml, wireQuestions, readResponse, showFeedback, lockQuestion } from "../components/questions.js";
import { spreadHtml } from "../components/spread.js";
import { bloom } from "../components/bloom.js";
import { arrow } from "../components/ui.js";

/** The unfinished session, if any: { key (whose data), day, el, … }. */
let session = null;
let sessionCount = 0;

const lessonHref = (card) => `#/learn/${esc(card.course)}/${esc(card.lesson.id)}`;
const review = (store) => store.get().labs.review;

export default function reviewPage({ main, store, setTitle, isCurrent }) {
  setTitle("Review");
  const alive = () => isCurrent?.() !== false;

  /** Swap in a screen and put the keyboard at its heading. */
  function show(html, { focus = true } = {}) {
    main.innerHTML = `<div class="wrap review">${html}</div>`;
    if (!focus) return;
    const h = $("h1", main);
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  /* ---------------------------------------------------------- start screen */

  function intro({ focus = false } = {}) {
    const s = reviewSummary(review(store));
    const pause = `<button class="btn btn-ghost" type="button" data-pause>Pause reviews</button>`;
    const how = `<p class="review-how">Questions from lessons you've done come back after longer and longer gaps: ${INTERVALS.slice(0, -1).join(", ")}, then ${INTERVALS.at(-1)} days. Get one right and its gap grows; miss one and you see it again tomorrow.</p>`;
    let title, body, actions, side = s.total ? spreadHtml(review(store)) : "";
    if (!s.on) {
      title = "Reviews are paused";
      body = `<p class="lead">${s.total ? `${plural(s.total, "question")} kept as you left ${s.total === 1 ? "it" : "them"}. ` : ""}While paused, nothing is marked as ready and lessons don't add new questions.</p>`;
      actions = `<button class="btn btn-primary" type="button" data-resume>Turn reviews back on</button>`;
    } else if (!s.total) {
      title = "Nothing to review yet";
      body = `<p class="lead">Answer the knowledge check at the end of a lesson. Its questions come back here a day later, then after longer gaps, so what you learn stays with you.</p>`;
      actions = `<a class="btn btn-primary" href="#/dashboard">Go to your next lesson ${arrow}</a>${pause}`;
      side = `<div class="review-seed">${bloom({ size: 220 })}</div>`;
    } else if (s.due) {
      const n = Math.min(s.due, SESSION_SIZE);
      title = `${plural(s.due, "question")} ready to revisit`;
      body = `${s.due > n ? `<p class="lead">You'll do ${n} at a time, a few minutes' work.</p>` : ""}${how}`;
      actions = `<button class="btn btn-primary" type="button" data-start>Start${s.due > n ? ` with ${n}` : ""} ${arrow}</button>${pause}`;
    } else {
      title = "You're up to date";
      body = `<p class="lead">${s.nextDue ? `The next questions are ready ${dueLabel(s.nextDue)}.` : "Nothing is waiting."} Come back then, or practise now if you feel like it. Early right answers don't change when a question is due.</p>${how}`;
      actions = `<button class="btn btn-outline" type="button" data-start="early">Practise early</button>${pause}`;
    }
    show(`<div class="review-intro"><div><h1>${title}</h1>${body}<div class="actions">${actions}</div></div>${side}</div>`, { focus });
  }

  /* ---------------------------------------------------------- loading */

  async function start(early) {
    const order = sessionOrder(review(store), { early });
    show(`<div class="loading-state" role="status"><div class="spinner" aria-hidden="true"></div><p>Collecting your questions…</p></div><h1 class="sr-only">Review</h1>`);
    const { cards, stale, failed } = await resolveCards(order, loadCourse, { isGone: (e) => e instanceof CourseNotFound });
    if (!alive() || !$(".loading-state", main)) return;
    // Questions that were rewritten or removed can't be asked, so stop counting them as ready.
    if (stale.length) store.update((d) => (d.labs.review = setAside(d.labs.review, stale)), { silent: true });
    if (!cards.length) return failed.length ? couldNotLoad(early) : intro({ focus: true });
    const el = document.createElement("div");
    el.className = "wrap review review-session";
    session = { key: store.key(), day: dayKey(), id: ++sessionCount, el, store, cards, early, failed, at: 0, results: [] };
    wire(session);
    attach(session);
    card(session);
    mount(session);
  }

  function couldNotLoad(early) {
    show(`<div class="review-intro"><div><h1>These questions didn't load</h1><p class="lead">${navigator.onLine ? "The courses they come from couldn't be fetched." : "You're offline, and the courses they come from aren't on this device."} Nothing has changed: every question is still waiting.</p><div class="actions"><button class="btn btn-primary" type="button" data-start="${early ? "early" : ""}">Try again</button><a class="btn btn-ghost" href="#/dashboard">My learning</a></div></div></div>`);
  }

  /** Give the session this page's store handle and ways out. */
  function attach(s) {
    s.store = store;
    s.leave = () => intro({ focus: true });
    s.again = () => start(false);
  }

  function mount(s) {
    main.replaceChildren(s.el);
    window.scrollTo({ top: 0 });
    ($(".review-count", s.el) || $("h1", s.el))?.focus({ preventScroll: true });
  }

  const onClick = (e) => {
    const go = e.target.closest("[data-start]");
    if (go) start(go.dataset.start === "early");
    if (e.target.closest("[data-pause]") || e.target.closest("[data-resume]")) {
      store.setReviewOn(!!e.target.closest("[data-resume]"));
      intro({ focus: true });
    }
  };
  main.addEventListener("click", onClick);

  const open = session;
  if (open && open.key === store.key() && open.day === dayKey()) {
    attach(open);
    if (open.answered) {
      open.at += 1; // its answer was saved and explained before the page was left
      card(open);
    }
    mount(open);
  } else {
    session = null;
    intro();
  }
  return () => main.removeEventListener("click", onClick);
}

/* ------------------------------------------------------------ the session */

/** Still worth asking? Not if it was answered in another tab or on another device since the session began. */
function stillOpen(s, c) {
  const packed = review(s.store)?.cards?.[c.id];
  return !!packed && unpack(packed).at === c.at;
}

const barHtml = (s) => {
  const petals = s.cards.map((c) => (s.results.some((r) => r.card === c && r.correct !== null) ? 1 : 0));
  return `${bloom({ petals, current: petals[s.at] ? -1 : s.at, size: 64 })}`;
};

function card(s) {
  while (s.at < s.cards.length && !stillOpen(s, s.cards[s.at])) s.at += 1;
  if (s.at >= s.cards.length) return summary(s);
  const c = s.cards[s.at];
  s.answered = false;
  s.el.innerHTML = `
    <h1 class="sr-only">Review session</h1>
    <header class="review-bar"><span data-bloom>${barHtml(s)}</span>
      <div><h2 class="review-count" tabindex="-1">Question ${s.at + 1} of ${s.cards.length}</h2><p class="small muted">${esc(c.courseTitle)}</p></div>
      <button class="btn btn-ghost" type="button" data-end>End session</button>
    </header>
    <form class="review-card" novalidate>
      ${questionHtml(c.q, `rv${s.id}-${s.at}`, { mode: "review" })}
      <p class="review-after" data-after hidden></p>
      <div class="actions review-actions"><button class="btn btn-primary" type="submit" data-submit>Check answer</button><button class="btn btn-ghost" type="button" data-skip-card>Skip for now</button></div>
    </form>`;
}

function check(s) {
  const c = s.cards[s.at];
  const el = $(".question", s.el);
  const r = showFeedback(c.q, el, readResponse(c.q, el));
  if (!r.answered) {
    $("input:not([type=hidden]), .debug-line, .order-btns button", el)?.focus();
    return;
  }
  lockQuestion(el);
  s.answered = true;
  s.checkedAt = Date.now();
  s.store.recordReview(c.id, r.correct);
  s.results.push({ card: c, correct: r.correct });
  const packed = review(s.store)?.cards?.[c.id];
  const after = $("[data-after]", s.el);
  after.innerHTML = `${packed ? `Back ${dueLabel(unpack(packed).due)}. ` : ""}From <a href="${lessonHref(c)}">${esc(c.lesson.title)}</a>.`;
  after.hidden = false;
  $("[data-bloom]", s.el).innerHTML = barHtml(s);
  $("[data-skip-card]", s.el).hidden = true;
  const next = $("[data-submit]", s.el);
  next.innerHTML = s.at + 1 < s.cards.length ? `Next question ${arrow}` : `See how it went ${arrow}`;
  next.focus({ preventScroll: true });
  $(".q-feedback", el).scrollIntoView({ block: "nearest" });
}

function advance(s) {
  s.at += 1;
  card(s);
  window.scrollTo({ top: 0 });
  ($(".review-count", s.el) || $("h1", s.el)).focus({ preventScroll: true });
}

function summary(s) {
  session = null;
  const done = s.results.filter((r) => r.correct !== null);
  if (!done.length) return s.leave();
  const right = done.filter((r) => r.correct).length;
  const missed = done.filter((r) => !r.correct);
  const back = upcoming(review(s.store), done.map((r) => r.card.id));
  const left = reviewSummary(review(s.store)).due;
  const names = s.failed.map((id) => CATALOG_BY_ID.get(id)?.title || id);
  s.el.innerHTML = `<div class="review-done">
    <div class="review-done-bloom">${bloom({ petals: done.map(() => 1), size: 240, className: "is-new" })}</div>
    <div>
      <h1 tabindex="-1">${right === done.length ? (done.length === 1 ? "You remembered it" : `You remembered all ${done.length}`) : `You remembered ${right} of ${done.length}`}</h1>
      <p class="lead">${missed.length ? `${missed.length === 1 ? "The one you missed comes" : "The ones you missed come"} back tomorrow, while the explanation is still fresh.` : s.early ? "Practising early keeps the original dates, so nothing has been pushed away." : "Each one comes back after a longer gap, up to three months."}</p>
      <ul class="review-back" aria-label="When these questions come back">${back.map((b) => `<li><strong>${b.count}</strong> ${esc(b.label)}</li>`).join("")}</ul>
      <div class="actions">${left ? `<button class="btn btn-primary" type="button" data-again>Review ${left > SESSION_SIZE ? `${SESSION_SIZE} more` : left === 1 ? "the last one" : `the other ${left}`}</button><a class="btn btn-ghost" href="#/dashboard">My learning</a>` : `<a class="btn btn-primary" href="#/dashboard">Back to my learning ${arrow}</a>`}</div>
      ${names.length ? `<p class="notice warn">Questions from ${esc(names.join(" and "))} couldn't load, so they're still waiting. Try them again when you're connected.</p>` : ""}
      ${missed.length ? `<h2>Worth another look</h2><ul class="rows">${missed.map(({ card: c }) => `<li><a class="link-row" href="${lessonHref(c)}">${icon.book}<span><strong>${esc(c.lesson.title)}</strong><span class="small muted">${esc(c.courseTitle)}</span></span></a></li>`).join("")}</ul>` : ""}
    </div>
  </div>`;
}

/** Listeners sit on the session's own element, so they survive leaving the page and coming back. */
function wire(s) {
  wireQuestions(s.el);
  s.el.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!s.answered) return check(s);
    // A second Enter straight after checking shouldn't skip past the explanation.
    if (Date.now() - s.checkedAt > 400) advance(s);
  });
  s.el.addEventListener("click", (e) => {
    if (e.target.closest("[data-skip-card]")) {
      s.results.push({ card: s.cards[s.at], correct: null });
      advance(s);
    } else if (e.target.closest("[data-end]")) {
      s.at = s.cards.length;
      summary(s);
      if (s.results.some((r) => r.correct !== null)) $("h1", s.el).focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    } else if (e.target.closest("[data-again]")) s.again();
  });
}
