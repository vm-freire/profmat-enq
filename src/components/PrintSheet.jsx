import React from 'react';
import { Md } from './Md.jsx';
import { LETRAS } from '../lib/bank.js';
import { byId } from '../content/index.js';
import { auth } from '../lib/firebase.js';

const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

// Folha para imprimir (ou salvar em PDF pelo navegador)
export default function PrintSheet({ title, subtitle, questions, gabarito = true, espaco = true, codigo, showAnswersInline = false, eyebrow = 'PROFMAT · ENQ · lista de exercícios', semCabecalhoAluno = false }) {
  const u = auth.currentUser;
  const aluno = u?.displayName || u?.email || '';
  const total = questions.reduce((a, q) => a + (q.valor || 1), 0);
  return (
    <div className="print-sheet card pad">
      <div className="ps-head">
        <div>
          <div className="eyebrow" style={{ color: 'var(--pen)' }}>{eyebrow}</div>
          <h2 style={{ margin: '4px 0 0' }}>{title}</h2>
          {subtitle && <div className="small muted">{subtitle}</div>}
        </div>
        <div className="small" style={{ textAlign: 'right', minWidth: 220 }}>
          {!semCabecalhoAluno && <>
            {aluno && <div><span className="muted">Aluno:</span> <b>{aluno}</b></div>}
            <div><span className="muted">Data:</span> {new Date().toLocaleDateString('pt-BR')}</div>
          </>}
          <div className="muted tiny">{questions.length} questões · {fmt(total)} pts{codigo ? ` · código ${codigo}` : ''}</div>
        </div>
      </div>
      {questions.map((q, i) => (
        <div key={q.id} className="ps-q">
          <div className="ps-q-head">
            <b className="ps-q-num">Questão {i + 1}</b>
            <span className="ps-q-tag">
              <b>{fmt(q.valor || 1)} {(q.valor || 1) === 1 ? 'ponto' : 'pontos'}</b>
              <span>{byId[q.disciplina]?.nome}</span>
              {q.moduloTitulo && <span>{q.moduloTitulo}</span>}
              <span className="ps-q-fonte">{q.fonte || (q.origem === 'enq' ? 'questão inédita no estilo do ENQ' : 'questão do banco do site')}</span>
            </span>
          </div>
          <Md>{q.enunciado}</Md>
          {q.figura && <div className="q-fig" dangerouslySetInnerHTML={{ __html: q.figura }} />}
          {q.itens && q.itens.map((it, k) => (
            <div key={k} style={{ marginTop: 6 }}><Md>{it.enunciado}</Md>
              {espaco && <div className="ps-space" style={{ height: 110 }} />}
            </div>
          ))}
          {q.tipo === 'mc' && (
            <div className="ps-opts">
              {q.opcoes.map((o, k) => (
                <div key={k} style={showAnswersInline && k === q.correta ? { fontWeight: 700, color: 'var(--ok)' } : null}>
                  <b>({LETRAS[k]})</b> <Md inline>{o}</Md>
                </div>
              ))}
            </div>
          )}
          {espaco && q.tipo === 'num' && <div className="ps-space" style={{ height: 80 }} />}
          {espaco && q.tipo === 'aberta' && !q.itens && <div className="ps-space" style={{ height: 200 }} />}
          {showAnswersInline && (
            <div className="reveal-body small" style={{ marginTop: 8 }}>
              {q.tipo === 'mc' && <div><b>Gabarito: {LETRAS[q.correta]}</b></div>}
              {q.tipo === 'num' && <div><b>Resposta: {String(q.resposta).replace('.', ',')}</b></div>}
              {q.itens && q.itens.map((it, k) => <div key={k}><b>{String.fromCharCode(97 + k)})</b> <Md>{it.solucao}</Md></div>)}
              {q.solucao && <Md>{q.solucao}</Md>}
            </div>
          )}
        </div>
      ))}
      {gabarito && !showAnswersInline && (
        <div className="page-break">
          <h2 className="mt2">Gabarito e resoluções</h2>
          {questions.map((q, i) => (
            <div key={q.id} className="ps-q small">
              <b>Questão {i + 1}.</b>{' '}
              {q.tipo === 'mc' && <b>({LETRAS[q.correta]})</b>}
              {q.tipo === 'num' && <b>{String(q.resposta).replace('.', ',')}</b>}
              {q.itens && q.itens.map((it, k) => <div key={k}><b>{String.fromCharCode(97 + k)})</b> <Md>{it.solucao}</Md></div>)}
              {q.solucao && <Md>{q.solucao}</Md>}
              {q.rubrica && <div className="muted"><i>Critérios:</i> {q.rubrica.map((r, k) => <span key={k}><Md inline>{r}</Md>{k < q.rubrica.length - 1 ? ' · ' : ''}</span>)}</div>}
            </div>
          ))}
        </div>
      )}
      <div className="ps-credit print-only">ProfMat ENQ · caderno de estudos · © {new Date().getFullYear()} Vitor Malicki Freire</div>
    </div>
  );
}
