/* =========================================================
   DIDACTIC UNIT — four lesson presentations (HTML slides)
   Original slides designed for this toolkit.
   ========================================================= */

/* ---------- small helpers ---------- */
const att = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const emo = e => `<span class="s-emo" aria-hidden="true">${e}</span>`;
const vocab = (cards, cols = 4) =>
  `<div class="s-grid" style="--cols:${cols}">${cards.map(([e, en, es]) =>
    `<div class="s-card">${emo(e)}<b>${en}</b>${es ? `<span>${es}</span>` : ""}</div>`).join("")}</div>`;
const steps = arr => `<ol class="s-steps">${arr.map(s => `<li><span>${s}</span></li>`).join("")}</ol>`;
const box = (title, html, mod = "") => `<div class="s-box ${mod}">${title ? `<p class="s-box__t">${title}</p>` : ""}${html}</div>`;
const ans = t => `<span class="s-ans">${t}</span>`;
const showAns = () => `<button type="button" class="s-btn s-btn--ghost" data-reveal>Show answers</button>`;
const audio = text => `<div class="s-audio">
  <button type="button" class="s-btn" data-say="${att(text)}">▶ Play audio</button>
  <button type="button" class="s-btn s-btn--ghost" data-say="${att(text)}" data-rate="0.72">Slow</button>
  <button type="button" class="s-btn s-btn--ghost" data-stop>■ Stop</button></div>`;
const feelings = () => `<div class="s-feel">
  <div><span>👍</span><b>Got it!</b></div>
  <div><span>🤔</span><b>I need practice</b></div>
  <div><span>😕</span><b>I'm confused</b></div></div>`;
const clock = (h, m) => {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const hand = (a, len, w) => { const r = a * Math.PI / 180; return `<line x1="50" y1="50" x2="${(50 + len * Math.sin(r)).toFixed(1)}" y2="${(50 - len * Math.cos(r)).toFixed(1)}" stroke="#1d2a44" stroke-width="${w}" stroke-linecap="round"/>`; };
  const ticks = Array.from({ length: 12 }, (_, i) => { const r = i * 30 * Math.PI / 180; return `<circle cx="${(50 + 38 * Math.sin(r)).toFixed(1)}" cy="${(50 - 38 * Math.cos(r)).toFixed(1)}" r="${i % 3 ? 1.6 : 2.8}" fill="#1d2a44"/>`; }).join("");
  return `<svg class="s-clock" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="var(--main)" stroke-width="6"/>${ticks}${hand(ha, 22, 6)}${hand(ma, 33, 4)}<circle cx="50" cy="50" r="4" fill="var(--acc)"/></svg>`;
};
const face = (c, size = "") => `<span class="s-face ${size}">${avatar(c)}</span>`;
const bubble = (c, text, right = false) =>
  `<div class="s-bub ${right ? "s-bub--r" : ""}">${face(c)}<p><b>${c.label}</b>${text}</p></div>`;

/* ---------- characters (original illustrations) ---------- */
const CAST = {
  sara:    { label: "Sara",    bg: "#fdf0d2", skin: "#d9a27a", hair: "#2b1a10", style: "long",  shirt: "#4f8a66", earrings: true },
  tomas:   { label: "Tomás",   bg: "#dfeaf8", skin: "#b07850", hair: "#1a1a1a", style: "short", shirt: "#3d7cc9", glasses: true },
  camila:  { label: "Camila",  bg: "#fde3dc", skin: "#c98d63", hair: "#4a2c1a", style: "bun",   shirt: "#e8553d" },
  julian:  { label: "Julián",  bg: "#dcefe2", skin: "#8a5634", hair: "#141414", style: "curly", shirt: "#f2b33d" },
  valeria: { label: "Valeria", bg: "#ece3f7", skin: "#e8b896", hair: "#6b3e22", style: "long",  shirt: "#8e6bbf", earrings: true },
  mariana: { label: "Mariana", bg: "#fde3dc", skin: "#b9805a", hair: "#2a1a12", style: "bun",   shirt: "#3d7cc9", earrings: true },
  leo:     { label: "Leo",     bg: "#fdf0d2", skin: "#c48a5c", hair: "#3b2a1e", style: "short", shirt: "#4f8a66", cap: "#e8553d" },
  teacher: { label: "Teacher", bg: "#e4eef9", skin: "#a86b45", hair: "#2a2a2a", style: "short", shirt: "#1d2a44", glasses: true }
};

/* ---------- texts used for listening (read by text-to-speech) ---------- */
const CAMILA_TEXT = "Hi, I'm Camila. I'm fifteen and I live in El Espinal. On weekdays, I wake up at five forty-five. First, I take a shower and get dressed. Then, I have breakfast with my mom at six fifteen. I go to school by bike at six thirty. Classes start at seven o'clock. After school, I have lunch at one o'clock and I do my homework. In the afternoon, I play basketball with my friends. In the evening, I watch TV with my family. Finally, I go to bed at nine thirty.";
const VALERIA_TEXT = "Hi! My name is Valeria and I'm fifteen years old. I live in Guamo with my parents and my two brothers. On school days, I get up at five thirty. My favourite subject is English, because I love songs and movies. In my free time, I like painting and riding my bike, but I don't like watching horror movies. On Saturdays, I help my grandma at her bakery. It's my favourite day of the week!";

/* =========================================================
   THE UNIT
   ========================================================= */
const UNIT = [
/* ------------------------------------------------------- LESSON 1 */
{
  n: 1, title: "Nice to Meet You!", sub: "Personal information",
  theme: { main: "#4f8a66", soft: "#e8f3eb", acc: "#f2b33d" },
  card: { text: "Greetings and basic personal information: name, age, hometown, hobbies and contact details. Students read a conversation between two new classmates, interview a partner and create a \"Who am I?\" profile.", skills: ["Reading", "Speaking"], chips: ["Verb to be", "Wh- questions"] },
  art: () => `<div class="art-pair">${face(CAST.sara, "s-face--xl")}${face(CAST.tomas, "s-face--xl")}
      <p class="art-b art-b--1">Hi! I'm Sara.</p><p class="art-b art-b--2">Nice to meet you!</p></div>`,
  slides: () => [
    { stage: "Lesson plan", title: "What Will We Learn Today?", html: `
      <div class="s-cols s-cols--wide">
        ${box("Communicative objective", `<p class="s-big">Students will be able to greet people, introduce themselves and ask and answer basic questions about personal information.</p>`, "s-box--main")}
        <div class="s-facts">
          <p><span>Main skill</span>Reading</p><p><span>Integrated skills</span>Speaking and writing</p>
          <p><span>Grammar</span>Verb <i>to be</i> · Wh- questions</p><p><span>Vocabulary</span>Greetings · personal information</p>
          <p><span>CEFR level</span>A2 – Elementary</p><p><span>Time</span>60 minutes</p>
        </div>
      </div>` },
    { stage: "Warm-up", time: "5 min", title: "Greetings", html: `
      ${vocab([["☀️", "Good morning!", "¡Buenos días!"], ["🌤️", "Good afternoon!", "¡Buenas tardes!"], ["🌙", "Good evening!", "¡Buenas noches! (al llegar)"],
               ["👋", "Hello! / Hi!", "¡Hola!"], ["🙂", "How are you?", "¿Cómo estás?"], ["🚶", "Goodbye! / See you!", "¡Adiós! / ¡Nos vemos!"]], 3)}
      ${box("", `<p><b>Greeting walk:</b> stand up and greet three classmates. Use a different greeting each time!</p>`, "s-box--acc s-mt")}` },
    { stage: "Vocabulary", time: "5 min", title: "Questions About You", cls: "s-dense", html: `
      <div class="s-qa">
        <p><b>What's your name?</b><span>My name is Sara.</span><i>¿Cómo te llamas?</i></p>
        <p><b>How old are you?</b><span>I'm fifteen (years old).</span><i>¿Cuántos años tienes?</i></p>
        <p><b>Where are you from?</b><span>I'm from Ibagué.</span><i>¿De dónde eres?</i></p>
        <p><b>Where do you live?</b><span>I live in El Espinal.</span><i>¿Dónde vives?</i></p>
        <p><b>What are your hobbies?</b><span>I like playing volleyball.</span><i>¿Cuáles son tus pasatiempos?</i></p>
        <p><b>What's your email?</b><span>It's sara.mendez@mail.com</span><i>¿Cuál es tu correo?</i></p>
      </div>
      <p class="s-tip">💡 <b>What's</b> = What is · <b>I'm</b> = I am</p>` },
    { stage: "Pre-task", time: "8 min", title: "Meet Sara", html: `
      <div class="s-cols">
        <div class="s-profile">${face(CAST.sara, "s-face--lg")}
          <p class="s-profile__name">Sara Méndez</p>
          <dl><dt>Age</dt><dd>15</dd><dt>From</dt><dd>Ibagué</dd><dt>Lives in</dt><dd>El Espinal</dd><dt>Hobby</dt><dd>playing volleyball</dd><dt>Email</dt><dd>sara.mendez@mail.com</dd></dl>
        </div>
        ${steps(["Look at Sara's card and listen: <i>\"Her name is Sara. She is fifteen.\"</i>", "Repeat: <i>My name is… / I'm … years old. / I'm from…</i>", "Answer: Where is she from? What's her hobby?", "Predict: Sara meets a new classmate. What does she ask?"])}
      </div>` },
    { stage: "During task", time: "15 min", title: "Reading: A New Friend", cls: "s-dense", html: `
      <div class="s-cols">
        <div class="s-script">
          <p><b>Sara:</b> Hi! I'm Sara. What's your name?</p>
          <p><b>Tomás:</b> Hello, Sara. My name is Tomás. Nice to meet you.</p>
          <p><b>Sara:</b> Nice to meet you too! How old are you?</p>
          <p><b>Tomás:</b> I'm fourteen. And you?</p>
          <p><b>Sara:</b> I'm fifteen. Where are you from?</p>
          <p><b>Tomás:</b> I'm from Chaparral, but I live in El Espinal now.</p>
          <p><b>Sara:</b> Cool! What are your hobbies?</p>
          <p><b>Tomás:</b> I like playing chess and listening to music.</p>
          <p><b>Sara:</b> Me too! Let's talk at break time.</p>
        </div>
        <div>
          ${box("A. True or false?", `<p>1. Tomás is fifteen. ${ans("False")}</p><p>2. Tomás lives in El Espinal. ${ans("True")}</p><p>3. Tomás likes playing chess. ${ans("True")}</p>`)}
          ${box("B. Answer the questions.", `<p>4. Where is Tomás from? ${ans("He's from Chaparral.")}</p><p>5. How old is Sara? ${ans("She's fifteen.")}</p>`, "s-mt")}
          <div class="s-mt">${showAns()}</div>
        </div>
      </div>` },
    { stage: "Post-task", time: "12 min", title: "Interview and Introduce", html: `
      <div class="s-cols">
        <div>${steps(["In pairs, ask your partner the six questions.", "Complete the card <b>My New Friend</b>.", "Introduce your partner to the class."])}
          ${box("I → he / she", `<p>I'm → <b>he's / she's</b> · my → <b>his / her</b> · I like → <b>he likes / she likes</b></p>`, "s-box--acc s-mt")}</div>
        <div>
          ${bubble(CAST.tomas, "This is <b>Sara</b>. <b>She is</b> fifteen years old. <b>She's</b> from Ibagué and <b>she lives</b> in El Espinal. <b>She likes</b> playing volleyball.")}
          ${box("Success criteria", `<p>✔ Clear voice ✔ Four pieces of information ✔ <i>he / she</i> used correctly</p>`, "s-mt")}
        </div>
      </div>` },
    { stage: "Practice and evaluation", time: "10 min", title: "Who Am I? Profile Wall", html: `
      <div class="s-cols">
        <div>${steps(["Write five sentences about you. <b>Don't write your name!</b>", "Put your profile on the class wall (paper or Padlet).", "Read the profiles and guess: <i>Who is it?</i>"])}
          ${box("Checklist", `<p>☐ age and hometown ☐ hobby ☐ favourite thing ☐ capital letters and full stops</p>`, "s-mt")}</div>
        <div class="s-note">
          <p>Hello! I'm fifteen years old. I'm from Saldaña and I live in El Espinal. I love dancing and I like pizza. My favourite colour is purple.</p>
          <p class="s-note__q">Who am I? 🤔</p>
        </div>
      </div>` },
    { stage: "Closure", time: "5 min", title: "Exit Ticket", html: `
      <div class="s-cols">
        ${box("Before you go…", `<p class="s-big">1. Write one new expression you learned today.</p><p class="s-big">2. Write one question you can ask a new friend.</p>`, "s-box--main")}
        <div><p class="s-label">How do I feel?</p>${feelings()}</div>
      </div>` }
  ]
},

/* ------------------------------------------------------- LESSON 2 */
{
  n: 2, title: "Daily Routines", sub: "My day, my routine",
  theme: { main: "#e8553d", soft: "#fdece7", acc: "#3d7cc9" },
  card: { text: "Routine verbs, telling the time and sequence connectors (first, then, after that, finally). Students listen to Camila's day, complete a timetable, find their \"routine twin\" and answer a quick quiz.", skills: ["Listening", "Speaking"], chips: ["Present simple", "Time expressions"] },
  art: () => `<div class="art-clock"><span class="art-clock__face">⏰</span>${face(CAST.camila, "s-face--xl")}
      <p class="art-b art-b--1">I wake up at 5:45!</p></div>`,
  slides: () => [
    { stage: "Lesson plan", title: "What Will We Learn Today?", html: `
      <div class="s-cols s-cols--wide">
        ${box("Communicative objective", `<p class="s-big">Students will be able to understand and describe daily routines, identify activities and times, and use the present simple with sequence connectors to talk about everyday habits.</p>`, "s-box--main")}
        <div class="s-facts">
          <p><span>Main skill</span>Listening</p><p><span>Integrated skills</span>Speaking and reading</p>
          <p><span>Grammar</span>Present simple (I / he / she)</p><p><span>Vocabulary</span>Routine verbs · time expressions</p>
          <p><span>Connectors</span>first · then · after that · finally</p><p><span>CEFR level</span>A2 – Elementary</p>
        </div>
      </div>` },
    { stage: "Vocabulary", time: "5 min", title: "A Day in My Life", html: vocab([
        ["⏰", "wake up", "despertarse"], ["🚿", "take a shower", "ducharse"], ["🪥", "brush my teeth", "cepillarme los dientes"], ["🍳", "have breakfast", "desayunar"],
        ["🚌", "go to school", "ir al colegio"], ["📚", "do homework", "hacer la tarea"], ["⚽", "play with friends", "jugar con amigos"], ["🛏️", "go to bed", "acostarse"]], 4) },
    { stage: "Warm-up", time: "5 min", title: "What Time Is It?", html: `
      <div class="s-grid" style="--cols:4">${[[6, 0, "six o'clock"], [6, 15, "quarter past six"], [6, 30, "half past six"], [6, 45, "quarter to seven"]]
        .map(([h, m, t]) => `<div class="s-card">${clock(h, m)}<b>${h}:${String(m).padStart(2, "0")}</b><span>${t}</span></div>`).join("")}</div>
      ${box("Mime and guess", `<p>The teacher mimes an activity. Say the activity and <b>your</b> time: <i>"Wake up! I wake up at five thirty."</i></p>`, "s-box--acc s-mt")}` },
    { stage: "Pre-task", time: "8 min", title: "Before You Listen", html: `
      <div class="s-cols">
        ${steps(["Look at Camila's morning pictures.", "Match the words and the pictures.", "Predict: What time does Camila wake up?", "Listen once for the general idea."])}
        <div>
          <div class="s-strip">${["⏰", "🚿", "🍳", "🚲", "🏫"].map(e => `<span>${e}<i>?</i></span>`).join("")}</div>
          ${box("My prediction", `<p class="s-big">I think Camila wakes up at ______.</p>`, "s-box--acc s-mt")}
          <div class="s-mt">${bubble(CAST.camila, "Hi, I'm Camila! Listen to my day.")}</div>
        </div>
      </div>` },
    { stage: "During task", time: "15 min", title: "Listening: Camila's Day", html: `
      <div class="s-cols">
        <div>
          ${audio(CAMILA_TEXT)}
          ${box("Complete the timetable", `<table class="s-table"><tr><th>Time</th><th>Activity</th></tr>
            <tr><td>5:45</td><td>${ans("wakes up")}</td></tr><tr><td>6:15</td><td>${ans("has breakfast")}</td></tr>
            <tr><td>6:30</td><td>${ans("goes to school by bike")}</td></tr><tr><td>1:00</td><td>${ans("has lunch")}</td></tr>
            <tr><td>9:30</td><td>${ans("goes to bed")}</td></tr></table>`, "s-mt")}
        </div>
        <div>
          ${box("Choose the correct answer", `<p>1. Camila goes to school… <br>a) by bus b) by bike c) on foot ${ans("b")}</p>
            <p>2. In the afternoon, she… <br>a) plays basketball b) watches TV c) sleeps ${ans("a")}</p>`)}
          <div class="s-mt">${showAns()}</div>
        </div>
      </div>` },
    { stage: "Post-task", time: "12 min", title: "Find Your Routine Twin", html: `
      <div class="s-cols">
        <div>${steps(["Write five activities and times on your routine card.", "Walk around and ask: <i>\"What time do you wake up?\"</i>", "Find a classmate with the same time: your <b>routine twin</b>!", "Report: <i>\"Juan and I wake up at 5:30.\"</i>"])}</div>
        <div>${box("Now tell your partner your morning", `<p><b>First,</b> I wake up at 5:30. <b>Then,</b> I take a shower. <b>After that,</b> I have breakfast. <b>Finally,</b> I go to school at 6:30.</p>`, "s-box--main")}
          ${box("", `<p>💡 He / she + <b>-s</b>: she <b>wakes</b> up, he <b>goes</b>, she <b>has</b></p>`, "s-box--acc s-mt")}</div>
      </div>` },
    { stage: "Evaluation", time: "8 min", title: "Quick Quiz", cls: "s-dense", html: `
      <div class="s-quiz">
        <p>1. What time does Camila wake up? &nbsp; a) 5:15 &nbsp; b) 5:45 &nbsp; c) 6:15 ${ans("b")}</p>
        <p>2. Who does she have breakfast with? &nbsp; a) her mom &nbsp; b) her dad &nbsp; c) her sister ${ans("a")}</p>
        <p>3. When do classes start? &nbsp; a) 6:30 &nbsp; b) 7:00 &nbsp; c) 7:30 ${ans("b")}</p>
        <p>4. What does she do in the evening? &nbsp; a) plays basketball &nbsp; b) does homework &nbsp; c) watches TV with her family ${ans("c")}</p>
        <p>5. What time does she go to bed? &nbsp; a) 9:00 &nbsp; b) 9:30 &nbsp; c) 10:30 ${ans("b")}</p>
      </div>
      <div class="s-mt">${showAns()}</div>` },
    { stage: "Closure", time: "7 min", title: "My Routine Connectors", html: `
      <div class="s-cols">
        <div class="s-connect"><p><b>First</b><span>Primero</span></p><p><b>Then</b><span>Luego</span></p><p><b>After that</b><span>Después de eso</span></p><p><b>Finally</b><span>Finalmente</span></p></div>
        <div>${box("Write three sentences about your morning with connectors.", "", "s-box--main")}<p class="s-label s-mt">Self-assessment</p>${feelings()}</div>
      </div>` }
  ]
},

/* ------------------------------------------------------- LESSON 3 */
{
  n: 3, title: "My World", sub: "Family, school and hobbies",
  theme: { main: "#3d7cc9", soft: "#e6eff9", acc: "#e8553d" },
  card: { text: "Action verbs, family members, school subjects and hobbies. Students read about Julián's life, run a class hobby survey, play \"Guess the hobby\" and give a short oral presentation about their free time.", skills: ["Reading", "Speaking"], chips: ["like / don't like + -ing", "my / his / her"] },
  art: () => `<div class="art-pair">${face(CAST.julian, "s-face--xl")}<div class="art-icons"><span>👨‍👩‍👧</span><span>🏫</span><span>⚽</span><span>🎨</span></div>
      <p class="art-b art-b--1">I love playing football!</p></div>`,
  slides: () => [
    { stage: "Lesson plan", title: "What Will We Learn Today?", html: `
      <div class="s-cols s-cols--wide">
        ${box("Communicative objective", `<p class="s-big">Students will be able to read and talk about their family, school subjects and hobbies, and express likes and dislikes with <i>like / love / don't like + -ing</i>.</p>`, "s-box--main")}
        <div class="s-facts">
          <p><span>Main skill</span>Reading</p><p><span>Integrated skills</span>Speaking and vocabulary</p>
          <p><span>Grammar</span>like / love / don't like + -ing</p><p><span>Also</span>my / his / her · can / can't</p>
          <p><span>CEFR level</span>A2 – Elementary</p><p><span>Time</span>60 minutes</p>
        </div>
      </div>` },
    { stage: "Warm-up", time: "5 min", title: "Action Verbs", html: `
      ${vocab([["🎤", "singing"], ["✏️", "drawing"], ["💃", "dancing"], ["🏊", "swimming"], ["📖", "reading"], ["🏃", "running"], ["🎨", "painting"], ["🎸", "playing the guitar"]], 4)}
      ${box("Mime it!", `<p>One student mimes an action. The class guesses: <i>"You're dancing!"</i></p>`, "s-box--acc s-mt")}` },
    { stage: "Vocabulary", time: "6 min", title: "My World: Family, School and Free Time", cls: "s-dense", html: `
      <div class="s-cols3">
        ${box("👨‍👩‍👧 Family", `<p>mom · <i>mamá</i></p><p>dad · <i>papá</i></p><p>brother · <i>hermano</i></p><p>sister · <i>hermana</i></p><p>grandma · <i>abuela</i></p><p>cousin · <i>primo / prima</i></p>`)}
        ${box("🏫 School subjects", `<p>Maths</p><p>English</p><p>Science</p><p>Art</p><p>P.E.</p><p>Social Studies</p>`)}
        ${box("⚽ Free time", `<p>playing football</p><p>watching series</p><p>playing video games</p><p>taking photos</p><p>going fishing</p><p>cooking</p>`)}
      </div>` },
    { stage: "Pre-task", time: "8 min", title: "Before You Read", html: `
      <div class="s-cols">
        <div>${steps(["Look at the title <b>Meet Julián</b> and the picture.", "Predict: What does Julián like doing?", "Read and repeat the useful expressions."])}
          <div class="s-mt">${bubble(CAST.julian, "Can you guess my favourite hobby?")}</div></div>
        ${box("Useful expressions", `<p>😀 I like reading.</p><p>😍 I love listening to music.</p><p>🙁 I don't like dancing.</p><p>⭐ My favourite hobby is painting.</p><p>❓ What do you like doing?</p><p>❓ Do you like sports?</p>`, "s-box--main")}
      </div>` },
    { stage: "During task", time: "15 min", title: "Reading: Meet Julián", cls: "s-dense", html: `
      <div class="s-cols">
        <div class="s-reading">
          <p>Hello! My name is Julián and I'm fourteen years old. I live in El Espinal with my mom, my dad and my little sister, Antonia.</p>
          <p>My favourite subject is Science because I love doing experiments. I don't like Maths very much. In my free time, I love playing football and I like drawing comics.</p>
          <p>My sister loves dancing, but she doesn't like playing football. On weekends, I go fishing with my grandpa at the river. I can swim very well, but I can't play the guitar.</p>
        </div>
        <div>
          ${box("A. True or false?", `<p>1. Julián has a little sister. ${ans("True")}</p><p>2. His favourite subject is Maths. ${ans("False")}</p><p>3. Antonia loves dancing. ${ans("True")}</p><p>4. Julián can play the guitar. ${ans("False")}</p>`)}
          ${box("B. Answer.", `<p>5. Who does Julián go fishing with? ${ans("With his grandpa.")}</p>`, "s-mt")}
          <div class="s-mt">${showAns()}</div>
        </div>
      </div>` },
    { stage: "Post-task", time: "12 min", title: "Class Hobby Survey", html: `
      <div class="s-cols">
        <div>${steps(["Work in groups of four.", "Ask: <i>\"Do you like ___ing?\"</i>", "Count the answers and complete the chart.", "Share: <i>\"Five students love playing football. Two students don't like dancing.\"</i>"])}</div>
        <div class="s-bars" aria-label="Example survey chart">
          <p><span>playing football</span><i style="--v:5"></i><b>5</b></p>
          <p><span>playing video games</span><i style="--v:4"></i><b>4</b></p>
          <p><span>drawing</span><i style="--v:3"></i><b>3</b></p>
          <p><span>dancing</span><i style="--v:2"></i><b>2</b></p>
          <p class="s-bars__cap">Example: our group's results</p>
        </div>
      </div>` },
    { stage: "Practice", time: "5 min", title: "Guess the Hobby", html: `
      <p class="s-label">Click a card to check your answer.</p>
      <div class="s-grid" style="--cols:4">${[["🎣", "going fishing"], ["📷", "taking photos"], ["🧑‍🍳", "cooking"], ["🎮", "playing video games"], ["🚴", "riding a bike"], ["🎧", "listening to music"], ["🏀", "playing basketball"], ["📺", "watching series"]]
        .map(([e, w]) => `<button type="button" class="s-card s-flipcard">${emo(e)}<b class="s-hidden">${w}</b><span class="s-q">?</span></button>`).join("")}</div>` },
    { stage: "Evaluation", time: "8 min", title: "My Free Time: Oral Presentation", cls: "s-dense", html: `
      <div class="s-cols">
        ${box("Answer these questions in your presentation", `<p>1. What do you like doing in your free time?</p><p>2. What is your favourite hobby?</p><p>3. Do you like listening to music?</p><p>4. Do you like playing sports?</p><p>5. What activities don't you like?</p><p>6. Who do you spend your free time with?</p>`)}
        <div>${bubble(CAST.mariana, "Hello! My name is Mariana. In my free time, I love taking photos and I like riding my bike. My favourite hobby is painting. I like watching series with my sister, but I don't like swimming. I can sing, but I can't dance!")}</div>
      </div>` },
    { stage: "Closure", time: "4 min", title: "Our Language Check", html: `
      <div class="s-cols">
        <div class="s-connect s-connect--3">
          <p><b>my · his · her</b><span><i>His</i> hobby is playing football.</span></p>
          <p><b>like · don't like</b><span>She <i>doesn't like</i> swimming.</span></p>
          <p><b>can · can't</b><span>He <i>can</i> swim, but he <i>can't</i> play the guitar.</span></p>
        </div>
        <div><p class="s-label">Self-assessment</p>${feelings()}</div>
      </div>` }
  ]
},

/* ------------------------------------------------------- LESSON 4 */
{
  n: 4, title: "General Assessment", sub: "This is me!",
  theme: { main: "#c8643b", soft: "#fbede5", acc: "#4f8a66" },
  card: { text: "An integrated review of the unit. Students answer question cards, complete sentences about themselves, listen to Valeria, prepare a one-minute \"This is me!\" presentation and write a short story: \"A Day in My Character's Life\".", skills: ["Integrated skills", "Writing"], chips: ["Unit review", "Assessment"] },
  art: () => `<div class="art-pair">${face(CAST.valeria, "s-face--xl")}${face(CAST.leo, "s-face--xl")}
      <p class="art-b art-b--1">This is me!</p><p class="art-b art-b--2">Let's review!</p></div>`,
  slides: () => [
    { stage: "Lesson plan", title: "What Will We Learn Today?", html: `
      <div class="s-cols s-cols--wide">
        ${box("Communicative objective", `<p class="s-big">Students will be able to use what they learned in the unit to present themselves orally and in writing: personal information, daily routine, family and hobbies.</p>`, "s-box--main")}
        <div class="s-facts">
          <p><span>Skills</span>Listening, speaking and writing</p><p><span>Grammar</span>to be · present simple · like + -ing</p>
          <p><span>Assessment</span>"This is me!" presentation + short story</p><p><span>CEFR level</span>A2 – Elementary</p>
        </div>
      </div>` },
    { stage: "Warm-up", time: "5 min", title: "Question Cards", cls: "s-dense", html: `
      <div class="s-grid" style="--cols:5">
        ${[["🪪", "Personal information", "What's your name? Where do you live?"], ["⏰", "Daily routine", "What time do you get up? What do you do after school?"], ["👨‍👩‍👧", "Family", "How many brothers or sisters do you have?"], ["🏫", "School", "What's your favourite subject?"], ["🎨", "Hobbies", "What do you like doing? Can you swim?"]]
          .map(([e, t, q]) => `<div class="s-card s-card--q">${emo(e)}<b>${t}</b><span>${q}</span></div>`).join("")}
      </div>
      <div class="s-random s-mt">
        <button type="button" class="s-btn" data-random='${att(JSON.stringify(["What's your name?", "How old are you?", "Where do you live?", "What time do you get up?", "What do you do after school?", "How many brothers or sisters do you have?", "What's your favourite subject?", "What do you like doing in your free time?", "Can you swim?", "What don't you like doing?", "Who do you live with?", "What time do you go to bed?"]))}'>🎲 Random question</button>
        <p class="s-random__out">Press the button and answer the question!</p>
      </div>` },
    { stage: "Practice", time: "5 min", title: "Complete the Sentences", html: `
      <div class="s-cols">
        ${box("Write about you", `<p class="s-big">1. My name is ____________.</p><p class="s-big">2. I am ______ years old.</p><p class="s-big">3. I live with ____________.</p><p class="s-big">4. I wake up at ______.</p><p class="s-big">5. I go to school at ______.</p><p class="s-big">6. My favourite hobby is ____________.</p>`, "s-box--main")}
        <div>${bubble(CAST.leo, "My name is Leo. I am fourteen years old. I wake up at 5:20. My favourite hobby is skateboarding.")}</div>
      </div>` },
    { stage: "Pre-task", time: "6 min", title: "Before You Listen", html: `
      <div class="s-cols">
        <div>${steps(["Look at Valeria's picture.", "Predict: How old is she? What does she like?", "Read the profile card. What information do you need?", "Listen once for the general idea."])}</div>
        <div class="s-profile">${face(CAST.valeria, "s-face--lg")}<p class="s-profile__name">Meet Valeria!</p>
          <p class="s-big">How old is she? 🤔<br>What does she like? 🤔</p></div>
      </div>` },
    { stage: "During task", time: "12 min", title: "Listening: Meet Valeria", html: `
      <div class="s-cols s-cols--wide">
        <div>${audio(VALERIA_TEXT)}</div>
        ${bubble(CAST.valeria, "Listen carefully! You will hear the audio twice.")}
      </div>
      ${box("Complete Valeria's profile", `<div class="s-cols">
        <table class="s-table">
          <tr><td>Age</td><td>${ans("15")}</td></tr><tr><td>Lives in</td><td>${ans("Guamo")}</td></tr>
          <tr><td>Lives with</td><td>${ans("her parents and two brothers")}</td></tr><tr><td>Gets up at</td><td>${ans("5:30")}</td></tr></table>
        <table class="s-table">
          <tr><td>Favourite subject</td><td>${ans("English")}</td></tr><tr><td>Likes</td><td>${ans("painting, riding her bike")}</td></tr>
          <tr><td>Doesn't like</td><td>${ans("watching horror movies")}</td></tr><tr><td>On Saturdays</td><td>${ans("helps her grandma at her bakery")}</td></tr></table>
        </div>`, "s-mt")}
      <div class="s-mt">${showAns()}</div>` },
    { stage: "Post-task", time: "12 min", title: "Get Ready for \"This Is Me!\"", html: `
      <div class="s-cols3">
        ${box("🪪 Me", `<p>name, age, hometown, family</p>`)}
        ${box("⏰ My day", `<p>three activities with times</p>`)}
        ${box("🎨 My world", `<p>favourite subject and hobbies</p>`)}
      </div>
      <div class="s-cols s-mt">
        <div class="s-random"><button type="button" class="s-btn" data-timer="60">⏱ Start 1-minute rehearsal</button><p class="s-random__out">Practise with a partner.</p></div>
        ${box("Peer feedback", `<p>⭐⭐ Two stars: two things your partner did well.<br>🌟 One wish: one thing to improve.</p>`, "s-box--acc")}
      </div>` },
    { stage: "Evaluation", time: "8 min", title: "Speaking Task: \"This Is Me!\"", cls: "s-dense", html: `
      <p class="s-label">Give a one-minute presentation about you. Your teacher uses this rubric:</p>
      <table class="s-table s-table--rubric">
        <tr><th>Criteria</th><th>Excellent (5)</th><th>Good (4)</th><th>Needs work (3)</th></tr>
        <tr><td>Content</td><td>Personal information, routine and hobbies</td><td>Two of the three parts</td><td>Only one part</td></tr>
        <tr><td>Language</td><td>Correct <i>be</i>, present simple and like + -ing</td><td>Some errors that don't stop communication</td><td>Many errors</td></tr>
        <tr><td>Fluency and pronunciation</td><td>Speaks clearly with few pauses</td><td>Some pauses</td><td>Many pauses, hard to understand</td></tr>
        <tr><td>Voice and eye contact</td><td>Loud voice, looks at the audience</td><td>Sometimes reads</td><td>Reads all the time</td></tr>
      </table>` },
    { stage: "Writing", time: "8 min", title: "A Day in My Character's Life", cls: "s-dense", html: `
      <p class="s-label">Invent a character and write a short story. Use these questions:</p>
      <div class="s-cols3">
        ${box("1. Personal information", `<p>What is the character's name?</p><p>How old is the character?</p><p>Where does the character live?</p>`)}
        ${box("2. Daily routine", `<p>What time does the character wake up?</p><p>What does the character eat for breakfast?</p><p>What does the character do during the day?</p>`)}
        ${box("3. Hobbies", `<p>What does the character like doing?</p><p>What is the character's favourite hobby?</p><p>What doesn't the character like doing?</p>`)}
      </div>` },
    { stage: "Writing", title: "Example Story", cls: "s-dense", html: `
      <div class="s-cols s-cols--story">
        <div class="s-reading">
          <p>Once upon a time, there was a boy named <b>Leo</b>. He was fourteen years old and lived in a small town near the Magdalena River.</p>
          <p>Every day, Leo wakes up at five twenty. He eats arepa with cheese for breakfast and rides his bike to school. In the afternoon, he does his homework and feeds his dog, Lucas.</p>
          <p>In his free time, Leo loves skateboarding and he likes taking photos of the river. He doesn't like playing video games because he prefers being outside.</p>
          <p>At night, Leo has dinner with his family and tells them about his day. He is happy because every day is a new adventure.</p>
        </div>
        <div class="s-center">${face(CAST.leo, "s-face--xl")}</div>
      </div>` },
    { stage: "Closure", time: "4 min", title: "Unit Review", html: `
      <div class="s-cols">
        ${box("In this unit, I learned to…", `<p>✔ greet people and give personal information.</p><p>✔ describe my daily routine with times.</p><p>✔ talk about my family, school and hobbies.</p><p>✔ present myself in English: <b>This is me!</b></p>`, "s-box--main")}
        <div><p class="s-label">How do I feel?</p>${feelings()}</div>
      </div>` }
  ]
}
];
