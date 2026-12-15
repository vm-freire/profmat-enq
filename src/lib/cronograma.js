// Cronograma de estudos: distribui o que falta estudar pelos dias até a prova e
// reconhece sozinho o que já foi feito (leitura, questões, listas, provas, revisões).
import { useEffect } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { getState, getMod, useStore, setCron, errosParaHoje } from './store.js';
import { ENQ_OFICIAIS } from '../content/enq-oficiais.js';

export const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const RESERVA_REVISAO = 15; // minutos por dia guardados para o caderno de erros
const DIA = 864e5;

export const iso = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
export const deIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const hojeIso = () => iso(new Date());
const somaDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
export const dataBonita = (s, comSemana = true) => { const d = deIso(s); return (comSemana ? DIAS_SEMANA[d.getDay()].toLowerCase() + ', ' : '') + d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); };
export const durTxt = (min) => { const h = Math.floor(min / 60), m = Math.round(min % 60); return h ? `${h}h${m ? String(m).padStart(2, '0') : ''}` : `${m} min`; };

// ---------- as atividades ----------
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function tarefasConteudo(cfg) {
  const discs = DISCIPLINAS.filter((d) => cfg.discs.includes(d.id));
  const out = [];
  const maior = Math.max(0, ...discs.map((d) => d.modulos.length));
  for (let i = 0; i < maior; i++) {
    for (const d of discs) {
      const m = d.modulos[i]; if (!m) continue;
      const base = { disc: d.id };
      out.push({ ...base, id: `ler:${d.id}/${m.id}`, tipo: 'ler', titulo: `Ler a trilha: ${m.titulo}`, sub: d.nome, min: clamp(Math.round((m.secoes?.length || 20) * 2.2), 25, 90), href: `modulo/${d.id}/${m.id}` });
      out.push({ ...base, id: `q:${d.id}/${m.id}`, tipo: 'questoes', titulo: `Questões: ${m.titulo}`, sub: `${d.nome} · acertar 60% ou mais`, min: 40, href: `modulo/${d.id}/${m.id}/questoes` });
    }
    // a cada volta pelas disciplinas, um dia de lista só de uma disciplina (alternando)
    const dl = discs[i % discs.length];
    if (dl && i >= 1) {
      const mods = dl.modulos.slice(0, i + 1).map((m) => `${dl.id}/${m.id}`).join(',');
      const id = `lista:${dl.id}:${i}`;
      const t = `Lista de ${dl.nome}`;
      out.push({ disc: dl.id, id, tipo: 'lista', titulo: `Gerar lista de exercícios: só ${dl.nome}`, sub: `10 questões dos módulos já estudados`, min: 45, href: `listas?cron=${encodeURIComponent(id)}&d=${dl.id}&m=${encodeURIComponent(mods)}&n=10&t=${encodeURIComponent(t)}` });
    }
  }
  return out;
}
const provasFeitas = (st, cfg) => (st.historico || []).filter((h) => h.tipo === 'prova' && h.data >= (cfg.criado || 0)).length;
function tarefaProva(k, st) {
  const feitas = st.enqFeitos || {};
  const oficiais = ENQ_OFICIAIS.filter((p) => !feitas[p.ed]);
  // alterna: prova oficial (das mais recentes) e prova inédita do banco
  const ed = k % 2 === 1 ? oficiais[Math.floor(k / 2)]?.ed : null;
  return ed
    ? { id: `prova:${k}`, tipo: 'prova', titulo: `ENQ cronometrado: prova oficial ${ed}`, sub: '8 questões, 3 horas, depois a correção', min: 180, href: `enq/prova?cron=1&ed=${ed}` }
    : { id: `prova:${k}`, tipo: 'prova', titulo: 'ENQ cronometrado: prova inédita', sub: '8 questões discursivas, 3 horas, depois a correção', min: 180, href: 'enq/prova?cron=1' };
}
const tarefaMista = (k) => ({ id: `mista:${k}`, tipo: 'lista', titulo: 'Gerar lista mista de revisão', sub: '15 questões de todas as disciplinas', min: 75, href: `listas?cron=mista:${k}&n=15&t=${encodeURIComponent('Revisão geral')}` });
export const tarefaErros = (n) => ({ id: `erros:${hojeIso()}`, tipo: 'erros', titulo: `Revisar o caderno de erros`, sub: `${n} ${n === 1 ? 'questão' : 'questões'} para hoje`, min: Math.min(40, 6 + 4 * n), href: 'erros' });

export function feita(t, st = getState()) {
  const cfg = st.cronograma?.config || {};
  if (t.tipo === 'ler') { const [d, m] = t.id.slice(4).split('/'); return (getMod(d, m).leitura || 0) >= 0.95; }
  if (t.tipo === 'questoes') { const [d, m] = t.id.slice(2).split('/'); return (getMod(d, m).rodadas || []).some((r) => r.acertos / Math.max(1, r.total) >= 0.6); }
  if (t.tipo === 'lista') return ((st.cronograma?.contagem || {})[t.id] || []).length >= (t.id.startsWith('mista') ? 15 : 10);
  if (t.tipo === 'prova') return provasFeitas(st, cfg) >= +t.id.split(':')[1];
  if (t.tipo === 'erros') return errosParaHoje(st).length === 0;
  return false;
}

// ---------- o plano ----------
export function ehDiaDeEstudo(cfg, s) {
  if (s >= cfg.prova) return false;
  if ((cfg.extras || []).includes(s)) return true;
  if (s < cfg.inicio || (cfg.folgas || []).includes(s)) return false;
  return cfg.dias.includes(deIso(s).getDay());
}
export function planejar(st = getState()) {
  const cfg = st.cronograma?.config; if (!cfg) return null;
  const hoje = hojeIso();
  const congelado = st.cronograma.hoje?.data === hoje && st.cronograma.hoje.versao === cfg.versao ? st.cronograma.hoje.tarefas : null;
  const noHoje = new Set((congelado || []).map((t) => t.id));
  const todas = tarefasConteudo(cfg);
  const pend = todas.filter((t) => !noHoje.has(t.id) && !feita(t, st));
  const inicioProvas = somaDias(cfg.prova, -7 * (cfg.semanasProvas || 0));
  const orcamento = Math.max(30, cfg.minutos - (cfg.minutos > 60 ? RESERVA_REVISAO : 0));
  let k = provasFeitas(st, cfg) + 1, km = 1, alterna = 0;
  const dias = []; let fimConteudo = null;
  for (let s = hoje; s < cfg.prova; s = somaDias(s, 1)) {
    if (s === hoje && congelado) { dias.push({ data: s, estudo: true, tarefas: congelado, hoje: true }); continue; }
    if (!ehDiaDeEstudo(cfg, s)) { dias.push({ data: s, estudo: false, tarefas: [] }); continue; }
    const tarefas = [];
    if (pend.length) { // conteúdo primeiro (se não couber antes da fase de provas, continua nela)
      let soma = 0;
      while (pend.length && (tarefas.length === 0 || soma + pend[0].min <= orcamento)) { const t = pend.shift(); tarefas.push(t); soma += t.min; }
      if (!pend.length) fimConteudo = s;
    } else {
      // conteúdo terminado: alterna prova cronometrada e lista mista
      tarefas.push(alterna++ % 2 === 0 ? tarefaProva(k++, st) : tarefaMista(km++));
    }
    dias.push({ data: s, estudo: true, tarefas, hoje: s === hoje });
  }
  const totalConteudo = todas.length, feitasConteudo = todas.filter((t) => feita(t, st)).length;
  return { cfg, dias, sobra: pend, fimConteudo, inicioProvas, totalConteudo, feitasConteudo,
    minutosSobra: pend.reduce((a, t) => a + t.min, 0), diasAteProva: Math.ceil((deIso(cfg.prova) - deIso(hoje)) / DIA) };
}

// Estimativa rápida para o formulário (sem salvar)
export function simular(cfg) {
  const st = getState();
  const fake = { ...st, cronograma: { config: { ...cfg, versao: -1 }, contagem: st.cronograma?.contagem } };
  return planejar(fake);
}

// Congela as atividades de hoje (para a meta não mudar enquanto você estuda)
function tarefasDeHoje(st) {
  const cfg = st.cronograma.config;
  const p = planejar({ ...st, cronograma: { ...st.cronograma, hoje: null } });
  const dia = p.dias.find((d) => d.data === hojeIso());
  const lista = dia?.estudo ? dia.tarefas.map(({ id, tipo, titulo, sub, min, href, disc }) => ({ id, tipo, titulo, sub, min, href, disc })) : [];
  const n = errosParaHoje(st).length;
  if (lista.length && n) lista.push(tarefaErros(n));
  return { data: hojeIso(), versao: cfg.versao, tarefas: lista, estudo: !!dia?.estudo };
}
export function useCronograma() {
  const st = useStore();
  const c = st.cronograma;
  const precisa = c?.config && !(c.hoje?.data === hojeIso() && c.hoje.versao === c.config.versao);
  useEffect(() => { if (precisa) setCron({ hoje: tarefasDeHoje(getState()) }); }, [precisa]);
  if (!c?.config) return { ativo: false };
  const hoje = precisa ? tarefasDeHoje(st) : c.hoje;
  const status = hoje.tarefas.map((t) => ({ ...t, ok: feita(t, st) }));
  const faltam = status.filter((t) => !t.ok);
  return { ativo: true, cfg: c.config, hoje, status, faltam, faltaMin: faltam.reduce((a, t) => a + t.min, 0),
    meta: status.length > 0 && faltam.length === 0, comemorado: c.comemorado === hojeIso() };
}

export function configPadrao(personal) {
  const hoje = hojeIso();
  const inicio = personal && hoje < '2026-12-21' ? '2026-12-21' : hoje;
  const folgas = ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'].filter((d) => d >= inicio);
  return { inicio, prova: '2027-03-13', dias: [1, 2, 3, 4, 5], minutos: 120, discs: DISCIPLINAS.map((d) => d.id), semanasProvas: 3, folgas, extras: [] };
}
export const nomeDisc = (id) => byId[id]?.nome || '';
