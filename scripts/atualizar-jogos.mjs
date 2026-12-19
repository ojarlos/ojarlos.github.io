// Busca na Steam e na PlayStation os jogos recentes, as horas e as conquistas,
// e grava tudo em auto/jogos.json, que o site lê.
// Roda sozinho pela tarefa do GitHub (.github/workflows/jogos.yml).
//
// Segredos (Settings > Secrets and variables > Actions):
//   STEAM_API_KEY  chave de steamcommunity.com/dev/apikey
//   STEAM_ID       seu SteamID64 (17 números) ou o nome do link do perfil
//   PSN_NPSSO      código de ca.account.sony.com/api/v1/ssocookie (vence em uns 2 meses)
// Sem um deles, aquela plataforma é pulada.

import {readFile, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";

const AQUI = fileURLToPath(new URL("..", import.meta.url));
const ARQ = AQUI + "auto/jogos.json";
const FINAIS = AQUI + "auto/finais.json";
const DIAS_RECENTE = 14;
const MAX_RECENTES = 8;

const agora = Date.now();
const recente = ms => ms && agora - ms < DIAS_RECENTE * 864e5;
const anoDe = ms => ms ? new Date(ms).getFullYear() : new Date().getFullYear();
const horasDe = min => Math.round((min || 0) / 60);
const pct = (a, t) => t ? Math.round(a / t * 100) : null;
const lerJson = async (f, padrao) => { try { return JSON.parse(await readFile(f, "utf8")); } catch { return padrao; } };

// ---------------------------------------------------------------- Steam
async function steam(prev, finais) {
  const KEY = process.env.STEAM_API_KEY, ID = (process.env.STEAM_ID || "").trim();
  if (!KEY || !ID) return null;
  const api = async (caminho, params) => {
    const u = new URL("https://api.steampowered.com/" + caminho);
    for (const [k, v] of Object.entries({key: KEY, format: "json", ...params})) u.searchParams.set(k, v);
    const r = await fetch(u);
    if (r.status === 400 || r.status === 403 || (r.status >= 500 && caminho.includes("GetPlayerAchievements"))) return {erroHttp: r.status, ...(await r.json().catch(() => ({})))};
    if (!r.ok) throw new Error(`Steam respondeu ${r.status} em ${caminho}`);
    return r.json();
  };

  let steamid = ID;
  if (!/^\d{17}$/.test(ID)) {
    const nome = ID.replace(/\/+$/, "").split("/").pop();
    const r = await api("ISteamUser/ResolveVanityURL/v1/", {vanityurl: nome});
    if (r.response?.success !== 1) throw new Error(`Não achei o perfil Steam "${nome}". Use o SteamID64 (17 números).`);
    steamid = r.response.steamid;
  }

  const own = await api("IPlayerService/GetOwnedGames/v1/", {steamid, include_appinfo: 1, include_played_free_games: 1});
  if (own.erroHttp === 403) throw new Error("A chave da Steam foi recusada. Confira STEAM_API_KEY.");
  const jogos = own.response?.games;
  if (!jogos) throw new Error("A Steam não mostrou seus jogos. Em Privacidade do perfil, deixe 'Detalhes do jogo' como Público.");

  const conquistas = async appid => {
    let r;
    try { r = await api("ISteamUserStats/GetPlayerAchievements/v1/", {steamid, appid, l: "brazilian"}); }
    catch (e) { console.warn(`Conquistas do jogo ${appid} indisponíveis: ${e.message}`); return null; }
    const lista = r.playerstats?.achievements;
    if (!r.playerstats?.success || !lista?.length) return null; // jogo sem conquistas
    return lista;
  };

  const base = j => ({
    id: "steam:" + j.appid,
    titulo: j.name,
    plataforma: "PC",
    horas: horasDe(j.playtime_forever),
    capa: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${j.appid}/header.jpg`
  });

  // recentes
  const recentes = [];
  for (const j of jogos.filter(j => recente(j.rtime_last_played * 1000)).sort((a, b) => b.rtime_last_played - a.rtime_last_played).slice(0, MAX_RECENTES)) {
    const l = await conquistas(j.appid);
    const ganhas = l ? l.filter(a => a.achieved).length : 0;
    recentes.push({...base(j), progresso: l ? pct(ganhas, l.length) : null, conquistas: l ? `${ganhas}/${l.length}` : "", ultimaVez: new Date(j.rtime_last_played * 1000).toISOString(),
      lista: l ? l.map(a => ({id: a.apiname, nome: a.name || a.apiname, ok: !!a.achieved})) : []});
  }

  // zerados: 100% das conquistas ou a conquista final marcada em auto/finais.json.
  // Na primeira vez olha a biblioteca toda (jogos com 1h ou mais); depois só o que foi jogado desde a última busca.
  const desde = prev.steamVarrido ? Date.parse(prev.atualizado || 0) - 864e5 : 0;
  const finalDe = finais;
  const zerados = [];
  for (const j of jogos.filter(j => j.playtime_forever >= 60 && (j.rtime_last_played * 1000 >= desde || finalDe["steam:" + j.appid]))) {
    const l = await conquistas(j.appid);
    if (!l) continue;
    const fim = finalDe["steam:" + j.appid] && l.find(a => a.apiname === finalDe["steam:" + j.appid]);
    const tudo = l.every(a => a.achieved);
    if (fim?.achieved || tudo) {
      const quando = fim?.achieved ? fim.unlocktime : Math.max(...l.map(a => a.unlocktime || 0));
      zerados.push({...base(j), ano: anoDe(quando * 1000), motivo: fim?.achieved ? "Conquista final" : "100% das conquistas"});
    }
  }
  return {recentes, zerados, varrido: true};
}

// ---------------------------------------------------------------- PlayStation
async function psn(prev, finais) {
  const NPSSO = (process.env.PSN_NPSSO || "").trim();
  if (!NPSSO) return null;
  const P = await import("psn-api");
  let auth;
  try {
    auth = await P.exchangeAccessCodeForAuthTokens(await P.exchangeNpssoForAccessCode(NPSSO));
  } catch (e) {
    throw new Error("O código da PlayStation (PSN_NPSSO) venceu ou está errado. Gere um novo e troque o segredo no GitHub.");
  }

  const plataforma = t => /ps5/i.test(t.category || t.trophyTitlePlatform || "") ? "PS5" : /ps4/i.test(t.category || t.trophyTitlePlatform || "") ? "PS4" : (t.trophyTitlePlatform || "PS").split(",")[0];
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[™®©]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const horasIso = d => { const m = String(d || "").match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/); return m ? Math.round((+m[1] || 0) * 24 + (+m[2] || 0) + (+m[3] || 0) / 60) : 0; };
  const capaDe = g => {
    const imgs = g?.concept?.media?.images || [];
    for (const tipo of ["GAMEHUB_COVER_ART", "BACKGROUND", "FOUR_BY_THREE_BANNER", "MASTER"]) { const i = imgs.find(i => i.type === tipo); if (i) return i.url; }
    return g?.imageUrl || "";
  };

  // jogos jogados (horas e última vez)
  const jogados = [];
  for (let off = 0; off < 1000; off += 200) {
    const r = await P.getUserPlayedGames(auth, "me", {limit: 200, offset: off});
    jogados.push(...(r.titles || []));
    if (!r.nextOffset || (r.titles || []).length < 200) break;
  }
  const jogadoPorNome = new Map(jogados.map(g => [norm(g.name), g]));

  // listas de troféus
  const trofeus = [];
  for (let off = 0; off < 5000; off += 800) {
    const r = await P.getUserTitles(auth, "me", {limit: 800, offset: off});
    trofeus.push(...(r.trophyTitles || []));
    if (!r.nextOffset) break;
  }
  const trofeuPorNome = new Map(trofeus.map(t => [norm(t.trophyTitleName), t]));

  const recentes = [];
  for (const g of jogados.filter(g => recente(Date.parse(g.lastPlayedDateTime))).slice(0, MAX_RECENTES)) {
    let t = trofeuPorNome.get(norm(g.name));
    if (!t) {
      try { t = (await P.getUserTrophiesForSpecificTitle(auth, "me", {npTitleIds: g.titleId})).titles?.[0]?.trophyTitles?.[0]; } catch {}
    }
    // lista de troféus (em português) para escolher o de fim da história no painel
    let lista = [];
    if (t && !(t.definedTrophies?.platinum && t.earnedTrophies?.platinum)) {
      try {
        const opt = {npServiceName: t.npServiceName, headerOverrides: {"Accept-Language": "pt-BR"}};
        const [nomes, meus] = await Promise.all([P.getTitleTrophies(auth, t.npCommunicationId, "all", opt), P.getUserTrophiesEarnedForTitle(auth, "me", t.npCommunicationId, "all", opt)]);
        const ganhou = new Set((meus.trophies || []).filter(x => x.earned).map(x => x.trophyId));
        lista = (nomes.trophies || []).filter(x => x.trophyType !== "platinum").map(x => ({id: String(x.trophyId), nome: x.trophyName, ok: ganhou.has(x.trophyId)}));
      } catch (e) { console.warn(`Troféus de ${g.name} indisponíveis: ${e.message}`); }
    }
    const def = t ? Object.values(t.definedTrophies || {}).reduce((s, n) => s + n, 0) : 0;
    const ganhos = t ? Object.values(t.earnedTrophies || {}).reduce((s, n) => s + n, 0) : 0;
    recentes.push({
      id: "psn:" + (t?.npCommunicationId || g.titleId),
      titulo: g.localizedName || g.name,
      plataforma: /^PS\d/.test(plataforma(g)) ? plataforma(g) : t ? plataforma(t) : "PS",
      horas: horasIso(g.playDuration),
      progresso: t ? t.progress : null,
      conquistas: t ? `${ganhos}/${def}` : "",
      ultimaVez: g.lastPlayedDateTime,
      capa: capaDe(g),
      lista
    });
  }

  // zerados: platina, 100% em jogos sem platina, ou o troféu final marcado em auto/finais.json
  const jaTinha = new Map((prev.zerados || []).map(z => [z.id, z]));
  const finalDe = finais;
  const zerados = [];
  for (const t of trofeus) {
    const id = "psn:" + t.npCommunicationId;
    if (/resident evil 4/i.test(t.trophyTitleName)) console.log("RE4:", JSON.stringify({nome: t.trophyTitleName, plataforma: t.trophyTitlePlatform, progresso: t.progress, grupos: t.hasTrophyGroups, definidos: t.definedTrophies, ganhos: t.earnedTrophies}));
    const platina = t.definedTrophies?.platinum && t.earnedTrophies?.platinum;
    let cem = !t.definedTrophies?.platinum && t.progress === 100;
    // jogo sem platina que tem DLC: conta 100% quando o jogo base (grupo "default") está completo
    if (!cem && !t.definedTrophies?.platinum && t.hasTrophyGroups && t.progress >= 30) {
      if (jaTinha.get(id)?.motivo === "100% dos troféus") cem = true;
      else try {
        const g = await P.getUserTrophyGroupEarningsForTitle(auth, "me", t.npCommunicationId, {npServiceName: t.npServiceName});
        cem = (g.trophyGroups || []).find(x => x.trophyGroupId === "default")?.progress === 100;
      } catch {}
    }
    let motivo = platina ? "Platina" : cem ? "100% dos troféus" : "", quando = Date.parse(t.lastUpdatedDateTime);
    if (!motivo && finalDe[id] != null) {
      try {
        const r = await P.getUserTrophiesEarnedForTitle(auth, "me", t.npCommunicationId, "all", {npServiceName: t.npServiceName});
        const f = r.trophies.find(x => String(x.trophyId) === String(finalDe[id]));
        if (f?.earned) { motivo = "Troféu final"; quando = Date.parse(f.earnedDateTime); }
      } catch {}
    }
    if (!motivo) continue;
    if (jaTinha.has(id)) { zerados.push(jaTinha.get(id)); continue; }
    if (platina) {
      try {
        const r = await P.getUserTrophiesEarnedForTitle(auth, "me", t.npCommunicationId, "all", {npServiceName: t.npServiceName});
        const p = r.trophies.find(x => x.trophyType === "platinum" && x.earned);
        if (p) quando = Date.parse(p.earnedDateTime);
      } catch {}
    }
    const g = jogadoPorNome.get(norm(t.trophyTitleName));
    zerados.push({id, titulo: t.trophyTitleName, plataforma: plataforma(t), horas: g ? horasIso(g.playDuration) : "", ano: anoDe(quando), capa: g ? capaDe(g) : t.trophyTitleIconUrl, motivo});
  }
  return {recentes, zerados};
}

// ---------------------------------------------------------------- junta tudo
const prev = await lerJson(ARQ, {});
// conquista de fim da história por jogo: escolhida no painel (Firestore, leitura pública) ou em auto/finais.json
const finais = Object.fromEntries(((await lerJson(FINAIS, {finais: []})).finais || []).map(f => [f.id, String(f.conquista)]));
try {
  const conf = await readFile(AQUI + "firebase-config.js", "utf8");
  const proj = conf.match(/^\s*projectId:\s*"([^"]+)"/m)?.[1];
  if (proj) {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${proj}/databases/(default)/documents/site/conteudo`);
    const campos = (await r.json()).fields?.finais?.mapValue?.fields || {};
    for (const [id, v] of Object.entries(campos)) { const c = v.stringValue ?? v.integerValue; if (c != null && c !== "") finais[id] = String(c); }
  }
} catch (e) { console.warn("Não consegui ler as conquistas finais do painel:", e.message); }
console.log("Conquistas finais marcadas:", Object.keys(finais).length);
const erros = [];
const fontes = {steam, psn};
const res = {};
for (const [nome, fn] of Object.entries(fontes)) {
  try { res[nome] = await fn(prev, finais); }
  catch (e) { erros.push({fonte: nome, msg: e.message}); console.error(`[${nome}]`, e); res[nome] = undefined; }
}

const mesmo = nome => x => x.id.startsWith(nome + ":");
const recentes = [], zerados = [];
for (const nome of Object.keys(fontes)) {
  // se a plataforma falhou, mantém o que já estava salvo
  const r = res[nome] ?? (res[nome] === null ? {recentes: [], zerados: []} : {recentes: (prev.recentes || []).filter(mesmo(nome)), zerados: (prev.zerados || []).filter(mesmo(nome))});
  recentes.push(...r.recentes);
  // zerados detectados nunca somem, mesmo se a busca de hoje for parcial
  const ids = new Set(r.zerados.map(z => z.id));
  zerados.push(...r.zerados, ...(prev.zerados || []).filter(mesmo(nome)).filter(z => !ids.has(z.id)));
}
recentes.sort((a, b) => Date.parse(b.ultimaVez) - Date.parse(a.ultimaVez));
zerados.sort((a, b) => (b.ano || 0) - (a.ano || 0) || a.titulo.localeCompare(b.titulo));

const saida = {
  atualizado: new Date().toISOString(),
  steamVarrido: !!(res.steam?.varrido || (res.steam === undefined && prev.steamVarrido)),
  recentes: recentes.slice(0, MAX_RECENTES),
  zerados,
  erros
};
// só grava se algo mudou, para não publicar o site à toa a cada 3 horas
const semData = o => JSON.stringify({...o, atualizado: 0});
if (semData(saida) !== semData(prev)) await writeFile(ARQ, JSON.stringify(saida, null, 2) + "\n");
else console.log("Nada mudou desde a última busca.");
console.log(`Recentes: ${saida.recentes.length} · Zerados detectados: ${zerados.length} · Erros: ${erros.length}`);
if (erros.length) { for (const e of erros) console.error(`::error::${e.fonte}: ${e.msg}`); process.exit(2); }
