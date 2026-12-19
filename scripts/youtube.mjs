// A cada 10 minutos: vê se o canal está ao vivo, pega os últimos vídeos e shorts,
// grava em auto/youtube.json (o site lê) e avisa no Discord vídeos novos, zerados e votações (a live já é avisada por outro bot).
//
// Segredos (Settings > Secrets and variables > Actions):
//   YOUTUBE_API_KEY  chave da YouTube Data API v3 (console.cloud.google.com)
//   DISCORD_WEBHOOK  URL do webhook do canal de avisos (opcional)
// Gasta de 2 a 8 unidades da cota do YouTube por rodada (a cota grátis é 10.000 por dia).

import {readFile, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";

const ARQ = fileURLToPath(new URL("../auto/youtube.json", import.meta.url));
const AVISOS = fileURLToPath(new URL("../auto/avisos.json", import.meta.url));
const HANDLE = "ojarlos";
const SITE = "https://ojarlos.github.io/";
const DOC = "https://firestore.googleapis.com/v1/projects/ojarlos-site/databases/(default)/documents/site/conteudo";
const KEY = process.env.YOUTUBE_API_KEY, HOOK = (process.env.DISCORD_WEBHOOK || "").trim();

const lerJson = async (f, padrao) => { try { return JSON.parse(await readFile(f, "utf8")); } catch { return padrao; } };
const gravar = async (f, o) => { const s = JSON.stringify(o, null, 1) + "\n"; if (s !== JSON.stringify(await lerJson(f, null), null, 1) + "\n") await writeFile(f, s); };
const yt = async (rota, q) => {
  const r = await fetch(`https://www.googleapis.com/youtube/v3/${rota}?${new URLSearchParams({...q, key: KEY})}`);
  const d = await r.json(); if (!r.ok) throw new Error(`YouTube ${r.status}: ${d?.error?.message || ""}`); return d;
};
const seg = iso => { const m = String(iso || "").match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) || []; return (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0); };
const dec = v => !v ? null : "stringValue" in v ? v.stringValue : "integerValue" in v ? +v.integerValue : "doubleValue" in v ? v.doubleValue
  : "booleanValue" in v ? v.booleanValue : "arrayValue" in v ? (v.arrayValue.values || []).map(dec)
  : "mapValue" in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : null;
const discord = async (content, embed) => {
  if (!HOOK) return;
  const r = await fetch(HOOK, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({content, embeds: embed ? [embed] : []})});
  if (!r.ok) console.warn("Discord respondeu", r.status, await r.text());
};

const antes = await lerJson(ARQ, {});
const avisos = await lerJson(AVISOS, {videos: [], desde: "", zerados: null, rodada: null});
let saida = antes, erro = "";

// ---------------------------------------------------------------- YouTube
if (!KEY) erro = "Falta o segredo YOUTUBE_API_KEY no GitHub.";
else try {
  let up = antes.uploads, canal = antes.canal;
  if (!up) {
    const c = (await yt("channels", {part: "contentDetails,snippet", forHandle: HANDLE})).items?.[0];
    if (!c) throw new Error(`Canal @${HANDLE} não encontrado.`);
    up = c.contentDetails.relatedPlaylists.uploads; canal = c.id;
  }
  // lê até 4 páginas de 50 uploads, até achar 4 vídeos normais (lives passadas e shorts não contam)
  const vs = [];
  for (let pag = 0, tok = ""; pag < 4; pag++) {
    const pl = await yt("playlistItems", {part: "contentDetails", playlistId: up, maxResults: 50, ...(tok ? {pageToken: tok} : {})});
    const ids = pl.items.map(i => i.contentDetails.videoId);
    if (ids.length) vs.push(...(await yt("videos", {part: "snippet,contentDetails,liveStreamingDetails", id: ids.join(",")})).items);
    const normais = vs.filter(v => !v.liveStreamingDetails && seg(v.contentDetails.duration) > 180).length;
    tok = pl.nextPageToken; if (!tok || normais >= 4) break;
  }
  const live = vs.find(v => v.snippet.liveBroadcastContent === "live");
  const thumb = v => v.snippet.thumbnails?.maxres?.url || v.snippet.thumbnails?.high?.url || v.snippet.thumbnails?.medium?.url || "";
  const lista = vs.filter(v => v.snippet.liveBroadcastContent === "none")
    .map(v => ({id: v.id, titulo: v.snippet.title, data: v.liveStreamingDetails?.actualStartTime || v.snippet.publishedAt, thumb: thumb(v), short: !v.liveStreamingDetails && seg(v.contentDetails.duration) <= 180, live: !!v.liveStreamingDetails}))
    .sort((a, b) => b.data.localeCompare(a.data));
  saida = {
    uploads: up, canal,
    aoVivo: live ? {id: live.id, titulo: live.snippet.title, inicio: live.liveStreamingDetails?.actualStartTime || "", thumb: thumb(live)} : null,
    videos: lista.filter(v => !v.short && !v.live).slice(0, 8), shorts: lista.filter(v => v.short).slice(0, 8)
  };
  // avisos no Discord
  // aviso de live no Discord fica com o bot que o Jarlos já usa lá
  // só avisa o vídeo/short mais recente publicado depois do último aviso (nunca os antigos)
  const ultimo = lista.filter(v => !v.live)[0];
  if (!avisos.desde) avisos.desde = ultimo?.data || new Date().toISOString();
  else if (ultimo && ultimo.data > avisos.desde && !avisos.videos.includes(ultimo.id)) {
    await discord(ultimo.short ? "📱 **Short novo no canal!**" : "🎬 **Vídeo novo no canal!**", {title: ultimo.titulo, url: `https://www.youtube.com/watch?v=${ultimo.id}`, color: 0x4d8dff, image: {url: ultimo.thumb}});
    avisos.desde = ultimo.data;
  }
  avisos.videos = [...new Set([...(ultimo ? [ultimo.id] : []), ...avisos.videos])].slice(0, 20);
} catch (e) { erro = e.message; console.error(e); }

// ---------------------------------------------------------------- site: zerados e votação
try {
  const doc = await (await fetch(DOC)).json();
  const D = dec({mapValue: {fields: doc.fields || {}}});
  const zer = (D.zerados || []).map(z => z.titulo).filter(Boolean), rod = +D.rodada || 0;
  if (avisos.zerados) for (const t of zer.filter(t => !avisos.zerados.includes(t)))
    await discord(`🏆 **Missão cumprida!** oJarlos zerou **${t}**.`, {title: "Ver todos os jogos zerados", url: SITE + "#zerados", color: 0xf5b942});
  if (avisos.rodada != null && rod > avisos.rodada && D.votacao !== false && (D.fila || []).length > 1)
    await discord(`🗳️ **Votação nova aberta!** Qual jogo o oJarlos joga depois?\n${(D.fila || []).map(j => `• ${j.titulo}`).join("\n")}`, {title: "Votar agora", url: SITE + "#fila", color: 0x4d8dff});
  avisos.zerados = zer; avisos.rodada = rod;
} catch (e) { console.warn("Não consegui ler o conteúdo do site:", e.message); }

await gravar(ARQ, {...saida, erro});
await gravar(AVISOS, avisos);
if (erro) { console.error(erro); process.exitCode = 1; }
