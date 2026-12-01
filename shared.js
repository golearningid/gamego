/* =====================================================================
   Juragan Copywriting — modul bersama (game + admin)
   - JC.THEMES / JC.applyTheme : tema warna yang bisa dipilih admin
   - JC.CHARACTERS / JC.charSVG / JC.kartSVG : karakter peserta
   - JC.music : musik latar sintetis (tanpa file) + lagu dari URL
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------- THEMES ---------------- */
  const P = {
    violet: ["#f5f3ff","#ede9fe","#ddd6fe","#c4b5fd","#a78bfa","#8b5cf6","#7c3aed","#6d28d9","#5b21b6","#4c1d95","#2e1065"],
    blue:   ["#eff6ff","#dbeafe","#bfdbfe","#93c5fd","#60a5fa","#3b82f6","#2563eb","#1d4ed8","#1e40af","#1e3a8a","#172554"],
    emerald:["#ecfdf5","#d1fae5","#a7f3d0","#6ee7b7","#34d399","#10b981","#059669","#047857","#065f46","#064e3b","#022c22"],
    orange: ["#fff7ed","#ffedd5","#fed7aa","#fdba74","#fb923c","#f97316","#ea580c","#c2410c","#9a3412","#7c2d12","#431407"],
    indigo: ["#eef2ff","#e0e7ff","#c7d2fe","#a5b4fc","#818cf8","#6366f1","#4f46e5","#4338ca","#3730a3","#312e81","#1e1b4b"],
    pink:   ["#fdf2f8","#fce7f3","#fbcfe8","#f9a8d4","#f472b6","#ec4899","#db2777","#be185d","#9d174d","#831843","#500724"]
  };
  const THEMES = {
    ungu:  { name: "Ungu Kaca",     palette: P.violet,  bg: ["#6D28D9","#8B5CF6","#A855F7","#C026D3"], glow: ["rgba(236,72,153,.35)","rgba(56,189,248,.25)"] },
    biru:  { name: "Biru Samudra",  palette: P.blue,    bg: ["#1E3A8A","#2563EB","#0EA5E9","#06B6D4"], glow: ["rgba(125,211,252,.4)","rgba(167,139,250,.3)"] },
    hijau: { name: "Hijau Segar",   palette: P.emerald, bg: ["#065F46","#059669","#10B981","#84CC16"], glow: ["rgba(253,224,71,.3)","rgba(45,212,191,.3)"] },
    senja: { name: "Jingga Senja",  palette: P.orange,  bg: ["#9A3412","#EA580C","#F43F5E","#DB2777"], glow: ["rgba(253,224,71,.35)","rgba(244,114,182,.3)"] },
    malam: { name: "Malam Elegan",  palette: P.indigo,  bg: ["#0B1020","#1E1B4B","#312E81","#4C1D95"], glow: ["rgba(129,140,248,.3)","rgba(192,132,252,.25)"] },
    pink:  { name: "Pink Pastel",   palette: P.pink,    bg: ["#BE185D","#EC4899","#F472B6","#C084FC"], glow: ["rgba(255,255,255,.35)","rgba(196,181,253,.35)"] }
  };
  const SHADES = [50,100,200,300,400,500,600,700,800,900,950];

  function applyTheme(id) {
    const t = THEMES[id] || THEMES.ungu;
    const r = document.documentElement.style;
    SHADES.forEach((s, i) => r.setProperty(`--color-violet-${s}`, t.palette[i]));
    t.bg.forEach((c, i) => r.setProperty(`--g${i + 1}`, c));
    r.setProperty("--glow1", t.glow[0]);
    r.setProperty("--glow2", t.glow[1]);
    document.documentElement.setAttribute("data-jc-theme", THEMES[id] ? id : "ungu");
  }

  /* ---------------- CHARACTERS (original SVG mascots) ---------------- */
  const CHARACTERS = [
    { id: "peci",     name: "Pak Juragan",  color: "#7C3AED" },
    { id: "hijab",    name: "Mbak Hijab",   color: "#EC4899" },
    { id: "chef",     name: "Chef Bakso",   color: "#F59E0B" },
    { id: "topi",     name: "Mas Kurir",    color: "#EF4444" },
    { id: "kacamata", name: "Kak Kreator",  color: "#0EA5E9" },
    { id: "kucing",   name: "Si Oyen",      color: "#F97316" },
    { id: "robot",    name: "Robo Admin",   color: "#64748B" },
    { id: "astronot", name: "Astro Cuan",   color: "#10B981" }
  ];
  const byId = Object.fromEntries(CHARACTERS.map(c => [c.id, c]));
  const charOf = id => byId[id] || CHARACTERS[0];

  const eyes = (y = 33, dx = 7) =>
    `<circle cx="${32 - dx}" cy="${y}" r="2.6" fill="#1F1235"/><circle cx="${32 + dx}" cy="${y}" r="2.6" fill="#1F1235"/>
     <circle cx="${31 - dx}" cy="${y - 1}" r=".9" fill="#fff"/><circle cx="${31 + dx}" cy="${y - 1}" r=".9" fill="#fff"/>`;
  const smile = (y = 40) => `<path d="M26 ${y} Q32 ${y + 5} 38 ${y}" stroke="#1F1235" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const cheeks = (y = 38) => `<circle cx="21" cy="${y}" r="2.6" fill="#FB7185" opacity=".45"/><circle cx="43" cy="${y}" r="2.6" fill="#FB7185" opacity=".45"/>`;
  const gloss = `<ellipse cx="24" cy="22" rx="7" ry="4" fill="#fff" opacity=".35" transform="rotate(-25 24 22)"/>`;
  const body = c => `<path d="M10 64 Q12 50 32 50 Q52 50 54 64 Z" fill="${c}"/><path d="M14 64 Q16 54 32 54" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/>`;
  const head = (skin = "#F2C79C") => `<circle cx="32" cy="34" r="16" fill="${skin}"/>`;

  function charInner(id) {
    const c = charOf(id);
    switch (c.id) {
      case "peci": return body(c.color) + head("#E8B98E") +
        `<path d="M17 25 Q17 13 32 13 Q47 13 47 25 Z" fill="#1F1235"/><rect x="17" y="23" width="30" height="4" rx="1.5" fill="#2E1A4D"/>` +
        eyes() + `<path d="M26 39 Q29 37.5 32 39 Q35 37.5 38 39" stroke="#3B2314" stroke-width="2.4" fill="none" stroke-linecap="round"/>` + smile(42) + gloss;
      case "hijab": return body(c.color) +
        `<path d="M12 40 Q11 14 32 13 Q53 14 52 40 Q52 54 32 56 Q12 54 12 40 Z" fill="${c.color}"/>` +
        `<ellipse cx="32" cy="36" rx="12.5" ry="14" fill="#F4CBA3"/>` + eyes(34, 6) + cheeks(39) + smile(40) +
        `<path d="M14 30 Q20 18 32 17" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      case "chef": return body("#F8FAFC") + `<rect x="27" y="52" width="10" height="12" fill="${c.color}"/>` + head("#F0C39A") +
        `<rect x="20" y="16" width="24" height="9" rx="2" fill="#fff" stroke="#E2E8F0"/>` +
        `<circle cx="22" cy="12" r="7" fill="#fff" stroke="#E2E8F0"/><circle cx="42" cy="12" r="7" fill="#fff" stroke="#E2E8F0"/><circle cx="32" cy="9" r="8" fill="#fff" stroke="#E2E8F0"/><rect x="21" y="14" width="22" height="6" fill="#fff"/>` +
        eyes(34) + cheeks() + smile(41);
      case "topi": return body(c.color) + head("#D9A47A") +
        `<path d="M16 28 Q16 14 32 14 Q48 14 48 28 Z" fill="${c.color}"/><path d="M40 27 L57 29 Q58 31 55 31 L40 30 Z" fill="#B91C1C"/>` +
        `<circle cx="32" cy="15" r="2" fill="#B91C1C"/><path d="M20 22 Q24 17 30 16" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none"/>` +
        eyes(35) + cheeks(40) + smile(42);
      case "kacamata": return body(c.color) + head("#C98E62") +
        `<circle cx="19" cy="24" r="6" fill="#3B2314"/><circle cx="26" cy="18" r="7" fill="#3B2314"/><circle cx="35" cy="16" r="7.5" fill="#3B2314"/>` +
        `<circle cx="44" cy="20" r="6.5" fill="#3B2314"/><circle cx="47" cy="27" r="5" fill="#3B2314"/>` +
        eyes(34) + `<circle cx="25" cy="34" r="5.2" fill="#fff" fill-opacity=".25" stroke="#1F1235" stroke-width="1.8"/>` +
        `<circle cx="39" cy="34" r="5.2" fill="#fff" fill-opacity=".25" stroke="#1F1235" stroke-width="1.8"/><path d="M30 34 H34" stroke="#1F1235" stroke-width="1.8"/>` + smile(42);
      case "kucing": return body(c.color) +
        `<path d="M17 27 L19 10 L29 21 Z" fill="${c.color}"/><path d="M47 27 L45 10 L35 21 Z" fill="${c.color}"/>` +
        `<path d="M20 22 L21 14 L26 20 Z" fill="#FDBA74"/><path d="M44 22 L43 14 L38 20 Z" fill="#FDBA74"/>` +
        `<circle cx="32" cy="34" r="16" fill="${c.color}"/><ellipse cx="32" cy="41" rx="9" ry="6.5" fill="#FFF7ED"/>` +
        eyes(32) + `<path d="M30.5 38 L33.5 38 L32 40 Z" fill="#F472B6"/>` +
        `<path d="M32 40 Q29 43 27 41 M32 40 Q35 43 37 41" stroke="#1F1235" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
        `<path d="M14 37 H22 M14 41 L22 39.5 M50 37 H42 M50 41 L42 39.5" stroke="#7C2D12" stroke-width="1.2" stroke-linecap="round"/>` + gloss;
      case "robot": return body(c.color) +
        `<line x1="32" y1="9" x2="32" y2="17" stroke="#94A3B8" stroke-width="2.5"/><circle cx="32" cy="8" r="3.2" fill="#F43F5E"/>` +
        `<rect x="15" y="17" width="34" height="32" rx="9" fill="#CBD5E1"/><rect x="19" y="23" width="26" height="15" rx="5" fill="#1E293B"/>` +
        `<circle cx="26" cy="30.5" r="3" fill="#22D3EE"/><circle cx="38" cy="30.5" r="3" fill="#22D3EE"/>` +
        `<rect x="24" y="41" width="16" height="4" rx="2" fill="#94A3B8"/><path d="M28 41 V45 M32 41 V45 M36 41 V45" stroke="#64748B" stroke-width="1"/>` +
        `<rect x="11" y="28" width="4" height="10" rx="2" fill="#94A3B8"/><rect x="49" y="28" width="4" height="10" rx="2" fill="#94A3B8"/>` +
        `<path d="M19 21 H33" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`;
      case "astronot": return body("#F1F5F9") + `<rect x="25" y="54" width="14" height="6" rx="2" fill="${c.color}"/>` +
        `<circle cx="32" cy="33" r="20" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>` +
        `<ellipse cx="32" cy="34" rx="14" ry="11" fill="#1E1B4B"/>` +
        `<ellipse cx="32" cy="35" rx="10" ry="7.5" fill="#F0C39A"/>` + eyes(34, 4.5) +
        `<path d="M29 38 Q32 40.5 35 38" stroke="#1F1235" stroke-width="1.8" fill="none" stroke-linecap="round"/>` +
        `<path d="M21 27 Q25 22 31 22" stroke="#fff" stroke-opacity=".8" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
        `<circle cx="13" cy="33" r="3" fill="${c.color}"/><circle cx="51" cy="33" r="3" fill="${c.color}"/>`;
    }
    return "";
  }

  function charSVG(id, size = 64) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${charInner(id)}</svg>`;
  }

  /* character riding a kart, facing right */
  function kartSVG(id, w = 74) {
    const c = charOf(id);
    const h = Math.round(w * 0.68);
    return `<svg width="${w}" height="${h}" viewBox="0 0 74 50" aria-hidden="true">
      <svg x="20" y="0" width="34" height="34" viewBox="0 0 64 64">${charInner(c.id)}</svg>
      <path d="M6 34 Q8 28 16 28 L50 28 Q58 28 64 32 L68 36 Q70 40 66 41 L8 41 Q4 41 6 34 Z" fill="${c.color}"/>
      <path d="M10 31 L48 31" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
      <rect x="2" y="30" width="5" height="8" rx="1.5" fill="#1F1235"/>
      <circle cx="17" cy="42" r="6" fill="#18181B"/><circle cx="17" cy="42" r="2.4" fill="#A1A1AA"/>
      <circle cx="58" cy="42" r="6" fill="#18181B"/><circle cx="58" cy="42" r="2.4" fill="#A1A1AA"/>
    </svg>`;
  }

  /* ---------------- MUSIC (WebAudio, no files needed) ---------------- */
  const TRACKS = {
    none:     { name: "Tanpa musik" },
    santai:   { name: "Santai (lo-fi)",       bpm: 84 },
    semangat: { name: "Semangat (pop ceria)", bpm: 112 },
    balapan:  { name: "Balapan (cepat)",      bpm: 138 },
    gamelan:  { name: "Gamelan ceria",        bpm: 100 },
    url:      { name: "Lagu sendiri (URL mp3)" }
  };
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  const music = (function () {
    let ctx = null, master = null, noiseBuf = null, timer = null;
    let current = "none", step = 0, nextTime = 0, volume = 0.5, audioEl = null, currentUrl = "";

    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = volume * 0.5;
        const comp = ctx.createDynamicsCompressor();
        master.connect(comp); comp.connect(ctx.destination);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ctx.state === "suspended") ctx.resume();
      return true;
    }
    function tone(f, t, dur, type, v, attack = 0.01) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(v, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
    }
    function bell(f, t, dur, v) { tone(f, t, dur, "sine", v, 0.003); tone(f * 2.76, t, dur * 0.4, "sine", v * 0.35, 0.002); tone(f * 5.4, t, dur * 0.15, "sine", v * 0.12, 0.001); }
    function kick(t, v = 0.9) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.32);
    }
    function noise(t, dur, v, hp = 7000) {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noiseBuf; f.type = "highpass"; f.frequency.value = hp;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
    }

    // chord progressions (MIDI root notes + chord tones)
    const PROG = {
      santai:   [[48,[60,64,67,71]],[45,[57,60,64,67]],[50,[62,65,69,72]],[43,[55,59,62,65]]],
      semangat: [[48,[60,64,67]],[43,[55,59,62]],[45,[57,60,64]],[41,[53,57,60]]],
      balapan:  [[45,[57,60,64]],[41,[53,57,60]],[48,[55,60,64]],[43,[55,59,62]]],
      gamelan:  [[48,[60,61,63,67,68]],[48,[60,61,63,67,68]],[43,[55,56,60,62,63]],[48,[60,61,63,67,68]]]
    };

    function schedule(id, s, t, sixteenth) {
      const bar = Math.floor(s / 16) % 4, i = s % 16;
      const [root, ch] = PROG[id][bar];
      if (id === "santai") {
        if (i === 0) ch.forEach(n => tone(mtof(n), t, sixteenth * 15, "triangle", 0.05, 0.25));
        if (i === 0 || i === 10) kick(t, 0.5);
        if (i === 8) noise(t, 0.12, 0.08, 2500);
        if (i % 4 === 2) noise(t, 0.04, 0.04);
        if (i === 0 || i === 7) tone(mtof(root), t, sixteenth * 5, "sine", 0.22);
        if ([3, 6, 11, 14].includes(i)) tone(mtof(ch[(i + bar) % ch.length] + 12), t, sixteenth * 3, "sine", 0.06);
      } else if (id === "semangat") {
        if (i % 4 === 0) kick(t, 0.8);
        if (i === 4 || i === 12) noise(t, 0.15, 0.18, 1800);
        if (i % 2 === 1) noise(t, 0.03, 0.05);
        if (i % 2 === 0) tone(mtof(root + (i % 8 === 4 ? 12 : 0)), t, sixteenth * 1.8, "triangle", 0.2);
        tone(mtof(ch[i % ch.length] + 12), t, sixteenth * 0.9, "square", 0.035);
        if (i === 0) ch.forEach(n => tone(mtof(n), t, sixteenth * 14, "sawtooth", 0.018, 0.08));
      } else if (id === "balapan") {
        if (i % 4 === 0) kick(t, 0.9);
        if (i === 4 || i === 12) noise(t, 0.12, 0.2, 1500);
        noise(t, 0.025, i % 2 ? 0.03 : 0.06);
        tone(mtof(root + (i % 2 ? 12 : 0)), t, sixteenth * 0.9, "sawtooth", 0.07);
        if (i % 2 === 0) tone(mtof(ch[(i / 2) % ch.length] + 12), t, sixteenth * 1.5, "square", 0.04);
      } else if (id === "gamelan") {
        const scale = ch;
        if (i % 2 === 0) bell(mtof(scale[(i / 2 + bar) % scale.length] + 12), t, 0.6, 0.09);
        if (i % 4 === 3) bell(mtof(scale[(i + 2) % scale.length] + 24), t, 0.3, 0.05);
        if (i === 0 && bar === 0) tone(mtof(root - 12), t, 2.8, "sine", 0.35, 0.02);
        if (i === 8) tone(mtof(root - 5), t, 1.2, "sine", 0.18, 0.02);
        if (i % 4 === 0) noise(t, 0.05, 0.05, 4000);
        if (i === 6 || i === 14) kick(t, 0.35);
      }
    }

    function tick() {
      const tr = TRACKS[current];
      const sixteenth = 60 / tr.bpm / 4;
      while (nextTime < ctx.currentTime + 0.15) {
        schedule(current, step, nextTime, sixteenth);
        nextTime += sixteenth; step++;
      }
    }

    function stopSynth() { if (timer) { clearInterval(timer); timer = null; } }
    function stopUrl() { if (audioEl) { audioEl.pause(); } }

    function play(id, url) {
      if (!TRACKS[id]) id = "none";
      if (id === current && (id !== "url" || url === currentUrl) && (timer || (audioEl && !audioEl.paused))) return;
      stop();
      current = id;
      if (id === "none") return;
      if (id === "url") {
        if (!url || !/^https?:\/\/|^[\w./-]+\.(mp3|ogg|m4a|wav)$/i.test(url)) return;
        currentUrl = url;
        if (!audioEl) { audioEl = new Audio(); audioEl.loop = true; }
        audioEl.src = url; audioEl.volume = volume;
        audioEl.play().catch(() => {});
        return;
      }
      if (!ensure()) return;
      step = 0; nextTime = ctx.currentTime + 0.08;
      timer = setInterval(tick, 25);
    }
    function stop() { stopSynth(); stopUrl(); current = "none"; }
    function setVolume(v) {
      volume = Math.max(0, Math.min(1, v));
      if (master) master.gain.value = volume * 0.5;
      if (audioEl) audioEl.volume = volume;
    }
    function fanfare() {
      if (!ensure()) return;
      const t = ctx.currentTime + 0.05;
      [60, 64, 67, 72, 76].forEach((n, k) => tone(mtof(n), t + k * 0.12, 0.6, "triangle", 0.18));
      [72, 76, 79].forEach(n => tone(mtof(n), t + 0.7, 1.4, "sawtooth", 0.05, 0.05));
      kick(t + 0.7, 0.8);
    }
    return { play, stop, setVolume, fanfare, unlock: ensure, get playing() { return current; } };
  })();

  const DEFAULT_SETTINGS = { theme: "ungu", lobbyMusic: "santai", raceMusic: "balapan", musicUrl: "", playerMusic: false, timer: 15, showRank: true };
  function normSettings(s) {
    const o = Object.assign({}, DEFAULT_SETTINGS, s && typeof s === "object" ? s : {});
    if (!THEMES[o.theme]) o.theme = "ungu";
    if (!TRACKS[o.lobbyMusic]) o.lobbyMusic = "santai";
    if (!TRACKS[o.raceMusic]) o.raceMusic = "balapan";
    o.timer = [10, 15, 20, 30].includes(Number(o.timer)) ? Number(o.timer) : 15;
    o.playerMusic = !!o.playerMusic; o.showRank = o.showRank !== false;
    o.musicUrl = typeof o.musicUrl === "string" ? o.musicUrl.slice(0, 300) : "";
    return o;
  }

  window.JC = { THEMES, applyTheme, CHARACTERS, charOf, charSVG, kartSVG, TRACKS, music, DEFAULT_SETTINGS, normSettings };
  applyTheme("ungu");
})();
