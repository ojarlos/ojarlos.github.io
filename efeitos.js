// Efeitos visuais do site: o clima animado no topo (chuva com relâmpagos, ou neve, fogos, morcegos...),
// a decoração automática nas datas especiais, o d20 que dá para rolar e o brilho holográfico das platinas.
// Para ver um tema antes da data, abra o site com ?tema=natal (ou anoNovo, pascoa, starwars, re, spider, marvel, batman).
(() => {
  const $ = id => document.getElementById(id);
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let desligado = (() => { try { return localStorage.getItem("ojarlos-efeitos") === "off"; } catch { return false; } })();
  document.body.classList.toggle("semEfeitos", desligado);

  // ---------------------------------------------------------------- datas especiais
  const dia = (a, m, d) => new Date(a, m - 1, d);
  const mais = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const pascoa = a => { // domingo de Páscoa (algoritmo de Meeus)
    const f = Math.floor, b = a % 19, c = f(a / 100), d = a % 100, e = (19 * b + c - f(c / 4) - f((c - f((c + 8) / 25) + 1) / 3) + 15) % 30;
    const g = (32 + 2 * (c % 4) + 2 * f(d / 4) - e - d % 4) % 7, h = f((b + 11 * e + 22 * g) / 451), m = f((e + g - 7 * h + 114) / 31);
    return dia(a, m, (e + g - 7 * h + 114) % 31 + 1);
  };
  const terceiroSabado = (a, m) => { const p = dia(a, m, 1); return mais(p, (6 - p.getDay() + 7) % 7 + 14); };
  // de/ate: quantos dias antes e depois da data o site fica decorado
  const TEMAS = {
    natal:    {nome: "Natal", data: a => dia(a, 12, 25), de: -15, ate: 1, clima: "neve", faixa: () => "Feliz Natal, guilda!", chapeu: "natal"},
    anoNovo:  {nome: "Ano Novo", data: a => dia(a, 1, 1), de: -5, ate: 4, clima: "fogos", faixa: d => `Feliz ${d.getFullYear()}! Que venham mais zerados`, chapeu: "festa"},
    re:       {nome: "Aniversário de Resident Evil (22/3)", data: a => dia(a, 3, 22), de: -7, ate: 7, clima: "esporos", faixa: d => `Resident Evil faz ${d.getFullYear() - 1996} anos`},
    pascoa:   {nome: "Páscoa", data: pascoa, de: -10, ate: 1, clima: "ovos", faixa: () => "Feliz Páscoa!"},
    starwars: {nome: "Star Wars Day (4/5)", data: a => dia(a, 5, 4), de: -7, ate: 2, clima: "estrelas", faixa: () => "May the 4th be with you"},
    spider:   {nome: "Dia do Homem-Aranha (1/8)", data: a => dia(a, 8, 1), de: -7, ate: 6, clima: "chuva", teia: true, faixa: () => "Dia do Homem-Aranha"},
    marvel:   {nome: "Aniversário da Marvel (31/8)", data: a => dia(a, 8, 31), de: -7, ate: 6, clima: "faiscas", faixa: d => `A Marvel faz ${d.getFullYear() - 1939} anos`},
    batman:   {nome: "Batman Day (3º sábado de setembro)", data: a => terceiroSabado(a, 9), de: -7, ate: 3, clima: "morcegos", faixa: () => "Batman Day"}
  };
  window.TEMAS_NOMES = Object.fromEntries(Object.entries(TEMAS).map(([k, t]) => [k, "Sempre: " + t.nome]));
  const temaDoDia = hoje => {
    let melhor = null;
    for (const [k, t] of Object.entries(TEMAS)) for (const a of [hoje.getFullYear() - 1, hoje.getFullYear(), hoje.getFullYear() + 1]) {
      const d = t.data(a), dist = Math.abs(hoje - d);
      if (hoje >= mais(d, t.de) && hoje <= mais(d, t.ate) && (!melhor || dist < melhor.dist)) melhor = {k, d, dist};
    }
    return melhor;
  };

  // ---------------------------------------------------------------- decorações fixas
  const CHAPEUS = {
    natal: `<svg viewBox="0 0 68 60"><path d="M6 46C14 22 30 6 52 8c6 1 8 8 4 14-4 7-4 15-2 24z" fill="#d9283b"/><path d="M52 8c6 1 8 8 4 14-3 5-3 10-3 14L30 30C38 18 44 10 52 8z" fill="#b51d2f"/><rect x="2" y="42" width="58" height="13" rx="6.5" fill="#f4f6fb"/><circle cx="56" cy="10" r="7" fill="#f4f6fb"/></svg>`,
    festa: `<svg viewBox="0 0 68 60"><path d="M14 52L36 2l20 50z" fill="#f5b942"/><path d="M20 38l28-8M17 46l34-9M26 24l20-6" stroke="#ff4157" stroke-width="4"/><ellipse cx="35" cy="52" rx="22" ry="5" fill="#d99a24"/><circle cx="36" cy="4" r="5" fill="#ff4157"/></svg>`
  };
  const desenharTeia = svg => { // teia no canto de cima, à direita
    const raios = 9, aneis = 7, cx = 520, cy = 0, R = 520; let d = "";
    const ang = i => Math.PI / 2 + (Math.PI / 2) * (i / (raios - 1));
    for (let i = 0; i < raios; i++) d += `M${cx} ${cy}L${cx + R * Math.cos(ang(i))} ${cy + R * Math.sin(ang(i))}`;
    for (let r = 1; r <= aneis; r++) { const rr = R * r / (aneis + 0.6); d += "M";
      for (let i = 0; i < raios; i++) { const x = cx + rr * Math.cos(ang(i)), y = cy + rr * Math.sin(ang(i));
        if (i) { const m = (ang(i) + ang(i - 1)) / 2, q = rr * 0.9; d += `Q${cx + q * Math.cos(m)} ${cy + q * Math.sin(m)} ${x} ${y}`; } else d += `${x} ${y}`; } }
    svg.setAttribute("viewBox", "0 0 520 520");
    svg.innerHTML = `<path d="${d}" fill="none" stroke="rgba(230,240,255,.8)" stroke-width="1.6"/>`;
  };

  let atual = null;
  const aplicar = () => {
    const forcado = new URLSearchParams(location.search).get("tema") || window.TEMA_ESCOLHIDO || "";
    const hoje = new Date(); hoje.setHours(12, 0, 0, 0);
    let k = null, d = hoje;
    if (TEMAS[forcado]) { k = forcado; d = TEMAS[k].data(hoje.getFullYear()); if (k === "anoNovo" && hoje.getMonth() === 11) d = TEMAS[k].data(hoje.getFullYear() + 1); }
    else if (forcado !== "off") { const m = temaDoDia(hoje); if (m) ({k, d} = m); }
    const chave = k + (forcado === "off" ? "-off" : "");
    if (chave === atual) return; atual = chave;
    const t = TEMAS[k];
    if (k) document.body.dataset.tema = k; else delete document.body.dataset.tema;
    const fx = $("faixaTema"); if (fx) { fx.hidden = !t; fx.textContent = t ? t.faixa(d) : ""; }
    const ch = $("chapeu"); if (ch) ch.innerHTML = t?.chapeu ? CHAPEUS[t.chapeu] : "";
    const te = $("teia"); if (te) { te.toggleAttribute("hidden", !t?.teia); if (t?.teia && !te.innerHTML) desenharTeia(te); }
    clima.modo(t ? t.clima : "chuva");
  };

  // ---------------------------------------------------------------- clima animado (canvas no topo)
  const clima = (() => {
    const cv = $("clima"); if (!cv || calmo) return {modo() {}, explodir() {}, ligar() {}};
    const ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5);
    const r = (a, b) => a + Math.random() * (b - a);
    const MORCEGO = new Path2D("M50 14L46 4 43 14C35 8 22 6 6 11c9 4 12 10 8 17 8-4 15-1 18 6 6-6 12-4 18 8 6-12 12-14 18-8 3-7 10-10 18-6-4-7-1-13 8-17-16-5-29-3-37 3L54 4z");
    let W = 0, H = 0, modo = "", ps = [], extra = [], flash = 0, proxRaio = 0, proxFogo = 0, t0 = 0, rodando = false, visivel = true, raio = null;
    const tam = () => { const b = cv.getBoundingClientRect(); W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const qtd = n => Math.round(n * Math.min(1.2, Math.max(.35, W * H / (1400 * 800))));
    const PASTEL = ["#ffb3c7", "#ffe08a", "#a8e6cf", "#b5c7ff", "#e3b5ff"];
    const novo = (inicio) => {
      const y = inicio ? r(0, H) : -20;
      switch (modo) {
        case "neve": case "fogos": return {x: r(0, W), y, v: r(25, 70), s: r(1, 3.4), o: r(.4, .95), f: r(0, 6)};
        case "ovos": return {x: r(0, W), y, v: r(30, 60), s: r(7, 12), c: PASTEL[Math.random() * 5 | 0], a: r(0, 6), va: r(-1, 1)};
        case "esporos": return {x: r(0, W), y: inicio ? r(0, H) : H + 10, v: r(-28, -10), s: r(1.5, 4), o: r(.25, .8), f: r(0, 6)};
        case "faiscas": return {x: r(0, W), y: inicio ? r(0, H) : H + 10, v: r(-90, -40), s: r(1, 2.6), o: 1, f: r(0, 6), c: Math.random() < .7 ? "#ff3b3b" : "#ffc94a"};
        case "estrelas": { const a = r(0, Math.PI * 2), d = inicio ? r(0, Math.hypot(W, H) / 2) : r(0, 30); return {a, d, v: r(20, 60), s: r(.6, 1.8)}; }
        case "morcegos": return {x: inicio ? r(-100, W) : -60, y: r(H * .05, H * .55), v: r(50, 110), s: r(.18, .38), f: r(0, 6)};
        default: return {x: r(-50, W + 200), y: inicio ? r(0, H) : r(-60, -10), v: r(700, 1000), l: r(12, 24), o: r(.12, .32)};
      }
    };
    const total = () => ({neve: 140, fogos: 70, ovos: 22, esporos: 70, faiscas: 110, estrelas: 160, morcegos: 9})[modo] ?? 170;
    const iniciar = () => { ps = Array.from({length: qtd(total())}, () => novo(true)); extra = []; };

    const raioNovo = () => { const pts = [[r(W * .45, W * .95), 0]]; while (pts.at(-1)[1] < H * .6) { const [x, y] = pts.at(-1); pts.push([x + r(-40, 40), y + r(20, 50)]); } return pts; };
    const fogo = () => { const x = r(W * .35, W * .95), y = r(H * .1, H * .45), c = ["#ffd36b", "#ff4157", "#4d8dff", "#ffffff", "#7dffb0"][Math.random() * 5 | 0];
      for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI * 2, v = r(60, 170); extra.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, c}); } };

    const passo = t => {
      if (!rodando) return;
      const dt = Math.min(.05, (t - (t0 || t)) / 1000); t0 = t;
      ctx.clearRect(0, 0, W, H);
      if (modo === "chuva") {
        ctx.strokeStyle = "rgba(190,210,255,.25)"; ctx.lineWidth = 1; ctx.beginPath();
        for (const p of ps) { p.y += p.v * dt; p.x -= p.v * .18 * dt; if (p.y > H) Object.assign(p, novo(false)); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.l * .18, p.y - p.l); }
        ctx.stroke();
        if (t > proxRaio) { if (proxRaio) { flash = 1; raio = raioNovo(); } proxRaio = t + r(7000, 18000); }
        if (flash > 0) {
          ctx.fillStyle = `rgba(200,215,255,${flash * .18})`; ctx.fillRect(0, 0, W, H);
          if (raio && flash > .5) { ctx.strokeStyle = `rgba(235,240,255,${flash})`; ctx.lineWidth = 2; ctx.shadowColor = "#9fc0ff"; ctx.shadowBlur = 14; ctx.beginPath(); raio.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.shadowBlur = 0; }
          flash -= dt * 2.6;
        }
      } else if (modo === "neve" || modo === "fogos") {
        ctx.fillStyle = "#fff";
        for (const p of ps) { p.y += p.v * dt; p.f += dt; p.x += Math.sin(p.f) * 14 * dt; if (p.y > H + 5) Object.assign(p, novo(false));
          ctx.globalAlpha = p.o; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
        if (modo === "fogos" && t > proxFogo) { if (proxFogo) fogo(); proxFogo = t + r(700, 1800); }
      } else if (modo === "ovos") {
        for (const p of ps) { p.y += p.v * dt; p.a += p.va * dt; if (p.y > H + 20) Object.assign(p, novo(false));
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.a) * .5); ctx.globalAlpha = .85; ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.ellipse(0, 0, p.s * .78, p.s, 0, 0, 7); ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-p.s * .7, -p.s * .1); ctx.quadraticCurveTo(0, p.s * .25, p.s * .7, -p.s * .1); ctx.stroke(); ctx.restore(); }
      } else if (modo === "esporos" || modo === "faiscas") {
        for (const p of ps) { p.y += p.v * dt; p.f += dt * 1.5; p.x += Math.sin(p.f) * (modo === "faiscas" ? 30 : 12) * dt;
          if (modo === "faiscas") p.o -= dt * .35;
          if (p.y < -10 || p.o <= 0) Object.assign(p, novo(false));
          ctx.globalAlpha = Math.max(0, p.o); ctx.fillStyle = p.c || "#8fd16a"; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      } else if (modo === "estrelas") {
        const cx = W * .65, cy = H * .38;
        ctx.strokeStyle = "rgba(230,240,255,.8)";
        for (const p of ps) { p.d += p.v * dt * (1 + p.d / 200); if (p.d > Math.hypot(W, H)) Object.assign(p, novo(false));
          const c = Math.cos(p.a), s = Math.sin(p.a), l = Math.min(26, p.d * .06);
          ctx.lineWidth = p.s; ctx.globalAlpha = Math.min(1, p.d / 120); ctx.beginPath(); ctx.moveTo(cx + c * p.d, cy + s * p.d); ctx.lineTo(cx + c * (p.d + l), cy + s * (p.d + l)); ctx.stroke(); }
        ctx.globalAlpha = 1;
      } else if (modo === "morcegos") {
        // bat-sinal no céu
        const bx = W * .8, by = H * .14, rx = Math.min(105, W * .11), ry = rx * .62;
        const g = ctx.createLinearGradient(W * .9, H, bx, by); g.addColorStop(0, "rgba(255,236,170,.0)"); g.addColorStop(1, "rgba(255,236,170,.12)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(W * .88, H); ctx.lineTo(bx - rx, by); ctx.lineTo(bx + rx, by); ctx.lineTo(W * .92, H); ctx.fill();
        const rg = ctx.createRadialGradient(bx, by, 0, bx, by, rx); rg.addColorStop(0, "rgba(255,238,170,.38)"); rg.addColorStop(1, "rgba(255,238,170,.08)");
        ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, 7); ctx.fill();
        ctx.save(); ctx.translate(bx - rx * .8, by - ry * .55); ctx.scale(rx * 1.6 / 100, ry * 1.1 / 50); ctx.fillStyle = "rgba(10,12,20,.85)"; ctx.fill(MORCEGO); ctx.restore();
        for (const p of ps) { p.x += p.v * dt; p.f += dt * 12; p.y += Math.sin(p.f * .3) * 10 * dt; if (p.x > W + 60) Object.assign(p, novo(false));
          ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.s, p.s * (.55 + .45 * Math.abs(Math.sin(p.f)))); ctx.translate(-50, -20); ctx.fillStyle = "rgba(6,8,14,.9)"; ctx.fill(MORCEGO); ctx.restore(); }
      }
      // fogos e explosões do d20
      for (const e of extra) { e.vy += 90 * dt; e.x += e.vx * dt; e.y += e.vy * dt; e.vida -= dt * .8;
        ctx.globalAlpha = Math.max(0, e.vida); ctx.fillStyle = e.c; ctx.beginPath(); ctx.arc(e.x, e.y, 2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1; extra = extra.filter(e => e.vida > 0);
      requestAnimationFrame(passo);
    };
    const ligar = () => { const deve = visivel && !document.hidden && !!modo && !desligado; if (deve && !rodando) { rodando = true; t0 = 0; requestAnimationFrame(passo); } else if (!deve) { rodando = false; if (desligado) ctx.clearRect(0, 0, W, H); } };
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) tam(); ligar(); }).observe(cv);
    document.addEventListener("visibilitychange", ligar);
    addEventListener("resize", () => { const w = W; tam(); if (Math.abs(W - w) > 80) iniciar(); });
    return {
      ligar,
      modo(m) { if (m === modo) return; modo = m; tam(); iniciar(); proxRaio = 0; proxFogo = 0; ligar(); },
      explodir(x, y, cores) { const b = cv.getBoundingClientRect(); for (let i = 0; i < 60; i++) { const a = r(0, 7), v = r(80, 240); extra.push({x: x - b.left, y: y - b.top, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, vida: 1, c: cores[i % cores.length]}); } }
    };
  })();

  // ---------------------------------------------------------------- botão para o visitante ligar/desligar os efeitos
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "btnEfeitos";
  const rotulo = () => { btn.setAttribute("aria-pressed", String(!desligado)); btn.innerHTML = `<i aria-hidden="true">${desligado ? "○" : "✦"}</i>Efeitos ${desligado ? "desligados" : "ligados"}`; btn.title = desligado ? "Ligar chuva, neve e animações" : "Desligar chuva, neve e animações"; };
  btn.addEventListener("click", () => {
    desligado = !desligado; try { localStorage.setItem("ojarlos-efeitos", desligado ? "off" : "on"); } catch {}
    document.body.classList.toggle("semEfeitos", desligado); rotulo(); clima.ligar();
  });
  if (!calmo) { rotulo(); document.querySelector(".hero")?.append(btn); }

  // ---------------------------------------------------------------- d20
  const d20 = $("d20"), res = $("d20res"); let ocupado = false, apagar;
  d20?.addEventListener("click", () => {
    if (ocupado) return; ocupado = true;
    const n = 1 + (crypto.getRandomValues(new Uint32Array(1))[0] % 20);
    res.className = "d20res"; d20.classList.remove("falha"); d20.classList.add("rolando");
    setTimeout(() => {
      d20.classList.remove("rolando"); ocupado = false; clearTimeout(apagar);
      res.textContent = n === 20 ? "20! CRÍTICO!" : n === 1 ? "1... falha crítica" : String(n);
      res.className = "d20res ver" + (n === 20 ? " crit" : n === 1 ? " fal" : "");
      if (n === 20 && !desligado) { const b = d20.getBoundingClientRect(); clima.explodir(b.left + b.width / 2, b.top + b.height / 2, ["#f5b942", "#ffe08a", "#ffffff", "#ff4157"]); }
      if (n === 1) d20.classList.add("falha");
      apagar = setTimeout(() => res.classList.remove("ver"), 2600);
    }, calmo ? 0 : 800);
  });

  // ---------------------------------------------------------------- brilho que acompanha o mouse nas platinas
  document.addEventListener("pointermove", e => {
    const h = e.target.closest?.(".holo"); if (!h) return;
    const b = h.getBoundingClientRect();
    h.style.setProperty("--hx", `${((e.clientX - b.left) / b.width) * 100}%`); h.style.setProperty("--hy", `${((e.clientY - b.top) / b.height) * 100}%`);
  }, {passive: true});

  addEventListener("tema", aplicar);
  aplicar();
})();
