/* AI Concepts Lab: tokens, context windows, temperature, neural networks, retrieval. */
import { $, $$, esc } from "../core/dom.js";
import { trainBpe, encodeBpe, approxTokens, softmax, topP, sample, packContext, buildIndex, retrieve, createNet, predict, loss, accuracy, trainEpoch, makeDataset } from "./ai-concepts.js";

const TABS = [
  ["tokens", "Tokens"],
  ["context", "Context window"],
  ["temperature", "Temperature"],
  ["neural", "Neural network"],
  ["rag", "Retrieval (RAG)"],
];

const CORPUS = `the learner reads the lesson and then the learner writes code. the code runs and the tests check the code.
learning is reading, writing and testing. readers become writers. testing makes better code and better learners.
the tokenizer learns common pieces of words: read, ing, er, test and the.`;

export function mount(root, { query }) {
  let tab = TABS.some(([id]) => id === query.tab) ? query.tab : "tokens";
  root.innerHTML = `
  <div class="notice" role="note"><p>These are small, real implementations that run in your browser. They show the mechanisms behind large models at a scale you can inspect. No large language model runs here, and real models' numbers and tokenizers differ.</p></div>
  <div class="side-tabs lab-tabs" role="tablist" aria-label="Concept">${TABS.map(([id, l]) => `<button role="tab" id="ai-tab-${id}" aria-controls="ai-panel" aria-selected="${id === tab}" tabindex="${id === tab ? 0 : -1}" data-tab="${id}">${l}</button>`).join("")}</div>
  <div id="ai-panel" role="tabpanel" class="ai-panel" data-panel></div>`;
  const panel = $("[data-panel]", root);
  let stop = null;
  const draw = () => {
    stop?.();
    stop = null;
    $$("[data-tab]", root).forEach((b) => {
      b.setAttribute("aria-selected", String(b.dataset.tab === tab));
      b.tabIndex = b.dataset.tab === tab ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `ai-tab-${tab}`);
    stop = ({ tokens, context, temperature, neural, rag })[tab](panel) || null;
    history.replaceState(null, "", `#/labs/ai?tab=${tab}`);
  };
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-tab]");
    if (t) {
      tab = t.dataset.tab;
      draw();
    }
  });
  root.addEventListener("keydown", (e) => {
    const t = e.target.closest("[data-tab]");
    if (!t || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const i = TABS.findIndex(([id]) => id === t.dataset.tab);
    tab = TABS[(i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length][0];
    draw();
    $(`[data-tab="${tab}"]`, root).focus();
  });
  draw();
  return () => stop?.();
}

/* ------------------------------------------------------------------ tokens */
function tokens(panel) {
  panel.innerHTML = `
  <div class="ai-grid">
    <div class="stack">
      <h2>How text becomes tokens</h2>
      <p class="muted">Byte-pair encoding (BPE) starts from single characters and repeatedly merges the most frequent adjacent pair in a training text. Common words become one token; rare words split into pieces. Drag the slider to learn more merges.</p>
      <label class="field"><span>Training text</span><textarea data-corpus rows="5">${esc(CORPUS)}</textarea></label>
      <label class="field"><span>Merges learned: <strong data-mval>20</strong></span><input type="range" min="0" max="80" value="20" data-merges></label>
      <label class="field"><span>Text to tokenize</span><input data-input value="The learners are testing their readers." /></label>
    </div>
    <div class="stack">
      <div class="card-flat"><p class="label">Tokens</p><div class="token-row" data-tokens aria-live="polite"></div><p class="small" data-stats></p></div>
      <div class="card-flat"><p class="label">Merges in order</p><ol class="merge-list small" data-mlist></ol></div>
    </div>
  </div>`;
  const draw = () => {
    const k = Number($("[data-merges]", panel).value);
    $("[data-mval]", panel).textContent = k;
    const merges = trainBpe($("[data-corpus]", panel).value, k);
    const text = $("[data-input]", panel).value;
    const toks = encodeBpe(text, merges);
    $("[data-tokens]", panel).innerHTML = toks.map((t, i) => `<span class="tok tok-${i % 6}" title="token ${i + 1}">${esc(t)}</span>`).join("");
    const words = (text.match(/\S+/g) || []).length;
    $("[data-stats]", panel).textContent = `${text.length} characters · ${words} words · ${toks.length} tokens (· marks the end of a word)`;
    $("[data-mlist]", panel).innerHTML = merges.map((m) => `<li><code>${esc(m.a)}</code> + <code>${esc(m.b)}</code> → <code>${esc(m.a + m.b)}</code> <span class="muted">×${m.count}</span></li>`).join("") || "<li class='muted'>No merges: every character is its own token.</li>";
  };
  panel.addEventListener("input", draw);
  draw();
}

/* ------------------------------------------------------------------ context */
const CONVO = [
  { role: "system", text: "You are a study assistant for a beginner programming course. Answer briefly and ask before giving full solutions." },
  { role: "user", text: "Hi! My name is Priya and I'm learning Python. I prefer short explanations with one example." },
  { role: "assistant", text: "Hi Priya! Happy to help. Ask me anything about Python and I'll keep it short with one example." },
  { role: "user", text: "What's the difference between a list and a tuple?" },
  { role: "assistant", text: "A list can be changed after it's created; a tuple can't. Example: nums = [1, 2] lets you append, but point = (3, 4) doesn't." },
  { role: "user", text: "Why would I ever want something I can't change?" },
  { role: "assistant", text: "Immutability prevents accidental changes and lets tuples be dictionary keys. Coordinates and fixed records are good examples." },
  { role: "user", text: "OK. Can you remind me what my name is and how I like explanations?" },
];

const LONG_DOC = "Reference document (course handbook excerpt): Lists are ordered, mutable sequences created with square brackets. Tuples are ordered, immutable sequences created with parentheses. Because tuples cannot change, they can be used as dictionary keys and are a good fit for fixed records such as coordinates or RGB colours. Lists suit collections that grow or shrink, such as a to-do list. Converting between them is easy with list() and tuple(). Both support indexing, slicing, len() and iteration with a for loop. Choosing between them communicates intent to other readers of your code.";

function context(panel) {
  const msgs = CONVO.map((m) => ({ ...m }));
  panel.innerHTML = `
  <div class="ai-grid">
    <div class="stack">
      <h2>What fits in the context window</h2>
      <p class="muted">A model only sees the tokens in its context window: the system instructions plus as much of the conversation as fits. When the budget runs out, the application has to choose what to drop, and the model can “forget” early details. Edit any message, add a long document, shrink the window, and compare fitting strategies.</p>
      <label class="field"><span>Context window: <strong data-bval></strong> tokens</span><input type="range" min="20" max="400" value="260" data-budget></label>
      <label class="field"><span>Reserved for the reply: <strong data-rval></strong> tokens</span><input type="range" min="0" max="120" value="20" data-reserve></label>
      <label class="checkrow"><input type="checkbox" data-doc><span>Include a long reference document after the system message</span></label>
      <label class="field"><span>When it doesn't fit</span><select data-strategy><option value="drop">Drop the oldest turns first</option><option value="shorten">Shorten the document first, then drop old turns</option></select></label>
      <div class="card-flat small" data-summary aria-live="polite"></div>
    </div>
    <ol class="ctx-list" data-msgs></ol>
  </div>
  <p class="small muted">Token counts use a rough estimate, not a real model's tokenizer. Click a message to edit it.</p>`;
  const draw = () => {
    const budget = Number($("[data-budget]", panel).value);
    const reserve = Number($("[data-reserve]", panel).value);
    $("[data-bval]", panel).textContent = budget;
    $("[data-rval]", panel).textContent = reserve;
    const avail = Math.max(0, budget - reserve);
    const withDoc = $("[data-doc]", panel).checked;
    const strategy = $("[data-strategy]", panel).value;
    let list = msgs.map((m, i) => ({ ...m, src: i }));
    let docNote = "";
    if (withDoc) {
      let docText = LONG_DOC;
      if (strategy === "shorten") {
        const others = list.reduce((sum, m) => sum + approxTokens(m.text), 0);
        const room = avail - others;
        if (approxTokens(docText) > room) {
          const words = docText.split(" ");
          while (words.length > 8 && approxTokens(words.join(" ") + " … [truncated]") > room) words.pop();
          docText = words.length > 8 ? words.join(" ") + " … [truncated]" : "";
          docNote = docText ? "The document was shortened to fit." : "The document was removed entirely: there was no room for it.";
        }
      }
      if (docText) list.splice(1, 0, { role: "document", text: docText, src: "doc" });
    }
    const r = packContext(list, avail, approxTokens);
    $("[data-msgs]", panel).innerHTML = r.items
      .map((m) => `<li class="ctx-msg ${r.kept.has(m.i) ? "in" : "out"} role-${m.role}"><span class="label">${m.src === "doc" ? "document" : m.role} · ${m.tokens} tok ${r.kept.has(m.i) ? "" : "· dropped"}</span>${m.src === "doc" ? `<p>${esc(m.text)}</p>` : `<textarea class="ctx-edit" rows="2" data-edit="${m.src}" aria-label="Edit ${m.role} message">${esc(m.text)}</textarea>`}</li>`)
      .join("");
    const nameIdx = r.items.find((m) => m.src === 1)?.i;
    const nameKept = r.kept.has(nameIdx);
    $("[data-summary]", panel).innerHTML = r.overflow
      ? `<strong>The system instructions alone don't fit.</strong> Nothing can be sent.`
      : `<p><strong>${r.used}</strong> of ${avail} available tokens used · ${r.dropped} message${r.dropped === 1 ? "" : "s"} dropped.</p>${docNote ? `<p>${docNote}</p>` : ""}<p>${nameKept ? "The turn with Priya's name and preferences is still in context, so the model can answer the last question." : "<strong>The turn with Priya's name was dropped.</strong> The model can no longer see it, so it might guess, ask, or invent an answer."}</p>`;
  };
  panel.addEventListener("input", (e) => {
    const ed = e.target.closest("[data-edit]");
    if (ed) {
      msgs[Number(ed.dataset.edit)].text = ed.value;
      const sel = [ed.selectionStart, ed.selectionEnd];
      const key = ed.dataset.edit;
      draw();
      const again = panel.querySelector(`[data-edit="${key}"]`);
      again?.focus();
      again?.setSelectionRange(...sel);
      return;
    }
    draw();
  });
  panel.addEventListener("change", (e) => e.target.matches("[data-doc], [data-strategy]") && draw());
  draw();
}

/* ------------------------------------------------------------------ temperature */
const CANDIDATES = [
  ["tea", 3.1],
  ["coffee", 2.7],
  ["cocoa", 1.5],
  ["water", 1.0],
  ["soup", 0.1],
  ["ink", -1.6],
];

function temperature(panel) {
  let counts = CANDIDATES.map(() => 0);
  panel.innerHTML = `
  <div class="ai-grid">
    <div class="stack">
      <h2>Temperature and sampling</h2>
      <p class="muted">For each next token a model produces scores (logits). Softmax turns them into probabilities; <strong>temperature</strong> divides the scores first. Low temperature sharpens the distribution towards the top choice; high temperature flattens it. <strong>Top-p</strong> keeps only the most likely tokens whose probabilities add up to p.</p>
      <p class="prompt-quote">“After a long day I like to relax with a cup of …”</p>
      <label class="field"><span>Temperature: <strong data-tval></strong></span><input type="range" min="0" max="2" step="0.05" value="1" data-temp></label>
      <label class="field"><span>Top-p: <strong data-pval></strong></span><input type="range" min="0.1" max="1" step="0.05" value="1" data-topp></label>
      <div class="actions"><button class="btn btn-sm" type="button" data-sample1>Sample once</button><button class="btn btn-sm btn-outline" type="button" data-sample50>Sample 50 times</button><button class="btn btn-sm btn-ghost" type="button" data-clear>Clear</button></div>
      <p class="small" data-last aria-live="polite"></p>
    </div>
    <div class="card-flat">
      <p class="label">Probability of each next token</p>
      <div class="bars" data-bars></div>
      <p class="small muted">Bar = probability after temperature and top-p. Number in brackets = how many times it was sampled.</p>
    </div>
  </div>`;
  const probs = () => {
    const t = Number($("[data-temp]", panel).value);
    const p = Number($("[data-topp]", panel).value);
    return topP(softmax(CANDIDATES.map((c) => c[1]), t), p);
  };
  const draw = () => {
    const t = Number($("[data-temp]", panel).value);
    $("[data-tval]", panel).textContent = t === 0 ? "0 (greedy: always the top token)" : t.toFixed(2);
    $("[data-pval]", panel).textContent = Number($("[data-topp]", panel).value).toFixed(2);
    const ps = probs();
    $("[data-bars]", panel).innerHTML = CANDIDATES.map(([w, logit], i) => `<div class="bar-row"><span class="bar-label">${esc(w)} <span class="muted small">(${logit >= 0 ? "+" : ""}${logit})</span></span><span class="bar"><span style="width:${(ps[i] * 100).toFixed(1)}%"></span></span><span class="bar-val">${(ps[i] * 100).toFixed(1)}% <span class="muted">[${counts[i]}]</span></span></div>`).join("");
  };
  const doSample = (n) => {
    const ps = probs();
    let last = 0;
    for (let k = 0; k < n; k++) {
      last = sample(ps, () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296);
      counts[last]++;
    }
    $("[data-last]", panel).textContent = `Last sample: “${CANDIDATES[last][0]}”. Total samples: ${counts.reduce((a, b) => a + b, 0)}.`;
    draw();
  };
  panel.addEventListener("input", () => {
    counts = CANDIDATES.map(() => 0);
    draw();
  });
  $("[data-sample1]", panel).addEventListener("click", () => doSample(1));
  $("[data-sample50]", panel).addEventListener("click", () => doSample(50));
  $("[data-clear]", panel).addEventListener("click", () => {
    counts = CANDIDATES.map(() => 0);
    $("[data-last]", panel).textContent = "";
    draw();
  });
  draw();
}

/* ------------------------------------------------------------------ neural */
function neural(panel) {
  let kind = "circle";
  let data = makeDataset(kind);
  let hidden = 8;
  let net = createNet(hidden);
  let epoch = 0;
  let running = false;
  let raf = 0;
  const lossHistory = [];
  const probes = [];
  panel.innerHTML = `
  <div class="ai-grid">
    <div class="stack">
      <h2>Training versus inference</h2>
      <p class="muted"><strong>Training</strong> repeatedly adjusts the network's weights to reduce its error on labelled examples (gradient descent). <strong>Inference</strong> uses the finished weights to predict, and the weights don't change. This network has 2 inputs, one hidden layer (size adjustable) and 1 output.</p>
      <label class="field"><span>Dataset</span><select data-kind><option value="circle">Circle</option><option value="xor">XOR (four corners)</option><option value="linear">Straight line</option></select></label>
      <label class="field"><span>Learning rate: <strong data-lrv>0.50</strong></span><input type="range" min="0.05" max="4" step="0.05" value="0.5" data-lr></label>
      <label class="field"><span>Hidden neurons</span><select data-hidden><option>2</option><option>4</option><option selected>8</option><option>16</option></select></label>
      <div class="actions"><button class="btn btn-primary btn-sm" type="button" data-train>Train</button><button class="btn btn-sm btn-outline" type="button" data-step>+10 epochs</button><button class="btn btn-sm btn-ghost" type="button" data-reset>Reset weights</button></div>
      <dl class="nn-stats" data-stats aria-live="polite"></dl>
      <svg class="sparkline" viewBox="0 0 200 40" preserveAspectRatio="none" aria-label="Loss over time" role="img"><polyline data-spark fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
      <p class="small muted">Inference: click the plot, or enter coordinates below, to add a test point. The network predicts its class from the current weights. No training happens when you add one.</p>
      <form class="row small" data-probe-form><label class="field"><span>x (−1 left to 1 right)</span><input type="number" min="-1" max="1" step="0.05" value="0" data-px required></label><label class="field"><span>y (−1 top to 1 bottom)</span><input type="number" min="-1" max="1" step="0.05" value="0" data-py required></label><button class="btn btn-sm btn-outline" type="submit">Add test point</button></form>
    </div>
    <div class="nn-canvas-wrap"><canvas width="320" height="320" data-canvas aria-label="Decision regions and training data" role="img"></canvas><ul class="small" data-probes aria-live="polite"></ul></div>
  </div>`;
  const canvas = $("[data-canvas]", panel);
  const ctx = canvas.getContext("2d");
  const toPx = (v) => ((v + 1) / 2) * 320;
  const css = getComputedStyle(document.documentElement);
  const render = () => {
    const img = ctx.createImageData(320, 320);
    const step = 8;
    for (let py = 0; py < 320; py += step)
      for (let px = 0; px < 320; px += step) {
        const { p } = predict(net, (px / 320) * 2 - 1, (py / 320) * 2 - 1);
        const a = [51, 57, 169];
        const b = [251, 99, 62];
        const c = a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
        for (let yy = 0; yy < step; yy++)
          for (let xx = 0; xx < step; xx++) {
            const o = ((py + yy) * 320 + (px + xx)) * 4;
            img.data[o] = c[0];
            img.data[o + 1] = c[1];
            img.data[o + 2] = c[2];
            img.data[o + 3] = 70;
          }
      }
    ctx.clearRect(0, 0, 320, 320);
    ctx.putImageData(img, 0, 0);
    for (const d of data) {
      ctx.beginPath();
      ctx.arc(toPx(d.x), toPx(d.y), 3.5, 0, Math.PI * 2);
      ctx.fillStyle = d.label ? "#3339a9" : "#fb633e";
      ctx.fill();
      ctx.strokeStyle = "#212023";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    for (const pr of probes) {
      ctx.beginPath();
      ctx.rect(toPx(pr.x) - 5, toPx(pr.y) - 5, 10, 10);
      ctx.fillStyle = "#fffdf6";
      ctx.fill();
      ctx.strokeStyle = "#212023";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    const L = loss(net, data);
    $("[data-stats]", panel).innerHTML = `<div><dt>Epochs</dt><dd>${epoch}</dd></div><div><dt>Loss</dt><dd>${L.toFixed(3)}</dd></div><div><dt>Accuracy</dt><dd>${Math.round(accuracy(net, data) * 100)}%</dd></div>`;
    const max = Math.max(0.01, ...lossHistory);
    $("[data-spark]", panel).setAttribute("points", lossHistory.map((l, i) => `${(i / Math.max(1, lossHistory.length - 1)) * 200},${40 - (l / max) * 38}`).join(" "));
    $("[data-probes]", panel).innerHTML = probes.slice(-4).map((pr) => `<li>Point (${pr.x.toFixed(2)}, ${pr.y.toFixed(2)}) → ${(predict(net, pr.x, pr.y).p * 100).toFixed(0)}% blue class</li>`).join("");
  };
  const lr = () => Number($("[data-lr]", panel).value);
  const train = (n) => {
    for (let i = 0; i < n; i++) trainEpoch(net, data, lr());
    epoch += n;
    lossHistory.push(loss(net, data));
    if (lossHistory.length > 200) lossHistory.shift();
    render();
  };
  const loop = () => {
    if (!running) return;
    train(5);
    if (epoch >= 3000) return toggle(false);
    raf = requestAnimationFrame(loop);
  };
  const toggle = (on) => {
    running = on;
    $("[data-train]", panel).textContent = on ? "Pause" : "Train";
    if (on) loop();
    else cancelAnimationFrame(raf);
  };
  $("[data-train]", panel).addEventListener("click", () => toggle(!running));
  $("[data-step]", panel).addEventListener("click", () => train(10));
  $("[data-reset]", panel).addEventListener("click", () => {
    toggle(false);
    net = createNet(hidden, Math.floor(Math.random() * 1e6));
    epoch = 0;
    lossHistory.length = 0;
    render();
  });
  $("[data-kind]", panel).addEventListener("change", (e) => {
    toggle(false);
    kind = e.target.value;
    data = makeDataset(kind);
    net = createNet(hidden);
    epoch = 0;
    lossHistory.length = 0;
    probes.length = 0;
    render();
  });
  $("[data-lr]", panel).addEventListener("input", (e) => ($("[data-lrv]", panel).textContent = Number(e.target.value).toFixed(2)));
  $("[data-hidden]", panel).addEventListener("change", (e) => {
    toggle(false);
    hidden = Number(e.target.value);
    net = createNet(hidden);
    epoch = 0;
    lossHistory.length = 0;
    render();
  });
  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    probes.push({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 });
    render();
  });
  // Audit intro-to-ai-15: a keyboard route for inference, same coordinates as the plot.
  $("[data-probe-form]", panel).addEventListener("submit", (e) => {
    e.preventDefault();
    const clamp = (v) => Math.max(-1, Math.min(1, Number(v) || 0));
    probes.push({ x: clamp($("[data-px]", panel).value), y: clamp($("[data-py]", panel).value) });
    render();
  });
  void css;
  render();
  return () => toggle(false);
}

/* ------------------------------------------------------------------ RAG */
const DOCS = [
  { id: 1, title: "Opening hours", text: "The Northfield Community Library (a fictional library) is open Monday to Friday from 9:00 to 19:00 and Saturday from 10:00 to 16:00. It is closed on Sundays and public holidays." },
  { id: 2, title: "Borrowing limits", text: "Members can borrow up to 8 items at once. Books are loaned for 21 days; films and games for 7 days. Items can be renewed twice online unless another member has reserved them." },
  { id: 3, title: "Late returns", text: "There are no late fees for children's items. Adult items returned late are charged 20 cents per day, up to a maximum of 5 dollars per item." },
  { id: 4, title: "Study rooms", text: "Four study rooms can be booked for up to 2 hours per day. Bookings open 7 days in advance. Rooms have a whiteboard and a screen with HDMI." },
  { id: 5, title: "Membership", text: "Membership is free for anyone who lives, works or studies in Northfield. Bring photo ID and proof of address. Children under 12 need a parent or guardian to sign." },
  { id: 6, title: "Printing and Wi-Fi", text: "Free Wi-Fi is available throughout the building. Printing costs 10 cents per black-and-white page and 50 cents per colour page; pay at the front desk." },
];

function rag(panel) {
  const index = buildIndex(DOCS);
  panel.innerHTML = `
  <div class="ai-grid">
    <div class="stack">
      <h2>Retrieval-augmented generation</h2>
      <p class="muted">A model can't know a fictional library's rules from training. RAG first <strong>retrieves</strong> the most relevant documents, then puts them into the prompt so the answer is <strong>grounded</strong> in sources it can cite. This lab ranks documents with TF-IDF and cosine similarity; production systems often use embeddings instead, but the pipeline is the same.</p>
      <label class="field"><span>Question</span><input data-q value="How long can I keep a film, and what if I return it late?" /></label>
      <label class="field"><span>Documents to retrieve (k): <strong data-kval>2</strong></span><input type="range" min="1" max="4" value="2" data-k></label>
      <div class="card-flat"><p class="label">Retrieved</p><ol class="rag-hits" data-hits></ol></div>
    </div>
    <div class="card-flat"><p class="label">Prompt that would be sent to a model</p><pre class="console prompt-preview" data-prompt></pre><p class="small muted">No model runs here. Notice that the answer depends entirely on what was retrieved: if the right document isn't in the top k, a grounded model should say it doesn't know.</p></div>
  </div>`;
  const draw = () => {
    const q = $("[data-q]", panel).value;
    const k = Number($("[data-k]", panel).value);
    $("[data-kval]", panel).textContent = k;
    const hits = retrieve(index, q, k);
    $("[data-hits]", panel).innerHTML = hits.map((h) => `<li><strong>[${h.doc.id}] ${esc(h.doc.title)}</strong> <span class="muted small">score ${h.score.toFixed(2)}${h.matched.length ? ` · matched: ${h.matched.map(esc).join(", ")}` : " · no matching terms"}</span><p class="small">${esc(h.doc.text)}</p></li>`).join("");
    const sources = hits.filter((h) => h.score > 0);
    $("[data-prompt]", panel).textContent = `Answer the question using ONLY the sources below. Cite sources like [2]. If the sources don't contain the answer, say you don't know.\n\nSources:\n${sources.map((h) => `[${h.doc.id}] ${h.doc.title}: ${h.doc.text}`).join("\n") || "(none retrieved)"}\n\nQuestion: ${q}`;
  };
  panel.addEventListener("input", draw);
  draw();
}
