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
