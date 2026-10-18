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

function updateCharCount() { $("charCount").textContent = `${dramaInput.value.length} / 280`; }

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
  state.take = normalizeTake(dramaInput.value);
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
