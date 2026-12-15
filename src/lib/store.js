// Progresso do aluno (localStorage) com assinatura reativa simples.
import { useEffect, useState } from 'react';
const BASE_KEY = 'profmat-enq:v1';
let KEY = BASE_KEY;
const empty = () => ({ modulos: {}, vistos: {}, historico: [], dias: [], resumos: {} });
let state;
try { state = { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { state = empty(); }
const subs = new Set();
const saveHooks = new Set();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  subs.forEach((f) => f(state));
  saveHooks.forEach((f) => f(state));
}
// Sincronização com a conta: cada usuário tem sua própria trilha.
export const onSave = (f) => { saveHooks.add(f); return () => saveHooks.delete(f); };
export const hasProgress = (st = state) => Object.keys(st.modulos || {}).length + Object.keys(st.vistos || {}).length + (st.historico || []).length > 0;
export function readLocal(uid) { try { const t = localStorage.getItem(uid ? BASE_KEY + ':' + uid : BASE_KEY); return t ? { ...empty(), ...JSON.parse(t) } : null; } catch { return null; } }
export function setAccountState(uid, data) {
  KEY = uid ? BASE_KEY + ':' + uid : BASE_KEY;
  state = { ...empty(), ...(data || {}) };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  subs.forEach((f) => f(state));
}
export const getState = () => state;
export function useStore() {
  const [, set] = useState(0);
  useEffect(() => { const f = () => set((x) => x + 1); subs.add(f); return () => subs.delete(f); }, []);
  return state;
}
const today = () => new Date().toISOString().slice(0, 10);
function touchDay() { const d = today(); if (!state.dias.includes(d)) state.dias = [...state.dias.slice(-400), d]; }
export const modKey = (d, m) => `${d}/${m}`;
export function getMod(d, m) { return state.modulos[modKey(d, m)] || { quiz: {}, leitura: 0, rodadas: [] }; }
export function updateMod(d, m, patch) {
  const k = modKey(d, m); const cur = getMod(d, m);
  state.modulos = { ...state.modulos, [k]: { ...cur, ...(typeof patch === 'function' ? patch(cur) : patch) } };
  touchDay(); save();
}
// Registra resposta a uma questão (para priorizar questões ainda não vistas)
export function markSeen(qid, ok) {
  state.vistos = { ...state.vistos, [qid]: { ok: !!ok, t: Date.now() } };
  touchDay(); save();
}
export function addHistory(entry) {
  state.historico = [...state.historico.slice(-300), { ...entry, data: Date.now() }];
  touchDay(); save();
}
export function saveResumo(d, m, texto) { state.resumos = { ...state.resumos, [modKey(d, m)]: texto }; save(); }
export function streak() {
  const set = new Set(state.dias); let n = 0; const dt = new Date();
  if (!set.has(today())) dt.setDate(dt.getDate() - 1);
  while (set.has(dt.toISOString().slice(0, 10))) { n++; dt.setDate(dt.getDate() - 1); }
  return n;
}
// Progresso 0..1 de um módulo: leitura 40%, quizzes 20%, questões 40%
export function modProgress(d, mod) {
  const p = getMod(d, mod.id);
  const nQuiz = mod.secoes.filter((s) => s.tipo === 'quiz').length || 1;
  const quiz = Object.keys(p.quiz || {}).length / nQuiz;
  const best = Math.max(0, ...(p.rodadas || []).map((r) => r.acertos / Math.max(1, r.total)));
  return Math.min(1, 0.4 * (p.leitura || 0) + 0.2 * Math.min(1, quiz) + 0.4 * ((p.rodadas || []).length ? Math.max(0.5, best) : 0));
}
export function resetAll() { state = empty(); save(); }
export function exportJson() { return JSON.stringify(state, null, 2); }
export function importJson(txt) { state = { ...empty(), ...JSON.parse(txt) }; save(); }
export function discProgress(d) {
  if (!d.modulos.length) return 0;
  return d.modulos.reduce((a, m) => a + modProgress(d.id, m), 0) / d.modulos.length;
}
// Provas oficiais do ENQ que o aluno já resolveu
export function toggleEnqFeito(ed) {
  const f = { ...(state.enqFeitos || {}) };
  if (f[ed]) delete f[ed]; else f[ed] = Date.now();
  state.enqFeitos = f; touchDay(); save();
}
// Anotações da leitura: grifos (com nota opcional) e caderno de cada módulo
export const getNotas = (k) => state.anotacoes?.[k] || { grifos: [], caderno: '' };
export function setNotas(k, fn) {
  const cur = getNotas(k);
  state.anotacoes = { ...(state.anotacoes || {}), [k]: { ...cur, ...(typeof fn === 'function' ? fn(cur) : fn) } };
  save();
}

// ---------- Caderno de erros: revisão espaçada ----------
// Errou (ou se deu menos de 60% da nota): a questão entra no caderno e volta em 1 dia.
// Acertou na revisão: volta em 3, depois 7, 14 e 30 dias. Acertou depois dos 30 dias: dominada.
export const INTERVALOS = [1, 3, 7, 14, 30];
const DIA = 864e5;
const JANELA = 10 * 60e3; // mudou a nota logo depois? desfaz o registro anterior
const previa = (t) => {
  let s = String(t || '').replace(/\s+/g, ' ').trim();
  if (s.length > 170) { s = s.slice(0, 170); if ((s.match(/\$/g) || []).length % 2) s = s.slice(0, s.lastIndexOf('$')); s = s.trim() + '…'; }
  return s;
};
export const fimDeHoje = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
export function registrarResultado(q, ok, pontos, max) {
  if (!q?.id) return;
  const erros = { ...(state.erros || {}) };
  const agora = Date.now();
  let e = erros[q.id] ? { ...erros[q.id] } : null;
  let novo = !e;
  if (e?.ultimo && agora - e.ultimo.t < JANELA) {
    if (e.ultimo.novo) { e = null; novo = true; }
    else { e.caixa = e.ultimo.caixa; e.proxima = e.ultimo.proxima; e.dominada = e.ultimo.dominada; e.tentativas = (e.tentativas || []).slice(0, -1); }
  }
  if (!e && ok) { if (erros[q.id]) { delete erros[q.id]; state.erros = erros; save(); } return; }
  if (!e) e = { id: q.id, disciplina: q.disciplina || '', moduloTitulo: q.moduloTitulo || '', previa: previa(q.enunciado || q.previa), add: agora, caixa: 0, nota: '', tentativas: [], ...(q.oficial ? { oficial: q.oficial } : {}) };
  const antes = { t: agora, novo, caixa: e.caixa, proxima: e.proxima, dominada: !!e.dominada };
  if (ok) {
    // só sobe de caixa se a revisão já estava na hora (acertar logo depois de ver a solução não conta)
    if (!e.dominada && agora >= (e.proxima || 0) - 12 * 36e5) {
      e.caixa = (e.caixa || 0) + 1;
      if (e.caixa >= INTERVALOS.length) { e.dominada = true; e.proxima = null; } else e.proxima = agora + INTERVALOS[e.caixa] * DIA;
    }
  } else { e.caixa = 0; e.dominada = false; e.proxima = agora + INTERVALOS[0] * DIA; }
  e.tentativas = [...(e.tentativas || []).slice(-9), { t: agora, ok: !!ok, ...(pontos !== undefined ? { pontos, max } : {}) }];
  e.ultimo = antes;
  erros[q.id] = e; state.erros = erros; touchDay(); save();
}
// Questão de prova oficial (está no PDF da SBM, não no banco do site)
export function registrarOficial({ ed, numero, pontos, max, disciplina = '', nota = '' }) {
  const id = `oficial:${ed}:${numero}`;
  registrarResultado({ id, disciplina, moduloTitulo: '', previa: `ENQ ${ed}, questão ${numero}`, oficial: { ed, numero } }, false, pontos, max);
  if (nota) anotarErro(id, nota);
  return id;
}
export function anotarErro(id, nota) {
  if (!state.erros?.[id]) return;
  state.erros = { ...state.erros, [id]: { ...state.erros[id], nota } }; save();
}
export function removerErro(id) {
  const erros = { ...(state.erros || {}) }; delete erros[id]; state.erros = erros; save();
}
export const errosParaHoje = (st = state) => Object.values(st.erros || {}).filter((e) => !e.dominada && (e.proxima || 0) <= fimDeHoje());

// ---------- Cronograma ----------
export const getCron = () => state.cronograma || null;
export function setCron(patch) {
  const cur = state.cronograma || {};
  state.cronograma = { ...cur, ...(typeof patch === 'function' ? patch(cur) : patch) };
  save();
}
// Questões resolvidas a partir de uma atividade do cronograma (lista do dia)
export function contarQuestaoCron(qid) {
  let t; try { t = JSON.parse(sessionStorage.getItem('cron-tarefa') || 'null'); } catch {}
  if (!t?.id || !state.cronograma) return;
  const cont = { ...(state.cronograma.contagem || {}) };
  const lista = cont[t.id] || [];
  if (lista.includes(qid)) return;
  cont[t.id] = [...lista, qid].slice(-40);
  state.cronograma = { ...state.cronograma, contagem: cont }; save();
}

// Zera o progresso de módulos (leitura, quizzes, rodadas, resumo e questões vistas). Grifos, notas e caderno de erros ficam.
export function zerarModulos(chaves, qidDoModulo) {
  const mods = { ...state.modulos }, res = { ...(state.resumos || {}) };
  chaves.forEach((k) => { delete mods[k]; delete res[k]; });
  const vistos = Object.fromEntries(Object.entries(state.vistos || {}).filter(([id]) => !qidDoModulo(id)));
  state.modulos = mods; state.resumos = res; state.vistos = vistos; save();
}
