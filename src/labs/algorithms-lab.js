/* Algorithms Lab: step-through sorting and searching with operation counts. */
import { $, $$, esc, icon } from "../core/dom.js";
import { recordSort, recordSearch } from "./algorithms.js";

const ALGOS = { bubble: "Bubble sort", insertion: "Insertion sort", merge: "Merge sort", quick: "Quicksort" };
const COMPLEXITY = { bubble: "O(n²) worst/average · O(n) best (already sorted)", insertion: "O(n²) worst/average · O(n) best · good on nearly sorted data", merge: "O(n log n) always · needs O(n) extra space", quick: "O(n log n) average · O(n²) worst (e.g. sorted input with last-element pivot)" };

const randomArray = (n, order) => {
  const a = Array.from({ length: n }, () => 5 + Math.floor(Math.random() * 95));
  if (order === "sorted") a.sort((x, y) => x - y);
  if (order === "reversed") a.sort((x, y) => y - x);
  if (order === "nearly") {
    a.sort((x, y) => x - y);
    for (let k = 0; k < Math.max(1, n / 10); k++) {
      const i = Math.floor(Math.random() * (n - 1));
      [a[i], a[i + 1]] = [a[i + 1], a[i]];
    }
  }
  return a;
};

export function mount(root, { query }) {
  const tab = query.tab === "search" ? "search" : "sorting";
  root.innerHTML = `
    <div class="segmented" role="group" aria-label="Topic"><button type="button" data-t="sorting" aria-pressed="${tab === "sorting"}">Sorting</button><button type="button" data-t="search" aria-pressed="${tab === "search"}">Searching</button></div>
    <div data-body></div>`;
  let stop = null;
  const show = (t) => {
    stop?.();
    $$("[data-t]", root).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.t === t)));
    history.replaceState(null, "", `#/labs/algorithms?tab=${t}`);
    stop = t === "sorting" ? sorting($("[data-body]", root)) : searching($("[data-body]", root));
  };
  root.addEventListener("click", (e) => e.target.closest("[data-t]") && show(e.target.closest("[data-t]").dataset.t));
  show(tab);
  return () => stop?.();
}

function sorting(host) {
  let algo = "insertion";
  let base = randomArray(16, "random");
  let rec = null;
  let i = 0;
  let timer = null;
  host.innerHTML = `
  <div class="algo-controls">
    <label class="field inline"><span>Algorithm</span><select data-algo>${Object.entries(ALGOS).map(([k, v]) => `<option value="${k}"${k === algo ? " selected" : ""}>${v}</option>`).join("")}</select></label>
    <label class="field inline"><span>Size</span><select data-size>${[8, 16, 32, 64].map((n) => `<option${n === 16 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="field inline"><span>Starting order</span><select data-order><option value="random">Random</option><option value="nearly">Nearly sorted</option><option value="sorted">Already sorted</option><option value="reversed">Reversed</option></select></label>
    <button class="btn btn-ghost" type="button" data-new>New list</button>
  </div>
  <div class="bars-viz" data-viz aria-hidden="true"></div>
  <p class="algo-note" data-note aria-live="polite"></p>
  <div class="algo-controls">
    <button class="btn btn-outline" type="button" data-back aria-label="Step back">${icon.arrowLeft}</button>
    <button class="btn btn-primary" type="button" data-play>${icon.play} Play</button>
    <button class="btn btn-outline" type="button" data-fwd aria-label="Step forward">${icon.arrowRight}</button>
    <label class="field inline"><span>Speed</span><input type="range" min="1" max="60" value="12" data-speed></label>
    <span class="spacer"></span>
    <dl class="nn-stats" data-stats></dl>
  </div>
  <div class="algo-facts small"><strong data-cname></strong><p class="muted" data-cx></p><p data-compare></p></div>`;
  const build = () => {
    rec = recordSort(algo, base);
    i = 0;
    const others = Object.keys(ALGOS).map((k) => [k, recordSort(k, base)]);
    $("[data-cname]", host).textContent = ALGOS[algo];
    $("[data-cx]", host).textContent = COMPLEXITY[algo];
    $("[data-compare]", host).innerHTML = `Comparisons for this exact list: ${others.map(([k, r]) => `${k === algo ? "<strong>" : ""}${esc(ALGOS[k])}: ${r.comparisons}${k === algo ? "</strong>" : ""}`).join(" · ")}`;
    draw();
  };
  const draw = () => {
    const f = rec.frames[i];
    const max = Math.max(...f.array);
    const sorted = new Set(f.sorted);
    $("[data-viz]", host).innerHTML = f.array.map((v, k) => `<span class="vbar${f.compare.includes(k) ? (f.swap ? " is-swap" : " is-cmp") : ""}${sorted.has(k) ? " is-sorted" : ""}" style="height:${(v / max) * 100}%"><span>${f.array.length <= 32 ? v : ""}</span></span>`).join("");
    $("[data-note]", host).textContent = `Step ${i + 1} of ${rec.frames.length}: ${f.note}`;
    $("[data-stats]", host).innerHTML = `<div><dt>Comparisons</dt><dd>${f.comparisons}</dd></div><div><dt>Writes</dt><dd>${f.writes}</dd></div>`;
  };
  const pause = () => {
    clearInterval(timer);
    timer = null;
    $("[data-note]", host).setAttribute("aria-live", "polite");
    $("[data-play]", host).innerHTML = `${icon.play} Play`;
  };
  const play = () => {
    if (timer) return pause();
    if (i >= rec.frames.length - 1) i = 0;
    $("[data-play]", host).textContent = "Pause";
    $("[data-note]", host).setAttribute("aria-live", "off"); // too fast to read out
    timer = setInterval(() => {
      if (i >= rec.frames.length - 1) return pause();
      i++;
      draw();
    }, 1000 / Number($("[data-speed]", host).value));
  };
  $("[data-play]", host).addEventListener("click", play);
  $("[data-fwd]", host).addEventListener("click", () => (pause(), (i = Math.min(rec.frames.length - 1, i + 1)), draw()));
  $("[data-back]", host).addEventListener("click", () => (pause(), (i = Math.max(0, i - 1)), draw()));
  $("[data-speed]", host).addEventListener("input", () => timer && (pause(), play()));
  $("[data-algo]", host).addEventListener("change", (e) => (pause(), (algo = e.target.value), build()));
  const regen = () => (pause(), (base = randomArray(Number($("[data-size]", host).value), $("[data-order]", host).value)), build());
  $("[data-new]", host).addEventListener("click", regen);
  $("[data-size]", host).addEventListener("change", regen);
  $("[data-order]", host).addEventListener("change", regen);
  build();
  return pause;
}

function searching(host) {
  let arr = [];
  let target = 0;
  host.innerHTML = `
  <p class="muted">Binary search only works on <strong>sorted</strong> data, but each check halves what's left. Linear search works on anything, but may check every item.</p>
  <div class="algo-controls">
    <label class="field inline"><span>List size</span><select data-n>${[16, 32, 64, 128, 256, 512, 1024].map((n) => `<option${n === 64 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="field inline"><span>Target</span><input type="number" data-target></label>
    <button class="btn" type="button" data-go>Search</button>
    <button class="btn btn-ghost" type="button" data-regen>New list</button>
  </div>
  <p class="sr-only" role="status" data-say></p>
  <div class="search-pair">
    <section><h2 class="aside-h">Linear search</h2><div class="search-strip" data-lin></div><p class="small" data-lin-note></p></section>
    <section><h2 class="aside-h">Binary search</h2><div class="search-strip" data-bin></div><p class="small" data-bin-note></p></section>
  </div>
  <p class="small muted">Worst case for n items: linear search makes n checks; binary search makes about log₂(n) + 1 checks. For 1,024 items that's 1,024 versus 11.</p>`;
  const regen = () => {
    const n = Number($("[data-n]", host).value);
    const set = new Set();
    while (set.size < n) set.add(1 + Math.floor(Math.random() * n * 4));
    arr = [...set].sort((a, b) => a - b);
    target = arr[Math.floor(Math.random() * n)];
    $("[data-target]", host).value = target;
    go();
  };
  const strip = (el, frames, k) => {
    const f = frames[k];
    const n = arr.length;
    const visited = new Set(frames.slice(0, k + 1).map((x) => x.mid));
    el.innerHTML = arr.map((v, i) => `<span class="cell${i === f.mid ? (f.found ? " is-found" : " is-mid") : visited.has(i) ? " is-checked" : ""}${i < f.lo || i > f.hi ? " is-out" : ""}" title="${v}">${n <= 64 ? v : ""}</span>`).join("");
  };
  let timers = [];
  const go = () => {
    timers.forEach(clearTimeout);
    timers = [];
    target = Number($("[data-target]", host).value);
    const lin = recordSearch("linear", arr, target);
    const bin = recordSearch("binary", arr, target);
    $("[data-say]", host).textContent = `Searching for ${target}: linear search took ${lin.frames.at(-1).checks} checks, binary search ${bin.frames.at(-1).checks}.`;
    const animate = (rec, el, note, delay) =>
      rec.frames.forEach((_, k) =>
        timers.push(
          setTimeout(() => {
            strip(el, rec.frames, k);
            note.textContent = `${rec.frames[k].note} · checks so far: ${rec.frames[k].checks}`;
          }, k * delay),
        ),
      );
    animate(lin, $("[data-lin]", host), $("[data-lin-note]", host), Math.max(8, 600 / Math.max(1, lin.frames.length)));
    animate(bin, $("[data-bin]", host), $("[data-bin-note]", host), 450);
  };
  $("[data-go]", host).addEventListener("click", go);
  $("[data-regen]", host).addEventListener("click", regen);
  $("[data-n]", host).addEventListener("change", regen);
  regen();
  return () => timers.forEach(clearTimeout);
}
