// Toda semana: guarda uma cópia do conteúdo do site (o documento site/conteudo do Firebase)
// em backup/AAAA-MM-DD.json. Fica com as últimas 12 cópias. As imagens enviadas pelo painel
// continuam no Firebase; o backup guarda o texto, as listas e as referências a elas.
// Para restaurar: painel do site > Backups > Restaurar > Salvar alterações.

import {mkdir, readdir, unlink, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";

const PASTA = fileURLToPath(new URL("../backup/", import.meta.url));
const DOC = "https://firestore.googleapis.com/v1/projects/ojarlos-site/databases/(default)/documents/site/conteudo";
const MANTER = 12;
const dec = v => !v ? null : "stringValue" in v ? v.stringValue : "integerValue" in v ? +v.integerValue : "doubleValue" in v ? v.doubleValue
  : "booleanValue" in v ? v.booleanValue : "nullValue" in v ? null : "timestampValue" in v ? v.timestampValue : "arrayValue" in v ? (v.arrayValue.values || []).map(dec)
  : "mapValue" in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : null;

await mkdir(PASTA, {recursive: true});
const r = await fetch(DOC);
if (!r.ok) throw new Error(`Firebase respondeu ${r.status}`);
const doc = await r.json();
const D = dec({mapValue: {fields: doc.fields || {}}});
if (!Object.keys(D).length) throw new Error("O conteúdo veio vazio; não vou sobrescrever nada.");
const dia = new Date().toISOString().slice(0, 10);
await writeFile(PASTA + dia + ".json", JSON.stringify(D, null, 1) + "\n");
const arqs = (await readdir(PASTA)).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse();
for (const f of arqs.slice(MANTER)) await unlink(PASTA + f);
const lista = arqs.slice(0, MANTER).map(f => ({dia: f.slice(0, 10), arquivo: "backup/" + f}));
await writeFile(PASTA + "indice.json", JSON.stringify({atualizado: new Date().toISOString(), backups: lista}, null, 1) + "\n");
console.log(`Backup ${dia} salvo. ${lista.length} cópia(s) guardada(s).`);
