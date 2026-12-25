/* Terminal version of the site. Content comes from window.SITE; "drive" runs
   the planner from planner.js in plain characters. */
(function () {
  "use strict";
  const D = window.SITE, out = document.getElementById("term-out"), form = document.getElementById("term-form"), input = document.getElementById("term-in");
  const promptEl = document.getElementById("term-prompt"), box = document.getElementById("term"), chips = document.getElementById("term-chips");
  const DIRS = ["projects", "experience", "publications"], FILES = ["about.txt", "skills.txt", "awards.txt", "education.txt", "activities.txt", "contact.txt"];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, history = [];
  let cwd = "", at = 0, game = null;

  /* ---------- output ---------- */
  // A line is a string or a list of parts; a part is text, [class, text] or {cmd|url, text}.
  function line(parts, cls) {
    const el = document.createElement("div"); if (cls) el.className = cls;
    for (const p of [].concat(parts)) {
      if (typeof p === "string") el.append(p);
      else if (Array.isArray(p)) { const s = document.createElement("span"); s.className = p[0]; s.textContent = p[1]; el.append(s); }
      else if (p.url) { const a = document.createElement("a"); a.href = p.url; a.textContent = p.text; el.append(a); }
      else { const b = document.createElement("button"); b.type = "button"; b.textContent = p.text || p.cmd; b.addEventListener("click", () => run(p.cmd)); el.append(b); }
    }
    if (!el.textContent) el.append("\u00a0");
    out.append(el); return el;
  }
  const say = (...ls) => ls.forEach(l => line(l));
  const head = t => line(t, "t-head");
  const fail = t => line(t, "t-bad");
  const down = () => { box.scrollTop = box.scrollHeight; };

  // Turns the site's Markdown into plain lines with real links.
  function prose(text) {
    for (const raw of text.split("\n")) {
      const h = raw.match(/^#+\s*(.*)/); if (h) { line(h[1], "t-head"); continue; }
      const parts = []; let rest = raw.replace(/^\* /, "- "); const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/;
      for (let m; (m = rest.match(re));) { if (m.index) parts.push(rest.slice(0, m.index)); parts.push(m[1] ? { url: m[2], text: m[1] } : ["t-strong", m[3]]); rest = rest.slice(m.index + m[0].length); }
      parts.push(rest); line(parts, raw.startsWith("* ") ? "t-item" : "");
    }
  }

  /* ---------- content ---------- */
  const find = name => { const n = name.replace(/\.txt$/, ""), [d, f] = n.includes("/") ? n.split("/") : [cwd, n]; for (const dir of d ? [d] : DIRS) { const hit = (D.dirs[dir] || []).find(x => x.name === f); if (hit) return hit; } };
  function page(p) { head(p.title); say([["t-dim", p.where + ", " + p.when]], "", p.summary, ""); prose(p.text); say("", [{ url: p.url, text: "Open this page on the main site" }]); }
  function listing(dir) { for (const p of D.dirs[dir]) { line([{ cmd: "cat " + dir + "/" + p.name, text: p.title }], "t-gap"); line([["t-dim", p.where]]); } }
  const show = {
    about() { head(D.name); say([["t-teal", D.role]], "", D.about, ""); for (const m of D.metrics) line([["t-num", (m.value + " " + m.sub).trim().padEnd(15)], m.detail], "t-hang"); },
    skills() { head("Tools"); for (const g of D.skills) line([["t-key", g.title.padEnd(18)], g.skills.join(", ")], "t-hang"); },
    awards() { head("Awards"); for (const a of D.awards) { line([["t-strong", a.title]], "t-gap"); say([["t-dim", a.detail]]); } },
    education() { const e = D.education; head(e.institution); say(e.degree, e.minor, "", "Courses: " + e.coursework.join(", ")); },
    activities() { head("Mentoring and activities"); prose(D.activities); },
    contact() { head("Get in touch"); for (const l of D.links.slice(0, 5)) line([["t-key", l.name.padEnd(12)], { url: l.url, text: l.text }]); }
  };

  /* ---------- drive: the planner, in characters ---------- */
  function drive() {
    const P = window.Planner; if (!P) return fail("The planner did not load. Reload the page and try again.");
    const sim = P.create(), cols = Math.max(34, Math.min(92, Math.floor((box.clientWidth - 40) / charWidth()))), rows = 21, sx = 30 / cols, sy = 0.62;
    const screen = document.createElement("pre"), info = document.createElement("div"); screen.className = "t-game"; screen.setAttribute("role", "img"); screen.setAttribute("aria-label", "Top view of a car driving along a road and steering around obstacles"); info.className = "t-dim";
    out.append(info, screen); let camY = sim.y, count = 0;
    for (let i = 0; i < 50; i++) { sim.think(); sim.move(0.033); }
    const tick = () => {
      sim.think(); sim.move(0.05); camY += (P.centre(sim.x + 9) - camY) * 0.1;
      const g = Array.from({ length: rows }, () => Array(cols).fill([" ", ""]));
      const put = (x, y, ch, c) => { const i = Math.floor((x - sim.x + 4) / sx), j = Math.round(rows / 2 - (y - camY) / sy); if (i >= 0 && i < cols && j >= 0 && j < rows) g[j][i] = [ch, c]; };
      for (let i = 0; i < cols; i++) { const x = sim.x - 4 + (i + 0.5) * sx, n = Math.hypot(1, P.slope(x)); put(x, P.centre(x) + P.ROAD * n, "=", "g-edge"); put(x, P.centre(x) - P.ROAD * n, "=", "g-edge"); if (Math.floor(x / 2.2) % 2) put(x, P.centre(x), "-", "g-lane"); }
      for (let k = 0; k < P.K; k += 2) for (let t = 3; t < P.H; t += 2) put(sim.px[k * P.H + t], sim.py[k * P.H + t], "\u00b7", "g-try");
      for (let t = 0; t < P.H; t++) put(sim.bestX[t], sim.bestY[t], "o", "g-best");
      for (const h of sim.things) for (let a = -h.r; a <= h.r; a += 0.25) for (let b = -h.r; b <= h.r; b += 0.3) if (a * a + b * b <= h.r * h.r + 0.05) put(h.x + a, h.y + b, "#", "g-block");
      for (let l = -1.3; l <= 1.3; l += 0.3) for (const w of [-0.5, 0, 0.5]) put(sim.x + Math.cos(sim.a) * l - Math.sin(sim.a) * w, sim.y + Math.sin(sim.a) * l + Math.cos(sim.a) * w, l > 1 ? ">" : "@", "g-car");
      screen.replaceChildren(...g.flatMap(r => { const spans = []; let cur = null; for (const [ch, c] of r) { if (!cur || cur.c !== c) spans.push(cur = { c, s: "" }); cur.s += ch; } return [...spans.map(q => { if (!q.c) return q.s; const e = document.createElement("span"); e.className = q.c; e.textContent = q.s; return e; }), "\n"]; }));
      info.textContent = Math.round(sim.x) + " m driven, " + count + " obstacles added. Space or B adds one, Q stops.";
    };
    game = {
      key(k) { if (k === " " || k === "b") { if (sim.block(17, Math.random() * 3 - 1.5, 0.9)) count++; if (calm) tick(); } else if (k === "q" || k === "escape" || k === "c") game.stop(); },
      stop() { clearInterval(timer); game = null; setChips(); form.hidden = false; say("", "Stopped after " + Math.round(sim.x) + " m."); input.focus({ preventScroll: true }); down(); }
    };
    form.hidden = true; setChips([["Add an obstacle", () => game.key("b")], ["Stop", () => game.stop()]]);
    tick(); const timer = calm ? 0 : setInterval(tick, 60); down(); box.focus({ preventScroll: true });
  }
  function charWidth() { const s = document.createElement("span"); s.textContent = "0".repeat(20); s.style.visibility = "hidden"; out.append(s); const w = s.getBoundingClientRect().width / 20; s.remove(); return w || 8; }

  /* ---------- commands ---------- */
  const path = a => a.replace(/^(~\/?|\.\/)/, "").replace(/\/$/, "");
  const cmds = {
    help: ["", "list the commands", () => { head("Commands"); for (const [k, v] of Object.entries(cmds)) if (v[1]) line([{ cmd: v[0] && !v[0].startsWith("[") ? "help " + k : k, text: k }, " ".repeat(Math.max(1, 13 - k.length)), ["t-dim", (v[0] ? v[0] + "  " : "") + v[1]]], "t-hang"); }],
    about: ["", "who I am", () => show.about()],
    projects: ["[topic]", "all projects, or for example: projects finance", a => { if (!a.length) { head("Projects"); return listing("projects"); } const q = a.join(" ").toLowerCase(), hits = D.dirs.projects.filter(p => (p.tags.join(" ") + p.title).toLowerCase().includes(q)); if (!hits.length) return fail("No projects match \"" + q + "\". Try: projects finance"); head(hits.length + " projects matching \"" + q + "\""); hits.forEach(p => line([{ cmd: "cat projects/" + p.name, text: p.title }], "t-item")); }],
    experience: ["", "where I have worked", () => { head("Experience"); listing("experience"); }],
    skills: ["", "languages and tools", () => show.skills()],
    awards: ["", "competitions and honours", () => show.awards()],
    contact: ["", "email and profiles", () => show.contact()],
    resume: ["", "open the PDF resume", () => cmds.open[2](["resume"])],
    drive: ["", "watch a planner drive around obstacles", drive],
    ls: ["[folder]", "list files", a => { const p = path(a[0] || cwd); if (!p) { line([...DIRS.flatMap(d => [{ cmd: "cd " + d, text: d + "/" }, "  "]), ...FILES.flatMap(f => [{ cmd: "cat " + f, text: f }, "  "])], "t-wide"); return; } if (!Object.hasOwn(D.dirs, p)) return fail("No folder called " + p); line(D.dirs[p].flatMap(x => [{ cmd: "cat " + p + "/" + x.name, text: x.name }, "  "]), "t-wide"); }],
    cd: ["[folder]", "change folder", a => { const p = path(a[0] || ""); if (!p || p === "..") cwd = ""; else if (Object.hasOwn(D.dirs, p)) cwd = p; else return fail("No folder called " + p + ". Folders: " + DIRS.join(", ")); promptEl.textContent = "visitor@vatshvan:~" + (cwd ? "/" + cwd : "") + "$"; if (cwd) cmds.ls[2]([]); }],
    cat: ["<file>", "read a file, for example: cat projects/lexai", a => { if (!a[0]) return fail("Which file? Try: cat about.txt"); const p = path(a[0]), n = p.replace(/\.txt$/, ""); if (Object.hasOwn(show, n)) return show[n](); if (Object.hasOwn(D.dirs, p)) return fail(p + " is a folder. Try: ls " + p); const hit = find(p); hit ? page(hit) : fail("No file called " + p + ". Type ls to see what is here."); }],
    grep: ["<word>", "search everything", a => { const q = a.join(" ").toLowerCase(); if (!q) return fail("Search for what? Try: grep cuda"); let n = 0; for (const d of DIRS) for (const p of D.dirs[d]) { const l = (p.summary + "\n" + p.tags.join(", ") + "\n" + p.text).split("\n").find(s => s.toLowerCase().includes(q)); if (!l && !p.title.toLowerCase().includes(q)) continue; n++; line([{ cmd: "cat " + d + "/" + p.name, text: p.title }], "t-gap"); if (l) say([["t-dim", l.replace(/\*\*|^\* /g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").slice(0, 150)]]); } if (!n) fail("Nothing mentions \"" + q + "\"."); }],
    open: ["<name>", "open a page or link: github, linkedin, resume, or a project", a => { const n = path(a[0] || ""), l = D.links.find(x => x.name === n) || (find(n) && { url: find(n).url, text: find(n).title }); if (!l) return fail("Can't open that. Try: open github"); say(["Opening ", { url: l.url, text: l.text }]); l.url.startsWith("http") || l.url.endsWith(".pdf") ? window.open(l.url, "_blank", "noopener") : location.href = l.url; }],
    clear: ["", "clear the screen", () => out.replaceChildren()],
    whoami: ["", "", () => say("visitor. You found the terminal, so probably an engineer.")],
    pwd: ["", "", () => say("/home/visitor" + (cwd ? "/" + cwd : ""))],
    date: ["", "", () => say(new Date().toString())],
    echo: ["", "", a => say(a.join(" "))],
    history: ["", "", () => history.forEach((h, i) => say(String(i + 1).padStart(3) + "  " + h))],
    sudo: ["", "", () => fail("visitor is not in the sudoers file. The buggy keeps its keys.")],
    exit: ["", "", () => { location.href = D.links.find(l => l.name === "site").url; }]
  };
  Object.assign(cmds, { "?": cmds.help, man: cmds.help, cv: cmds.resume, less: cmds.cat, dir: cmds.ls, cls: cmds.clear, search: cmds.grep });
  for (const k of ["?", "man", "cv", "less", "dir", "cls", "search"]) cmds[k] = [cmds[k][0], "", cmds[k][2]];

  function run(text) {
    if (game) game.stop();
    const t = text.trim(); const echo = line([["t-prompt", promptEl.textContent + " "], t], "t-echo"); input.value = "";
    if (t) {
      history.push(t); at = history.length;
      const [name, ...args] = t.split(/\s+/), c = Object.hasOwn(cmds, name.toLowerCase()) && cmds[name.toLowerCase()];
      if (name === "help" && args[0] && Object.hasOwn(cmds, args[0])) say([["t-strong", args[0] + " " + cmds[args[0]][0]], "  " + cmds[args[0]][1]]);
      else if (c) c[2](args); else if (Object.hasOwn(show, name.replace(/\.txt$/, "")) || find(name)) cmds.cat[2]([name]);
      else fail(["There is no \"" + name + "\" command. Type ", { cmd: "help" }, " to see what works."]);
      say("");
    }
    if (!game && echo.isConnected && out.lastChild) { const top = echo.offsetTop - 12; box.scrollTop = out.scrollHeight - echo.offsetTop > box.clientHeight ? top : box.scrollHeight; } else down();
  }
  function complete() {
    const words = input.value.split(/\s+/), last = words[words.length - 1].toLowerCase(), first = words.length === 1;
    const pool = first ? Object.keys(cmds).filter(k => cmds[k][1]) : [...DIRS, ...FILES, ...D.links.map(l => l.name), ...DIRS.flatMap(d => D.dirs[d].flatMap(p => [d + "/" + p.name, p.name]))];
    const hits = [...new Set(pool.filter(p => p.startsWith(last)))]; if (!hits.length) return;
    let common = hits[0]; for (const h of hits) while (!h.startsWith(common)) common = common.slice(0, -1);
    words[words.length - 1] = common; input.value = words.join(" ") + (hits.length === 1 ? " " : "");
    if (hits.length > 1 && common === last) { line(hits.slice(0, 24).flatMap(h => [["t-dim", h], "  "]), "t-wide"); down(); }
  }
  function setChips(list) {
    chips.replaceChildren(...(list || ["about", "projects", "experience", "awards", "drive", "contact", "help"].map(c => [c, () => run(c)])).map(([t, fn]) => { const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = t; b.addEventListener("click", fn); return b; }));
  }

  form.addEventListener("submit", e => { e.preventDefault(); run(input.value); });
  input.addEventListener("keydown", e => {
    if (e.key === "Tab" && !e.shiftKey && input.value.trim()) { e.preventDefault(); complete(); }
    else if (e.key === "ArrowUp" && history.length) { e.preventDefault(); at = Math.max(0, at - 1); input.value = history[at]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); at = Math.min(history.length, at + 1); input.value = history[at] || ""; }
    else if (e.ctrlKey && e.key === "l") { e.preventDefault(); out.replaceChildren(); }
    else if (e.ctrlKey && e.key === "c" && !String(getSelection())) { line([["t-prompt", promptEl.textContent + " "], input.value + "^C"], "t-echo"); input.value = ""; down(); }
  });
  document.addEventListener("keydown", e => { if (game && !e.metaKey && !e.altKey && !(e.target.closest && e.target.closest("button, a"))) { const k = e.key.toLowerCase(); if ([" ", "b", "q", "escape"].includes(k) || (k === "c" && e.ctrlKey)) { e.preventDefault(); game.key(k); } } });
  box.tabIndex = -1;
  box.addEventListener("click", e => { if (!game && !String(getSelection()) && !e.target.closest("a, button")) input.focus({ preventScroll: true }); });

  const BUGGY = ["      _[]__________________", "      //     |        |   |", "     //   _  |    _   |   |", " ___//___|_|_|___|_|__|___|", "|__ ___    SEDRICA   ___ _|", "   ( o )___________( o )", "    '-'             '-'"];
  BUGGY.forEach(l => line(l, "t-art"));
  head(D.name); say([["t-teal", D.role]], ""); say(["Type ", { cmd: "help" }, " to look around, or start with ", { cmd: "projects" }, " or ", { cmd: "drive" }, "."], "");
  setChips(); if (matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
})();
