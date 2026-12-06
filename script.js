/* =========================================================
   AI-Enhanced English Teaching Toolkit — interactivity
   ========================================================= */

/* =========================================================
   ✏️  CONFIGURACIÓN — EDITA SOLO ESTA PARTE
   Pega tus enlaces entre las comillas "". Si dejas un campo
   vacío, la página muestra un mensaje de "pronto".
   ========================================================= */
const TOOLKIT_CONFIG = {
  // Habilidad que trabajaste en la Fase 2 (en inglés), por ejemplo: "speaking", "reading", "writing" o "listening"
  phase2Skill: "speaking and pronunciation",
  // Enlace a tu producto de la Fase 2 (Canva, Genially, Drive, YouTube, etc.)
  phase2Url: "https://docs.google.com/presentation/d/1HhxCZK-Fs-KB-4HyfnWJn3QLFJT2nd7t/edit?usp=sharing&ouid=114051411642810783307&rtpof=true&sd=true",
  // Video de la presentación experta de la Fase 2
  phase2VideoUrl: "https://drive.google.com/drive/folders/1aWBMo1E1wtldyPKSVWmxIyn1o38nJ41l?usp=sharing",
  // Kit de diseño instruccional de la Fase 2 (plan de clase y materiales)
  phase2KitUrl: "https://drive.google.com/file/d/1-kiBFsbeJvAf0nKKYQNMZzI6IKdnku3h/view?usp=sharing",
  // El video de la Fase 4 ya está dentro de la página (assets/phase4-teaching-demo.mp4).
  // Solo si algún día lo subes a YouTube o Drive, pega aquí el enlace y la página usará ese en su lugar.
  phase4VideoUrl: ""
};
/* ========================================================= */


/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function copyText(text, btn) {
  const done = () => { const old = btn.textContent; btn.textContent = "Copied ✔"; setTimeout(() => (btn.textContent = old), 1600); };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallback());
  } else fallback();
  function fallback() {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
    ta.remove();
  }
}

/* ---------- Config-driven links ---------- */
(function applyConfig() {
  const c = TOOLKIT_CONFIG;
  if (c.phase2Skill.trim()) $("#phase2-skill").textContent = c.phase2Skill.trim();
  if (c.phase2Url.trim()) { $("#phase2-link").href = c.phase2Url.trim(); }
  else { $("#phase2-link").hidden = true; $("#phase2-missing").hidden = false; }
  [["phase2VideoUrl", "#phase2-video"], ["phase2KitUrl", "#phase2-kit"]].forEach(([k, sel]) => {
    const v = (c[k] || "").trim(); const a = $(sel);
    if (v) { a.href = v; a.hidden = false; }
  });


  const url = c.phase4VideoUrl.trim();
  if (url) {
    const embed = toEmbed(url);
    const box = $("#video-box");
    if (embed) {
      box.innerHTML = `<iframe src="${esc(embed)}" title="Teaching demonstration video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      box.insertAdjacentHTML("afterend", `<p class="video-cap"><a href="${esc(url)}" target="_blank" rel="noopener">Watch the video in a new tab</a></p>`);
    }
  }
})();

function toEmbed(url) {
  let m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}`;
  m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return null;
}

/* =========================================================
   AVATARS — simple SVG illustrations (AI-generated visual supports)
   ========================================================= */
let avatarId = 0;
function avatar(o) {
  const id = `av${++avatarId}`;
  const ink = "#1d2a44";
  let back = "", hairFront = "", extra = "";
  switch (o.style) {
    case "long":
      back = `<path d="M23 48 Q22 17 50 17 Q78 17 77 48 L79 84 Q50 92 21 84 Z" fill="${o.hair}"/>`;
      hairFront = `<path d="M28 46 Q27 21 50 21 Q73 21 72 46 Q64 30 46 32 Q36 34 28 46 Z" fill="${o.hair}"/>`;
      break;
    case "bun":
      back = `<circle cx="50" cy="17" r="11" fill="${o.hair}"/>`;
      hairFront = `<path d="M28 46 Q27 21 50 21 Q73 21 72 46 Q68 31 50 30 Q32 31 28 46 Z" fill="${o.hair}"/>`;
      break;
    case "curly":
      hairFront = [[30, 36, 9], [37, 27, 9], [48, 23, 10], [59, 25, 9], [68, 33, 9], [72, 42, 7], [28, 44, 7]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.hair}"/>`).join("");
      break;
    default: /* short */
      hairFront = `<path d="M28 45 Q27 20 50 20 Q73 20 72 45 Q67 33 52 32 Q36 32 28 45 Z" fill="${o.hair}"/>`;
  }
  if (o.glasses) extra += `<g fill="none" stroke="${ink}" stroke-width="2"><circle cx="42" cy="49" r="6"/><circle cx="58" cy="49" r="6"/><path d="M48 49 H52"/></g>`;
  if (o.earrings) extra += `<circle cx="28.5" cy="56" r="2.2" fill="#f2b33d"/><circle cx="71.5" cy="56" r="2.2" fill="#f2b33d"/>`;
  if (o.cap) extra += `<path d="M27 40 Q28 18 50 18 Q72 18 73 40 Z" fill="${o.cap}"/><path d="M50 38 Q70 36 84 42 Q70 44 50 42 Z" fill="${o.cap}"/>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(o.label || "Avatar")}">
    <defs><clipPath id="${id}"><circle cx="50" cy="50" r="49"/></clipPath></defs>
    <g clip-path="url(#${id})">
      <rect width="100" height="100" fill="${o.bg}"/>
      ${back}
      <path d="M16 102 Q18 75 50 73 Q82 75 84 102 Z" fill="${o.shirt}"/>
      <rect x="44" y="62" width="12" height="13" rx="4" fill="${o.skin}"/>
      <circle cx="50" cy="48" r="22" fill="${o.skin}"/>
      ${hairFront}
      <circle cx="42" cy="49" r="2.4" fill="${ink}"/><circle cx="58" cy="49" r="2.4" fill="${ink}"/>
      <circle cx="37" cy="56" r="3.5" fill="#e8553d" opacity=".22"/><circle cx="63" cy="56" r="3.5" fill="#e8553d" opacity=".22"/>
      <path d="M43 57 Q50 63 57 57" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
      ${extra}
    </g></svg>`;
}

const PEOPLE = {
  laura:     { label: "Laura",     bg: "#dfeaf8", skin: "#c98d63", hair: "#3a2416", style: "long",  shirt: "#e8553d", earrings: true },
  mateo:     { label: "Mateo",     bg: "#fde3dc", skin: "#a86b45", hair: "#161616", style: "short", shirt: "#4f8a66" },
  valentina: { label: "Valentina", bg: "#fdf0d2", skin: "#e0ac82", hair: "#5a3a22", style: "bun",   shirt: "#f2b33d", earrings: true },
  samuel:    { label: "Samuel",    bg: "#dcefe2", skin: "#7a4a2e", hair: "#1b1b1b", style: "curly", shirt: "#3d7cc9" },
  isabella:  { label: "Isabella",  bg: "#ece3f7", skin: "#f1c7a3", hair: "#a0522d", style: "long",  shirt: "#8e6bbf", glasses: true },
  andres:    { label: "Andrés",    bg: "#dfeaf8", skin: "#c48a5c", hair: "#3b2a1e", style: "short", shirt: "#e8553d", cap: "#1d2a44" }
};

/* =========================================================
   DIALOGUE + TEXT-TO-SPEECH
   ========================================================= */
const DIALOGUE = [
  ["laura", "Hi! Are you new here?"],
  ["mateo", "Yes, I am. Today is my first day. My name's Mateo."],
  ["laura", "Nice to meet you, Mateo. I'm Laura. How old are you?"],
  ["mateo", "I'm fourteen. And you?"],
  ["laura", "I'm fifteen. Where are you from?"],
  ["mateo", "I'm from Ibagué, but now I live in El Espinal with my mom and my little sister."],
  ["laura", "Cool! What time do you get up?"],
  ["mateo", "I get up at five thirty. The school bus comes at six fifteen."],
  ["laura", "Wow, that's early! What do you like doing in your free time?"],
  ["mateo", "I love playing football and I like drawing comics. What about you?"],
  ["laura", "I like listening to music and riding my bike. I don't like playing video games."],
  ["mateo", "Really? I play video games on Saturdays! What's your favourite subject?"],
  ["laura", "English, of course! And yours?"],
  ["mateo", "Science. Hey, do you want to play football at break time?"],
  ["laura", "Sure! Let's go."]
];

(function renderDialogue() {
  $("#dialogue").innerHTML = DIALOGUE.map(([who, text], i) => `
    <div class="line ${who === "mateo" ? "line--right" : ""}" data-i="${i}">
      <div class="line__avatar">${avatar(PEOPLE[who])}</div>
      <button class="line__bubble" type="button" data-i="${i}"><b>${PEOPLE[who].label}</b>${esc(text)}</button>
    </div>`).join("");
})();

const tts = {
  ok: "speechSynthesis" in window,
  voices: [], female: null, male: null, playing: false
};
function loadVoices() {
  if (!tts.ok) return;
  tts.voices = speechSynthesis.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang));
  const fem = /(female|samantha|zira|karen|serena|susan|victoria|aria|jenny|libby|sonia|moira|tessa|google us english)/i;
  const mal = /(male|daniel|david|alex|george|guy|ryan|mark|fred|thomas|google uk english male)/i;
  tts.female = tts.voices.find(v => fem.test(v.name) && !/\bmale\b/i.test(v.name.replace(/female/i, ""))) || tts.voices[0] || null;
  tts.male = tts.voices.find(v => mal.test(v.name) && v !== tts.female) || tts.voices.find(v => v !== tts.female) || tts.female;
}
if (tts.ok) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
} else {
  $("#tts-status").textContent = "Audio is not available in this browser. The teacher can read the dialogue aloud.";
  $("#play-all").disabled = true;
}

function highlight(i) {
  $$("#dialogue .line").forEach(el => el.classList.toggle("is-speaking", +el.dataset.i === i));
}
function speakLine(i, onEnd) {
  const [who, text] = DIALOGUE[i];
  const u = new SpeechSynthesisUtterance(text);
  const isLaura = who === "laura";
  const v = isLaura ? tts.female : tts.male;
  if (v) u.voice = v;
  u.lang = v ? v.lang : "en-US";
  u.rate = $("#slow-speed").checked ? 0.78 : 1;
  u.pitch = (tts.female === tts.male) ? (isLaura ? 1.25 : 0.85) : 1;
  u.onstart = () => highlight(i);
  u.onend = () => { highlight(-1); onEnd && onEnd(); };
  u.onerror = () => { highlight(-1); tts.playing = false; };
  speechSynthesis.speak(u);
}
function playFrom(i) {
  if (!tts.playing || i >= DIALOGUE.length) { tts.playing = false; return; }
  speakLine(i, () => setTimeout(() => playFrom(i + 1), 250));
}
$("#play-all").addEventListener("click", () => {
  if (!tts.ok) return;
  speechSynthesis.cancel(); tts.playing = true; playFrom(0);
});
$("#stop-audio").addEventListener("click", () => {
  if (!tts.ok) return;
  tts.playing = false; speechSynthesis.cancel(); highlight(-1);
});
$("#dialogue").addEventListener("click", e => {
  const b = e.target.closest(".line__bubble");
  if (!b || !tts.ok) return;
  tts.playing = false; speechSynthesis.cancel(); speakLine(+b.dataset.i);
});

/* =========================================================
   QUIZ
   ========================================================= */
const QUIZ = [
  { q: "1. Mateo is fifteen years old.", opts: ["True", "False"], a: 1, why: "Mateo is fourteen. Laura is fifteen." },
  { q: "2. Mateo lives with his mom and his sister.", opts: ["True", "False"], a: 0, why: "He lives in El Espinal with his mom and his little sister." },
  { q: "3. Laura loves playing video games.", opts: ["True", "False"], a: 1, why: "Laura says: \"I don't like playing video games.\"" },
  { q: "4. Mateo's favourite subject is Science.", opts: ["True", "False"], a: 0, why: "Laura's favourite subject is English, and Mateo's is Science." },
  { q: "5. Where is Mateo from?", opts: ["El Espinal", "Ibagué", "Bogotá"], a: 1, why: "He is from Ibagué, but now he lives in El Espinal." },
  { q: "6. What time does Mateo get up?", opts: ["5:30", "6:15", "6:30"], a: 0, why: "He gets up at 5:30. The bus comes at 6:15." },
  { q: "7. What does Mateo like doing?", opts: ["riding his bike", "listening to music", "drawing comics"], a: 2, why: "He loves playing football and likes drawing comics." },
  { q: "8. What do they decide to do at break time?", opts: ["play football", "play video games", "study English"], a: 0, why: "Mateo invites Laura to play football, and she says \"Sure!\"" }
];

(function renderQuiz() {
  $("#quiz").innerHTML = QUIZ.map((item, i) => `
    <fieldset class="q" data-i="${i}">
      <legend>${esc(item.q)}</legend>
      <div class="q__opts">
        ${item.opts.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}
      </div>
      <p class="q__fb" aria-live="polite"></p>
    </fieldset>`).join("");
})();

$("#check-quiz").addEventListener("click", () => {
  let score = 0, answered = 0;
  $$("#quiz .q").forEach(fs => {
    const i = +fs.dataset.i, item = QUIZ[i];
    const sel = $("input:checked", fs);
    const fb = $(".q__fb", fs);
    fs.classList.remove("is-right", "is-wrong");
    if (!sel) { fb.textContent = "Choose an answer."; return; }
    answered++;
    if (+sel.value === item.a) { score++; fs.classList.add("is-right"); fb.textContent = "Correct! " + item.why; }
    else { fs.classList.add("is-wrong"); fb.textContent = "Not quite. " + item.why; }
  });
  const msg = score === QUIZ.length ? "Excellent work!" : score >= 6 ? "Very good!" : "Listen to the dialogue again and try once more.";
  $("#quiz-score").textContent = `Score: ${score} / ${QUIZ.length}${answered < QUIZ.length ? ` (${QUIZ.length - answered} unanswered)` : ""} · ${msg}`;
});
$("#reset-quiz").addEventListener("click", () => {
  $("#quiz").reset();
  $$("#quiz .q").forEach(fs => { fs.classList.remove("is-right", "is-wrong"); $(".q__fb", fs).textContent = ""; });
  $("#quiz-score").textContent = "";
});

/* =========================================================
   ROLE-PLAY PROFILE CARDS
   ========================================================= */
const PROFILES = [
  { key: "valentina", name: "Valentina Rojas", age: "15", from: "Neiva", lives: "her grandparents and two cousins", up: "5:45", subject: "Art", likes: "dancing and taking photos", dislikes: "running" },
  { key: "samuel", name: "Samuel Ortiz", age: "14", from: "Girardot", lives: "his mom, his dad and his older brother", up: "5:20", subject: "Maths", likes: "playing basketball and cooking", dislikes: "reading" },
  { key: "isabella", name: "Isabella Cárdenas", age: "14", from: "Bogotá", lives: "her dad and her dog, Toby", up: "6:00", subject: "English", likes: "singing and watching series", dislikes: "swimming" },
  { key: "andres", name: "Andrés Lozano", age: "15", from: "Melgar", lives: "his mom and three sisters", up: "5:30", subject: "Physical Education", likes: "fishing and playing the guitar", dislikes: "dancing" }
];

(function renderProfiles() {
  $("#profiles").innerHTML = PROFILES.map((p, i) => `
    <div class="flip" role="button" tabindex="0" aria-pressed="false" aria-label="Profile card ${i + 1}. Click to turn over.">
      <div class="flip__inner">
        <div class="flip__face flip__front">
          <div>${avatar(PEOPLE[p.key])}<p>Card ${i + 1}</p><p class="muted small">Click to turn over</p></div>
        </div>
        <div class="flip__face flip__back">
          <h4>${avatar(PEOPLE[p.key])} ${esc(p.name)}</h4>
          <dl>
            <dt>Age</dt><dd>${p.age}</dd>
            <dt>From</dt><dd>${esc(p.from)}</dd>
            <dt>Lives with</dt><dd>${esc(p.lives)}</dd>
            <dt>Gets up at</dt><dd>${p.up}</dd>
            <dt>Favourite subject</dt><dd>${esc(p.subject)}</dd>
            <dt>Likes</dt><dd>${esc(p.likes)}</dd>
            <dt>Doesn't like</dt><dd>${esc(p.dislikes)}</dd>
          </dl>
        </div>
      </div>
    </div>`).join("");
  $$("#profiles .flip").forEach(card => {
    const turn = () => card.setAttribute("aria-pressed", String(card.classList.toggle("is-flipped")));
    card.addEventListener("click", turn);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(); } });
  });
})();

/* =========================================================
   SELF-ASSESSMENT
   ========================================================= */
const CAN_DO = [
  "I can ask and answer questions about name, age and hometown.",
  "I can talk about my daily routine with times.",
  "I can say what I like and don't like doing (verb + -ing).",
  "I can have a short conversation with a classmate.",
  "I can write about another person using he / she + -s."
];
const LEVELS = ["Not yet", "Almost", "Yes, I can!"];
const selfState = new Array(CAN_DO.length).fill(null);

(function renderSelf() {
  $("#self").innerHTML = CAN_DO.map((t, i) => `
    <div class="can" data-i="${i}">
      <p style="margin:0">${esc(t)}</p>
      <div class="can__opts" role="group" aria-label="${esc(t)}">
        ${LEVELS.map((l, v) => `<button type="button" data-v="${v}" aria-pressed="false">${l}</button>`).join("")}
      </div>
    </div>`).join("");
  $("#self").addEventListener("click", e => {
    const b = e.target.closest("button[data-v]"); if (!b) return;
    const row = b.closest(".can"), i = +row.dataset.i;
    selfState[i] = +b.dataset.v;
    $$("button", row).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    updateSelf();
  });
})();
function updateSelf() {
  const done = selfState.filter(v => v !== null).length;
  const yes = selfState.filter(v => v === 2).length;
  const toPractise = CAN_DO.filter((_, i) => selfState[i] === 0 || selfState[i] === 1).length;
  let msg = `You answered ${done} of ${CAN_DO.length}. "Yes, I can!": ${yes}.`;
  if (done === CAN_DO.length) msg += toPractise ? ` Keep practising ${toPractise} point(s) with a classmate or with the language box.` : " Great job! You are ready for the \"This is me!\" presentation.";
  $("#self-summary").textContent = msg;
}

/* =========================================================
   PROMPTS
   ========================================================= */
const PROMPTS = [
  ["Prompt 1 · Model dialogue", "Write a short dialogue of about 15 lines between two Colombian teenagers, Mateo (a new student from Ibagué) and Laura, on Mateo's first day at a public school in El Espinal, Tolima. They talk about their names, age, where they are from, who they live with, what time they get up, their hobbies and their favourite subject. Level: CEFR A2. Use the present simple and like / love / don't like + verb-ing. Short sentences (maximum 12 words), friendly informal style, no idioms."],
  ["Prompt 2 · Comprehension questions", "Using the dialogue above, create 4 true/false statements, 4 multiple-choice questions with 3 options each and 2 open personal questions for A2 learners. Focus on the main information, not on small details. Include an answer key."],
  ["Prompt 3 · Visual supports", "Draw four simple and friendly teenage avatars as SVG code for student profile cards. Flat colours, diverse appearances, no text and no brand logos inside the images, suitable for a school website."],
  ["Prompt 4 · Role-play profile cards", "Create four role-play profile cards for an A2 information-gap activity. Each card describes a new student: name, age, hometown, who they live with, wake-up time, favourite subject, two hobbies and one thing they don't like doing. Use Colombian names and towns from Tolima, Huila and Cundinamarca. Also create a Student A card with 8 questions to ask."],
  ["Prompt 5 · Language box and differentiation", "Explain for A2 teenagers, in 5 short points with examples, how to ask questions in the present simple (Do you…? What time do you…? Who do you live with?) and how to use like / love / don't like + verb-ing. Then write sentence frames for students who need support and 4 follow-up questions for students who finish early."],
  ["Prompt 6 · AI role-play partner (live in class)", $("#sam-prompt").textContent.trim()],
  ["Prompt 7 · Feedback example", "Here is a short paragraph by an A2 student: [paragraph]. Give friendly feedback: two things the student did well and up to three errors, each with the correct form and a one-line explanation in simple English. Do not rewrite the whole paragraph."],
  ["Prompt 8 · Self-assessment", "Write five \"I can…\" statements for A2 students to self-assess a speaking lesson about personal information, routines and hobbies."]
];

(function renderPrompts() {
  $("#prompts").innerHTML = PROMPTS.map(([t, p], i) => `
    <details>
      <summary>${esc(t)}</summary>
      <p class="prompt-text" id="prompt-${i}">${esc(p)}</p>
      <div class="prompt-actions"><button class="btn btn--small" type="button" data-copy="prompt-${i}">Copy prompt</button></div>
    </details>`).join("");
})();

document.addEventListener("click", e => {
  const b = e.target.closest("[data-copy]");
  if (b) copyText($("#" + b.dataset.copy).textContent.trim(), b);
});

/* =========================================================
   DIDACTIC UNIT — HTML slide decks (data in lessons.js)
   ========================================================= */
function slideHTML(lesson, s, i, total) {
  const th = lesson.theme;
  const vars = `--main:${th.main};--soft:${th.soft};--acc:${th.acc}`;
  if (s.cover) {
    return `<div class="slide slide--cover" style="${vars}">
      <div class="cover__text">
        <p class="cover__kicker">Lesson ${lesson.n}</p>
        <p class="cover__title">${lesson.title}</p>
        <p class="cover__sub">${lesson.sub}</p>
        <p class="cover__meta">A2 · 60 minutes · Didactics of English</p>
      </div>
      <div class="cover__art">${lesson.art()}</div>
    </div>`;
  }
  return `<div class="slide ${s.cls || ""}" style="${vars}">
    <div class="slide__head"><span class="slide__stage">${s.stage}</span>${s.time ? `<span class="slide__time">⏱ ${s.time}</span>` : ""}</div>
    <p class="slide__title">${s.title}</p>
    <div class="slide__body">${s.html}</div>
    <div class="slide__foot"><span>Lesson ${lesson.n} · ${lesson.title}</span><span>${i + 1} / ${total}</span></div>
  </div>`;
}
const DECKS = UNIT.map(l => [{ cover: true }, ...l.slides()]);

(function renderLessons() {
  $("#lesson-grid").innerHTML = UNIT.map((l, idx) => `
    <article class="lesson">
      <button class="lesson__cover" type="button" data-lesson="${idx}" aria-label="Open the slides of Lesson ${l.n}">
        ${slideHTML(l, { cover: true }, 0, DECKS[idx].length)}
        <span class="lesson__count">${DECKS[idx].length} slides</span>
      </button>
      <div class="lesson__body">
        <p class="lesson__n">Lesson ${l.n} · ${esc(l.sub)}</p>
        <h3>${esc(l.title)}</h3>
        <p>${esc(l.card.text)}</p>
        <div class="chips">
          ${l.card.skills.map(s => `<span class="chip chip--skill">${esc(s)}</span>`).join("")}
          ${l.card.chips.map(s => `<span class="chip">${esc(s)}</span>`).join("")}
        </div>
        <button class="btn btn--ghost" type="button" data-lesson="${idx}">View the presentation</button>
      </div>
    </article>`).join("");
})();

const viewer = $("#viewer");
let vLesson = 0, vSlide = 0, timerId = null;
function stopActivity() {
  if (tts.ok) { tts.playing = false; speechSynthesis.cancel(); }
  if (timerId) { clearInterval(timerId); timerId = null; }
}
function showSlide() {
  stopActivity();
  const l = UNIT[vLesson], deck = DECKS[vLesson];
  $("#viewer-slide").innerHTML = slideHTML(l, deck[vSlide], vSlide, deck.length);
  requestAnimationFrame(fitSlide);
  $("#viewer-title").textContent = `Lesson ${l.n} · ${l.title}`;
  $("#viewer-count").textContent = `Slide ${vSlide + 1} of ${deck.length}`;
}
/* Shrink the text a little when a slide has more content than space */
function fitSlide() {
  const sl = $("#viewer-slide .slide"); if (!sl) return;
  sl.style.fontSize = "";
  const body = sl.querySelector(".slide__body"); if (!body) return;
  const base = parseFloat(getComputedStyle(sl).fontSize);
  let k = 1;
  while (body.scrollHeight > body.clientHeight + 1 && k > 0.7) {
    k -= 0.03; sl.style.fontSize = (base * k) + "px";
  }
  sl.dataset.fit = k.toFixed(2);
}
window.addEventListener("resize", () => { if (viewer.open) fitSlide(); });
document.addEventListener("fullscreenchange", () => setTimeout(fitSlide, 60));
function openViewer(idx) {
  vLesson = idx; vSlide = 0; showSlide();
  if (typeof viewer.showModal === "function") viewer.showModal(); else viewer.setAttribute("open", "");
}
function closeViewer() {
  stopActivity();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  viewer.close ? viewer.close() : viewer.removeAttribute("open");
}
function moveSlide(d) { const n = DECKS[vLesson].length; vSlide = (vSlide + d + n) % n; showSlide(); }
$("#lesson-grid").addEventListener("click", e => { const b = e.target.closest("[data-lesson]"); if (b) openViewer(+b.dataset.lesson); });
$("#viewer-prev").addEventListener("click", () => moveSlide(-1));
$("#viewer-next").addEventListener("click", () => moveSlide(1));
$("#viewer-close").addEventListener("click", closeViewer);
viewer.addEventListener("close", stopActivity);
viewer.addEventListener("click", e => { if (e.target === viewer) closeViewer(); });
$("#viewer-full").addEventListener("click", () => {
  const stage = $("#viewer-stage");
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
});
document.addEventListener("keydown", e => {
  if (!viewer.open) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") moveSlide(1);
  if (e.key === "ArrowLeft" || e.key === "PageUp") moveSlide(-1);
});

/* Slide interactions: audio, answers, reveal cards, random question, timer */
$("#viewer-slide").addEventListener("click", e => {
  const say = e.target.closest("[data-say]");
  if (say) {
    if (!tts.ok) { alertBox(say, "Audio is not available in this browser. The teacher can read the text aloud."); return; }
    stopActivity();
    const u = new SpeechSynthesisUtterance(say.dataset.say);
    const v = tts.female || tts.voices[0];
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = parseFloat(say.dataset.rate || "0.92");
    speechSynthesis.speak(u);
    return;
  }
  if (e.target.closest("[data-stop]")) { stopActivity(); return; }
  const rev = e.target.closest("[data-reveal]");
  if (rev) {
    const sl = rev.closest(".slide"); const on = sl.classList.toggle("show-ans");
    rev.textContent = on ? "Hide answers" : "Show answers"; return;
  }
  const card = e.target.closest(".s-flipcard");
  if (card) { card.classList.toggle("is-open"); return; }
  const rnd = e.target.closest("[data-random]");
  if (rnd) {
    const list = JSON.parse(rnd.dataset.random);
    rnd.parentElement.querySelector(".s-random__out").textContent = list[Math.floor(Math.random() * list.length)];
    return;
  }
  const tm = e.target.closest("[data-timer]");
  if (tm) {
    if (timerId) { clearInterval(timerId); timerId = null; }
    let left = parseInt(tm.dataset.timer, 10);
    const out = tm.parentElement.querySelector(".s-random__out");
    out.textContent = `⏱ ${left} seconds`;
    timerId = setInterval(() => {
      left--; out.textContent = left > 0 ? `⏱ ${left} seconds` : "⏰ Time's up! Now give feedback to your partner.";
      if (left <= 0) { clearInterval(timerId); timerId = null; }
    }, 1000);
  }
});
function alertBox(el, msg) {
  const p = document.createElement("p"); p.className = "s-tip"; p.textContent = msg;
  el.parentElement.after(p);
}
