const starters = [
  { icon: "🤖", text: "People who use AI to write are slowly losing the ability to think." },
  { icon: "💻", text: "Product managers who can't code shouldn't work on AI products." },
  { icon: "🏠", text: "Remote workers are less committed to their jobs. That's just reality." },
  { icon: "🎬", text: "Watching movies at 2x speed means you don't actually like movies." },
  { icon: "📱", text: "Leaving someone on read is rude, no matter how busy you are." },
  { icon: "⏰", text: "Adults who stay up late simply lack self-control." }
];

const personas = [
  { name: "@office_survivor", avatar: "OS", cls: "avatar-blue", intro: "That sounds confident, but you're treating your preference like a universal rule." },
  { name: "@actually_mina", avatar: "AM", cls: "avatar-pink", intro: "I kind of agree with the post. People always invent exceptions for themselves." },
  { name: "@receiptsplease", avatar: "RP", cls: "avatar-green", intro: "What evidence would change your mind here? Genuinely asking." }
];

const counterReplies = {
  chill: [
    "That's fair, but how would you account for people who have the opposite experience?",
    "I see your point. I still think the original claim describes a real pattern, though.",
    "Could you give a concrete example? That might make your position clearer."
  ],
  spicy: [
    "You're giving an exception, not disproving the point. Why should that change anyone's mind?",
    "That sounds reasonable until you notice you're avoiding the main claim.",
    "Okay, but where exactly is the line? Your reply leaves that conveniently vague."
  ],
  chaos: [
    "A lot of words just to say 'my case is different.' The internet remains unconvinced.",
    "You dodged the actual point with impressive confidence. Want to try that again?",
    "The reply has attitude, sure. Now add the part where the argument happens."
  ]
};

const phraseBank = [
  "That’s not what I’m arguing.",
  "That overlooks an important distinction.",
  "I see your point, but that doesn’t necessarily mean…",
  "That sounds convincing until you consider…",
  "A better way to frame this is…"
];

const state = { heat: "spicy", take: starters[0].text, round: 1, replies: [], lastScores: { clarity: 0, natural: 0, control: 0 } };
let uploadedImages = [];

const $ = (id) => document.getElementById(id);
const setupView = $("setupView");
const arenaView = $("arenaView");
const resultView = $("resultView");
const dramaInput = $("dramaInput");
const comments = $("comments");

function renderStarters() {
  $("starterGrid").innerHTML = starters.map((item, index) => `
    <button class="starter-card" data-index="${index}" type="button">
      <span>${item.icon}</span><p>${item.text}</p>
    </button>`).join("");
  document.querySelectorAll(".starter-card").forEach(card => card.addEventListener("click", () => {
    dramaInput.value = starters[Number(card.dataset.index)].text;
    updateCharCount();
    dramaInput.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));
}

function updateCharCount() { $("charCount").textContent = `${dramaInput.value.length} / 4000`; }

function setImportStatus(message, type = "working") {
  const box = $("importStatus");
  box.className = `import-status ${type}`;
  box.innerHTML = `${type === "working" ? '<i></i>' : ''}<span>${escapeHtml(message)}</span>`;
}

function clearImportStatus() { $("importStatus").classList.add("hidden"); }

function extractShareText(raw) {
  return raw
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/复制后打开小红书[^\n]*/g, " ")
    .replace(/[\u200b-\u200d\ufeff]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function argumentFromText(text) {
  const cleaned = text.replace(/[#@][^\s#@]+/g, " ").replace(/\s+/g, " ").trim();
  const sentences = cleaned.split(/(?<=[。！？!?])/).map(s => s.trim()).filter(s => s.length > 8);
  const trigger = sentences.find(s => /应该|不该|必须|根本|就是|都|从来|永远|凭什么|谁懂|建议|没必要|离谱|普通人|年轻人|女生|男生|职场|工作|恋爱|结婚|消费/.test(s));
  return (trigger || sentences[0] || cleaned).slice(0, 500);
}

function showImportResult(title, text) {
  const compact = text.replace(/\s+/g, " ").trim();
  $("importTitle").textContent = title;
  $("importExcerpt").textContent = compact.slice(0, 260) + (compact.length > 260 ? "…" : "");
  $("argumentInput").value = argumentFromText(compact);
  $("importResult").classList.remove("hidden");
  clearImportStatus();
}

function isXhsUrl(value) { return /(?:xiaohongshu\.com|xhslink\.com)/i.test(value); }

async function readXhsLink() {
  const raw = dramaInput.value.trim();
  if (!raw) {
    setImportStatus("Paste a Xiaohongshu link or copied share text first.", "error");
    dramaInput.focus();
    return;
  }
  if (!isXhsUrl(raw)) {
    showImportResult("Text ready", raw);
    return;
  }
  setImportStatus("Trying to read the public post…");
  const shareText = extractShareText(raw);
  if (shareText.length > 12) {
    await new Promise(resolve => setTimeout(resolve, 500));
    showImportResult("Share text found", shareText);
    return;
  }

  const pastedUrl = (raw.match(/https?:\/\/[^\s]+/i) || [raw])[0];
  let url = pastedUrl;
  try {
    const parsed = new URL(pastedUrl);
    url = `${parsed.origin}${parsed.pathname}`;
  } catch (_) {}
  try {
    const readerUrl = `https://r.jina.ai/http://${url.replace(/^https?:\/\//, "")}`;
    const response = await Promise.race([
      fetch(readerUrl, { headers: { Accept: "text/plain" } }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 9000))
    ]);
    if (!response.ok) throw new Error("blocked");
    const text = await response.text();
    const useful = text.replace(/^Title:.*$/m, "").replace(/^URL Source:.*$/m, "").replace(/^Markdown Content:.*$/m, "").trim();
    if (useful.length < 20) throw new Error("empty");
    showImportResult("Public post content found", useful);
  } catch (_) {
    setImportStatus("Xiaohongshu blocked link-only reading. Paste the copied share text, or switch to Screenshots—no need to crop them.", "error");
  }
}

function switchSource(source) {
  document.querySelectorAll(".source-tab").forEach(tab => {
    const active = tab.dataset.source === source;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  $("linkPanel").classList.toggle("hidden", source !== "link");
  $("imagePanel").classList.toggle("hidden", source !== "image");
  clearImportStatus();
}

function addImages(files) {
  const incoming = [...files].filter(file => file.type.startsWith("image/"));
  uploadedImages = [...uploadedImages, ...incoming].slice(0, 12);
  renderImageQueue();
}

function renderImageQueue() {
  const queue = $("imageQueue");
  queue.innerHTML = uploadedImages.map((file, index) => `
    <div class="image-chip">
      <img src="${URL.createObjectURL(file)}" alt="Screenshot ${index + 1}" />
      <span>${index + 1}</span>
      <button type="button" data-remove-image="${index}" aria-label="Remove screenshot ${index + 1}">×</button>
    </div>`).join("");
  $("scanImagesBtn").disabled = uploadedImages.length === 0;
  $("scanHint").textContent = uploadedImages.length ? `${uploadedImages.length} image${uploadedImages.length > 1 ? "s" : ""} · processed locally` : "Images stay in this browser";
  queue.querySelectorAll("[data-remove-image]").forEach(button => button.addEventListener("click", () => {
    uploadedImages.splice(Number(button.dataset.removeImage), 1);
    renderImageQueue();
  }));
}

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    script.onload = () => resolve(window.Tesseract);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function scanImages() {
  if (!uploadedImages.length) return;
  $("scanImagesBtn").disabled = true;
  setImportStatus("Loading the on-device text reader…");
  try {
    const Tesseract = await loadTesseract();
    const chunks = [];
    for (let i = 0; i < uploadedImages.length; i += 1) {
      setImportStatus(`Reading screenshot ${i + 1} of ${uploadedImages.length}…`);
      const result = await Tesseract.recognize(uploadedImages[i], "chi_sim+eng", {
        logger: progress => {
          if (progress.status === "recognizing text") {
            setImportStatus(`Reading screenshot ${i + 1} of ${uploadedImages.length} · ${Math.round(progress.progress * 100)}%`);
          }
        }
      });
      chunks.push(result.data.text);
    }
    const text = chunks.join("\n").replace(/\n{3,}/g, "\n\n").trim();
    if (!text) throw new Error("No text found");
    showImportResult(`${uploadedImages.length} screenshot${uploadedImages.length > 1 ? "s" : ""} read`, text);
  } catch (_) {
    setImportStatus("I couldn't read these images. Try clearer screenshots, or copy the post text into the Link or text tab.", "error");
  } finally {
    $("scanImagesBtn").disabled = uploadedImages.length === 0;
  }
}

function normalizeTake(raw) {
  const clean = raw.trim();
  if (!clean) return starters[Math.floor(Math.random() * starters.length)].text;
  const lower = clean.toLowerCase();
  if (/产品|product manager|pm|code|编程/.test(lower)) return starters[1].text;
  if (/ai|人工智能|chatgpt|codex/.test(lower)) return starters[0].text;
  if (/remote|work from home|居家|远程/.test(lower)) return starters[2].text;
  if (/movie|电影|倍速|netflix/.test(lower)) return starters[3].text;
  if (/reply|message|已读|回复/.test(lower)) return starters[4].text;
  if (/sleep|late|熬夜|早起/.test(lower)) return starters[5].text;
  return clean;
}

function commentTemplate(persona, text, own = false) {
  return `<article class="comment ${own ? "own" : ""}">
    <div class="avatar ${own ? "avatar-you" : persona.cls}">${own ? "YOU" : persona.avatar}</div>
    <div class="comment-body">
      <div class="comment-head"><b>${own ? "@you" : persona.name}</b><time>now</time></div>
      <p>${escapeHtml(text)}</p>
      <div class="comment-actions"><span>♡ ${own ? "" : Math.floor(Math.random()*50+4)}</span><span>Reply</span><span>•••</span></div>
    </div>
  </article>`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function startArena() {
  const importedArgument = $("argumentInput").value.trim();
  state.take = normalizeTake(importedArgument || dramaInput.value);
  state.round = 1;
  state.replies = [];
  state.lastScores = { clarity: 0, natural: 0, control: 0 };
  $("arenaTake").textContent = state.take;
  comments.innerHTML = personas.slice(0, 2).map(p => commentTemplate(p, p.intro)).join("");
  $("roundCounter").textContent = "Round 1 of 3";
  $("replyInput").value = "";
  updateScores(null);
  $("coachTip").querySelector("p").textContent = "Write your first reply in English. Aim for one clear point—not a perfect sentence.";
  setupView.classList.add("hidden");
  resultView.classList.add("hidden");
  arenaView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => $("replyInput").focus(), 350);
}

function scoreReply(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const connectors = (text.match(/\b(but|because|however|although|while|instead|actually|point|mean|consider|example)\b/gi) || []).length;
  const insults = (text.match(/\b(stupid|idiot|dumb|shut up|moron|loser)\b/gi) || []).length;
  const clarity = Math.min(96, 52 + Math.min(words.length, 28) + connectors * 5);
  const natural = Math.min(94, 56 + Math.min(words.length, 18) + (/[.!?]$/.test(text.trim()) ? 5 : 0));
  const control = Math.max(25, Math.min(98, 88 - insults * 28 + (/(fair|see your point|understand|agree)/i.test(text) ? 7 : 0)));
  return { clarity, natural, control, words: words.length, connectors, insults };
}

function coaching(scores, text) {
  if (scores.insults) return "Personal attacks weaken your position. Attack the claim, then give one reason or example.";
  if (scores.words < 6) return "Your stance is clear, but it needs a reason. Try adding “because” and one concrete example.";
  if (!scores.connectors) return "Good energy. Add a connector like “but,” “however,” or “that doesn’t necessarily mean” to sharpen the logic.";
  if (/obviously|everyone knows|clearly/i.test(text)) return "Your point lands, but “obviously” can sound dismissive. State the missing distinction instead.";
  return "Clear pushback. Next round, acknowledge one part of their point before making your distinction—it will sound more natural and persuasive.";
}

function updateScores(scores) {
  $("clarityScore").textContent = scores ? scores.clarity : "—";
  $("naturalScore").textContent = scores ? scores.natural : "—";
  $("heatScore").textContent = scores ? scores.control : "—";
}

function submitReply(event) {
  event.preventDefault();
  const input = $("replyInput");
  const text = input.value.trim();
  if (!text) return;
  const scores = scoreReply(text);
  state.replies.push(text);
  state.lastScores = scores;
  comments.insertAdjacentHTML("beforeend", commentTemplate({}, text, true));
  updateScores(scores);
  $("coachTip").querySelector("p").textContent = coaching(scores, text);
  input.value = "";
  comments.scrollTop = comments.scrollHeight;

  if (state.round >= 3) {
    setTimeout(showResult, 900);
    return;
  }

  input.disabled = true;
  setTimeout(() => {
    const persona = personas[(state.round + 1) % personas.length];
    const response = counterReplies[state.heat][state.round - 1];
    comments.insertAdjacentHTML("beforeend", commentTemplate(persona, response));
    comments.scrollTop = comments.scrollHeight;
    state.round += 1;
    $("roundCounter").textContent = `Round ${state.round} of 3`;
    $("missionText").textContent = state.round === 2 ? "Answer the pushback with one concrete distinction." : "Stay calm and close with your strongest point.";
    input.disabled = false;
    input.focus();
  }, 650);
}

function showResult() {
  arenaView.classList.add("hidden");
  resultView.classList.remove("hidden");
  const s = state.lastScores;
  $("finalClarity").textContent = s.clarity;
  $("finalNatural").textContent = s.natural;
  $("finalControl").textContent = s.control;
  $("earnedPhrase").textContent = `“${phraseBank[Math.min(state.replies.length, phraseBank.length - 1)]}”`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToSetup() {
  arenaView.classList.add("hidden");
  resultView.classList.add("hidden");
  setupView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

renderStarters();
dramaInput.addEventListener("input", updateCharCount);
document.querySelectorAll(".source-tab").forEach(tab => tab.addEventListener("click", () => switchSource(tab.dataset.source)));
$("readLinkBtn").addEventListener("click", readXhsLink);
$("imageInput").addEventListener("change", event => addImages(event.target.files));
$("dropZone").addEventListener("dragover", event => { event.preventDefault(); $("dropZone").classList.add("dragging"); });
$("dropZone").addEventListener("dragleave", () => $("dropZone").classList.remove("dragging"));
$("dropZone").addEventListener("drop", event => { event.preventDefault(); $("dropZone").classList.remove("dragging"); addImages(event.dataTransfer.files); });
$("scanImagesBtn").addEventListener("click", scanImages);
$("clearImportBtn").addEventListener("click", () => {
  $("importResult").classList.add("hidden");
  $("argumentInput").value = "";
});
$("surpriseBtn").addEventListener("click", () => {
  dramaInput.value = starters[Math.floor(Math.random() * starters.length)].text;
  updateCharCount();
});
document.querySelectorAll(".heat-option").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".heat-option").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  state.heat = button.dataset.heat;
}));
$("enterArenaBtn").addEventListener("click", startArena);
$("replyForm").addEventListener("submit", submitReply);
$("phraseBtn").addEventListener("click", () => {
  const input = $("replyInput");
  const phrase = phraseBank[(state.round - 1) % phraseBank.length];
  input.value = input.value ? `${input.value} ${phrase}` : phrase;
  input.focus();
});
$("exitBtn").addEventListener("click", backToSetup);
$("resetBtn").addEventListener("click", startArena);
$("playAgainBtn").addEventListener("click", backToSetup);
