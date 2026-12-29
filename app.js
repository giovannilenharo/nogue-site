const { useRef, useState, useEffect } = React;
const { motion, animate, useScroll, useTransform, useSpring, useMotionValue, useVelocity, useInView,
        useAnimationFrame, useReducedMotion, useMotionValueEvent, AnimatePresence } = Motion;
const html = htm.bind(React.createElement);
const EASE = [0.2, 0.8, 0.2, 1];
const LK = { spotify: "https://open.spotify.com/artist/0ZCRAH96d0NQAcHcE6bCEJ", instagram: "https://www.instagram.com/nogueofc/", linktree: "https://www.linktr.ee/nogueofc", studio: "https://edmwarriors.com/ng-productions" };
const MEDIA = (f) => (window.NOGUE_BASE || "") + f;
const IMG = (h) => "https://i.scdn.co/image/ab67616d0000b273" + h;
const TRACKS = [
  { t: "Ibiza Aura", a: "Slap House Mafia", plays: 7133031, d: "2:43", id: "4hDK0fTJfzFcO2YfHNPy3R", h: "d1d4a44152cf693eda9bc635" },
  { t: "Fame (Radio Edit)", a: "Jerome Sydor & Nogue", plays: 317422, d: "3:24", id: "4BpwbgNGClFhrZlhxdwRy9", h: "11bb7947df02f01d80689e1a" },
  { t: "Arabian", a: "Caique Carvalho & Nogue", plays: 471709, d: "2:45", id: "3ooMAcVTmlLwuU3rg6l91f", h: "d4c6610f1c449da72e12a079" },
  { t: "Like a Famax", a: "Slap House Mafia & Nogue", plays: 166581, d: "2:58", id: "6LWpoxfxpPx1g7hny13IBp", h: "00765a8b2e1c78a19da20340" },
  { t: "Monaco Aura", a: "Slap House Mafia & Nogue", plays: 23225, d: "3:35", id: "2C8ajdII6Htp9iLaHYPwa1", h: "0a9ee5ac9a1bfabbfb73a493" },
  { t: "Ibiza Aura 2", a: "Slap House Mafia & Nogue", plays: 19023, d: "2:51", id: "3uasENSKgwXK8pL9xqXatA", h: "bd6cd5d56c4bdc1c1e4cd63b" },
];
const RELEASES = [
  { t: "Se o Tempo Parar", y: "2026", k: "Single", id: "2Rvh0iZcsTeceQYLbHQdRv", h: "bc1e534637685fe40f775d42" },
  { t: "Monaco Aura", y: "2026", k: "Single", id: "1IeKDQnctgluUNeU8VqZOe", h: "0a9ee5ac9a1bfabbfb73a493" },
  { t: "Ibiza Aura 2", y: "2026", k: "Single", id: "4DGzV6k3RNMO4dEbSbAf3N", h: "bd6cd5d56c4bdc1c1e4cd63b" },
  { t: "Lost In Your Eyes", y: "2025", k: "Single", id: "6UHCUoPk8rc8ZhI1caY2uu", h: "ec7c3d2571b62171fdc2feff" },
  { t: "Fame (Radio Edit)", y: "2024", k: "Single", id: "5Qau6qKaZmoyRCugS5VYCe", h: "11bb7947df02f01d80689e1a" },
  { t: "Like a Famax", y: "2024", k: "Single", id: "6aFH9zY84lemEYcxYk2twq", h: "00765a8b2e1c78a19da20340" },
  { t: "Mi Pierdo", y: "2024", k: "Single", id: "0aH7wbUT28Nb6qQ7yLcd5b", h: "3f3948c5c9847c92658986da" },
  { t: "Pasarla Bien", y: "2024", k: "Single", id: "22IovRlNu9Q4dsruKOL0zM", h: "24ad627abe636b270a79a0d0" },
  { t: "Africa", y: "2024", k: "EP", id: "3RzFYwPtegIcjWWuv6BugG", h: "03e10216a2091d32db75a061" },
  { t: "Arabian Nights", y: "2022", k: "EP", id: "381r1AyI0jhHwlhtV0O2oW", h: "d4c6610f1c449da72e12a079" },
];
const IBIZA = TRACKS[0];
const FILTERS = [["Todos", () => true], ["Singles", (r) => r.k === "Single"], ["EPs", (r) => r.k === "EP"], ["2026", (r) => r.y === "2026"], ["2024", (r) => r.y === "2024"]];
const FACTS = [
  { n: 15, suf: "+", u: "anos", t: "Produzindo música eletrônica", w: "Estúdio e pista" },
  { n: 1, suf: " bi", u: "views", t: "Com o projeto Slap House Mafia", w: "Redes sociais", href: LK.instagram, cta: "Instagram" },
  { n: 37473, fmt: true, u: "ouvintes", t: "Por mês no Spotify", w: "Dezembro de 2026", href: LK.spotify, cta: "Spotify" },
  { n: 100, pre: "Top ", u: "2024", t: "Ranking do Hypeddit", w: "Categoria Afro House" },
  { n: 139, u: "faixas", t: "No catálogo da NG Productions", w: "Ghost production", href: LK.studio, cta: "Catálogo" },
];
const STATEMENT = "Do interior de São Paulo para as pistas do mundo. NOGUE mistura House, Deep House, Afro House e Luxury House, e viu Ibiza Aura virar trilha de milhares de vídeos de influenciadores e marcas internacionais.";
const nf = new Intl.NumberFormat("pt-BR");
const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };
const go = (id) => (e) => {
  const el = document.getElementById(id); if (!el) return; e.preventDefault();
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -50 }); else el.scrollIntoView({ behavior: "smooth" });
};
const Arrow = ({ s = 22 }) => html`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" /></svg>`;

function Art({ h, alt }) {
  const [ok, setOk] = useState(true);
  return ok ? html`<img src=${IMG(h)} alt=${alt || ""} loading="lazy" onError=${() => setOk(false)} />` : null;
}
function Title({ children }) {
  const reduce = useReducedMotion();
  return html`<h2><span className="clip"><${motion.span} initial=${reduce ? false : { y: "110%" }} whileInView=${{ y: 0 }} viewport=${{ once: true, margin: "-8% 0px" }} transition=${{ duration: 0.9, ease: EASE }}>${children}<//></span></h2>`;
}
function Count({ f }) {
  const ref = useRef(null), reduce = useReducedMotion();
  const seen = useInView(ref, { once: true });
  const [v, setV] = useState(reduce ? f.n : 0);
  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(0, f.n, { duration: 1.8, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen]);
  return html`<span className="num" ref=${ref}>${f.pre || ""}${f.fmt ? nf.format(v) : v}${f.suf || ""}<small>${f.u}</small></span>`;
}

function Loader({ onDone }) {
  return html`
    <${motion.div} className="loader" exit=${{ y: "-100%" }} transition=${{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <i><${motion.b} initial=${{ scaleX: 0 }} animate=${{ scaleX: 1 }} transition=${{ duration: 1.1, ease: [0.6, 0, 0.3, 1] }} onAnimationComplete=${onDone} /></i>
    <//>`;
}
function Chrome({ onPlay }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 80));
  return html`
    <${React.Fragment}>
      <header className=${"nav" + (solid ? " solid" : "")}>
        <span className="glass navglass" aria-hidden="true"></span>
        <a className="logo" href="#topo" onClick=${go("topo")}>NOGUE</a>
        <ul className="up">
          <li><a href="#lancamentos" onClick=${go("lancamentos")}>Lançamentos</a></li>
          <li><a href="#ibiza-aura" onClick=${go("ibiza-aura")}>Ibiza Aura</a></li>
          <li><a href="#ao-vivo" onClick=${go("ao-vivo")}>Ao vivo</a></li>
          <li><a href="#numeros" onClick=${go("numeros")}>Números</a></li>
          <li><a href="#sobre" onClick=${go("sobre")}>Sobre</a></li>
          <li><a href="#contato" onClick=${go("contato")}>Contato</a></li>
        </ul>
        <a className="burger" href="#contato" onClick=${go("contato")} aria-label="Ir para contratação"><i></i><i></i></a>
      </header>
      <div className="tabs up">
        <a className="s glass" href=${LK.spotify} target="_blank" rel="noopener"><b></b>Spotify</a>
        <a className="c glass" href="#contato" onClick=${go("contato")}><b></b>Contratar</a>
      </div>
      <${AnimatePresence}>${solid && html`
        <${motion.a} key="top" className="top glass" href="#topo" onClick=${go("topo")} aria-label="Voltar ao topo"
          initial=${{ y: 80 }} animate=${{ y: 0 }} exit=${{ y: 80 }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 20V4M5 11l7-7 7 7" /></svg><//>`}<//>
    <//>`;
}

/* ---------- hero: capa em 3D e forma de onda ---------- */
function Wave({ seed, active, pointer }) {
  const ref = useRef(null), cur = useRef(null), reduce = useReducedMotion();
  const target = useRef([]);
  useEffect(() => {
    let s = seed * 9301 + 49297; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const n = 520, bumps = Array.from({ length: 9 }, () => [rnd(), 0.03 + rnd() * 0.09, 0.35 + rnd() * 0.65]);
    target.current = Array.from({ length: n }, (_, i) => {
      const x = i / n; let e = 0.05;
      for (const [c, w, a] of bumps) e += a * Math.exp(-((x - c) ** 2) / (2 * w * w));
      return Math.min(1, e * (0.35 + rnd() * 0.75));
    });
    if (!cur.current) cur.current = target.current.map(() => 0);
  }, [seed]);
  const draw = (t) => {
    const cv = ref.current; if (!cv || !cur.current) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const n = Math.floor(w / 3), src = cur.current, tg = target.current, px = pointer.current, mid = h / 2;
    for (let k = 0; k < src.length; k++) src[k] += (tg[k] - src[k]) * 0.08;
    for (let i = 0; i < n; i++) {
      const v = src[Math.floor((i / n) * src.length)];
      const live = active ? 0.7 + 0.3 * Math.sin(t * 7 + i * 0.6) * Math.sin(t * 2.3 + i * 0.07) + 0.15 : 0.9 + 0.1 * Math.sin(t * 1.5 + i * 0.2);
      const near = px < 0 ? 0 : Math.max(0, 1 - Math.abs(i * 3 - px) / 80);
      const bh = Math.max(1, v * mid * 0.92 * live * (1 + near * 0.7));
      g.fillStyle = near > 0.05 ? "#EEFF00" : "#ffffff";
      g.fillRect(i * 3, mid - bh, 1.6, bh * 2);
    }
  };
  useAnimationFrame((ms) => { if (!reduce) draw(ms / 1000); });
  useEffect(() => { if (reduce) { cur.current = target.current.slice(); draw(0); } }, [seed]);
  return html`<canvas ref=${ref} className="wave" aria-hidden="true"></canvas>`;
}
function Hero({ ready, idx, setIdx, playing, onPlay }) {
  const ref = useRef(null), reduce = useReducedMotion(), pointer = useRef(-1);
  const tr = TRACKS[idx];
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 14 }), sy = useSpring(my, { stiffness: 60, damping: 14 });
  const spin = useSpring(0, { stiffness: 50, damping: 14 });
  const rotY = useTransform([sx, p, spin], ([a, b, c]) => -26 + a + b * 70 + c);
  const rotX = useTransform(sy, (v) => 7 - v);
  const lift = useTransform(p, [0, 1], [0, reduce ? 0 : -120]);
  const nameX = useTransform(p, [0, 1], ["-50%", "-62%"]);
  const move = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect(); pointer.current = e.clientX - r.left;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 30); my.set(((e.clientY - r.top) / r.height - 0.5) * 16);
  };
  const pick = (i) => { const n = (i + TRACKS.length) % TRACKS.length; if (n !== idx) { setIdx(n); if (!reduce) spin.set(spin.get() + 360); } };
  return html`
    <section className="hero" id="topo" ref=${ref} onPointerMove=${move} onPointerLeave=${() => { pointer.current = -1; mx.set(0); my.set(0); }}>
      ${window.NOGUE_HERO_VIDEO ? html`<div className="herovid"><${Vid} name=${window.NOGUE_HERO_VIDEO} /></div>` : html`<${motion.div} className="bigname" aria-hidden="true" style=${{ x: nameX, y: "-50%" }}>NOGUE<//>`}
      <p className="kick">DJ e produtor brasileiro. House, Afro House e Luxury House.</p>
      <div className="scene">
        <${motion.div} className="slabs gray" style=${{ rotateY: reduce ? -26 : rotY, rotateX: reduce ? 7 : rotX, y: lift }}
          initial=${reduce ? false : { opacity: 0, scale: 0.7 }} animate=${ready ? { opacity: 1, scale: 1 } : {}} transition=${{ duration: 1.2, ease: EASE }}>
          <div className="slab b2"></div><div className="slab b1"></div>
          <div className="slab">
            <${AnimatePresence} initial=${false}>
              <${motion.div} key=${tr.id} style=${{ position: "absolute", inset: 0 }} initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.5 }}>
                <${Art} h=${tr.h} alt=${"Capa de " + tr.t} />
              <//>
            <//>
            <div className="tag"><span>NOGUE</span><span>${tr.t}</span></div>
          </div>
        <//>
      </div>
      <${Wave} seed=${idx + 1} active=${playing} pointer=${pointer} />
      <div className="hud">
        <div className="now">
          <div className="th gray"><${Art} h=${tr.h} /></div>
          <div>
            <h1>${tr.t}<br />${tr.a}</h1>
            <p><span className="acc">#spotify</span> ${nf.format(tr.plays)} plays / ${tr.d}</p>
          </div>
        </div>
        <div className="ctl glass">
          <button onClick=${() => pick(idx - 1)} aria-label="Faixa anterior"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h2.5v16H4zM21 4v16L8 12z" /></svg></button>
          <${motion.button} onClick=${onPlay} aria-label=${(playing ? "Pausar " : "Tocar ") + tr.t} whileHover=${{ scale: 1.2 }} whileTap=${{ scale: 0.9 }}>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor"><path d=${playing ? "M5 3h5v18H5zM14 3h5v18h-5z" : "M5 2.5v19L21 12z"} /></svg>
          <//>
          <button onClick=${() => pick(idx + 1)} aria-label="Próxima faixa"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 4H20v16h-2.5zM3 4v16l13-8z" /></svg></button>
        </div>
        <div className="list">
          ${TRACKS.map((k, i) => html`<button key=${k.id} className=${i === idx ? "on" : ""} onClick=${() => pick(i)}>${k.t}</button>`)}
        </div>
      </div>
    </section>`;
}

/* ---------- lançamentos com filtro animado ---------- */
function Releases() {
  const [f, setF] = useState(0);
  const items = RELEASES.filter(FILTERS[f][1]);
  return html`
    <section className="block wrap" id="lancamentos">
      <${Title}>Lançamentos<//>
      <div className="rel-grid">
        <div>
          <a className="round" href=${LK.spotify + "/discography/all"} target="_blank" rel="noopener" aria-label="Ver discografia completa no Spotify"><${Arrow} s=${26} /></a>
          <div className="filters up">
            ${FILTERS.map(([name], i) => html`<button key=${name} className=${i === f ? "on" : ""} onClick=${() => setF(i)}>${name}</button>`)}
          </div>
        </div>
        <div className="cards">
          <${AnimatePresence} mode="popLayout">
            ${items.map((r) => html`
              <${motion.a} layout key=${r.id} className="card gray" href=${"https://open.spotify.com/album/" + r.id} target="_blank" rel="noopener"
                initial=${{ opacity: 0, scale: 0.85 }} animate=${{ opacity: 1, scale: 1 }} exit=${{ opacity: 0, scale: 0.85 }} transition=${{ duration: 0.45, ease: EASE }}>
                <div className="sq"><${Art} h=${r.h} alt=${"Capa de " + r.t} /></div>
                <h3>${r.t}</h3>
                <p><span className="acc">#${r.k.toLowerCase()}</span> ${r.y}</p>
              <//>`)}
          <//>
        </div>
      </div>
    </section>`;
}

/* ---------- destaque: Ibiza Aura ---------- */
function Spotlight() {
  const ref = useRef(null), reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 420]);
  return html`
    <section className="block wrap" id="ibiza-aura" ref=${ref}>
      <div className="spot">
        <div className="txt">
          <${Title}>Ibiza Aura, o viral<//>
          <p>A faixa que levou o som do NOGUE para milhares de vídeos de influenciadores e marcas internacionais, e abriu a fase global da carreira. A sequência, Ibiza Aura 2, saiu em 2026.</p>
        </div>
        <div className="box">
          <span className="up" style=${{ color: "var(--dim)" }}>Plays no Spotify <span style=${{ color: "var(--fg)" }}>7,1 milhões</span></span>
          <${motion.div} className="disc" style=${{ rotate: rot }}><${Art} h=${IBIZA.h} alt="Capa de Ibiza Aura" /><//>
          <a className="ybox" href="https://open.spotify.com/album/7rYYAuvqipVmsVy8C934jc" target="_blank" rel="noopener">Slap House Mafia<br />Ibiza Aura</a>
        </div>
      </div>
    </section>`;
}

/* ---------- vídeos: toca só quando está na tela ---------- */
function Vid({ name }) {
  const ref = useRef(null);
  const seen = useInView(ref, { margin: "-10% 0px" });
  useEffect(() => { const v = ref.current; if (!v) return; if (seen) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }, [seen]);
  return html`<video ref=${ref} src=${MEDIA(name + ".mp4")} poster=${MEDIA(name + ".jpg")} muted loop playsInline preload="none" aria-hidden="true"></video>`;
}
function VBand({ onPlay }) {
  const ref = useRef(null), reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return html`
    <section className="vband" ref=${ref} aria-label="NOGUE tocando ao vivo">
      <${motion.div} style=${{ position: "absolute", inset: 0, y: reduce ? 0 : y }}><${Vid} name="oldmoney" /><//>
      <button className="ybox up" onClick=${onPlay} aria-label="Tocar Ibiza Aura no player do Spotify" style=${{ textAlign: "left", font: "700 1.05rem/1.25 var(--head)", textTransform: "none", letterSpacing: 0 }}><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 2.5v19L21 12z" /></svg><span>Ibiza Aura<br />Tocar agora</span></button>
    </section>`;
}
const CLIPS = [["buxixo", "Buxixo Sunset", "São José dos Campos"], ["oldmoney", "Ibiza Aura", "Slap House Mafia"], ["penaareia", "Pé na Areia", "Open air"]];
function Live() {
  const reduce = useReducedMotion();
  return html`
    <section className="block wrap" id="ao-vivo" style=${{ paddingTop: 0 }}>
      <${Title}>Ao vivo<//>
      <div className="live-grid">
        ${CLIPS.map(([n, t, s], i) => html`
          <${motion.a} key=${n} className="reel" href=${LK.instagram} target="_blank" rel="noopener"
            initial=${reduce ? false : { clipPath: "inset(100% 0 0 0)" }} whileInView=${{ clipPath: "inset(0% 0 0 0)" }} viewport=${{ once: true, margin: "-10% 0px" }}
            transition=${{ duration: 1.1, delay: i * 0.12, ease: EASE }}>
            <${Vid} name=${n} />
            <span className="cap">${t}<small>${s}</small></span>
          <//>`)}
      </div>
    </section>`;
}

function Numbers() {
  return html`
    <section className="block wrap" id="numeros" style=${{ paddingTop: 0 }}>
      <${Title}>A carreira em números<//>
      <div className="rows">
        ${FACTS.map((f) => html`
          <div className="rowi" key=${f.t}>
            <${Count} f=${f} />
            <h3>${f.t}</h3>
            <span className="where"><span className="acc">${f.w.split(" ")[0]}</span> ${f.w.split(" ").slice(1).join(" ")}</span>
            ${f.href ? html`<a className="go up" href=${f.href} target="_blank" rel="noopener">${f.cta}<span className="acc"><${Arrow} s=${16} /></span></a>` : html`<span></span>`}
          </div>`)}
      </div>
    </section>`;
}

function Band() {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(-1);
  useAnimationFrame((t, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = 1; else if (f > 0) dir.current = -1;
    let move = dir.current * 1.4 * (delta / 1000); move += move * Math.abs(f);
    baseX.set(baseX.get() + move);
  });
  return html`<a className="band" href="#contato" onClick=${go("contato")} aria-label="Contrate o NOGUE para o seu evento"><${motion.div} className="track" style=${{ x }}>
    ${[0, 1, 2, 3].map((k) => html`<${React.Fragment} key=${k}><span>Contrate o NOGUE<${Arrow} /></span><span className="o">Leve Ibiza para a sua pista<${Arrow} /></span><//>`)}<//></a>`;
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return html`<${motion.span} style=${{ opacity }}>${children}<//>`;
}
function About() {
  const ref = useRef(null), reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = STATEMENT.split(" ");
  return html`
    <section className="block wrap" id="sobre">
      <div className="about">
        <p className="statement" ref=${ref}>
          ${words.map((w, i) => reduce ? html`<span key=${i}>${w}</span>` : html`<${Word} key=${i} progress=${scrollYProgress} range=${[i / words.length, Math.min(1, (i + 3) / words.length)]}>${w}<//>`)}
        </p>
        <p className="more">Natural de São José dos Campos, NOGUE é o idealizador do projeto Slap House Mafia e hoje leva a carreira para fora do Brasil, juntando música, moda e lifestyle. Em 2026, depois de mais de 15 anos de estrada, viveu o maior momento da carreira até aqui.</p>
      </div>
      <div className="studio">
        <div>
          <h3>NG Productions</h3>
          <p>O estúdio do NOGUE para outros artistas. Faixas prontas e produção sob encomenda, do Afro House ao Melodic Techno, com lançamentos pela This Ain't Bristol e pela Sunset Gathering.</p>
        </div>
        <a className="sq" href=${LK.studio} target="_blank" rel="noopener"><${Arrow} s=${26} /><span>Ver catálogo no EDM Warriors</span></a>
      </div>
    </section>`;
}

const EMPTY = { nome: "", contato: "", data: "", cidade: "", tipo: "Club", msg: "" };
function Booking() {
  const [f, setF] = useState(EMPTY), [status, setStatus] = useState("");
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setStatus(""); };
  const data = f.data ? f.data.split("-").reverse().join("/") : "a definir";
  const text = `Olá, NOGUE! Quero contratar um set.\nNome: ${f.nome || "…"}\nContato: ${f.contato || "…"}\nData: ${data}\nCidade: ${f.cidade || "…"}\nTipo de evento: ${f.tipo}${f.msg ? "\n" + f.msg : ""}`;
  const copy = async (e) => {
    e.preventDefault();
    if (!f.nome || !f.contato) { setStatus("Preencha nome e contato para montar o pedido."); return; }
    try { await navigator.clipboard.writeText(text); setStatus("Pedido copiado. Cole na DM do @nogueofc."); }
    catch (err) { setStatus("Não deu para copiar automaticamente. Selecione o texto abaixo e copie."); }
  };
  return html`
    <section className="block wrap" id="contato">
      <div className="book">
        <div>
          <${Title}>Contrate o NOGUE<//>
          <p className="lede">Clubs, sunsets, festivais e eventos privados. Monte o pedido e envie pelo Instagram.</p>
        </div>
        <form onSubmit=${copy} noValidate>
          <label>Nome<input id="f-nome" value=${f.nome} onInput=${set("nome")} autoComplete="name" /></label>
          <label>E-mail ou WhatsApp<input id="f-contato" value=${f.contato} onInput=${set("contato")} /></label>
          <label>Data do evento<input id="f-data" type="date" value=${f.data} onInput=${set("data")} /></label>
          <label>Cidade<input id="f-cidade" value=${f.cidade} onInput=${set("cidade")} /></label>
          <label className="full">Tipo de evento
            <select id="f-tipo" value=${f.tipo} onChange=${set("tipo")}>
              ${["Club", "Sunset ou beach club", "Festival", "Evento privado", "Evento corporativo"].map((o) => html`<option key=${o}>${o}</option>`)}
            </select>
          </label>
          <label className="full">Detalhes<textarea id="f-msg" value=${f.msg} onInput=${set("msg")}></textarea></label>
          <div className="actions">
            <button className="btn up" type="submit">Copiar pedido<${Arrow} s=${16} /></button>
            <a className="btn dark up" href=${LK.instagram} target="_blank" rel="noopener">Abrir Instagram<${Arrow} s=${16} /></a>
          </div>
          <div className="status" role="status">${status}</div>
          <pre className="preview">${text}</pre>
        </form>
      </div>
    </section>`;
}

function Footer() {
  const ref = useRef(null), reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: "-12% 0px" });
  return html`
    <footer ref=${ref}>
      <div className="big" aria-label="NOGUE">
        ${"NOGUE".split("").map((l, i) => html`<span key=${i} aria-hidden="true"><${motion.b} initial=${reduce ? false : { y: "105%" }} animate=${seen ? { y: 0 } : {}} transition=${{ duration: 1, delay: i * 0.08, ease: EASE }}>${l}<//></span>`)}
      </div>
      <div className="low">
        <span>© 2026 NOGUE. São José dos Campos, Brasil.</span>
        <nav className="up" aria-label="Redes">
          <a href=${LK.instagram} target="_blank" rel="noopener">Instagram</a><a href=${LK.spotify} target="_blank" rel="noopener">Spotify</a>
          <a href=${LK.linktree} target="_blank" rel="noopener">Linktree</a><a href=${LK.studio} target="_blank" rel="noopener">NG Productions</a>
        </nav>
      </div>
    </footer>`;
}

/* ---------- player: usa a API de incorporação do Spotify para tocar no clique ---------- */
function Dock({ track, api, ctl, onState, onClose }) {
  const holder = useRef(null);
  useEffect(() => {
    if (!api || !holder.current) return;
    const el = document.createElement("div"); holder.current.appendChild(el);
    let dead = false;
    api.createController(el, { uri: "spotify:track:" + track.id, width: "100%", height: 80 }, (c) => {
      if (dead) { c.destroy(); return; }
      ctl.current = c;
      c.addListener("ready", () => c.play());
      c.addListener("playback_update", (e) => onState(!e.data.isPaused));
    });
    return () => { dead = true; if (ctl.current) { ctl.current.destroy(); ctl.current = null; } onState(false); };
  }, [api]);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const c = ctl.current; if (!c) return;
    c.loadUri("spotify:track:" + track.id); setTimeout(() => { if (ctl.current === c) c.play(); }, 700);
  }, [track.id]);
  return html`
    <${motion.div} className="dock glass" initial=${{ y: 140, scale: 0.9 }} animate=${{ y: 0, scale: 1 }} exit=${{ y: 140, scale: 0.9 }} transition=${{ type: "spring", stiffness: 260, damping: 24 }}>
      ${api ? html`<div className="sp" ref=${holder}></div>` : html`<iframe key=${track.id} title=${"Player do Spotify: " + track.t} src=${"https://open.spotify.com/embed/track/" + track.id + "?theme=0"} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`}
      <button onClick=${onClose} aria-label="Fechar player"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 5l14 14M19 5 5 19" /></svg></button>
    <//>`;
}

function App() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(!!reduce), [idx, setIdx] = useState(0), [dock, setDock] = useState(null);
  const [api, setApi] = useState(null), [live, setLive] = useState(false);
  const ctl = useRef(null);
  useEffect(() => {
    window.onSpotifyIframeApiReady = (a) => setApi(a);
    const s = document.createElement("script"); s.src = "https://open.spotify.com/embed/iframe-api/v1"; s.async = true; document.body.appendChild(s);
  }, []);
  const toggle = () => {
    if (dock && dock.id === TRACKS[idx].id && ctl.current) ctl.current.togglePlay(); else setDock(TRACKS[idx]);
  };
  useEffect(() => {
    if (reduce || !window.Lenis) return;
    const lenis = new Lenis({ lerp: 0.09 }); window.__lenis = lenis;
    let id; const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
  useEffect(() => { if (dock !== null) setDock(TRACKS[idx]); }, [idx]);
  useEffect(() => { document.documentElement.classList.toggle("has-dock", dock !== null); }, [dock]);
  useEffect(() => {
    const mv = (e) => document.querySelectorAll(".glass").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    window.addEventListener("pointermove", mv); return () => window.removeEventListener("pointermove", mv);
  }, []);
  return html`
    <${React.Fragment}>
      <${AnimatePresence}>${!ready && html`<${Loader} key="loader" onDone=${() => setReady(true)} />`}<//>
      <svg width="0" height="0" style=${{ position: "absolute" }} aria-hidden="true">
        <filter id="lg" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.022" numOctaves="2" seed="4" result="n" />
          <feGaussianBlur in="n" stdDeviation="2" result="b" />
          <feDisplacementMap in="SourceGraphic" in2="b" scale="36" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <${Chrome} />
      <main>
        <${Hero} ready=${ready} idx=${idx} setIdx=${setIdx} playing=${api ? live : dock !== null} onPlay=${toggle} />
        <${Releases} /><${VBand} onPlay=${() => setDock(IBIZA)} /><${Spotlight} /><${Live} /><${Numbers} /><${Band} /><${About} /><${Booking} />
      </main>
      <${Footer} />
      <${AnimatePresence}>${dock !== null && html`
        <${Dock} key="dock" track=${dock} api=${api} ctl=${ctl} onState=${setLive} onClose=${() => setDock(null)} />`}<//>
    <//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
