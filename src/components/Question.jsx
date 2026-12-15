import React, { useState } from 'react';
import { Md } from './Md.jsx';
import { LETRAS, CATS, DIFS, checkNum } from '../lib/bank.js';
import { markSeen, registrarResultado, contarQuestaoCron } from '../lib/store.js';
import { byId } from '../content/index.js';
import { CLAUDE } from '../lib/features.js';

const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

export function QTags({ q, showDisc = true }) {
  const d = byId[q.disciplina];
  return (
    <>
      {showDisc && d && <span className="tag" style={{ borderColor: d.cor, color: d.cor }}>{d.nome}</span>}
      {q.moduloTitulo && <span className="tag">{q.moduloTitulo}</span>}
      {q.categoria && <span className="tag">{CATS[q.categoria]}</span>}
      {q.dificuldade && <span className={'tag ' + (q.dificuldade === 3 ? 'tag-bad' : q.dificuldade === 2 ? 'tag-warn' : 'tag-ok')}>{DIFS[q.dificuldade]}</span>}
      {q.origem === 'enq' && <span className="tag">estilo ENQ</span>}
      {q.origem === 'gerada' && <span className="tag" title="Gerada automaticamente: os números mudam a cada rodada">gerada</span>}
      {q.valor && q.tipo === 'aberta' && <span className="tag">vale {fmt(q.valor)}</span>}
    </>
  );
}

export function Solution({ q }) {
  return (
    <div className="reveal-body">
      {q.itens && q.itens.map((it, i) => (
        <div key={i} className="mb">
          <div className="small muted" style={{ fontWeight: 800 }}>Item {String.fromCharCode(97 + i)}) · {fmt(it.valor)} pt</div>
          <Md>{it.solucao}</Md>
        </div>
      ))}
      {q.solucao && <Md>{q.solucao}</Md>}
      {q.rubrica && q.rubrica.length > 0 && (
        <div className="mt">
          <div className="small" style={{ fontWeight: 800 }}>Critérios de correção</div>
          <ul className="small">{q.rubrica.map((r, i) => <li key={i}><Md inline>{r}</Md></li>)}</ul>
        </div>
      )}
    </div>
  );
}

// mode: 'online' (responder) | 'review' (gabarito aberto)
export default function Question({ q, index, mode = 'online', onResult, showDisc = true }) {
  const [sel, setSel] = useState(null);
  const [val, setVal] = useState('');
  const [done, setDone] = useState(mode === 'review');
  const [ok, setOk] = useState(null);
  const [showSol, setShowSol] = useState(mode === 'review');
  const [pts, setPts] = useState(null);
  const max = q.valor || 1;

  const finish = (good, pontos) => {
    setDone(true); setOk(good);
    markSeen(q.id, good); registrarResultado(q, good, pontos ?? (good ? max : 0), max); contarQuestaoCron(q.id);
    onResult && onResult({ ok: good, pontos: pontos ?? (good ? max : 0), max });
  };
  const chooseMc = (i) => { if (done) return; setSel(i); finish(i === q.correta); };
  const checkNumAns = () => { if (!String(val).trim()) return; finish(checkNum(q, val)); };
  const selfScore = (p) => { setPts(p); if (!done) { setDone(true); markSeen(q.id, p >= max * 0.6); } registrarResultado(q, p >= max * 0.6 - 1e-9, p, max); contarQuestaoCron(q.id); onResult && onResult({ ok: p >= max * 0.6, pontos: p, max, self: true }); };

  const steps = []; for (let p = 0; p <= max + 1e-9; p += 0.25) steps.push(Math.round(p * 100) / 100);

  return (
    <div className="card q fade-in">
      <div className="q-head">
        {index !== undefined && <span className="q-num">{index + 1}.</span>}
        <QTags q={q} showDisc={showDisc} />
      </div>
      <Md>{q.enunciado}</Md>
      {q.figura && <div className="q-fig" dangerouslySetInnerHTML={{ __html: q.figura }} />}
      {q.itens && (
        <div className="itens">
          {q.itens.map((it, i) => (
            <div key={i} className="item"><Md>{it.enunciado}</Md>{it.valor && <span className="tiny muted">({fmt(it.valor)} pt)</span>}</div>
          ))}
        </div>
      )}

      {q.tipo === 'mc' && (
        <div className="opts">
          {q.opcoes.map((o, i) => {
            let cls = 'opt';
            if (done) { if (i === q.correta) cls += ' right'; else if (i === sel) cls += ' wrong'; }
            else if (i === sel) cls += ' sel';
            return (
              <button key={i} className={cls} disabled={done} onClick={() => chooseMc(i)}>
                <span className="letter">{LETRAS[i]}</span><Md inline>{o}</Md>
              </button>
            );
          })}
        </div>
      )}

      {q.tipo === 'num' && (
        <div className="num-answer">
          <input className="input" style={{ maxWidth: 220 }} placeholder="Sua resposta (ex.: 12, 3/4, 0,5)" value={val} disabled={done}
            onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && checkNumAns()} />
          {!done && <button className="btn btn-primary" onClick={checkNumAns}>Conferir</button>}
          {done && mode !== 'review' && <span className={'tag ' + (ok ? 'tag-ok' : 'tag-bad')} style={{ alignSelf: 'center' }}>{ok ? 'Correto!' : 'Resposta: ' + String(q.resposta).replace('.', ',')}</span>}
          {mode === 'review' && <span className="tag tag-ok" style={{ alignSelf: 'center' }}>Resposta: {String(q.resposta).replace('.', ',')}</span>}
        </div>
      )}

      {q.tipo === 'aberta' && mode !== 'review' && (
        <div className="mt">
          <div className="row small muted">Resolva no papel (ou imprima a lista), depois confira a solução e dê sua nota.</div>
          <div className="row mt">
            <button className="btn btn-soft btn-sm" onClick={() => setShowSol((s) => !s)}>{showSol ? 'Ocultar' : 'Ver'} solução e critérios</button>
            {CLAUDE && <CLAUDE.CorrigirButton questao={q} />}
          </div>
          {showSol && (
            <div className="mt">
              {CLAUDE ? <>
                <div className="small" style={{ fontWeight: 800 }}>Quanto você tiraria? (de {fmt(max)})</div>
                <div className="scorebar mt">
                  {steps.map((p) => (
                    <button key={p} className={'btn btn-sm ' + (pts === p ? 'btn-primary' : '')} onClick={() => selfScore(p)}>{fmt(p)}</button>
                  ))}
                </div>
              </> : <>
                <div className="small" style={{ fontWeight: 800 }}>Comparando com a solução, você acertou?</div>
                <div className="scorebar mt">
                  <button className={'btn btn-sm ' + (pts === max ? 'btn-primary' : '')} onClick={() => selfScore(max)}>Acertei</button>
                  <button className={'btn btn-sm ' + (pts === 0 ? 'btn-primary' : '')} onClick={() => selfScore(0)}>Errei (vai para o caderno de erros)</button>
                </div>
              </>}
            </div>
          )}
        </div>
      )}

      {done && q.tipo !== 'aberta' && mode !== 'review' && (
        <div className={'feedback ' + (ok ? 'ok' : 'bad')}>
          <div className="feedback-title">{ok ? 'Certo.' : 'Errado.'}</div>
          <button className="reveal-btn" onClick={() => setShowSol((s) => !s)}>{showSol ? 'Ocultar resolução' : 'Ver resolução comentada'}</button>
        </div>
      )}
      {mode === 'review' && q.tipo === 'mc' && <div className="small mt" style={{ fontWeight: 800, color: 'var(--ok)' }}>Gabarito: {LETRAS[q.correta]}</div>}
      {showSol && (q.solucao || q.itens) && <Solution q={q} />}
    </div>
  );
}
