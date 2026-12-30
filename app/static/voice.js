(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const WAKE = /^\s*(?:(?:hey|hi|ok|okay|हे|ओके)\s+)?(?:ja+r\s?[vw]is|जार्विस|जारविस)[\s,.!?]*/i;
  const history = [];
  let handsFree = false, rec = null, speaking = false, followUntil = 0;

  const log = el("div", { className: "va-log" });
  log.setAttribute("aria-live", "polite");
  const state = el("p", { className: "va-state" });
  const lang = el("select", { title: "Listening language" }, el("option", { value: "en-IN", textContent: "Hinglish / English" }), el("option", { value: "hi-IN", textContent: "हिन्दी" }));
  const input = el("input", { placeholder: "Bolo ya yahan type karo" });
  const mic = el("button", { textContent: "Bolo" }), free = el("button", { textContent: "Hands-free on" }), quiet = el("button", { textContent: "Chup" });
  const panel = el("section", { className: "va", hidden: true },
    el("header", {}, el("b", { textContent: "JARVIS" }), lang), state, log,
    el("div", { className: "va-row" }, input, mic), el("div", { className: "va-row" }, free, quiet));
  const orb = el("button", { className: "va-orb", title: "JARVIS voice (Alt+J)", onclick: () => (panel.hidden = !panel.hidden) });
  orb.setAttribute("aria-label", "JARVIS voice assistant");
  document.body.append(panel, orb);

  const setState = (s) => {
    orb.dataset.s = s;
    state.textContent = { idle: "Mic band hai", listening: handsFree ? "Sun raha hoon. “Jarvis…” bolkar shuru karo" : "Boliye…", thinking: "Soch raha hoon…", speaking: "Bol raha hoon…" }[s];
  };
  const add = (who, text) => { const p = el("p", { className: who === "You" ? "me" : "bot", textContent: text }); log.append(p); log.scrollTop = log.scrollHeight; return p; };

  function listen() {
    if (!SR || rec || speaking) return;
    const r = (rec = new SR());
    r.lang = lang.value;
    r.onresult = (e) => {
      let text = e.results[e.results.length - 1][0].transcript.trim();
      if (handsFree) {
        const woke = WAKE.test(text);
        if (!woke && Date.now() > followUntil) return;   // ignore room chatter
        text = text.replace(WAKE, "");
        if (!text) { followUntil = Date.now() + 15000; return speak("Haan boliye"); }
      }
      ask(text.replace(WAKE, ""));
    };
    r.onerror = (e) => {
      if (e.error === "no-speech" || e.error === "aborted") return;
      setHandsFree(false);
      add("JARVIS", "Mic error: " + e.error + ". Browser mein mic permission check karo.");
    };
    r.onend = () => {
      if (rec !== r) return;
      rec = null;
      if (handsFree && !speaking) setTimeout(listen, 300);
      else if (orb.dataset.s === "listening") setState("idle");
    };
    try { r.start(); setState("listening"); } catch { rec = null; }
  }
  const deaf = () => { const r = rec; rec = null; r?.abort(); };
  const resume = () => { speaking = false; setState("idle"); if (handsFree) listen(); };

  function speak(text) {
    if (!window.speechSynthesis) return resume();
    deaf();                                               // don't hear ourselves
    speechSynthesis.cancel();
    speaking = true; setState("speaking");
    const parts = text.match(/[^.!?।]+[.!?।]*/g) || [text];  // Chrome cuts off long utterances
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = /[\u0900-\u097F]/.test(part) ? "hi-IN" : "en-IN";
      if (i === parts.length - 1) u.onend = u.onerror = () => { followUntil = Date.now() + 15000; resume(); };
      speechSynthesis.speak(u);
    });
  }
  const say = (text) => { add("JARVIS", text); speak(text); };
  const hush = () => { window.speechSynthesis?.cancel(); resume(); };

  function setHandsFree(on) {
    handsFree = on;
    free.textContent = on ? "Hands-free off" : "Hands-free on";
    free.classList.toggle("on", on);
    deaf(); setState("idle");
    if (on) listen();
  }

  // Press an existing dashboard button, and say honestly if it can't be pressed.
  const press = (id, view, msg) => () => {
    if (view) $("nav-" + view)?.click();
    const b = $(id);
    if (!b) return say("Yeh button mujhe is screen par nahi mila.");
    if (b.disabled) return say("Woh button abhi disabled hai. Pehle uska zaroori step poora karo.");
    b.click(); say(msg);
  };
  const open = (url) => {
    const w = window.open(url, "_blank");
    if (w) { w.opener = null; return say("Khol diya."); }
    add("JARVIS", "").append(el("a", { href: url, target: "_blank", rel: "noopener", textContent: "Yahan tap karke kholo" }));
    speak("Browser ne popup roka. Link par tap karo.");
  };
  const theme = (want) => () => {
    if (document.documentElement.dataset.theme !== want) $("btn-theme-toggle")?.click();
    say(want === "dark" ? "Dark mode laga diya." : "Light mode laga diya.");
  };
  const mode = (m) => async () => {
    try {
      const r = await fetch("/api/mode", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: m }) });
      if (!r.ok) throw new Error((await r.json()).detail);
      say(m + " mode set ho gaya.");
    } catch (e) { say("Mode badal nahi paaya. " + e.message); }
  };
  const screens = [["builder", /build from idea|project builder|builder|बिल्डर/i], ["repo", /repo|report|रिपो|रिपोर्ट/i], ["doctor", /doctor|डॉक्टर/i],
    ["workbench", /workbench|वर्कबेंच/i], ["models", /model|मॉडल/i], ["projects", /projects|प्रोजेक्ट्स/i], ["history", /history|हिस्ट्री/i],
    ["tester", /security|tester|सिक्योरिटी/i], ["demo", /demo|डेमो/i], ["home", /home|होम/i]];
  const HELP = "Aap bol sakte ho: code doctor kholo, code fix karo, baseline chalao, repair shuru karo, docker test karo, dark mode, cloud mode, todo app banao, YouTube par lofi chalao, Google par search karo, ya kuch bhi poochho.";

  // First match wins. Anything unmatched goes to the AI.
  const commands = [
    [/^(chup|stop|ruk jao|bas|quiet|चुप|रुको|बस)[.!]?$/i, hush],
    [/(so ja|sleep|stop listening|band ho ja|सो जा|सुनना बंद)/i, () => { setHandsFree(false); say("Theek hai, mic band kar raha hoon."); }],
    [/^(help|madad|kya kya kar sakte ho|what can you do|मदद)\??$/i, () => say(HELP)],
    [/(approve|apply|publish|pull request|remove key|rollback|अप्रूव|पब्लिश)/i, () => say("Yeh files ya GitHub badalta hai, isliye button aap khud dabao. Galat sunkar main yeh nahi karunga.")],
    [/(dark (mode|theme)|डार्क)/i, theme("dark")],
    [/(light (mode|theme)|लाइट मोड)/i, theme("light")],
    [/(cloud mode|क्लाउड मोड)/i, mode("cloud")],
    [/(local mode|लोकल मोड)/i, mode("local")],
    [/youtube(?: (?:par|pe|on))? (.+?) ?(?:chalao|play|search|dikhao)$|(?:play|search) (.+) on youtube/i, (m) => open("https://www.youtube.com/results?search_query=" + encodeURIComponent(m[1] || m[2]))],
    [/google (?:par|pe) (.+?) (?:search|dhundo|khojo)(?: karo)?$|(?:google|search google for) (.+)/i, (m) => open("https://www.google.com/search?q=" + encodeURIComponent(m[1] || m[2]))],
    [/(youtube|gmail|github)\b.*(kholo|open)|open (youtube|gmail|github)/i, (m) => open({ youtube: "https://youtube.com", gmail: "https://mail.google.com", github: "https://github.com" }[(m[1] || m[3]).toLowerCase()])],
    [/(analy[sz]e|fix).*code|code.*(fix|theek|analy[sz]e|check)/i, press("btn-analyze", "doctor", "Code analysis shuru kar diya.")],
    [/baseline|बेसलाइन/i, press("btn-wb-baseline", "workbench", "Baseline chala diya.")],
    [/(start|shuru|chalao|run).*repair|repair.*(start|shuru|chalao|karo)/i, press("btn-wb-repair", "workbench", "Repair shuru kar diya. Approve aap karoge.")],
    [/docker.*(test|check)/i, press("btn-docker-selftest", "tester", "Docker self test chalu hai.")],
    [/(test|check).*model|model.*(test|check)/i, press("btn-check-provider", "models", "Model test kar raha hoon.")],
    [/copy.*code|code.*copy/i, press("btn-copy-fixed", "doctor", "Copy button daba diya.")],
    [/download.*code|code.*download/i, press("btn-dl-fixed", "doctor", "Download shuru kiya.")],
    [/(clear chat|chat (clear|saaf))/i, press("btn-clear-chat", "home", "Chat saaf kar di.")],
    [/(?:app|website|project|game) (?:banao|bana do)|^(?:build|make|create) .*(?:app|website|project|game)/i, (m) => {
      $("nav-builder")?.click();
      if (!$("bx-idea")) return say("Builder screen load nahi hui.");
      $("bx-idea").value = m.input; $("bx-plan").click(); say("Plan bana raha hoon. Dekh kar generate dabana.");
    }],
    [/(time|samay|kitne baje|टाइम|समय|कितने बजे)/i, () => say("Abhi " + new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) + " hue hain."), 5],
    [/(open|show|kholo|dikhao|खोलो|दिखाओ|ओपन)/i, (m) => {
      const hit = screens.find(([, re]) => re.test(m.input));
      if (!hit) return chat(m.input);
      $("nav-" + hit[0])?.click(); say(hit[0] + " khol diya.");
    }],
  ];

  async function chat(text) {
    const p = add("JARVIS", "…");
    setState("thinking"); deaf();
    speaking = true;                                      // stay deaf until the answer is spoken
    try {
      const repo = window.jarvisRepo;
      const r = await fetch("/api/voice", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.slice(0, 2000), history, context: repo ? JSON.stringify({ name: repo.name, ...repo.report }).slice(0, 3000) : "" }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || "Request failed");
      p.textContent = d.reply;
      history.push("User: " + text, "JARVIS: " + d.reply);
      history.splice(0, history.length - 10);
      speak(d.reply);
    } catch (e) { p.textContent = "Jawab nahi mila: " + e.message; resume(); }
  }

  function ask(text) {
    text = text.trim().replace(/[.।]+$/, "");
    if (!text) return;
    add("You", text);
    for (const [re, run, maxWords] of commands) {
      if (maxWords && text.split(/\s+/).length > maxWords) continue;
      const m = text.match(re);
      if (m) return run(m);
    }
    chat(text);
  }

  input.onkeydown = (e) => { if (e.key === "Enter") { ask(input.value); input.value = ""; } };
  const talk = () => { panel.hidden = false; if (!SR) return add("JARVIS", "Is browser mein voice nahi chalti. Chrome ya Edge use karo, ya type karo."); if (speaking) hush(); if (!handsFree) { deaf(); listen(); } };
  mic.onclick = talk;
  free.onclick = () => (SR ? setHandsFree(!handsFree) : talk());
  quiet.onclick = hush;
  lang.onchange = () => { if (handsFree) setHandsFree(true); };
  $("btn-voice")?.addEventListener("click", () => setHandsFree(false), true);   // one mic at a time
  document.addEventListener("keydown", (e) => { if (e.altKey && e.code === "KeyJ") { e.preventDefault(); talk(); } });
  setState("idle");
  add("JARVIS", "Namaste. Hands-free on karo aur “Jarvis, help” bolo.");
})();
