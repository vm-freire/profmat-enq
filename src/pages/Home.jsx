import React, { useMemo } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { useStore, modProgress, streak, discProgress } from '../lib/store.js';
import { staticQuestions, generatorList, enqQuestions } from '../lib/bank.js';
import { href } from '../lib/router.js';
import { Md } from '../components/Md.jsx';
import { CLAUDE } from '../lib/features.js';
import { MetaDeHoje } from './Cronograma.jsx';

// Questão do dia: escolhida pela data, igual para todo mundo no mesmo dia
function useQuestaoDoDia() {
  return useMemo(() => {
    const qs = enqQuestions().filter((q) => q.tipo === 'mc' && q.enunciado.length < 260 && !q.figura);
    if (!qs.length) return null;
    const d = new Date(); const k = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
    return qs[k % qs.length];
  }, []);
}

export default function Home() {
  const st = useStore();
  const vistos = Object.values(st.vistos);
  const acertos = vistos.filter((v) => v.ok).length;
  const nStatic = staticQuestions().length, nGen = generatorList().length;
  const qd = useQuestaoDoDia();
  const s = streak();
  let sugestao = null;
  for (const d of [...DISCIPLINAS].sort((a, b) => discProgress(a) - discProgress(b))) {
    const m = d.modulos.find((m) => modProgress(d.id, m) < 0.95);
    if (m) { sugestao = { d, m }; break; }
  }

  return (
    <div className="page fade-in">
      <div className="home-head">
        <div className="sheet-head" style={{ marginBottom: 0 }}>
          <div className="eyebrow" style={{ color: 'var(--pen)' }}>PROFMAT · Exame Nacional de Qualificação</div>
          <h1>Caderno de estudos <span className="hl">para o ENQ</span></h1>
          <p>Aritmética, Matemática Discreta, Geometria e Funções, do básico ao nível da prova. Leia, mexa nos exemplos, responda e imprima o que quiser levar para o papel.</p>
          <div className="row">
            {sugestao && <a className="btn btn-primary btn-lg" href={href(`modulo/${sugestao.d.id}/${sugestao.m.id}`)}>Continuar: {sugestao.m.titulo}</a>}
            <a className="btn btn-lg" href={href('enq')}>Provas oficiais do ENQ</a>
          </div>
        </div>
        {qd && (
          <div className="board">
            <small>questão do dia · {byId[qd.disciplina]?.nome}</small>
            <Md>{qd.enunciado}</Md>
            <div className="board-foot">Resolva no papel e confira no <a href={href('listas')} style={{ color: '#f5d36b' }}>Gerador de listas</a>.</div>
          </div>
        )}
      </div>

      <div className="mt2"><MetaDeHoje compacto /></div>

      <div className="stats">
        <div className="stat"><b>{s}</b><span>{s === 1 ? 'dia seguido estudando' : 'dias seguidos estudando'}</span></div>
        <div className="stat"><b>{vistos.length}</b><span>questões resolvidas</span></div>
        <div className="stat"><b>{vistos.length ? Math.round((100 * acertos) / vistos.length) + '%' : '–'}</b><span>de acerto</span></div>
        <div className="stat"><b>{nStatic}</b><span>questões no banco, mais {nGen} geradores que criam novas</span></div>
      </div>

      <h2>Disciplinas</h2>
      <div className="grid g2">
        {DISCIPLINAS.map((d) => {
          const p = discProgress(d);
          return (
            <a key={d.id} href={href('trilha/' + d.id)} className="card disc-card disc-scope" style={{ '--accent': d.cor, '--accent-2': d.cor2 }}>
              <span className="glyph">{d.icone}</span>
              <div>
                <span className="tiny muted" style={{ fontFamily: 'var(--f-mono)' }}>{d.codigo}</span>
                <h3>{d.nome}</h3>
                <p className="small muted" style={{ margin: '0 0 10px' }}>{d.descricao}</p>
                <div className="row between small"><span className="muted">{d.modulos.length} módulos</span><b>{Math.round(p * 100)}%</b></div>
                <div className="progress mt" style={{ marginTop: 6 }}><i style={{ width: p * 100 + '%' }} /></div>
              </div>
            </a>
          );
        })}
      </div>

      <h2 className="mt2">Para praticar</h2>
      <div className="grid g3">
        <a className="card shortcut" href={href('listas')}><h3>Gerador de listas</h3><span className="small muted">Escolha tópicos e tipos de questão. Resolva aqui ou imprima com gabarito.</span></a>
        <a className="card shortcut" href={href('enq')}><h3>ENQs anteriores</h3><span className="small muted">Todas as provas oficiais desde 2012, com as correções da banca.</span></a>
        <a className="card shortcut" href={href('erros')}><h3>Caderno de erros</h3><span className="small muted">As questões em que você perdeu ponto voltam para revisão no dia certo.</span></a>
        <a className="card shortcut" href={href('enq/prova')}><h3>Prova cronometrada</h3><span className="small muted">8 questões, 3 horas, relógio correndo e correção no final.</span></a>
        <a className="card shortcut" href={href('cola')}><h3>Cola Legal</h3><span className="small muted">Definições, teoremas e fórmulas de tudo, pronto para imprimir.</span></a>
        {CLAUDE && <a className="card shortcut" href={href('claude')}><h3>Euclides</h3><span className="small muted">Seu tutor do ENQ: corrige foto de resolução e resumo, tira dúvidas.</span></a>}
      </div>
    </div>
  );
}
