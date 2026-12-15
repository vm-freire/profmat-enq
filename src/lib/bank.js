// Banco de questões: estáticas dos módulos + geradores paramétricos + estilo ENQ.
import { DISCIPLINAS, byId } from '../content/index.js';
import { makeRng } from './rng.js';
import { getState } from './store.js';

let _static = null;
// Embaralha alternativas de questões fixas de forma determinística (evita gabarito viciado)
function shuffleMc(q) {
  if (q.tipo !== 'mc' || !Array.isArray(q.opcoes) || q.fixarOrdem) return q;
  const rng = makeRng('mc|' + q.id);
  const idx = rng.shuffle(q.opcoes.map((_, i) => i));
  return { ...q, opcoes: idx.map((i) => q.opcoes[i]), correta: idx.indexOf(q.correta) };
}
export function staticQuestions() {
  if (_static) return _static;
  _static = [];
  for (const d of DISCIPLINAS) {
    const modTit = Object.fromEntries(d.modulos.map((m) => [m.id, m.titulo]));
    for (const m of d.modulos) for (const q of m.questoes || []) _static.push({ ...shuffleMc(q), disciplina: d.id, modulo: m.id, moduloTitulo: m.titulo, origem: 'modulo' });
    for (const q of d.enq || []) _static.push({ ...shuffleMc(q), disciplina: d.id, moduloTitulo: modTit[q.modulo] || q.modulo, origem: 'enq' });
  }
  return _static;
}
export function enqQuestions() { return staticQuestions().filter((q) => q.origem === 'enq'); }
export function generatorList() {
  const out = [];
  for (const d of DISCIPLINAS) for (const [id, g] of Object.entries(d.geradores || {})) out.push({ id, ...g, disciplina: d.id });
  return out;
}
export function instantiate(g, seed) {
  const rng = makeRng(`${g.id}|${seed}`);
  let q;
  try { q = g.gen(rng); } catch (e) { return null; }
  const d = byId[g.disciplina]; const m = d?.modulos.find((x) => x.id === g.modulo);
  return { valor: 1, ...q, id: `${g.id}~${seed}`, categoria: q.categoria || g.categoria, dificuldade: q.dificuldade || g.dificuldade || 1,
    disciplina: g.disciplina, modulo: g.modulo, moduloTitulo: m?.titulo || g.modulo, origem: 'gerada', gerador: g.titulo };
}
// Ordena priorizando questões não vistas (ou erradas há mais tempo)
function freshness(q) {
  const v = getState().vistos[q.id];
  if (!v) return 0;
  return v.ok ? 2 + v.t / 1e13 : 1 + v.t / 1e13;
}
// Monta um conjunto de questões segundo filtros
export function buildSet({ discs, mods, cats, tipos, difs, n = 10, seed = 'x', fontes = ['modulo', 'gerada', 'enq'], fracGerada = 0.5 }) {
  const rng = makeRng('set|' + seed);
  const ok = (q) => (!discs || discs.includes(q.disciplina)) && (!mods || mods.includes(`${q.disciplina}/${q.modulo}`))
    && (!cats || cats.includes(q.categoria)) && (!tipos || tipos.includes(q.tipo)) && (!difs || difs.includes(q.dificuldade));
  const statics = staticQuestions().filter((q) => fontes.includes(q.origem) && ok(q));
  const gens = fontes.includes('gerada') ? generatorList().filter((g) => (!discs || discs.includes(g.disciplina))
    && (!mods || mods.includes(`${g.disciplina}/${g.modulo}`)) && (!cats || cats.includes(g.categoria)) && (!difs || difs.includes(g.dificuldade || 1))) : [];
  const nGen = gens.length ? (statics.length ? Math.round(n * fracGerada) : n) : 0;
  const out = [];
  // geradas: distribui entre geradores (round-robin embaralhado)
  const gOrder = rng.shuffle(gens);
  for (let i = 0; i < nGen && gOrder.length; i++) {
    const g = gOrder[i % gOrder.length];
    const q = instantiate(g, `${seed}-${i}`);
    if (q && (!tipos || tipos.includes(q.tipo))) out.push(q);
  }
  // estáticas: embaralha e prioriza não vistas
  const st = rng.shuffle(statics).sort((a, b) => freshness(a) - freshness(b));
  for (const q of st) { if (out.length >= n) break; out.push(q); }
  // completa com mais geradas se faltar
  let k = 0;
  while (out.length < n && gOrder.length && k < n * 3) { const q = instantiate(gOrder[k % gOrder.length], `${seed}-extra-${k}`); k++; if (q && (!tipos || tipos.includes(q.tipo))) out.push(q); }
  return rng.shuffle(out).slice(0, n);
}
// Confere resposta numérica: aceita "3/4", "0,75", "-2", "1.5"
export function parseNum(s) {
  if (typeof s === 'number') return s;
  const t = String(s).trim().replace(/\s/g, '').replace(',', '.');
  if (!t) return NaN;
  const m = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (m) return Number(m[1]) / Number(m[2]);
  return Number(t);
}
export function checkNum(q, val) {
  const a = parseNum(val), b = parseNum(q.resposta);
  if (!isFinite(a) || !isFinite(b)) return String(val).trim().toLowerCase() === String(q.resposta).trim().toLowerCase();
  const tol = q.tolerancia ?? Math.max(1e-6, Math.abs(b) * 1e-6);
  return Math.abs(a - b) <= tol + 1e-9;
}
export const LETRAS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const CATS = { calculo: 'Cálculo', conceito: 'Conceito', demonstracao: 'Demonstração' };
export const TIPOS = { mc: 'Múltipla escolha', num: 'Resposta numérica', aberta: 'Discursiva' };
export const DIFS = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' };

// Acha uma questão pelo id (fixa do banco ou gerada: "gerador~semente")
let _porId = null;
export function questaoPorId(id) {
  if (!_porId) _porId = new Map(staticQuestions().map((q) => [q.id, q]));
  if (_porId.has(id)) return _porId.get(id);
  const i = String(id).lastIndexOf('~');
  if (i > 0) { const g = generatorList().find((x) => x.id === id.slice(0, i)); if (g) return instantiate(g, id.slice(i + 1)); }
  return null;
}

// Ids das questões de um conjunto de módulos (fixas e geradas), para zerar o progresso
export function qidDosModulos(chaves) {
  const set = new Set(chaves);
  const fixas = new Set(staticQuestions().filter((q) => set.has(`${q.disciplina}/${q.modulo}`)).map((q) => q.id));
  const gens = generatorList().filter((g) => set.has(`${g.disciplina}/${g.modulo}`)).map((g) => g.id + '~');
  return (id) => fixas.has(id) || gens.some((p) => String(id).startsWith(p));
}
