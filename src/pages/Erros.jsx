// Caderno de erros: as questões em que você perdeu ponto voltam para revisão em 1, 3, 7, 14 e 30 dias.
import React, { useMemo, useState } from 'react';
import { DISCIPLINAS, byId } from '../content/index.js';
import { questaoPorId } from '../lib/bank.js';
import { useStore, getState, INTERVALOS, fimDeHoje, errosParaHoje, registrarResultado, registrarOficial, anotarErro, removerErro } from '../lib/store.js';
import { ENQ_OFICIAIS } from '../content/enq-oficiais.js';
import Question from '../components/Question.jsx';
import { Md } from '../components/Md.jsx';
import { CLAUDE } from '../lib/features.js';

const DIA = 864e5;
const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
function quando(t) {
  if (!t) return '';
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const d = Math.round((new Date(t).setHours(0, 0, 0, 0) - hoje) / DIA);
  if (d <= 0) return 'hoje';
  if (d === 1) return 'amanhã';
  return `em ${d} dias`;
}
const pdfDe = (ed) => { const p = ENQ_OFICIAIS.find((x) => x.ed === ed); return p ? p.prova || p.correcao : null; };
const corrDe = (ed) => ENQ_OFICIAIS.find((x) => x.ed === ed)?.correcao;

function Caixas({ e }) {
  return (
    <span className="erro-caixas" title={e.dominada ? 'Dominada' : `Etapa ${(e.caixa || 0) + 1} de ${INTERVALOS.length}`}>
      {INTERVALOS.map((_, i) => <i key={i} className={e.dominada || i < (e.caixa || 0) ? 'on' : i === (e.caixa || 0) ? 'atual' : ''} />)}
    </span>
  );
}

function NotaErro({ e }) {
  const [txt, setTxt] = useState(e.nota || '');
  return (
    <textarea className="input erro-nota" rows={2} value={txt} placeholder="Por que errei? (ex.: esqueci de justificar a volta da equivalência)"
      onChange={(ev) => setTxt(ev.target.value)} onBlur={() => txt !== (e.nota || '') && anotarErro(e.id, txt)} />
  );
}

// Uma questão na revisão
function Revisar({ e, onFeito }) {
  const q = useMemo(() => (e.oficial ? null : questaoPorId(e.id)), [e.id]);
  const [res, setRes] = useState(null);
  const ultima = (e.tentativas || []).filter((t) => !t.ok).slice(-1)[0];
  return (
    <div>
      <div className="row small muted mb" style={{ gap: 8 }}>
        <span>Entrou no caderno em {new Date(e.add).toLocaleDateString('pt-BR')}</span>
        {ultima?.pontos !== undefined && <span>· da última vez: {fmt(ultima.pontos)} de {fmt(ultima.max)}</span>}
        <Caixas e={e} />
      </div>
      {e.oficial ? (
        <div className="card pad">
          <h3 style={{ marginTop: 0 }}>ENQ {e.oficial.ed}, questão {e.oficial.numero}</h3>
          <p className="small">Abra a prova, refaça a questão no papel sem olhar a solução e depois confira com a pauta oficial.</p>
          <div className="row" style={{ gap: 8 }}>
            {pdfDe(e.oficial.ed) && <a className="btn btn-sm" href={pdfDe(e.oficial.ed)} target="_blank" rel="noopener noreferrer">Abrir a prova (PDF)</a>}
            {corrDe(e.oficial.ed) && <a className="btn btn-sm" href={corrDe(e.oficial.ed)} target="_blank" rel="noopener noreferrer">Correção oficial (PDF)</a>}
          </div>
          {!res && (
            <div className="row mt" style={{ gap: 8 }}>
              <button className="btn btn-primary" onClick={() => { registrarResultado(e, true); setRes('ok'); }}>Refiz e acertei</button>
              <button className="btn" onClick={() => { registrarResultado(e, false); setRes('erro'); }}>Errei de novo</button>
            </div>
          )}
        </div>
      ) : q ? (
        <Question key={e.id} q={q} onResult={(r) => setRes(r.ok ? 'ok' : 'erro')} />
      ) : (
        <div className="card pad small">Esta questão não existe mais no banco. <button className="btn btn-sm" onClick={() => { removerErro(e.id); onFeito(); }}>Tirar do caderno</button></div>
      )}
      <div className="mt"><NotaErro e={e} /></div>
      <div className="row mt" style={{ gap: 10, alignItems: 'center' }}>
        {res === 'ok' && <span className="small" style={{ color: 'var(--ok)', fontWeight: 700 }}>Boa! Ela volta {quando(getState().erros?.[e.id]?.proxima) || 'só se você errar de novo'}{getState().erros?.[e.id]?.dominada ? ': dominada!' : '.'}</span>}
        {res === 'erro' && <span className="small" style={{ color: 'var(--bad)', fontWeight: 700 }}>Sem problema: ela volta amanhã. Anote acima o que faltou.</span>}
        <span className="spacer" />
        <button className={'btn ' + (res ? 'btn-primary' : '')} onClick={onFeito}>{res ? 'Próxima' : 'Pular'}</button>
      </div>
    </div>
  );
}

function AddOficial() {
  const [f, setF] = useState({ ed: ENQ_OFICIAIS[0]?.ed, numero: 1, pontos: 0, max: 1.25, disciplina: '', nota: '' });
  const [ok, setOk] = useState(false);
  const set = (k) => (ev) => { setOk(false); setF({ ...f, [k]: ev.target.value }); };
  const add = () => {
    registrarOficial({ ...f, numero: +f.numero, ...(CLAUDE ? { pontos: +String(f.pontos).replace(',', '.'), max: +String(f.max).replace(',', '.') } : { pontos: undefined, max: undefined }) });
    setOk(true); setF({ ...f, numero: +f.numero + 1, pontos: 0, nota: '' });
  };
  return (
    <div className="card pad">
      <h3 style={{ marginTop: 0 }}>Adicionar questão de prova oficial</h3>
      <p className="small muted">Errou uma questão fazendo um ENQ antigo em PDF? Coloque aqui para ela voltar na revisão.</p>
      <div className="row erro-add" style={{ gap: 10, alignItems: 'flex-end' }}>
        <label className="field">Edição<select className="input" value={f.ed} onChange={set('ed')}>{ENQ_OFICIAIS.map((p) => <option key={p.ed}>{p.ed}</option>)}</select></label>
        <label className="field">Questão<input className="input" type="number" min={1} max={40} value={f.numero} onChange={set('numero')} style={{ width: 80 }} /></label>
        {CLAUDE && <label className="field">Tirei<input className="input" inputMode="decimal" value={f.pontos} onChange={set('pontos')} style={{ width: 80 }} /></label>}
        {CLAUDE && <label className="field">Valia<input className="input" inputMode="decimal" value={f.max} onChange={set('max')} style={{ width: 80 }} /></label>}
        <label className="field">Disciplina<select className="input" value={f.disciplina} onChange={set('disciplina')}><option value="">—</option>{DISCIPLINAS.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}</select></label>
      </div>
      <label className="field mt">Por que errei (opcional)<input className="input" value={f.nota} onChange={set('nota')} placeholder="ex.: não provei a recíproca" /></label>
      <div className="row mt" style={{ gap: 10, alignItems: 'center' }}>
        <button className="btn btn-primary" onClick={add}>Adicionar ao caderno</button>
        {ok && <span className="small" style={{ color: 'var(--ok)', fontWeight: 700 }}>Adicionada. Ela volta para revisão amanhã.</span>}
      </div>
    </div>
  );
}

export default function Erros() {
  const st = useStore();
  const todos = Object.values(st.erros || {});
  const hoje = errosParaHoje(st).sort((a, b) => (a.proxima || 0) - (b.proxima || 0));
  const emRevisao = todos.filter((e) => !e.dominada);
  const dominadas = todos.filter((e) => e.dominada);
  const [fila, setFila] = useState(null); // ids em revisão agora
  const [i, setI] = useState(0);
  const [filtro, setFiltro] = useState('revisao');
  const [disc, setDisc] = useState('');

  const comecar = (ids) => { setFila(ids); setI(0); window.scrollTo(0, 0); };
  if (fila) {
    const e = st.erros?.[fila[i]];
    return (
      <div className="page fade-in">
        <div className="row between mb" style={{ alignItems: 'center' }}>
          <h1 style={{ margin: 0 }}><span className="hl">Revisão</span> <span className="muted small">{Math.min(i + 1, fila.length)} de {fila.length}</span></h1>
          <button className="btn" onClick={() => setFila(null)}>Sair da revisão</button>
        </div>
        <div className="progress mb"><i style={{ width: (100 * i) / fila.length + '%' }} /></div>
        {i < fila.length && e ? <Revisar key={fila[i]} e={e} onFeito={() => setI(i + 1)} /> : (
          <div className="card pad" style={{ textAlign: 'center' }}>
            <h2 style={{ marginTop: 0 }}>Revisão concluída</h2>
            <p className="muted">{errosParaHoje(getState()).length ? `Ainda há ${errosParaHoje(getState()).length} para hoje (as que você errou de novo voltam amanhã).` : 'Nada mais para revisar hoje.'}</p>
            <button className="btn btn-primary" onClick={() => setFila(null)}>Voltar ao caderno</button>
          </div>
        )}
      </div>
    );
  }

  const lista = (filtro === 'hoje' ? hoje : filtro === 'dominadas' ? dominadas : emRevisao)
    .filter((e) => !disc || e.disciplina === disc)
    .sort((a, b) => (filtro === 'dominadas' ? (b.add - a.add) : (a.proxima || 0) - (b.proxima || 0)));

  return (
    <div className="page fade-in">
      <div className="sheet-head">
        <h1><span className="hl">Caderno de erros</span></h1>
        <p>{CLAUDE ? 'Toda questão em que você perde ponto entra aqui sozinha: errou, ou deu a si mesmo menos de 60% da nota, ou o Euclides corrigiu e você tirou menos que isso.' : 'Toda questão que você erra entra aqui sozinha: as de múltipla escolha e numéricas pela resposta, e as discursivas quando você confere a solução e marca que errou.'} Ela volta para revisão <b>amanhã</b>; acertou, volta em <b>3 dias</b>, depois <b>7, 14 e 30</b>. Acertou na revisão dos 30 dias: está dominada. Errou de novo: recomeça.</p>
      </div>

      <div className="stats">
        <div className="stat"><b>{hoje.length}</b><span>para revisar hoje</span></div>
        <div className="stat"><b>{emRevisao.length}</b><span>em revisão</span></div>
        <div className="stat"><b>{dominadas.length}</b><span>dominadas</span></div>
      </div>

      <div className="card pad mt erro-cta">
        {hoje.length ? (
          <>
            <div><h2 style={{ margin: 0 }}>Hoje: {hoje.length} {hoje.length === 1 ? 'questão' : 'questões'} para revisar</h2>
              <p className="small muted" style={{ margin: '4px 0 0' }}>Resolva de novo no papel antes de olhar a solução.</p></div>
            <button className="btn btn-primary btn-lg" onClick={() => comecar(hoje.map((e) => e.id))}>Revisar agora</button>
          </>
        ) : (
          <div><h2 style={{ margin: 0 }}>{todos.length ? 'Nada para revisar hoje' : 'Seu caderno ainda está vazio'}</h2>
            <p className="small muted" style={{ margin: '4px 0 0' }}>{todos.length ? `A próxima revisão é ${quando(Math.min(...emRevisao.map((e) => e.proxima || Infinity)))}.` : 'Resolva questões nas trilhas, no gerador de listas ou numa prova cronometrada. As que você errar aparecem aqui.'}</p></div>
        )}
      </div>

      {todos.length > 0 && (
        <>
          <div className="row mt2 mb" style={{ gap: 10, alignItems: 'center' }}>
            <div className="seg">
              <button className={filtro === 'hoje' ? 'on' : ''} onClick={() => setFiltro('hoje')}>Hoje ({hoje.length})</button>
              <button className={filtro === 'revisao' ? 'on' : ''} onClick={() => setFiltro('revisao')}>Em revisão ({emRevisao.length})</button>
              <button className={filtro === 'dominadas' ? 'on' : ''} onClick={() => setFiltro('dominadas')}>Dominadas ({dominadas.length})</button>
            </div>
            <select className="input" style={{ width: 'auto' }} value={disc} onChange={(e) => setDisc(e.target.value)} aria-label="Filtrar por disciplina">
              <option value="">Todas as disciplinas</option>
              {DISCIPLINAS.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}
            </select>
          </div>
          {!lista.length && <p className="small muted">Nada aqui com esse filtro.</p>}
          <div className="erro-lista">
            {lista.map((e) => {
              const d = byId[e.disciplina];
              return (
                <div key={e.id} className="card erro-item">
                  <div className="row" style={{ gap: 6, alignItems: 'center' }}>
                    {d && <span className="tag" style={{ borderColor: d.cor, color: d.cor }}>{d.nome}</span>}
                    {e.moduloTitulo && <span className="tag">{e.moduloTitulo}</span>}
                    {e.oficial && <span className="tag">ENQ {e.oficial.ed} · Q{e.oficial.numero}</span>}
                    <span className="spacer" />
                    <Caixas e={e} />
                  </div>
                  {!e.oficial && <div className="erro-previa small"><Md inline>{e.previa}</Md></div>}
                  {e.nota && <div className="erro-nota-txt small">✎ {e.nota}</div>}
                  <div className="row small" style={{ gap: 10, alignItems: 'center' }}>
                    <span className="muted">{e.dominada ? 'dominada' : 'revisão ' + quando(e.proxima)} · errou {(e.tentativas || []).filter((t) => !t.ok).length}×</span>
                    <span className="spacer" />
                    <button className="btn btn-sm" onClick={() => comecar([e.id])}>Revisar</button>
                    <button className="btn btn-sm btn-ghost" onClick={() => { if (confirm('Tirar esta questão do caderno de erros?')) removerErro(e.id); }}>Tirar</button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="mt2"><AddOficial /></div>
    </div>
  );
}
