/* Chairside demo for a dental clinic. Static, sample data only, nothing leaves the browser. */
(function () {
  "use strict";
  const D = window.DEMO;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const app = $("#app");
  const money = (n) => "$" + Math.round(n).toLocaleString("en-AU");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const ICONS = {
    mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    skip: '<path d="M5 4l10 8-10 8zM19 5v14"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.9-3M4 13a8 8 0 0 0 14.9 3"/><path d="M4 4v4h4M20 20v-4h-4"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    coins: '<circle cx="9" cy="9" r="6"/><path d="M15.5 9.5a6 6 0 1 1-6 6"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    tooth: '<path d="M7 3c-2.5 0-4 2-4 5 0 3 1.5 5 2 8 .4 2.6 1 5 2.5 5s1.7-3 2.2-5c.3-1 .7-1.5 2.3-1.5s2 .5 2.3 1.5c.5 2 .7 5 2.2 5s2.1-2.4 2.5-5c.5-3 2-5 2-8 0-3-1.5-5-4-5-2 0-3 1-5 1S9 3 7 3z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    handover: '<path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7"/>'
  };
  const ic = (n, extra) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${extra || ""}>${ICONS[n]}</svg>`;

  // ---------- State ----------
  const fresh = () => ({
    consent: null, consentAt: "", scribe: "day", chartEdits: {}, mDone: false, line: 0, word: 0, playing: false, speed: 1,
    noteTab: "note", tooth: 16, ko: false, syncStep: -1, pmsTab: "notes",
    quoteSent: false, opt: "A", pay: "full", signed: false, signedAt: "", sigMode: "draw", sigInk: false,
    filter: "all", q: "", done: {}, chaseSel: 1, payments: {}, noteEdited: false, stage: {}, flags: { 3: true }
  });
  let S = fresh();
  let timer = null;

  // ---------- Helpers ----------
  function toast(msg) {
    const old = $(".toast"); if (old) old.remove();
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 3600);
  }
  function notBuilt(btn, text) {
    const host = btn.closest("[data-nb-host]") || btn.parentElement;
    let n = host.querySelector(":scope > .nb-wrap");
    if (!n) { n = document.createElement("div"); n.className = "nb-wrap"; host.appendChild(n); }
    n.innerHTML = `<span class="nb" role="status">${esc(text)}</span>`;
    clearTimeout(n._t); n._t = setTimeout(() => n.remove(), 7000);
  }
  
  function stopTimer() { clearTimeout(timer); timer = null; }

  function modal(html, wide) {
    closeModal();
    const o = document.createElement("div"); o.className = "overlay"; o.id = "overlay";
    o.innerHTML = `<div class="modal${wide ? " wide" : ""}" role="dialog" aria-modal="true">${html}</div>`;
    o.addEventListener("mousedown", (e) => { if (e.target === o) closeModal(); });
    document.body.appendChild(o); document.body.style.overflow = "hidden";
    const f = o.querySelector("[data-autofocus]") || o.querySelector(".modal-head .icon-btn"); if (f) f.focus();
    return o;
  }
  function closeModal() { const o = $("#overlay"); if (o) o.remove(); document.body.style.overflow = ""; }
  const modalHead = (title, sub) => `<div class="modal-head"><div class="spacer"><h2>${title}</h2>${sub ? `<p class="muted small">${sub}</p>` : ""}</div><button class="icon-btn" data-act="close" aria-label="Close" title="Close">${ic("x")}</button></div>`;

  // ---------- Router ----------
  function route() {
    stopTimer(); closeModal(); closePop();
    const h = location.hash.replace(/^#\/?/, "");
    const [page, sub] = h.split("/");
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.dataset.page === (page || "home")));
    if (page === "scribe") renderScribe();
    else if (page === "manager") renderManager(sub || "board");
    else if (page === "ideas") renderIdeas();
    else renderHome();
    window.scrollTo(0, 0);
  }

  // ---------- Home ----------
  function renderHome() {
    document.title = "Chairside: a dental assistant for Nambour Dental";
    const steps = [
      ["shield", "var(--green-soft)", "var(--green)", "Patient says yes", "Consent recorded in the chart"],
      ["mic", "var(--accent-soft)", "var(--accent)", "It listens while you work", "Phone on the bench, no typing"],
      ["tooth", "var(--amber-soft)", "var(--amber)", "Dental note, not a GP note", "FDI teeth, item numbers, recall, letters"],
      ["sync", "var(--blue-soft)", "var(--blue)", "Straight into Dental4Windows / Web", "Notes, chart, plan, recall. No copy and paste"],
      ["coins", "var(--violet-soft)", "var(--violet)", "Quote, sign, chase, get paid", "Your practice manager's day, done for her"]
    ];
    app.innerHTML = `
      <section class="hero">
        <div>
          <h1>Your notes write themselves, and land in the chart.</h1>
          <p class="lead">A dental assistant for Nambour Dental: it listens to the consult, writes a proper dental note, puts it into Dental4Windows or Dental4Web for you, then helps Grace turn the plan into a signed quote and money in the bank.</p>
          <p class="ko ko-text">원장님, 진료 노트부터 견적과 미수금 관리까지, 치과에 맞춘 AI 비서를 2분 안에 보여드립니다.</p>
          <div class="row">
            <a class="btn primary big" href="#/scribe">${ic("play")} Start the 2-minute demo</a>
            <a class="btn ghost" href="#/ideas">What else it can do</a>
          </div>
        </div>
        <div class="hero-visual"><div class="flow">
          ${steps.map((s) => `<div class="flow-step"><div class="dot" style="background:${s[1]};color:${s[2]}">${ic(s[0])}</div><div><b>${s[3]}</b><span>${s[4]}</span></div></div>`).join("")}
        </div></div>
      </section>
      <section class="grid three pillars">
        <a class="card pillar" href="#/scribe">
          <div class="badge-ico" style="background:var(--accent-soft);color:var(--accent)">${ic("mic")}</div>
          <h3>Dental scribe</h3>
          <ul><li>Consent first, on the record</li><li>Live transcript of the consult</li><li>SOAP note, tooth chart, item numbers</li><li>Patient summary and referral letter</li><li>Syncs to Dental4Windows and Dental4Web</li></ul>
          <span class="go">Try it ${ic("arrow")}</span>
        </a>
        <a class="card pillar" href="#/manager">
          <div class="badge-ico" style="background:var(--violet-soft);color:var(--violet)">${ic("coins")}</div>
          <h3>Practice manager</h3>
          <ul><li>Quote built from the consult</li><li>Health fund estimate and gap</li><li>Patient signs on their phone</li><li>Automatic chase-ups</li><li>Money owed, without the Excel</li></ul>
          <span class="go">Open Grace's day ${ic("arrow")}</span>
        </a>
        <a class="card pillar" href="#/ideas">
          <div class="badge-ico" style="background:var(--amber-soft);color:var(--amber)">${ic("spark")}</div>
          <h3>What else AI can do</h3>
          <ul><li>Fill cancelled gaps</li><li>Fund pre-approval letters</li><li>A second look at X-rays</li><li>Explanations in Korean</li><li>Morning huddle, lab cases, reviews</li></ul>
          <span class="go">See the ideas ${ic("arrow")}</span>
        </a>
      </section>
      <section class="card compare">
        <div class="card-head"><h3>Why not a general medical scribe?</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th></th><th>General medical scribe</th><th>Chairside for dentists</th></tr></thead>
          <tbody>
            <tr><td>Gets the note into your practice software</td><td class="no">You copy and paste it</td><td class="yes">Writes it into Dental4Windows or Dental4Web</td></tr>
            <tr><td>Speaks dentistry</td><td class="no">GP-style note</td><td class="yes">FDI tooth numbers, surfaces, odontogram</td></tr>
            <tr><td>Item numbers</td><td class="no">None</td><td class="yes">ADA schedule items, fees, fund estimate</td></tr>
            <tr><td>After the consult</td><td class="no">Stops at the note</td><td class="yes">Quote, e-signature, chase-ups, money owed</td></tr>
            <tr><td>Korean-speaking patients</td><td class="no">English only</td><td class="yes">Aftercare and explanations in Korean</td></tr>
          </tbody>
        </table></div>
      </section>`;
  }

  // ---------- Scribe ----------
  function stepper() {
    const order = ["consent", "consult", "note", "sync"];
    const map = { consent: 0, consult: 1, writing: 1, note: 2, sync: 3, synced: 3 };
    const cur = map[S.scribe];
    const names = ["Consent", "Consult", "Note", "Dental4Windows"];
    return `<div class="stepper">${order.map((_, i) => `<div class="step ${i < cur || (S.scribe === "synced" && i === 3) ? "done" : i === cur ? "on" : ""}"><span class="n">${i < cur || (S.scribe === "synced" && i === 3) ? ic("check", ' style="width:13px;height:13px"') : i + 1}</span>${names[i]}</div>`).join("")}</div>`;
  }
  function patientStrip() {
    const p = D.patient;
    return `<div class="card patient"><div class="avatar">${p.initials}</div>
      <div><b>${p.name}</b> <span class="muted small">· ${p.age} · file ${p.fileNo}</span>
      <div class="kv"><span>${p.appt}</span><span>${p.apptType}</span><span>${D.clinic.dentist}</span></div></div></div>`;
  }

  function renderScribe() {
    document.title = "Today · Chairside";
    if (S.scribe === "day") { app.innerHTML = dayView(); return; }
    const head = `<div class="crumb"><a href="#/scribe" data-act="to-day">${ic("back")} Today</a><span class="muted">/</span><b>${D.patient.name}</b></div>`;
    let body = "";
    if (S.scribe === "consent") body = consentView();
    else if (S.scribe === "consult" || S.scribe === "writing") body = consultView();
    else if (S.scribe === "note") body = noteView();
    else body = syncView();
    app.innerHTML = head + `<div class="grid" style="gap:14px">${patientStrip()}${body}</div>`;
    if (S.scribe === "consult") { paintTranscript(); if (S.playing) tick(); }
    if (S.scribe === "note") markHl();
    if (S.scribe === "writing") setTimeout(() => { if (S.scribe === "writing") { S.scribe = "note"; renderScribe(); } }, 1600);
    if (S.scribe === "sync") runSync();
  }

  function dayView() {
    const appts = D.today.map((a) => Object.assign({}, a, a.id === "m" && S.mDone ? { state: "done" } : {}));
    const left = appts.filter((a) => a.state !== "done").length;
    const stateCell = (a) => a.state === "done" ? '<span class="pill green">Note in D4W</span>' : a.state === "here" ? '<span class="pill amber">In the chair</span>' : '<span class="muted small">Booked</span>';
    const action = (a) => a.state === "done" ? `<button class="btn sm" data-act="${a.id === "m" ? "view-note" : "nb"}" data-nb="Earlier notes open from the patient's file in Dental4Windows (demo).">View note</button>`
      : a.id === "m" ? `<button class="btn primary sm" data-act="start-appt">${ic("mic")} Start consult</button>`
      : `<button class="btn sm" data-act="nb" data-nb="Only Margaret's consult is scripted in this demo.">${ic("mic")} Start consult</button>`;
    return `<div class="page-head"><div><h1>Today, Thu 10 Dec</h1><p class="muted">Dr Shin · ${appts.length} patients · ${left} to go</p></div></div>
      <div class="card"><div class="table-wrap"><table class="t day">
        <thead><tr><th>Time</th><th>Patient</th><th>Visit</th><th>Alerts</th><th>Status</th><th></th></tr></thead>
        <tbody>${appts.map((a) => `<tr class="${a.state}${a.id === "m" && !S.mDone ? " next" : ""}">
          <td class="num-l"><b>${a.time}</b><div class="muted small">${a.mins} min</div></td>
          <td><b>${a.name}</b> <span class="muted small">${a.age}</span></td>
          <td>${a.why}</td>
          <td><div class="row" style="gap:4px;flex-wrap:wrap">${a.alert ? `<span class="pill red">${a.alert}</span>` : ""}${a.ko ? '<span class="pill blue">한국어</span>' : ""}${a.owes ? `<span class="pill amber">Owes ${money(a.owes)}</span>` : ""}</div></td>
          <td>${stateCell(a)}</td>
          <td class="num" data-nb-host>${action(a)}</td></tr>`).join("")}</tbody></table></div></div>`;
  }

  function consentView() {
    if (S.consent === "no") {
      return `<div class="card pad grid" style="gap:14px">
        <div class="warn-banner">${ic("x")} Patient said no. Nothing is recorded for this visit.</div>
        <p>Write the notes the usual way. The choice is saved on the patient's file, so next time the scribe asks again rather than assuming.</p>
        <div class="row"><button class="btn" data-act="consent-undo">${ic("back")} Back to consent</button></div></div>`;
    }
    if (S.consent === "yes") {
      return `<div class="grid two">
        <div class="card pad grid" style="gap:14px">
          <div class="ok-banner">${ic("check")} Patient agreed. Ready to listen.</div>
          <p>Put the phone on the bench and work as normal. You will not need to look at it.</p>
          <div class="row" data-nb-host>
            <button class="btn primary big" data-act="start">${ic("mic")} Start consult</button>
            <button class="btn ghost" data-act="nb" data-nb="Live microphone: demo, not built yet. This demo plays a scripted consult so it works anywhere.">Use my microphone</button>
          </div>
        </div>
        <div class="card"><div class="card-head">${ic("shield")}<h3>Consent record</h3><span class="spacer"></span><span class="pill green">Saved to file</span></div>
          <div class="card-body"><dl class="record">
            <dt>Patient</dt><dd>${D.patient.name} (${D.patient.fileNo})</dd>
            <dt>Consent</dt><dd>Verbal, for AI note-taking</dd>
            <dt>Asked by</dt><dd>${D.clinic.dentist}</dd>
            <dt>Time</dt><dd>${S.consentAt}, Thu 10 Dec 2026</dd>
            <dt>Audio</dt><dd>Not kept. Transcribed live, then discarded</dd>
            <dt>Transcript</dt><dd>Deleted 7 days after the note is approved</dd>
            <dt>Data stays in</dt><dd>Australia</dd>
          </dl></div></div></div>`;
    }
    return `<div class="card pad grid" style="gap:16px; max-width:760px">
      <h2>First, ask the patient</h2>
      <div class="say">"I use an assistant that listens and writes my notes, so I can look at you instead of the screen. The recording isn't kept. Is that alright with you?"</div>
      <div class="row">
        <button class="btn primary big" data-act="consent-yes">${ic("check")} Patient agreed</button>
        <button class="btn" data-act="consent-no">Patient said no</button>
      </div></div>`;
  }

  function consultView() {
    const writing = S.scribe === "writing";
    const total = D.script.length;
    const done = S.line >= total;
    return `<div class="grid side">
      <div class="card">
        <div class="card-head">
          <span class="live ${S.playing ? "" : "paused"}" id="live"><span class="pulse"></span>${done ? "Consult finished" : S.playing ? "Listening" : "Paused"}</span>
          <div class="wave ${S.playing ? "" : "paused"}" id="wave" aria-hidden="true">${"<i></i>".repeat(5)}</div>
          <span class="spacer"></span>
          <span class="muted small" id="clock"></span>
        </div>
        <div class="progress"><div id="prog"></div></div>
        <div class="transcript" id="transcript" aria-live="polite"></div>
        <div class="card-head" style="border-top:1px solid var(--line);border-bottom:0" data-nb-host>
          ${done ? `<button class="btn primary big" data-act="write" ${writing ? "disabled" : ""}>${writing ? '<span class="spin"></span> Writing the note' : ic("file") + " Write the note"}</button>` :
            `<button class="btn primary" data-act="toggle" id="toggleBtn">${S.playing ? ic("pause") + " Pause" : ic("play") + " Resume"}</button>
             <button class="icon-btn" data-act="speed" title="Speed: ${S.speed}x" aria-label="Change speed">${S.speed}x</button>
             <span class="spacer"></span>
             <button class="btn ghost" data-act="skip">${ic("skip")} Skip to end</button>`}
        </div>
      </div>
      <div class="card">
        <div class="card-head">${ic("spark")}<h3>Picking up</h3></div>
        <div class="picks" id="picks"><p class="muted small" id="picksEmpty">Clinical details appear here as they are said.</p></div>
      </div></div>`;
  }

  function paintTranscript() {
    const box = $("#transcript"); if (!box) return;
    const lines = D.script;
    let html = "";
    for (let i = 0; i < Math.min(S.line + 1, lines.length); i++) {
      const l = lines[i];
      const words = l.text.split(" ");
      const shown = i < S.line ? l.text : words.slice(0, S.word).join(" ");
      if (i === S.line && S.word === 0) continue;
      const who = l.who === "dr" ? "Dr Shin" : l.who === "pt" ? "Margaret" : "Sue (nurse)";
      html += `<div class="utt ${l.who}${i === S.line ? " cur" : ""}"><div class="who">${who}<span class="t">${l.t}</span></div><div class="txt">${esc(shown)}${i === S.line ? '<span class="caret"></span>' : ""}</div></div>`;
    }
    box.innerHTML = html || '<p class="muted small">Listening...</p>';
    box.scrollTop = box.scrollHeight;
    const picks = $("#picks");
    const got = lines.slice(0, S.line).filter((l) => l.pick);
    if (picks) {
      if (got.length) picks.innerHTML = got.map((l) => pickHTML(l.pick)).join("");
    }
    const prog = $("#prog"); if (prog) prog.style.width = Math.round((S.line / lines.length) * 100) + "%";
    const clock = $("#clock"); if (clock) clock.textContent = (lines[Math.min(S.line, lines.length - 1)] || {}).t || "";
  }
  const pickHTML = (p) => `<div class="pick"><span class="tag pill ${p.c}">${esc(p.tag)}</span><span>${esc(p.text)}</span></div>`;

  function tick() {
    stopTimer();
    if (!S.playing || S.scribe !== "consult") return;
    const lines = D.script;
    if (S.line >= lines.length) { S.playing = false; renderScribe(); return; }
    const words = lines[S.line].text.split(" ");
    let delay = 55 / S.speed;
    if (S.word < words.length) { S.word++; }
    else {
      const p = lines[S.line].pick;
      S.line++; S.word = 0; delay = 320 / S.speed;
      if (p) { const box = $("#picks"); const e = $("#picksEmpty"); if (e) e.remove(); if (box) { box.insertAdjacentHTML("beforeend", pickHTML(p)); } }
    }
    updateLive();
    if (S.line >= lines.length) { S.playing = false; renderScribe(); return; }
    timer = setTimeout(tick, delay);
  }
  function updateLive() {
    const box = $("#transcript"); if (!box) return;
    const lines = D.script; const l = lines[S.line]; if (!l) return;
    let last = box.querySelector(".utt.cur");
    if (S.word === 0) { const c = box.querySelector(".caret"); if (c) c.remove(); if (last) last.classList.remove("cur"); }
    if (S.word === 1 || !last) {
      const empty = box.querySelector("p.muted"); if (empty) empty.remove();
      const who = l.who === "dr" ? "Dr Shin" : l.who === "pt" ? "Margaret" : "Sue (nurse)";
      box.insertAdjacentHTML("beforeend", `<div class="utt ${l.who} cur"><div class="who">${who}<span class="t">${l.t}</span></div><div class="txt"></div></div>`);
      last = box.querySelector(".utt.cur");
    }
    if (S.word > 0 && last) { last.querySelector(".txt") ? last.querySelector(".txt").innerHTML = esc(l.text.split(" ").slice(0, S.word).join(" ")) + '<span class="caret"></span>' : null; }
    box.scrollTop = box.scrollHeight;
    const prog = $("#prog"); if (prog) prog.style.width = Math.round((S.line / lines.length) * 100) + "%";
    const clock = $("#clock"); if (clock) clock.textContent = l.t;
  }

  // ----- Note -----
  function noteView() {
    const tabs = [["note", "Clinical note"], ["items", "Item numbers"], ["recall", "Recall and bookings"], ["patient", "For the patient"], ["referral", "Referral letter"]];
    if (S.noteTab === "chart") S.noteTab = "note";
    return `<div class="note-split">
      <div class="card">
        <div class="tabs" role="tablist">${tabs.map((t) => `<button class="tab ${S.noteTab === t[0] ? "on" : ""}" role="tab" data-act="notetab" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
        <div class="card-body">${noteTabBody()}</div>
      </div>
      <div class="card chart-card">
        <div class="card-head"><h3>Chart</h3><span class="spacer"></span><span class="muted small">FDI</span></div>
        <div class="card-body">${chartHTML()}</div>
      </div>
    </div>
    <div class="approve-bar"><span class="muted small">Written from the 3 minute consult. Change anything before you approve.</span><span class="spacer"></span>
      <button class="btn primary big" data-act="sync">${ic("sync")} Approve and save to Dental4Windows</button></div>`;
  }

  function noteTabBody() {
    const t = S.noteTab;
    if (t === "note" && S.noteHTML) return `<div class="note" id="noteDoc">${S.noteHTML}</div>`;
    if (t === "note") return `<div class="note" id="noteDoc">
      <div class="warn-banner" style="margin-bottom:14px">${ic("pen")} One thing to confirm: anaesthetic and material for the 46 filling were not said out loud.</div>
      <section class="nblock"><h4>Subjective</h4><div class="nb-body" contenteditable="true">
        <p>Sharp pain upper right on biting, 3 weeks, worse on release; cold sensitive, settles in 1 to 2 seconds. Recurrent soreness lower left wisdom tooth region, twice this year.</p>
        <p>Medical history: hypertension, amlodipine. No allergies. No changes.</p>
      </div></section>
      <section class="nblock"><h4>Objective</h4><div class="nb-body" contenteditable="true"><ul>
        <li data-tooth="16"><button class="tref" contenteditable="false" data-act="tooth" data-n="16">16</button> large MOD amalgam, crack line through mesiolingual cusp. Bite test positive on release, cold normal and brief, not tender to percussion.</li>
        <li data-tooth="46"><button class="tref" contenteditable="false" data-act="tooth" data-n="46">46</button> occlusal caries; bitewings show shallow dentine involvement.</li>
        <li data-tooth="38"><button class="tref" contenteditable="false" data-act="tooth" data-n="38">38</button> partially erupted, operculum inflamed.</li>
        <li>Calculus lower anteriors. Gingiva otherwise healthy.</li>
        <li>Radiographs: 2 bitewings (022 x2).</li>
      </ul></div></section>
      <section class="nblock"><h4>Assessment</h4><div class="nb-body" contenteditable="true"><ul>
        <li data-tooth="16">16 cracked tooth (mesiolingual cusp), pulp vital.</li>
        <li data-tooth="46">46 occlusal caries.</li>
        <li data-tooth="38">38 recurrent pericoronitis.</li>
      </ul></div></section>
      <section class="nblock"><h4>Plan</h4><div class="nb-body" contenteditable="true"><ul>
        <li>Today: scale and clean, topical fluoride, 46 O composite. <mark style="background:var(--amber-soft)">Local anaesthetic and material: to confirm.</mark></li>
        <li data-tooth="16"><button class="tref" contenteditable="false" data-act="tooth" data-n="16">16</button> ceramic crown (613) with provisional (631). Gold crown discussed as alternative; risk of fracture and loss of tooth if untreated explained. Quote and fund estimate by practice manager. Avoid hard chewing on the right.</li>
        <li data-tooth="38"><button class="tref" contenteditable="false" data-act="tooth" data-n="38">38</button> referral to oral surgeon for removal; OPG at surgeon.</li>
        <li>Recall 6 months: exam, scale and clean.</li>
      </ul></div></section>
      <section class="nblock"><h4>Consent</h4><div class="nb-body" contenteditable="true">
        <p>Verbal consent for AI note-taking at ${S.consentAt || "10:00"}. Treatment options, risks and costs discussed; patient to receive written quote.</p>
      </div></section>
    </div>`;
    if (t === "chart") return chartHTML();
    if (t === "items") {
      const rows = D.itemsToday.map((i) => `<tr><td><span class="code">${i.code}</span></td><td>${i.desc}</td><td>${i.tooth || "<span class='muted'>-</span>"}</td><td class="num">${i.qty}</td><td class="num">${money(i.fee * i.qty)}</td></tr>`).join("");
      const tot = D.itemsToday.reduce((a, i) => a + i.fee * i.qty, 0);
      const plan = D.plan.A.items.map((i) => `<tr><td><span class="code">${i.code}</span></td><td>${i.desc}</td><td>${i.tooth}</td><td class="num">${i.qty}</td><td class="num">${money(i.fee)}</td></tr>`).join("");
      return `<h3 style="margin-bottom:8px">Done today</h3>
        <div class="table-wrap"><table class="t"><thead><tr><th>Item</th><th>Description</th><th>Tooth</th><th class="num">Qty</th><th class="num">Fee</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td colspan="4">Today's invoice</td><td class="num">${money(tot)}</td></tr></tfoot></table></div>
        <h3 style="margin:22px 0 8px">Treatment plan</h3>
        <div class="table-wrap"><table class="t"><thead><tr><th>Item</th><th>Description</th><th>Tooth</th><th class="num">Qty</th><th class="num">Fee</th></tr></thead><tbody>${plan}</tbody></table></div>
        <p class="muted small" style="margin-top:12px">Item numbers from the Australian Schedule of Dental Services and Glossary. Fees are sample fees; the real version uses your fee schedule.</p>`;
    }
    if (t === "recall") return `<div class="grid" style="gap:10px">
      ${[["Recall: check-up and clean", "Early June 2027 (6 months)", "Email reminder 2 weeks before", "Set in recall"],
         ["Crown preparation, 16", "60 min with Dr Shin", "After the quote is signed", "Book"],
         ["Crown fit, 16", "30 min, about 2 weeks after prep", "Lab case linked", "Book"],
         ["Oral surgeon referral, 38", "Letter ready to send", "Follow up in 3 weeks if no reply", "Remind me"]].map((r, i) => `
        <div class="slot" style="grid-template-columns:1fr auto" data-nb-host><div><b>${r[0]}</b><div class="muted small">${r[1]} · ${r[2]}</div></div>
        <button class="btn" data-act="recall" data-i="${i}">${r[3] === "Set in recall" ? ic("check") + " Set" : r[3]}</button></div>`).join("")}</div>`;
    if (t === "patient") {
      const en = `<p>Hi Margaret,</p><p>Here is a summary of today's visit.</p>
        <p>We cleaned your teeth, put on fluoride, and filled a small hole in a lower right back tooth.</p>
        <p>The pain on the upper right is from a crack in a back tooth. A crown (a cap over the tooth) will hold it together and stop it splitting. Grace will send you a quote with your health fund estimate.</p>
        <p>Your lower left wisdom tooth keeps getting infected. We are referring you to an oral surgeon to have it taken out.</p>
        <p>After today's filling, your lip may stay numb for 2 to 3 hours, so avoid hot drinks and chewing until it wears off. Until the crown is done, chew on the left side and avoid hard food like nuts and ice.</p>
        <p>Your next check-up and clean is in June 2027. We'll email you two weeks before.</p><p>Kind regards,</p>`;
      const ko = `<p>마거릿 님, 안녕하세요.</p><p>오늘 진료 내용을 정리해 드립니다.</p>
        <p>스케일링과 불소 도포를 하고, 오른쪽 아래 어금니의 작은 충치를 치료했습니다.</p>
        <p>오른쪽 위 통증은 어금니에 금이 가서 생긴 것입니다. 크라운(치아를 덮는 씌우개)을 하면 치아가 쪼개지지 않게 잡아 줍니다. 건강보험 예상 환급액이 들어간 견적서를 그레이스가 보내 드립니다.</p>
        <p>왼쪽 아래 사랑니에 염증이 반복되어, 발치를 위해 구강외과 선생님께 의뢰합니다.</p>
        <p>오늘 치료 후 입술 마취가 2~3시간 정도 남을 수 있으니, 풀릴 때까지 뜨거운 음료와 씹는 것을 피해 주세요. 크라운 치료 전까지는 왼쪽으로 씹고, 견과류나 얼음 같은 딱딱한 음식은 피해 주세요.</p>
        <p>다음 검진과 스케일링은 2027년 6월입니다. 2주 전에 이메일로 알려 드릴게요.</p><p>감사합니다.</p>`;
      return `<div class="row" style="margin-bottom:14px">
          <button class="chip ${S.ko ? "" : "on"}" data-act="lang" data-ko="0">English</button>
          <button class="chip ${S.ko ? "on" : ""}" data-act="lang" data-ko="1">한국어</button>
          <span class="spacer"></span>
          <button class="btn" data-act="send-summary">${ic("send")} Send to Margaret</button></div>
        <div class="email"><div class="email-head"><span><b>From:</b> Dr Hector Shin, Nambour Dental Practice</span><span><b>To:</b> ${D.patient.name}</span><span><b>Subject:</b> ${S.ko ? "오늘 진료 내용 (Nambour Dental Practice)" : "Your visit today at Nambour Dental Practice"}</span></div>
        ${brandEmail(S.ko ? ko : en, { name: S.ko ? "신오철 원장 (Dr Hector Shin)" : "Dr Hector Shin", role: S.ko ? "치과의사, Nambour Dental Practice" : "Dentist, Nambour Dental Practice", foot: S.ko ? "궁금한 점은 이 이메일에 답장하시거나 전화 주세요." : "Questions about today? Reply to this email or give us a call.", ko: S.ko, editable: true })}</div>`;
    }
    if (t === "referral") return `<div class="row" style="margin-bottom:14px" data-nb-host>
        <span class="muted small spacer">Today's bitewings attached. Sent as a secure message after you approve.</span>
        <button class="btn" data-act="nb" data-nb="Download as PDF: demo, not built yet. The synced letter is saved in the patient's correspondence.">${ic("download")} PDF</button></div>
      <div class="email"><div class="email-head"><span><b>To:</b> Dr Alan Reid, Oral and Maxillofacial Surgeon (sample)</span><span><b>Re:</b> ${D.patient.name}, DOB ${D.patient.dob}</span><span><b>Attached:</b> 2 bitewing radiographs, 10 Dec 2026</span></div>
      ${brandEmail(`<p>Dear Dr Reid,</p>
        <p>Thank you for seeing Mrs Margaret Ellis, aged 54, for assessment and removal of her lower left third molar (38).</p>
        <p>The 38 is partially erupted with an inflamed operculum. Margaret reports two episodes of pericoronitis this year. An OPG has not been taken; I would be grateful if this could be arranged at your rooms.</p>
        <p>Medical history: hypertension, managed with amlodipine. No known drug allergies.</p>
        <p>Bitewing radiographs from today are attached. Please let me know if you need anything further.</p>
        <p>Kind regards,</p>`, { name: "Dr Hector Shin", role: "Dentist, Nambour Dental Practice", foot: "Confidential. Contains patient health information for the addressed clinician only.", editable: true })}</div>`;
    return "";
  }

  function toothSVG(n, st) {
    const fills = { plan: ["#f8deb0", "#a5650f"], today: ["#c4e6d0", "#1d7a46"], refer: ["#ded2f6", "#6a3fc0"], existing: ["#d9dee5", "#7c8794"], missing: ["none", "#b7c0ca"], "": ["#ffffff", "#b3bcc7"] };
    const [f, s] = fills[st || ""];
    const upper = n < 30;
    const molar = n % 10 >= 6, pre = n % 10 >= 4 && n % 10 < 6;
    const roots = molar ? '<path d="M7 18 L9 3 Q11 1 12.5 4 L14.5 18 Z"/><path d="M17.5 18 L19.5 4 Q21 1 23 3 L25 18 Z"/>' : pre ? '<path d="M10 18 L13 3 Q16 0 19 3 L22 18 Z"/>' : '<path d="M11 18 L14 2 Q16 0 18 2 L21 18 Z"/>';
    const crown = molar ? '<rect x="5" y="16" width="22" height="19" rx="6"/>' : pre ? '<rect x="7" y="16" width="18" height="19" rx="7"/>' : '<path d="M8 16 H24 L22.5 33 Q16 37 9.5 33 Z"/>';
    const dash = st === "missing" ? ' stroke-dasharray="3 2"' : "";
    const xmark = st === "missing" ? '<path d="M7 20 L25 34 M25 20 L7 34" stroke="#b7c0ca" stroke-width="1.5"/>' : "";
    return `<svg viewBox="0 0 32 38" aria-hidden="true"><g ${upper ? "" : 'transform="translate(0,38) scale(1,-1)"'} fill="${f}" stroke="${s}" stroke-width="1.5"${dash}>${roots}${crown}</g>${xmark}</svg>`;
  }
  function markHl() { document.querySelectorAll("#noteDoc [data-tooth]").forEach((li) => li.classList.toggle("hl", +li.dataset.tooth === S.tooth)); }
  function refreshChart() { const b = $(".chart-card .card-body"); if (b) b.innerHTML = chartHTML(); markHl(); }
  const TOOTH_STATES = [["", "Sound"], ["existing", "Existing work"], ["plan", "Planned"], ["today", "Done today"], ["refer", "Referred"], ["missing", "Missing"]];
  const chartOf = (n) => Object.assign({ s: "", label: "" }, D.chart[n] || {}, S.chartEdits[n] || {});
  function chartHTML() {
    const up = [18, 17, 16, 15, 14, 13, 12, 11, null, 21, 22, 23, 24, 25, 26, 27, 28];
    const lo = [48, 47, 46, 45, 44, 43, 42, 41, null, 31, 32, 33, 34, 35, 36, 37, 38];
    const row = (arr) => arr.map((n) => n === null ? '<span class="mid"></span>' : `<button class="tooth ${S.tooth === n ? "sel" : ""}" data-act="tooth" data-n="${n}" aria-label="Tooth ${n}" title="Tooth ${n}">${n < 30 ? `<span class="num">${n}</span>` : ""}${toothSVG(n, chartOf(n).s)}${n > 30 ? `<span class="num">${n}</span>` : ""}</button>`).join("");
    const c = chartOf(S.tooth);
    return `<div class="odo"><div class="odo-row">${row(up)}</div><div class="odo-row">${row(lo)}</div></div>
      <div class="tooth-edit">
        <div class="row" style="gap:8px"><b>Tooth ${S.tooth}</b>${S.chartEdits[S.tooth] ? '<span class="pill grey">Changed</span>' : ""}</div>
        <div class="pay-opts">${TOOTH_STATES.map((t) => `<button class="chip st-${t[0] || "sound"} ${c.s === t[0] ? "on" : ""}" data-act="tooth-state" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>
        <div class="editable tooth-label" contenteditable="true" id="toothLabel" data-n="${S.tooth}" aria-label="Note for tooth ${S.tooth}">${esc(c.label || "")}</div>
      </div>`;
  }

  // ----- Sync -----
  const SYNC = [
    ["Connect to Dental4Windows", "Nambour Dental practice server"],
    ["Find the patient", "Margaret Ellis, file 10482, DOB matches"],
    ["Write the clinical note", "Progress notes, 10 Dec 2026, Dr Shin"],
    ["Add today's items", "011, 022 x2, 114, 121, 531 on 46"],
    ["Add the treatment plan", "16: 613 and 631, status: quoted"],
    ["Update the tooth chart", "16, 46, 38"],
    ["Set the recall", "6 months, check-up and clean"],
    ["Save the referral letter", "Correspondence, attached to file"]
  ];
  function syncView() {
    const synced = S.scribe === "synced";
    const list = SYNC.map((s, i) => {
      const st = synced || i < S.syncStep ? "done" : i === S.syncStep ? "doing" : "";
      return `<div class="sync-item ${st}" data-i="${i}"><span class="st">${st === "done" ? ic("check", ' style="width:13px;height:13px"') : st === "doing" ? '<span class="spin dark"></span>' : ""}</span><span>${s[0]}</span><span class="detail">${s[1]}</span></div>`;
    }).join("");
    return `<div class="grid side">
      <div class="grid" style="gap:14px">
      <div class="card"><div class="card-head">${ic("sync")}<h3>${synced ? "Saved in Dental4Windows" : "Writing to Dental4Windows"}</h3><span class="spacer"></span>${synced ? '<span class="pill green">Done in 4 seconds</span>' : ""}</div>
        <div class="card-body"><div class="sync-list" id="synclist">${list}</div></div>
        ${synced ? `<details class="disc"><summary>Audit trail</summary><div class="inner"><ul class="audit">
          <li><span class="when">${S.consentAt}</span><span>Verbal consent for AI note-taking recorded by Dr Shin</span></li>
          <li><span class="when">10:01</span><span>Consult started, audio processed live and not stored</span></li>
          <li><span class="when">10:04</span><span>Note drafted from transcript (24 lines)</span></li>
          <li><span class="when">10:06</span><span>Note reviewed and approved by Dr Shin${S.noteEdited ? " (edited)" : ""}</span></li>
          <li><span class="when">10:06</span><span>Written to Dental4Windows: progress note, 6 items, 2 plan items, chart (3 teeth), recall, 1 letter</span></li>
          <li><span class="when">10:06</span><span>Read back from Dental4Windows and matched</span></li>
          <li><span class="when">17 Dec</span><span>Transcript scheduled for deletion</span></li>
        </ul></div></details>` : ""}
      </div>
      ${synced ? pmsMock() : ""}
      </div>
      <div class="card pad grid" style="gap:12px">
        ${synced ? `<div class="ok-banner">${ic("check")} Nothing to copy, nothing to paste.</div>
          <p>The plan is ready for Grace to quote. She gets a task now, with the fund estimate already worked out.</p>
          <a class="btn primary big" href="#/manager/quote">${ic("coins")} Build the quote</a>
          <button class="btn" data-act="next-patient">Back to today</button>`
        : `<p class="muted">Everything goes to the right place in the patient's file. You can carry on with the next patient.</p>`}
      </div></div>`;
  }
  function runSync() {
    stopTimer();
    const step = () => {
      if (S.scribe !== "sync") return;
      S.syncStep++;
      if (S.syncStep >= SYNC.length) { S.scribe = "synced"; renderScribe(); return; }
      const list = $("#synclist");
      if (list) list.querySelectorAll(".sync-item").forEach((el, i) => {
        const st = i < S.syncStep ? "done" : i === S.syncStep ? "doing" : "";
        el.className = "sync-item " + st;
        el.querySelector(".st").innerHTML = st === "done" ? ic("check", ' style="width:13px;height:13px"') : st === "doing" ? '<span class="spin dark"></span>' : "";
      });
      timer = setTimeout(step, 520);
    };
    timer = setTimeout(step, 250);
  }
  function pmsMock() {
    const tabs = [["notes", "Progress notes"], ["items", "Treatment"], ["chart", "Chart"], ["recall", "Recalls"], ["letters", "Correspondence"]];
    let body = "";
    const nf = '<span class="new-flag">NEW</span>';
    if (S.pmsTab === "notes") body = `<table><tr><th style="width:90px">Date</th><th style="width:90px">Provider</th><th>Note</th></tr>
      <tr class="new"><td>10/12/2026${nf}</td><td>H. Shin</td><td>S: Sharp pain UR on biting 3/52, worse on release, cold sens. Recurrent pericoronitis LL8 x2 this yr. MHx: HTN, amlodipine. NKDA.<br>O: 16 lg MOD amalgam, crack ML cusp, bite test +ve on release, cold N, TTP -ve. 46 occ caries (BW: shallow dentine). 38 part erupted, operculum inflamed. Calculus LL ant.<br>A: 16 cracked tooth, vital. 46 caries. 38 pericoronitis.<br>P: S&amp;C, F, 46 O comp. 16 crown 613/631 quoted. Refer OMFS 38. Recall 6/12.<br>Consent: verbal for AI notes, ${S.consentAt}.</td></tr>
      <tr><td>12/06/2026</td><td>H. Shin</td><td>Periodic exam, S&amp;C, F. No caries detected. Recall 6/12.</td></tr></table>`;
    if (S.pmsTab === "items") body = `<table><tr><th>Item</th><th>Tooth</th><th>Description</th><th>Status</th><th>Fee</th></tr>
      ${D.itemsToday.map((i) => `<tr class="new"><td>${i.code}</td><td>${i.tooth || ""}</td><td>${i.desc}${i.qty > 1 ? " x" + i.qty : ""}</td><td>Completed</td><td>${money(i.fee * i.qty)}</td></tr>`).join("")}
      ${D.plan.A.items.map((i) => `<tr class="new"><td>${i.code}</td><td>${i.tooth}</td><td>${i.desc}</td><td>Planned</td><td>${money(i.fee)}</td></tr>`).join("")}</table>`;
    if (S.pmsTab === "chart") body = `<table><tr><th>Tooth</th><th>Surface</th><th>Condition</th></tr>
      <tr class="new"><td>16</td><td>MOD</td><td>Amalgam, cracked ML cusp. Planned: crown</td></tr>
      <tr class="new"><td>46</td><td>O</td><td>Composite restoration (today)</td></tr>
      <tr class="new"><td>38</td><td></td><td>Partially erupted. Referred for extraction</td></tr>
      <tr><td>26</td><td>MO</td><td>Amalgam</td></tr><tr><td>36</td><td></td><td>Crown</td></tr></table>`;
    if (S.pmsTab === "recall") body = `<table><tr><th>Recall type</th><th>Interval</th><th>Due</th><th>Reminder</th></tr>
      <tr class="new"><td>Exam, scale and clean</td><td>6 months</td><td>02/06/2027</td><td>Email, 2 weeks before</td></tr></table>`;
    if (S.pmsTab === "letters") body = `<table><tr><th>Date</th><th>To</th><th>Subject</th></tr>
      <tr class="new"><td>10/12/2026${nf}</td><td>Dr A. Reid, OMFS</td><td>Referral: removal of 38, recurrent pericoronitis</td></tr></table>`;
    return `<div class="card pad"><p class="muted small" style="margin-bottom:10px">What the patient's file looks like afterwards (mock of the Dental4Windows record)</p>
      <div class="pms"><div class="pms-bar"><span class="dots"><i></i><i></i><i></i></span>Dental4Windows: Ellis, Margaret (10482)</div>
      <div class="pms-tabs">${tabs.map((t) => `<button class="${S.pmsTab === t[0] ? "on" : ""}" data-act="pmstab" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
      <div class="pms-body">${body}</div></div></div>`;
  }

  // ---------- Manager ----------
  function boardRows() {
    return D.board.map((r) => {
      const extra = S.payments[r.id] || 0;
      const row = Object.assign({}, r, { paid: r.paid + extra });
      if (r.id === 1 && S.signed) { row.status = "signed"; row.next = S.pay === "full" ? "Signed today. Book crown prep" : S.pay === "deposit" ? "Signed today. Deposit requested" : "Signed today. 6 fortnightly payments set up"; }
      if (S.stage[r.id]) { row.status = S.stage[r.id]; if (S.stage[r.id] !== r.status) row.next = "Moved by Grace today"; }
      if (row.paid >= row.total) { row.status = "paid"; row.next = "Paid in full"; }
      return row;
    });
  }
  const statusPill = (s) => ({ quote: '<span class="pill blue">Quote sent</span>', plan: '<span class="pill violet">Payment plan</span>', overdue: '<span class="pill red">Overdue</span>', paid: '<span class="pill green">Paid</span>', deposit: '<span class="pill amber">Deposit stage</span>', signed: '<span class="pill green">Signed</span>' }[s]);

  function renderManager(sub) {
    document.title = "Practice manager · Chairside";
    const rows = boardRows();
    const owing = rows.filter((r) => r.status === "overdue").length;
    const awaiting = rows.filter((r) => r.status === "quote").length;
    const open = D.tasks.filter((t) => !S.done[t.id]).length;
    const nav = [["board", "Pipeline", ""], ["money", "Patients and Accounts", owing], ["week", "This week", open], ["quote", "Quote", ""], ["sign", "Patient signs", ""], ["chase", "Chase-ups", awaiting]];
    let body = "";
    if (sub === "quote") body = quoteView();
    else if (sub === "sign") body = signView();
    else if (sub === "chase") body = chaseView(rows);
    else if (sub === "money") body = moneyView(rows);
    else if (sub === "week" || sub === "today") { sub = "week"; body = weekView(rows); }
    else { sub = "board"; body = boardView(rows); }
    app.innerHTML = `<div class="page-head"><div><h1>Practice manager</h1><p class="muted">Grace's workspace. Everything Dr Shin plans turns into quotes, signatures and payments here.</p></div></div>
      <nav class="sub-nav">${nav.map((n) => `<a href="#/manager/${n[0]}" class="${sub === n[0] ? "on" : ""}">${n[1]}${n[2] ? ` <span class="count">${n[2]}</span>` : ""}</a>`).join("")}</nav>${body}`;
    if (sub === "sign") initSigPad();
    S.sub = sub;
  }

  function stats(rows) {
    const outstanding = rows.reduce((a, r) => a + Math.max(0, r.total - r.paid), 0);
    const overdue = rows.filter((r) => r.status === "overdue").reduce((a, r) => a + (r.total - r.paid), 0);
    const quotes = rows.filter((r) => r.status === "quote").reduce((a, r) => a + r.total, 0);
    const extra = Object.values(S.payments).reduce((a, b) => a + b, 0);
    return `<div class="grid four">
      <div class="card stat"><div class="label">Owed to the practice</div><div class="value">${money(outstanding)}</div><div class="sub">${rows.filter((r) => r.total > r.paid).length} patients</div></div>
      <div class="card stat red"><div class="label">Overdue</div><div class="value">${money(overdue)}</div><div class="sub">${rows.filter((r) => r.status === "overdue").length} patients</div></div>
      <div class="card stat"><div class="label">Quotes waiting</div><div class="value">${money(quotes)}</div><div class="sub">${rows.filter((r) => r.status === "quote").length} not yet signed</div></div>
      <div class="card stat"><div class="label">Collected in December</div><div class="value">${money(4180 + extra)}</div><div class="sub">Payment plans on track: 2 of 2</div></div></div>`;
  }

  const STAGES = [["quote", "Quote sent", "blue"], ["signed", "Signed", "green"], ["deposit", "Deposit and lab", "amber"], ["plan", "Paying off", "violet"], ["overdue", "Overdue", "red"], ["paid", "Paid", "green"]];

  const who = (k, label, kind = "patient") => `<button class="who ${kind}" data-act="contact" data-c="${k}" aria-haspopup="dialog">${label}</button>`;
  function contactPop(btn) {
    closePop();
    const c = D.contacts[btn.dataset.c]; if (!c) return;
    const line = (r) => `<div class="cp-row"><span class="muted small">${r[0]}</span>${r[2] === "tel" ? `<a href="tel:${r[1].replace(/.*?((?:\(0\d\) )?[0-9][0-9 ]{7,}).*/, "$1").replace(/[^0-9]/g, "")}">${esc(r[1])}</a>` : r[2] === "mail" ? `<a href="mailto:${esc(r[1])}">${esc(r[1])}</a>` : `<span>${esc(r[1])}</span>`}</div>`;
    const block = (x) => `<div class="cp-block"><b>${esc(x.name)}</b>${x.rows.map(line).join("")}${x.note ? `<p class="muted small">${esc(x.note)}</p>` : ""}</div>`;
    const p = document.createElement("div"); p.className = "pop"; p.id = "pop"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", c.name);
    p.innerHTML = `${block(c)}${c.also ? block(c.also) : ""}<div class="cp-foot">${c.order ? `<button class="btn primary" data-act="pop-done" data-msg="Order sent to Coast Dental Supplies (demo: nothing sent)">Order 6</button>` : `<button class="btn" data-act="pop-done" data-msg="Call logged on ${esc(c.name)}'s file (demo)">Log a call</button>`}</div>`;
    document.body.appendChild(p);
    const r = btn.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 24);
    p.style.width = w + "px";
    p.style.left = Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + window.innerWidth - w - 12)) + "px";
    p.style.top = (r.bottom + window.scrollY + 6) + "px";
    btn.setAttribute("aria-expanded", "true"); p.dataset.for = btn.dataset.c;
  }
  function closePop() { const p = $("#pop"); if (p) p.remove(); document.querySelectorAll('.who[aria-expanded="true"]').forEach((b) => b.setAttribute("aria-expanded", "false")); }

  function handoverCard() {
    return `<div class="card handover"><div class="ho-head"><span class="ho-ic">${ic("handover")}</span><b>Handover</b><span class="muted small">Sue, Wed 5:40pm</span></div>
      <ul class="ho-list">
        <li>${who("ruth", "Ruth Kim")} has her denture try-in tomorrow 9:30 and ${who("lab", "Coastline Dental Lab", "org")} still hasn't sent it. Ring them first thing.</li>
        <li>${who("liam", "Liam O'Connor")} said he'd pay the $410 today. If nothing by lunch, call him.</li>
        <li>${who("george", "George Patel")} is now on apixaban. Dr Shin needs to see that before his extraction.</li>
        <li>${who("a2", "Composite A2", "stock")} is down to 2. Please order today, we'll run out early next week.</li>
      </ul></div>`;
  }

  function boardView(rows) {
    const cols = STAGES.map((st) => {
      const cards = rows.filter((r) => r.status === st[0]).sort((a, b) => (S.flags[b.id] ? 1 : 0) - (S.flags[a.id] ? 1 : 0));
      const sum = cards.reduce((a, r) => a + (st[0] === "paid" || st[0] === "quote" ? r.total : Math.max(0, r.total - r.paid)), 0);
      const last = st[0] === "paid";
      return `<section class="kcol" data-stage="${st[0]}"><header><span class="pill ${st[2]}">${st[1]}</span><span class="muted small">${cards.length}</span></header><div class="ktot"><b>${money(sum)}</b> <span class="muted">${st[0] === "paid" ? "paid" : st[0] === "quote" ? "quoted" : "owing"}</span></div>
        <div class="kcards">${cards.map((r) => `<article class="kcard${S.flags[r.id] ? " flagged" : ""}" draggable="true" data-act="card" data-id="${r.id}" tabindex="0" aria-label="${esc(r.name)}, ${esc(r.plan)}">
          <div class="kt"><b>${r.name}</b><button class="icon-btn sm flag-btn ${S.flags[r.id] ? "on" : ""}" data-act="flag" data-id="${r.id}" aria-pressed="${!!S.flags[r.id]}" title="${S.flags[r.id] ? "Remove flag" : "Flag"}" aria-label="${S.flags[r.id] ? "Remove flag from" : "Flag"} ${esc(r.name)}">${ic("flag")}</button></div>
          <div class="muted small">${r.plan}</div>
          <div class="kmeta"><span>${st[0] === "paid" ? money(r.total) : `${money(Math.max(0, r.total - r.paid))} <span class="muted">of ${money(r.total)}</span>`}</span>${r.due ? `<span class="pill ${st[0] === "overdue" ? "red" : "grey"}">${st[0] === "overdue" ? "Since " : "Due "}${r.due}</span>` : ""}</div>
          <div class="knext">${r.next}</div></article>`).join("") || `<p class="muted small kempty">Nobody here</p>`}</div></section>`;
    }).join("");
    return `<div class="grid" style="gap:16px">${handoverCard()}${stats(rows)}
      <div class="card"><div class="card-head"><h3>Treatment pipeline</h3><span class="muted small">${rows.length} patients</span>${Object.values(S.flags).filter(Boolean).length ? `<span class="pill red">${ic("flag")} ${Object.values(S.flags).filter(Boolean).length} flagged</span>` : ""}</div>
      <div class="kanban">${cols}</div></div></div>`;
  }

  function weekView(rows) {
    const task = (t) => {
      const done = !!S.done[t.id];
      let act = "";
      if (t.go) act = `<a class="btn" href="${t.go}">${t.act}</a>`;
      else if (t.idea) act = `<button class="btn" data-act="idea" data-id="${t.idea}">${t.act}</button>`;
      else if (t.nb) act = `<button class="btn" data-act="nb" data-nb="${esc(t.nb)}">${t.act}</button>`;
      return `<div class="task ${done ? "done" : ""}" data-nb-host><input type="checkbox" ${done ? "checked" : ""} data-act="task" data-id="${t.id}" aria-label="Done: ${esc(t.title)}"><div><div class="ttl">${t.title}${t.from ? ` <span class="pill amber">From ${t.from}</span>` : ""}</div><div class="why">${t.why}</div></div><div class="act">${act}</div></div>`;
    };
    const days = [["Thu 10 Dec", "Today", D.tasks], ["Fri 11 Dec", "Tomorrow", D.weekTasks.fri], ["Mon 14 Dec", "Next week", D.weekTasks.mon], ["Later", "", D.weekTasks.later]];
    const all = [...D.tasks, ...D.weekTasks.fri, ...D.weekTasks.mon, ...D.weekTasks.later];
    const left = all.filter((t) => !S.done[t.id]).length;
    const doneEarlier = D.weekTasks.doneEarlier;
    return `<div class="grid" style="gap:16px">${handoverCard()}${stats(rows)}
      <div class="card"><div class="card-head"><h3>This week</h3><span class="muted small">${left} open</span></div>
        ${days.map((d) => d[2].length ? `<div class="day-head"><b>${d[0]}</b>${d[1] ? `<span class="muted small">${d[1]}</span>` : ""}<span class="muted small">${d[2].filter((t) => !S.done[t.id]).length} open</span></div>${d[2].map(task).join("")}` : "").join("")}
        <details class="done-earlier"><summary class="muted small">Done Mon to Wed: ${doneEarlier.length}</summary>${doneEarlier.map((t) => `<div class="task done"><input type="checkbox" checked disabled aria-label="Done"><div><div class="ttl">${t[1]}</div><div class="why">${t[0]}</div></div></div>`).join("")}</details>
      </div></div>`;
  }

  function quoteCalc() {
    const o = D.plan[S.opt];
    const total = o.items.reduce((a, i) => a + i.fee * i.qty, 0);
    const gap = total - o.fund;
    return { o, total, gap };
  }
  function payOptions(gap) {
    const dep = Math.round(gap * 0.3);
    return [
      ["full", "Pay the gap on the day", `${money(gap)} at the fit appointment`],
      ["deposit", "Deposit, then 3 monthly", `${money(dep)} now, then 3 x ${money((gap - dep) / 3)}`],
      ["fortnight", "6 fortnightly payments", `6 x ${money(gap / 6)}, no interest`]
    ];
  }
  function quoteView() {
    const { o, total, gap } = quoteCalc();
    const rows = o.items.map((i) => `<tr><td><span class="code">${i.code}</span></td><td>${i.desc}</td><td>${i.tooth}</td><td class="num">${money(i.fee)}</td></tr>`).join("");
    return `<div class="grid side">
      <div class="grid" style="gap:16px">
        <div class="card">
          <div class="card-head" style="flex-wrap:wrap"><div class="spacer"><h3>Crown quote for ${D.patient.name}</h3><p class="muted small">Built from Dr Shin's note at 10:06. Nothing typed.</p></div><span class="pill ${S.signed ? "green" : S.quoteSent ? "blue" : "grey"}">${S.signed ? "Signed" : S.quoteSent ? "Sent" : "Draft"}</span></div>
          <div class="card-body grid" style="gap:12px">
            <div class="grid two" style="gap:10px">
              ${["A", "B"].map((k) => { const p = D.plan[k]; const t = p.items.reduce((a, i) => a + i.fee, 0); return `<label class="opt ${S.opt === k ? "on" : ""}"><input type="radio" name="opt" value="${k}" ${S.opt === k ? "checked" : ""} data-act="opt"><div><b>Option ${k}: ${p.label}</b><div class="muted small">${money(t)} · fund about ${money(p.fund)}</div></div></label>`; }).join("")}
            </div>
            <div class="table-wrap"><table class="t"><thead><tr><th>Item</th><th>Description</th><th>Tooth</th><th class="num">Fee</th></tr></thead><tbody>${rows}</tbody></table></div>
          </div>
        </div>
        <div class="card"><div class="card-head"><h3>How Margaret can pay</h3></div><div class="card-body grid" style="gap:8px">
          ${payOptions(gap).map((p) => `<label class="opt ${S.pay === p[0] ? "on" : ""}"><input type="radio" name="pay" value="${p[0]}" ${S.pay === p[0] ? "checked" : ""} data-act="pay"><div><b>${p[1]}</b><div class="muted small">${p[2]}</div></div></label>`).join("")}
        </div></div>
      </div>
      <div class="card pad grid" style="gap:6px">
        <h3 style="margin-bottom:6px">Summary</h3>
        <div class="money-line"><span>Total fees</span><span>${money(total)}</span></div>
        <div class="money-line"><span>Health fund estimate</span><span>- ${money(o.fund)}</span></div>
        <div class="money-line total"><span>Margaret pays</span><span>${money(gap)}</span></div>
        <p class="muted small" style="margin:4px 0 10px">Estimate from ${D.patient.fund}, checked against her remaining annual limit (${money(1400)} left). Final amount depends on the fund at claim time.</p>
        ${S.quoteSent
          ? `<div class="ok-banner">${ic("check")} Sent by email at 11:05</div>
             <a class="btn primary big" href="#/manager/sign">${ic("pen")} See what Margaret sees</a>
             <a class="btn" href="#/manager/chase">Chase-ups for this quote</a>`
          : `<button class="btn primary big" data-act="send-quote">${ic("send")} Send for e-signature</button>
             <div data-nb-host><button class="btn ghost" style="width:100%" data-act="nb" data-nb="PDF preview: demo, not built yet. The patient sees the same quote on their phone.">${ic("file")} Preview PDF</button></div>`}
      </div></div>`;
  }

  function signView() {
    const { o, total, gap } = quoteCalc();
    const pay = payOptions(gap).find((p) => p[0] === S.pay);
    const screen = S.signed
      ? `<div class="ok-banner">${ic("check")} Signed. Thank you, Margaret.</div>
         <p>We have sent you a copy. Grace will call to book your crown appointment.</p>
         <p class="muted small">Your deposit can be paid at the desk or by the link in your email.</p>`
      : `<p class="muted small">Nambour Dental (sample)</p>
         <h3>Your crown quote</h3>
         <div class="money-line"><span>${o.label.replace(" (recommended)", "")}, tooth 16</span><span>${money(total)}</span></div>
         <div class="money-line"><span>Health fund estimate</span><span>- ${money(o.fund)}</span></div>
         <div class="money-line total"><span>You pay</span><span>${money(gap)}</span></div>
         <p class="small"><b>Payment:</b> ${pay[1]}. ${pay[2]}.</p>
         <div class="terms" tabindex="0" aria-label="Terms">
           <p><b>Treatment and consent.</b> Dr Shin has explained that tooth 16 has a cracked cusp and recommends a crown to stop it splitting. The alternative is a gold crown. Without treatment the tooth may break and need to be removed.</p>
           <p style="margin-top:8px">The crown takes two visits. The tooth is numbed. Some sensitivity for a few days is normal. Rarely the nerve may need root canal treatment later.</p>
           <p style="margin-top:8px"><b>Fees.</b> Fees are held until 7 Jan 2027. The fund estimate is a guide; you pay any difference. Cancellations with less than 24 hours' notice may incur a fee.</p>
         </div>
         <label class="check"><input type="checkbox" id="agree" data-act="agree"> I understand the treatment, the risks and the costs, and I agree.</label>
         <div>
           <div class="row" style="margin-bottom:6px"><b class="small spacer">Sign here</b><button class="fake-link small" data-act="sigmode">${S.sigMode === "draw" ? "Type my name instead" : "Draw instead"}</button></div>
           ${S.sigMode === "draw" ? '<canvas class="sigpad" id="sigpad" aria-label="Signature pad"></canvas><button class="fake-link small" data-act="sigclear" style="margin-top:4px">Clear</button>' : '<input class="search" id="sigtyped" style="width:100%;font-size:18px;font-style:italic" aria-label="Type your full name" data-act="sigtype">'}
         </div>
         <button class="btn primary big" style="width:100%" id="signBtn" data-act="sign" disabled>Sign and accept</button>`;
    return `<div class="grid two" style="align-items:start">
      <div><div class="phone"><div class="phone-top"><i></i></div><div class="phone-screen">${screen}</div></div></div>
      <div class="card"><div class="card-head">${ic("shield")}<h3>Signature record</h3><span class="spacer"></span>${S.signed ? '<span class="pill green">Complete</span>' : '<span class="pill grey">Waiting</span>'}</div>
        <div class="card-body">${S.signed ? `<dl class="record">
          <dt>Document</dt><dd>Crown quote and consent, tooth 16</dd>
          <dt>Signed by</dt><dd>${D.patient.name}</dd>
          <dt>When</dt><dd>${S.signedAt}, Thu 10 Dec 2026</dd>
          <dt>How</dt><dd>${S.sigMode === "draw" ? "Drawn signature" : "Typed name"} on her phone, link sent by email</dd>
          <dt>Option</dt><dd>${o.label}</dd>
          <dt>Payment</dt><dd>${pay[1]}</dd>
          <dt>Saved to</dt><dd>Dental4Windows correspondence, PDF</dd>
          <dt>Chase-ups</dt><dd>Stopped automatically</dd>
        </dl><div class="row" style="margin-top:16px"><a class="btn primary" href="#/manager/money">${ic("coins")} See the money board</a></div>`
        : `<p class="muted">This is the patient's view. Try it: tick the box, sign with your finger or mouse, and press Sign.</p>
           <p class="muted small" style="margin-top:10px">When she signs, the record lands here and in the patient file, and the chase-ups stop.</p>
           ${!S.quoteSent ? `<div class="warn-banner" style="margin-top:14px">The quote has not been sent yet. <a href="#/manager/quote">Go to the quote</a></div>` : ""}`}
        </div></div></div>`;
  }
  function initSigPad() {
    const c = $("#sigpad"); if (!c) return;
    const r = c.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
    c.width = r.width * dpr; c.height = r.height * dpr;
    const x = c.getContext("2d"); x.scale(dpr, dpr); x.lineWidth = 2.2; x.lineCap = "round"; x.strokeStyle = "#18212c";
    let drawing = false, last = null;
    const pos = (e) => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    c.addEventListener("pointerdown", (e) => { drawing = true; last = pos(e); c.setPointerCapture(e.pointerId); });
    c.addEventListener("pointermove", (e) => { if (!drawing) return; const p = pos(e); x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p; if (!S.sigInk) { S.sigInk = true; checkSign(); } });
    const end = () => { drawing = false; };
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
  }
  function checkSign() {
    const b = $("#signBtn"); if (!b) return;
    const agreed = $("#agree") && $("#agree").checked;
    const typed = $("#sigtyped") ? $("#sigtyped").value.trim().length > 2 : false;
    b.disabled = !(agreed && (S.sigMode === "draw" ? S.sigInk : typed));
  }

  const brandEmail = (body, o = {}) => `<div class="ndp-mail${o.ko ? " ko-text" : ""}">
      <div class="ndp-head"><img src="img/ndp-logo.png" alt="Nambour Dental Practice" width="152" height="32"></div>
      <div class="ndp-body"${o.editable ? ' contenteditable="true"' : ""}>${body}</div>
      <div class="ndp-sig"><img src="img/ndp-mark.png" alt="" width="28" height="31"><div><b>${o.name || "Grace"}</b><div>${o.role || "Practice Manager, Nambour Dental Practice"}</div><div class="ndp-contact"><span>(07) 5550 4410</span><span>hello@example.com</span><span>Nambour QLD 4560</span></div></div></div>
      <div class="ndp-foot">${o.foot || "You're receiving this because you have a treatment quote with us. Reply to this email with any questions."}</div></div>`;

  function chaseView(rows) {
    const waiting = rows.filter((r) => r.status === "quote");
    const sel = waiting.find((r) => r.id === S.chaseSel) || waiting[0];
    const list = waiting.map((r) => `<button class="slot" style="grid-template-columns:1fr auto;width:100%;text-align:left;cursor:pointer;${sel && sel.id === r.id ? "border-color:var(--accent);background:var(--accent-soft)" : "background:#fff"}" data-act="chasesel" data-id="${r.id}"><span><b>${r.name}</b><br><span class="muted small">${r.plan} · ${money(r.total)}</span></span><span class="muted small">${r.id === 1 ? "Day 0" : r.id === 7 ? "Day 9" : "Day 25"}</span></button>`).join("");
    const steps = sel && sel.id === 1 ? D.chase : sel && sel.id === 7 ? [
      { when: "Tue 1 Dec", what: "Quote emailed with e-sign link", who: "Automatic", state: "done" },
      { when: "Tue 1 Dec to Wed 9 Dec", what: "Opened 3 times", who: "Email tracking", state: "done" },
      { when: "Fri 4 Dec", what: "Friendly reminder email", who: "Automatic", state: "done" },
      { when: "Wed 9 Dec", what: "Email: \"Any questions about your whitening quote?\"", who: "Automatic", state: "done" },
      { when: "Fri 11 Dec", what: "Draft ready: offer a 10 minute call", who: "Waiting for Grace's OK", state: "next" }
    ] : [
      { when: "Sun 15 Nov", what: "Quote emailed with e-sign link", who: "Automatic", state: "done" },
      { when: "Thu 19 Nov", what: "Reminder email", who: "Automatic", state: "done" },
      { when: "Tue 24 Nov", what: "Second reminder email", who: "Automatic", state: "done" },
      { when: "Tue 15 Dec", what: "Draft ready: quote expires in 5 days", who: "Waiting for Grace's OK", state: "next" }
    ];
    const firstName = sel ? sel.name.split(" ")[0] : "";
    const preview = sel ? (sel.id === 1 ? `<p>Hi ${firstName},</p><p>Just a friendly reminder about your crown quote from Dr Shin. You can read it and sign on your phone in a minute.</p><p><button class="fake-link" data-act="email-link">View and sign your quote</button></p><p>If you have questions about the cost or your health fund, reply here or call us. Your fees are held until 7 January.</p><p>Kind regards,</p>`
      : sel.id === 7 ? `<p>Hi ${firstName},</p><p>I noticed you've had a look at your whitening quote. Happy to talk it through: would a quick 10 minute call this week help? Just reply with a time that suits.</p><p>Kind regards,</p>`
      : `<p>Hi ${firstName},</p><p>Your veneer quote from Dr Shin is held until 20 December. After that the fees may change. If you'd like to go ahead, you can sign here:</p><p><button class="fake-link" data-act="email-link">View and sign your quote</button></p><p>Kind regards,</p>`) : "";
    const isNext = steps.find((s) => s.state === "next");
    return `<div class="grid side">
      <div class="grid" style="gap:16px">
        <div class="card"><div class="card-head" style="flex-wrap:wrap"><h3>${sel ? sel.name : "No quotes waiting"}</h3><span class="spacer"></span>${sel ? `<button class="btn" data-act="chase-now">${ic("send")} Send next one now</button>` : ""}</div>
          <div class="card-body">${sel ? `<ul class="timeline">${steps.map((s) => `<li class="${s.state}"><span class="tdot"></span><b>${s.what}</b><div class="when">${s.when} · ${s.who}</div></li>`).join("")}</ul>` : `<p class="muted">All quotes are signed.</p>`}</div></div>
        ${sel ? `<div class="card"><div class="card-head"><h3>Next message</h3><span class="spacer"></span><span class="muted small">${isNext ? isNext.when : ""}</span></div><div class="card-body">
          <div class="email"><div class="email-head"><span><b>From:</b> Grace at Nambour Dental Practice</span><span><b>To:</b> ${sel.name}</span><span><b>Subject:</b> Your quote from Nambour Dental Practice</span></div>${brandEmail(preview)}</div></div></div>` : ""}
      </div>
      <div class="grid" style="gap:16px">
        <div class="card"><div class="card-head"><h3>Waiting for a signature</h3></div><div class="card-body grid" style="gap:8px">${list || '<p class="muted">None</p>'}</div></div>
        <div class="card"><details class="disc" style="border:0"><summary>Chase-up rules</summary><div class="inner grid" style="gap:8px">
          ${[["Reminder email after 3 days", true], ["Second email after 7 days", true], ["Call task for Grace after 12 days", true], ["Stop when signed or declined", true], ["Ask Grace before sending after day 14", true]].map((r, i) => `<label class="check"><input type="checkbox" ${r[1] ? "checked" : ""} data-act="rule" data-i="${i}"> ${r[0]}</label>`).join("")}
        </div></details></div>
      </div></div>`;
  }

  function moneyView(rows) {
    const f = S.filter, q = S.q.toLowerCase();
    const show = rows.filter((r) => (f === "all" || (f === "owing" ? r.total > r.paid : r.status === f)) && (!q || r.name.toLowerCase().includes(q) || r.plan.toLowerCase().includes(q)));
    const chips = [["all", "All"], ["owing", "Owing"], ["overdue", "Overdue"], ["plan", "Payment plans"], ["deposit", "Deposit stage"], ["quote", "Quotes sent"], ["signed", "Signed"], ["paid", "Paid"]];
    return `<div class="grid" style="gap:16px">${stats(rows)}
      <div class="card">
        <div class="toolbar">
          <span class="search-wrap">${ic("search")}<input class="search" id="search" type="search" aria-label="Search patients" title="Search patients" value="${esc(S.q)}" data-act="search"></span>
          <span class="muted small">${show.length} of ${rows.length}</span>
          <span class="spacer"></span>
          <button class="icon-btn" data-act="import" title="Import from Excel" aria-label="Import from Excel">${ic("upload")}</button>
          <span data-nb-host style="display:inline-block"><button class="icon-btn" data-act="nb" data-nb="Export: demo, not built yet." title="Export" aria-label="Export">${ic("download")}</button></span>
        </div>
        <div class="toolbar" style="gap:6px">${chips.map((c) => `<button class="chip ${f === c[0] ? "on" : ""}" data-act="filter" data-f="${c[0]}">${c[1]}</button>`).join("")}</div>
        <div class="table-wrap"><table class="t stack">
          <thead><tr><th>Patient</th><th>Treatment</th><th class="num">Total</th><th class="num">Paid</th><th class="num">Owing</th><th>Status</th><th>Next step</th><th></th></tr></thead>
          <tbody>${show.map((r) => `<tr class="click" data-act="row" data-id="${r.id}" tabindex="0">
            <td><b>${r.name}</b></td><td class="hide-phone">${r.plan}</td><td class="num hide-phone">${money(r.total)}</td><td class="num hide-phone">${money(r.paid)}</td>
            <td class="num"><b>${money(Math.max(0, r.total - r.paid))}</b></td><td>${statusPill(r.status)}</td><td class="muted small">${r.next}</td><td class="num">${r.total > r.paid && r.status !== "quote" ? `<button class="btn sm" data-act="record-pay" data-id="${r.id}" title="Record a payment from ${esc(r.name)}">${ic("coins")} Payment</button>` : ""}</td></tr>`).join("") || `<tr><td colspan="8" class="muted">No patients match.</td></tr>`}</tbody>
        </table></div>
      </div></div>`;
  }

  function rowModal(id) {
    const r = boardRows().find((x) => x.id === id); if (!r) return;
    const owing = Math.max(0, r.total - r.paid);
    const hist = [];
    if (r.paid > 0) hist.push(["Payment received", money(r.paid - (S.payments[r.id] || 0)), "Earlier"]);
    if (S.payments[r.id]) hist.push(["Payment recorded today", money(S.payments[r.id]), "Today"]);
    modal(`${modalHead(r.name, r.plan)}
      <div class="modal-body">
        <div class="grid three" style="gap:10px">
          <div class="card stat"><div class="label">Total</div><div class="value">${money(r.total)}</div></div>
          <div class="card stat"><div class="label">Paid</div><div class="value">${money(r.paid)}</div></div>
          <div class="card stat ${r.status === "overdue" ? "red" : ""}"><div class="label">Owing</div><div class="value">${money(owing)}</div></div>
        </div>
        <div class="row">${statusPill(r.status)} <span class="muted small">${r.next}</span></div>
        ${r.inst ? `<p class="small">Payment plan: ${r.inst}. Next ${r.due}. Automatic email reminder 2 days before.</p>` : ""}
        <details class="disc" style="border:1px solid var(--line);border-radius:10px"><summary>History</summary><div class="inner"><ul class="audit">
          <li><span class="when">Quote</span><span>Quote sent and ${r.status === "quote" ? "waiting for signature" : "signed"}</span></li>
          ${hist.map((h) => `<li><span class="when">${h[2]}</span><span>${h[0]}: ${h[1]}</span></li>`).join("")}
        </ul></div></details>
      </div>
      <div class="modal-foot">
        ${owing > 0 ? `<button class="btn" data-act="remind" data-id="${r.id}">${ic("mail")} Send reminder</button><button class="btn primary" data-act="record-pay" data-id="${r.id}">${ic("plus")} Record payment</button>` : `<button class="btn" data-act="close">Close</button>`}
      </div>`);
  }
  const instalment = (r) => { const m = r.inst && r.inst.match(/of (\d+)/); return m ? Math.round(r.total / +m[1]) : 0; };
  function payModal(id) {
    const r = boardRows().find((x) => x.id === id && x.total > x.paid);
    if (!r) { toast("Nothing owing for this patient"); return; }
    const owing = r.total - r.paid, inst = Math.min(instalment(r), owing);
    const opts = [inst ? ["inst", `Instalment ${money(inst)}`, inst] : null, ["full", `All owing ${money(owing)}`, owing]].filter(Boolean);
    const first = opts[0][2];
    modal(`${modalHead(`${r.name} paid`, r.plan)}
      <div class="modal-body">
        <input type="hidden" id="payWho" value="${r.id}">
        <div class="pay-opts">${opts.map((o, k) => `<button class="chip ${k === 0 ? "on" : ""}" data-act="pay-pick" data-v="${o[2]}">${o[1]}</button>`).join("")}</div>
        <label class="pay-amt"><span class="small muted">Amount</span><span class="pay-input">$<input id="payAmt" type="number" min="1" step="1" inputmode="decimal" value="${first}" data-autofocus></span></label>
        <div class="pay-opts" role="radiogroup" aria-label="Paid by">${["Card", "Health fund", "Transfer", "Cash"].map((m, k) => `<button class="chip ${k === 0 ? "on" : ""}" role="radio" aria-checked="${k === 0}" data-act="pay-how" data-v="${m}">${m}</button>`).join("")}</div>
      </div>
      <div class="modal-foot"><button class="btn" data-act="close">Cancel</button><button class="btn primary" data-act="save-pay">${ic("check")} Save</button></div>`);
    const a = $("#payAmt"); if (a) { a.focus(); a.select(); }
  }
  function importModal() {
    modal(`${modalHead("Import from Excel", "Bring the current patient list over once. After that, this board keeps itself up to date.")}
      <div class="modal-body">
        <div class="email"><div class="email-head"><span><b>patients-owing.xlsx</b> (sample)</span><span class="muted">12 rows found, every column matched</span></div>
        <div class="table-wrap"><table class="t"><thead><tr><th>Your column</th><th>Goes to</th><th>Example</th></tr></thead><tbody>
          <tr><td>Name</td><td>Patient (matched to Dental4Windows file)</td><td>Tom Barker</td></tr>
          <tr><td>Tx</td><td>Treatment</td><td>Aligners 14m</td></tr>
          <tr><td>Quote $</td><td>Total</td><td>6400</td></tr>
          <tr><td>Pd</td><td>Paid</td><td>3200</td></tr>
          <tr><td>Notes</td><td>History (kept word for word)</td><td>pays 1st of mth</td></tr>
        </tbody></table></div></div>
        <p class="small">Nothing is lost: every cell, including notes, is kept, and the original file is saved with the import.</p>
      </div>
      <div class="modal-foot"><button class="btn" data-act="close">Cancel</button><button class="btn primary" data-act="do-import">${ic("upload")} Import 12 patients</button></div>`);
  }

  // ---------- Ideas ----------
  const IDEAS = [
    { id: "gaps", icon: "cal", c: "amber", t: "Fill cancelled gaps", d: "Predicts who is likely to no-show, sends an extra reminder, and offers cancelled slots to your short-notice list." },
    { id: "huddle", icon: "sun", c: "accent", t: "Morning huddle in one page", d: "Today's patients, medical alerts, money to collect, lab cases due and gaps, ready at 7:30." },
    { id: "preauth", icon: "file", c: "blue", t: "Health fund pre-approval", d: "Drafts the pre-approval request and estimate letter from the consult, with items and clinical reasons." },
    { id: "xray", icon: "scan", c: "violet", t: "A second look at X-rays", d: "Marks areas worth a closer look on bitewings. Assistive only: you decide." },
    { id: "korean", icon: "globe", c: "green", t: "Explanations in Korean", d: "Treatment explanations and aftercare in Korean (and other languages) for patients who prefer it." },
    { id: "lab", icon: "flask", c: "amber", t: "Lab case tracker", d: "Matches lab due dates to fit appointments and chases the lab before a patient is sent home." },
    { id: "handover", icon: "handover", c: "blue", t: "Staff handover notes", d: "End-of-day note for tomorrow's team: who needs a call, what is waiting, what changed." },
    { id: "reviews", icon: "star", c: "violet", t: "Review replies", d: "Drafts kind, privacy-safe replies to online reviews in your voice, for you to approve." }
  ];
  function renderIdeas() {
    document.title = "What else AI can do · Chairside";
    app.innerHTML = `<div class="page-head"><div><h1>What else AI can do</h1><p class="muted">Ideas for Nambour Dental. Each one opens a small working example.</p></div></div>
      <div class="grid four ideas">${IDEAS.map((x) => `<button class="idea" data-act="idea" data-id="${x.id}"><div class="badge-ico" style="background:var(--${x.c}-soft);color:var(--${x.c === "accent" ? "accent" : x.c})">${ic(x.icon)}</div><h3>${x.t}</h3><p>${x.d}</p><span class="go">Open example</span></button>`).join("")}</div>`;
  }

  const gapState = { offered: false, filled: false, reminded: {} };
  function ideaModal(id) {
    const x = IDEAS.find((i) => i.id === id);
    let body = "", foot = `<button class="btn" data-act="close">Close</button>`;
    if (id === "gaps") {
      const slots = [["9:00", "Tom Barker · aligner check", ""], ["9:30", "Ruth Kim · denture try-in", ""], ["10:30", "Sofia Rossi · exam and clean", ""],
        ["11:30", gapState.filled ? "Hannah Lee · booked from short-notice list" : "Cancelled: Liam O'Connor", gapState.filled ? "filled" : "gap"],
        ["1:30", "Jack Moreno · implant review", ""], ["3:15", gapState.filled ? "Emily Tran · booked from short-notice list" : "Cancelled: Dylan Fraser", gapState.filled ? "filled" : "gap"], ["4:00", "George Patel · extraction review", ""]];
      const risk = [["George Patel", 72, "Missed 2 of last 5, booked 6 weeks ago, balance owing"], ["Sofia Rossi", 41, "First visit in 2 years"], ["Tom Barker", 8, "Always on time"]];
      body = `<h3>Tomorrow, Fri 11 Dec</h3><div class="grid" style="gap:6px">${slots.map((s) => `<div class="slot ${s[2]}"><b>${s[0]}</b><span>${s[1]}</span><span>${s[2] === "gap" ? '<span class="pill amber">Gap</span>' : s[2] === "filled" ? '<span class="pill green">Filled</span>' : ""}</span></div>`).join("")}</div>
        ${gapState.offered && !gapState.filled ? `<div class="warn-banner"><span class="spin dark"></span> Offered to 4 patients on the short-notice list by email. Waiting for replies...</div>` : ""}
        ${gapState.filled ? `<div class="ok-banner">${ic("check")} Both gaps filled in 3 minutes. Dental4Windows appointment book updated.</div>` : ""}
        <h3 style="margin-top:6px">No-show risk</h3>
        <div class="grid" style="gap:6px">${risk.map((r) => `<div class="slot risk-row"><span><b>${r[0]}</b><br><span class="muted small">${r[2]}</span></span><span class="risk hide-phone"><div style="width:${r[1]}%;background:${r[1] > 60 ? "var(--red)" : r[1] > 30 ? "var(--amber)" : "var(--green)"}"></div></span>${r[1] > 30 ? `<button class="btn" data-act="remind-risk" data-n="${esc(r[0])}" ${gapState.reminded[r[0]] ? "disabled" : ""}>${gapState.reminded[r[0]] ? "Reminded" : "Extra reminder"}</button>` : '<span class="muted small" style="width:110px;text-align:right">Low</span>'}</div>`).join("")}</div>`;
      foot = gapState.filled ? foot : `<button class="btn" data-act="close">Close</button><button class="btn primary" data-act="offer" ${gapState.offered ? "disabled" : ""}>${ic("send")} Offer the 2 gaps</button>`;
    } else if (id === "huddle") {
      body = `<div class="email"><div class="email-head"><span><b>Morning huddle, Fri 11 Dec</b></span><span class="muted">Ready at 7:30 for Dr Shin, Sue and Grace</span></div><div class="email-body">
        <p><b>14 patients, 2 gaps</b> (11:30 and 3:15, offered to the short-notice list).</p>
        <p><b>Medical alerts:</b> George Patel on blood thinners (extraction review, check INR note). Ruth Kim: latex allergy.</p>
        <p><b>Money to collect at the desk:</b> George Patel $1,050 overdue, Ruth Kim deposit balance $1,350 at try-in.</p>
        <p><b>Lab:</b> Ruth Kim's denture due back today at 9:00 appointment; lab has not confirmed dispatch.</p>
        <p><b>Quotes:</b> Margaret Ellis may call about her crown quote. Hannah Lee opened hers 3 times.</p>
        <p><b>Birthdays:</b> Sofia Rossi.</p></div></div>`;
      foot = `<span data-nb-host><button class="btn" data-act="nb" data-nb="Read aloud: demo, not built yet.">Read it aloud</button></span><button class="btn primary" data-act="close">Done</button>`;
    } else if (id === "preauth") {
      body = `<div class="email"><div class="email-head"><span><b>To:</b> ${D.patient.fund}, pre-approval</span><span><b>Member:</b> Margaret Ellis</span></div><div class="email-body">
        <p>Request for estimate of benefit, tooth 16.</p>
        <div class="table-wrap"><table class="t"><thead><tr><th>Item</th><th>Tooth</th><th class="num">Fee</th></tr></thead><tbody><tr><td><span class="code">613</span> Full crown, non-metallic, indirect</td><td>16</td><td class="num">$1,750</td></tr><tr><td><span class="code">631</span> Provisional crown</td><td>16</td><td class="num">$260</td></tr></tbody></table></div>
        <p><b>Clinical reason:</b> crack through mesiolingual cusp under large MOD amalgam; positive bite test on release; pulp vital. Crown indicated to prevent cusp fracture and tooth loss.</p>
        <p><b>Attachments:</b> bitewings (10 Dec 2026), intraoral photo 16.</p></div></div>`;
      foot = `<button class="btn" data-act="close">Close</button><button class="btn primary" data-act="toast-close" data-msg="Pre-approval request saved to Margaret's file (demo: nothing sent)">${ic("check")} Approve</button>`;
    } else if (id === "xray") {
      body = `<div class="assistive">Assistive only. Not a diagnosis. The dentist reviews every mark.</div>
        <div class="xray"><svg viewBox="0 0 320 180" aria-label="Sample bitewing radiograph (illustration)">
          <defs><radialGradient id="g" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#2a313b"/><stop offset="1" stop-color="#0d1117"/></radialGradient></defs>
          <rect width="320" height="180" fill="url(#g)"/>
          ${[30, 100, 170, 240].map((x) => `<path d="M${x} 8 h56 v52 q-28 18 -56 0z" fill="#c9cfd6" opacity=".82"/><path d="M${x} 172 h56 v-52 q-28 -18 -56 0z" fill="#c9cfd6" opacity=".82"/>`).join("")}
          <rect x="112" y="16" width="30" height="22" rx="4" fill="#f4f6f8"/><rect x="180" y="128" width="22" height="18" rx="4" fill="#f4f6f8"/>
          <path d="M255 132 q8 -6 14 2" stroke="#4a525e" stroke-width="5" fill="none"/>
          <circle cx="62" cy="40" r="5" fill="#59616d"/>
        </svg>
        <div class="mark-box" style="left:15%;top:16%;width:10%;height:16%"><span>1</span></div>
        <div class="mark-box" style="left:78%;top:68%;width:10%;height:14%"><span>2</span></div></div>
        <div class="grid" style="gap:6px">
          ${[["1", "16 distal: possible early interproximal shadow", "Medium"], ["2", "46: matches the occlusal caries you charted today", "High"]].map((m) => `<div class="slot" style="grid-template-columns:28px 1fr auto" data-nb-host><b>${m[0]}</b><span>${m[1]}<br><span class="muted small">Confidence: ${m[2]}</span></span><span class="row"><button class="btn" data-act="xr" data-v="agree">Agree</button><button class="btn ghost" data-act="xr" data-v="dismiss">Dismiss</button></span></div>`).join("")}
        </div><p class="muted small">Illustration only, not a real radiograph.</p>`;
    } else if (id === "korean") {
      body = `<div class="grid two"><div class="email"><div class="email-head"><b>English</b></div><div class="email-body"><p><b>Root canal treatment, tooth 36</b></p><p>The nerve inside your tooth is infected. We will clean the inside of the root, seal it, and then protect the tooth with a crown.</p><p>It usually takes 2 visits. You will be numb, so it should not hurt. The tooth may be tender for a few days afterwards.</p></div></div>
        <div class="email"><div class="email-head"><b class="ko-text">한국어</b></div><div class="email-body ko-text"><p><b>신경치료, 36번 치아 (왼쪽 아래 첫째 어금니)</b></p><p>치아 안쪽 신경에 염증이 생겼습니다. 뿌리 안을 깨끗하게 소독하고 막은 다음, 크라운을 씌워 치아를 보호합니다.</p><p>보통 2번 방문하시면 됩니다. 마취를 하니 아프지 않으며, 치료 후 며칠은 씹을 때 조금 불편할 수 있습니다.</p></div></div></div>
        <p class="small muted">The clinical note stays in English. Only the patient's copy is translated, and you can talk in Korean during the consult.</p>`;
      foot = `<span data-nb-host><button class="btn" data-act="nb" data-nb="More languages: demo, not built yet. Mandarin, Vietnamese and Hindi are planned.">More languages</button></span><button class="btn primary" data-act="toast-close" data-msg="Sent to the patient in Korean (demo: nothing sent)">${ic("send")} Send in Korean</button>`;
    } else if (id === "lab") {
      const cases = [["Ruth Kim", "Upper partial denture", "Due 20 Dec", "Try-in 11 Dec 9:30", "red", "Not dispatched"], ["Dylan Fraser", "Crown 46", "Due 17 Dec", "Fit 23 Dec", "green", "On track"], ["Margaret Ellis", "Crown 16 (after prep)", "Not sent yet", "Prep to book", "grey", "Waiting for signature"]];
      body = `<div class="table-wrap"><table class="t"><thead><tr><th>Patient</th><th>Case</th><th>Lab</th><th>Appointment</th><th></th></tr></thead><tbody>${cases.map((c) => `<tr><td><b>${c[0]}</b></td><td>${c[1]}</td><td>${c[2]}</td><td>${c[3]}</td><td><span class="pill ${c[4]}">${c[5]}</span></td></tr>`).join("")}</tbody></table></div>
        <div class="warn-banner">Ruth Kim's try-in is tomorrow at 9:30 but the lab has not dispatched the case.</div>`;
      foot = `<button class="btn" data-act="close">Close</button><button class="btn primary" data-act="toast-close" data-msg="Asked the lab for an update on Ruth Kim's case (demo: nothing sent)">${ic("mail")} Ask the lab</button>`;
    } else if (id === "handover") {
      body = `<div class="email"><div class="email-head"><span><b>Handover for Thursday</b></span><span class="muted">Written at 5:30pm from today's notes, book and messages</span></div><div class="email-body">
        <p><b>Call first thing:</b> Liam O'Connor ($410 overdue, said he'd pay Thursday). Ruth Kim's lab.</p>
        <p><b>Waiting on:</b> Margaret Ellis to sign her crown quote (opened at 11:40). Oral surgeon reply about her wisdom tooth.</p>
        <p><b>Changed today:</b> Tom Barker moved his aligner check to 9:00. George Patel's medical history updated (now on apixaban).</p>
        <p><b>Stock:</b> composite shade A2 running low (2 left), ordered.</p></div></div>`;
    } else if (id === "reviews") {
      body = `<div class="card pad"><div class="stars">★★★★☆</div><p style="margin-top:6px">"Dr Shin was lovely and explained everything. Waited 20 minutes past my time though."</p><p class="muted small" style="margin-top:4px">Online review, posted yesterday (sample)</p></div>
        <div class="email"><div class="email-head"><b>Draft reply</b><span class="muted">Does not confirm anyone is a patient or mention treatment</span></div><div class="email-body editable" contenteditable="true" id="reviewReply" style="margin:0">${S.warm ? "Thank you so much for the kind words, it means a lot to the whole team. And you're right about the wait: we're sorry. We've started leaving more room in the morning so it doesn't happen again. Hope to see you soon." : "Thank you for your feedback. We're glad the explanation was helpful, and we're sorry about the wait. We're adjusting our schedule to keep to time."}</div></div>`;
      foot = `<button class="btn" data-act="warmer">${S.warm ? "More formal" : "Warmer"}</button><button class="btn primary" data-act="toast-close" data-msg="Reply approved (demo: nothing posted)">${ic("check")} Approve reply</button>`;
    }
    const o = modal(`${modalHead(x.t, x.d)}<div class="modal-body" data-nb-host>${body}</div><div class="modal-foot">${foot}</div>`, id === "gaps" || id === "korean");
    o.dataset.idea = id;
  }

  // ---------- Events ----------
  document.addEventListener("click", (e) => {
    if ($("#pop") && !e.target.closest("#pop") && !e.target.closest("[data-act=contact]")) closePop();
    const el = e.target.closest("[data-act]"); if (!el) return;
    const a = el.dataset.act;
    switch (a) {
      case "close": closeModal(); break;
      case "nb": notBuilt(el, el.dataset.nb); break;
      case "toast-close": closeModal(); toast(el.dataset.msg); break;
      case "reset-all": stopTimer(); S = fresh(); Object.assign(gapState, { offered: false, filled: false, reminded: {} }); toast("Demo reset"); route(); break;
      // scribe
      case "consent-yes": S.consent = "yes"; S.consentAt = "10:00"; renderScribe(); break;
      case "consent-no": S.consent = "no"; renderScribe(); break;
      case "consent-undo": S.consent = null; renderScribe(); break;
      case "start-appt": S.scribe = "consent"; S.consent = null; renderScribe(); window.scrollTo(0, 0); break;
      case "next-patient": S.mDone = true; stopTimer(); Object.assign(S, { scribe: "day" }); renderScribe(); window.scrollTo(0, 0); break;
      case "to-day": e.preventDefault(); stopTimer(); S.scribe = "day"; renderScribe(); break;
      case "view-note": S.scribe = "synced"; renderScribe(); break;
      case "tooth-state": { const n = S.tooth; S.chartEdits[n] = Object.assign({}, S.chartEdits[n] || {}, { s: el.dataset.v }); S.noteEdited = true; refreshChart(); break; }
      case "start": S.scribe = "consult"; S.playing = true; S.line = 0; S.word = 0; renderScribe(); break;
      case "toggle": S.playing = !S.playing; renderScribe(); break;
      case "speed": S.speed = S.speed === 1 ? 2 : S.speed === 2 ? 4 : 1; renderScribe(); break;
      case "skip": S.line = D.script.length; S.word = 0; S.playing = false; renderScribe(); break;
      case "write": S.scribe = "writing"; renderScribe(); break;
      case "notetab": S.noteTab = el.dataset.tab; renderScribe(); break;
      case "tooth": S.tooth = +el.dataset.n; if (S.scribe === "note") refreshChart(); else renderScribe(); break;
      case "lang": S.ko = el.dataset.ko === "1"; renderScribe(); break;
      case "send-summary": toast("Sent to Margaret by email (demo: nothing is really sent)"); break;
      case "recall": { const labels = ["Recall set for June 2027", "Crown prep: offered 3 times to Margaret by email (demo)", "Crown fit will be booked when the lab date is known (demo)", "Reminder set for 31 Dec (demo)"]; toast(labels[+el.dataset.i]); el.disabled = true; el.innerHTML = ic("check") + " Done"; break; }
      case "sync": S.scribe = "sync"; S.syncStep = -1; renderScribe(); break;
      case "pmstab": S.pmsTab = el.dataset.tab; renderScribe(); break;
      case "scribe-reset": stopTimer(); Object.assign(S, { consent: null, scribe: "day", chartEdits: {}, noteHTML: "", line: 0, word: 0, playing: false, noteTab: "note", syncStep: -1, pmsTab: "notes", noteEdited: false }); renderScribe(); break;
      // manager
      case "task": S.done[el.dataset.id] = el.checked; renderManager("week"); break;
      case "card": rowModal(+el.dataset.id); break;
      case "contact": { const open = $("#pop") && $("#pop").dataset.for === el.dataset.c; if (open) closePop(); else contactPop(el); break; }
      case "pop-done": closePop(); toast(el.dataset.msg); break;
      case "flag": { const id = +el.dataset.id; S.flags[id] = !S.flags[id]; renderManager("board"); break; }
      case "opt": S.opt = el.value; renderManager("quote"); break;
      case "pay": S.pay = el.value; renderManager("quote"); break;
      case "send-quote": S.quoteSent = true; toast("Quote sent to Margaret by email (demo)"); renderManager("quote"); break;
      case "agree": checkSign(); break;
      case "sigmode": S.sigMode = S.sigMode === "draw" ? "type" : "draw"; S.sigInk = false; { const ag = $("#agree") && $("#agree").checked; renderManager("sign"); if (ag) $("#agree").checked = true; checkSign(); } break;
      case "sigclear": S.sigInk = false; renderManager("sign"); checkSign(); break;
      case "sign": S.signed = true; S.quoteSent = true; S.signedAt = "11:4" + Math.floor(Math.random() * 9 + 1); S.done.t1 = true; toast("Signed. Saved to Margaret's file and chase-ups stopped"); renderManager("sign"); window.scrollTo(0, 0); break;
      case "chasesel": S.chaseSel = +el.dataset.id; renderManager("chase"); break;
      case "chase-now": toast("Sent now (demo: nothing is really sent)"); break;
      case "email-link": toast("This link opens the patient's signing page. See \"Patient signs\"."); break;
      case "rule": toast(el.checked ? "Rule on" : "Rule off"); break;
      case "filter": S.filter = el.dataset.f; renderManager("money"); break;
      case "row": rowModal(+el.dataset.id); break;
      case "remind": closeModal(); toast("Reminder sent (demo: nothing is really sent)"); break;
      case "record-pay": e.stopPropagation(); payModal(+el.dataset.id); break;
      case "pay-pick": el.parentElement.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === el)); $("#payAmt").value = el.dataset.v; break;
      case "pay-how": el.parentElement.querySelectorAll(".chip").forEach((c) => { c.classList.toggle("on", c === el); c.setAttribute("aria-checked", c === el); }); break;
      case "save-pay": {
        const who = +$("#payWho").value, amt = Math.round(+$("#payAmt").value);
        if (!amt || amt <= 0) { $("#payAmt").focus(); return; }
        const r = boardRows().find((x) => x.id === who); const capped = Math.min(amt, r.total - r.paid);
        S.payments[who] = (S.payments[who] || 0) + capped; const how = ($("[data-act=pay-how].on") || {}).dataset?.v || "Card"; closeModal(); toast(`${money(capped)} ${how.toLowerCase()} payment recorded for ${r.name}, receipt emailed (demo)`); renderManager(S.sub || "money"); break;
      }
      case "import": importModal(); break;
      case "do-import": closeModal(); toast("12 patients imported, all matched to their files (demo)"); break;
      // ideas
      case "idea": ideaModal(el.dataset.id); break;
      case "offer": gapState.offered = true; ideaModal("gaps"); setTimeout(() => { gapState.filled = true; if ($("#overlay") && $("#overlay").dataset.idea === "gaps") ideaModal("gaps"); }, 2200); break;
      case "remind-risk": gapState.reminded[el.dataset.n] = true; el.disabled = true; el.textContent = "Reminded"; toast("Extra reminder sent to " + el.dataset.n + " (demo)"); break;
      case "xr": { const s = el.closest(".slot"); s.querySelector(".row").innerHTML = el.dataset.v === "agree" ? '<span class="pill green">Added to chart for review</span>' : '<span class="pill grey">Dismissed</span>'; break; }
      case "warmer": S.warm = !S.warm; ideaModal("reviews"); break;
    }
  });
  let dragId = null, overStage = null;
  const elOf = (e) => (e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement) || document.body;
  function moveCard(id, st) {
    const r = boardRows().find((x) => x.id === id);
    if (!r || r.status === st) { renderManager("board"); return; }
    if (st === "paid") { renderManager("board"); payModal(id); return; }
    S.stage[id] = st; renderManager("board"); toast(`${r.name} moved to ${STAGES.find((x) => x[0] === st)[1]}`);
  }
  document.addEventListener("dragstart", (e) => { const c = elOf(e).closest(".kcard"); if (!c) return; dragId = +c.dataset.id; overStage = null; c.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", String(dragId)); } catch (_) {} });
  document.addEventListener("dragenter", (e) => { if (dragId != null && elOf(e).closest(".kcol")) e.preventDefault(); });
  document.addEventListener("dragover", (e) => {
    if (dragId == null) return; const col = elOf(e).closest(".kcol"); if (!col) { overStage = null; document.querySelectorAll(".kcol.over").forEach((x) => x.classList.remove("over")); return; }
    e.preventDefault(); e.dataTransfer.dropEffect = "move"; overStage = col.dataset.stage;
    document.querySelectorAll(".kcol.over").forEach((x) => x !== col && x.classList.remove("over")); col.classList.add("over");
  });
  document.addEventListener("drop", (e) => {
    if (dragId == null) return; const col = elOf(e).closest(".kcol"); if (!col) return; e.preventDefault();
    const id = dragId; dragId = null; overStage = null; moveCard(id, col.dataset.stage);
  });
  document.addEventListener("dragend", () => {
    document.querySelectorAll(".kcard.dragging, .kcol.over").forEach((x) => x.classList.remove("dragging", "over"));
    // Some browsers drop the "drop" event; fall back to the last column the card was over.
    if (dragId != null && overStage) { const id = dragId, st = overStage; dragId = null; overStage = null; moveCard(id, st); }
    dragId = null; overStage = null;
  });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.act === "search") { S.q = el.value; const pos = el.selectionStart; renderManager("money"); const s = $("#search"); s.focus(); s.setSelectionRange(pos, pos); }
    if (el.dataset.act === "sigtype") checkSign();
    if (el.classList.contains("editable") || el.classList.contains("nb-body")) S.noteEdited = true;
    const nd = el.closest && el.closest("#noteDoc"); if (nd) S.noteHTML = nd.innerHTML;
    if (el.id === "toothLabel") { const n = +el.dataset.n; S.chartEdits[n] = Object.assign({}, S.chartEdits[n] || {}, { label: el.textContent }); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.id === "payAmt") { e.preventDefault(); const b = $("[data-act=save-pay]"); if (b) b.click(); return; }
    if (e.key === "Escape") { closeModal(); closePop(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("tr[data-act=row]")) { e.preventDefault(); rowModal(+e.target.dataset.id); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".kcard")) { e.preventDefault(); rowModal(+e.target.dataset.id); }
  });
  window.addEventListener("hashchange", route);
  route();
})();
