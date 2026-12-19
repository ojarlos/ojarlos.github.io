// Busca sozinho as capas do que estiver sem imagem no site e grava em auto/capas.json.
//   Jogos (fila, missão atual, zerados, Resident Evil): loja da Steam
//   Animes: AniList · Séries: TVmaze · Livros: Open Library · Produtos: sem busca
// Roda junto com a tarefa dos jogos (.github/workflows/jogos.yml). Não precisa de chave.

import {readFile, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";

const ARQ = fileURLToPath(new URL("../auto/capas.json", import.meta.url));
const DOC = "https://firestore.googleapis.com/v1/projects/ojarlos-site/databases/(default)/documents/site/conteudo";
const TENTAR_DE_NOVO = 7 * 864e5; // quando não acha, tenta de novo depois de 7 dias

const norm = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[™®©]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const espera = ms => new Promise(r => setTimeout(r, ms));
const lerJson = async (f, padrao) => { try { return JSON.parse(await readFile(f, "utf8")); } catch { return padrao; } };
const dec = v => !v ? null : "stringValue" in v ? v.stringValue : "integerValue" in v ? +v.integerValue : "doubleValue" in v ? v.doubleValue
  : "booleanValue" in v ? v.booleanValue : "arrayValue" in v ? (v.arrayValue.values || []).map(dec)
  : "mapValue" in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : null;
const json = async (u, op) => { const r = await fetch(u, {...op, headers: {"User-Agent": "site-ojarlos-capas", ...(op?.headers || {})}}); if (!r.ok) throw new Error(`${r.status} em ${new URL(u).host}`); return r.json(); };
// nome parecido o bastante: um contém o outro, ignorando acentos e símbolos
const parecido = (a, b) => { a = norm(a); b = norm(b); return a && b && (a === b || a.includes(b) || b.includes(a)); };

const steamId = async t => {
  const d = await json(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(t)}&l=english&cc=BR`);
  const it = (d.items || []).find(x => norm(x.name) === norm(t)) || (d.items || []).find(x => parecido(x.name, t));
  return it?.id || 0;
};
const BUSCAS = {
  async jogo(t) {
    const id = await steamId(t);
    return id ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg` : "";
  },
  async Animes(t) {
    const q = "query($s:String){Media(search:$s,type:ANIME){coverImage{large}}}";
    const d = await json("https://graphql.anilist.co", {method: "POST", headers: {"Content-Type": "application/json", Accept: "application/json"}, body: JSON.stringify({query: q, variables: {s: t}})});
    return d?.data?.Media?.coverImage?.large || "";
  },
  async "Séries"(t) {
    const r = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(t)}`);
    if (r.status === 404) return "";
    if (!r.ok) throw new Error(`${r.status} em api.tvmaze.com`);
    const d = await r.json(); return d?.image?.original || d?.image?.medium || "";
  },
  async Livros(t) {
    const d = await json(`https://openlibrary.org/search.json?q=${encodeURIComponent(t)}&limit=3&fields=title,cover_i`);
    const it = (d.docs || []).find(x => x.cover_i);
    return it ? `https://covers.openlibrary.org/b/id/${it.cover_i}-L.jpg` : "";
  }
};

const doc = await json(DOC);
const D = dec({mapValue: {fields: doc.fields || {}}});
const tem = x => String(x?.capa || "").trim();
const pedidos = new Map();
for (const k of ["jogandoAgora", "fila", "zerados", "resident", "desejos"]) for (const j of D[k] || []) if (j.titulo && !tem(j)) pedidos.set(`jogo:${norm(j.titulo)}`, ["jogo", j.titulo]);
for (const r of D.recomendacoes || []) if (r.titulo && BUSCAS[r.categoria] && !tem(r)) pedidos.set(`${r.categoria}:${norm(r.titulo)}`, [r.categoria, r.titulo]);

const antes = await lerJson(ARQ, {capas: {}, faltou: {}});
const capas = {...antes.capas}, faltou = {...antes.faltou};
let novas = 0;
for (const [chave, [tipo, titulo]] of pedidos) {
  if (capas[chave] || (faltou[chave] && Date.now() - faltou[chave] < TENTAR_DE_NOVO)) continue;
  try {
    const u = await BUSCAS[tipo](titulo);
    if (u) { capas[chave] = u; delete faltou[chave]; novas++; console.log(`Capa: ${titulo} -> ${u}`); }
    else { faltou[chave] = Date.now(); console.log(`Sem capa: ${titulo}`); }
  } catch (e) { console.warn(`Erro buscando ${titulo}: ${e.message}`); }
  await espera(700);
}
// lista de desejos: data de lançamento pela Steam (quando você não preencheu a data no painel)
const lancamentos = {};
for (const j of D.desejos || []) {
  if (!j.titulo || String(j.lancamento || "").trim()) continue;
  try {
    const id = await steamId(j.titulo); if (!id) continue;
    const d = await json(`https://store.steampowered.com/api/appdetails?appids=${id}&cc=br&l=english`);
    const rd = d?.[id]?.data?.release_date; if (!rd) continue;
    const ms = Date.parse(rd.date);
    lancamentos[norm(j.titulo)] = {texto: rd.date || "", emBreve: !!rd.coming_soon, data: isNaN(ms) ? "" : new Date(ms + 12 * 3600e3).toISOString().slice(0, 10), link: `https://store.steampowered.com/app/${id}/`};
    console.log(`Lançamento: ${j.titulo} -> ${rd.date}`);
  } catch (e) { console.warn(`Erro na data de ${j.titulo}: ${e.message}`); }
  await espera(700);
}
// guarda só o que ainda está no site
for (const k of Object.keys(capas)) if (!pedidos.has(k)) delete capas[k];
for (const k of Object.keys(faltou)) if (!pedidos.has(k)) delete faltou[k];
const saida = JSON.stringify({capas, faltou, lancamentos}, null, 1) + "\n";
if (saida !== JSON.stringify(antes, null, 1) + "\n") await writeFile(ARQ, saida);
console.log(`${novas} capa(s) nova(s), ${Object.keys(capas).length} no total.`);
