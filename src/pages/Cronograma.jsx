// Cronograma de estudos: meta do dia (reconhecida sozinha), calendário clicável e ajustes a qualquer momento.
import React, { useMemo, useState } from 'react';
import { DISCIPLINAS } from '../content/index.js';
import { href } from '../lib/router.js';
import { useStore, setCron, getState, streak } from '../lib/store.js';
import { CLAUDE } from '../lib/features.js';
import { useCronograma, planejar, simular, configPadrao, feita, DIAS_SEMANA, dataBonita, durTxt, hojeIso, ehDiaDeEstudo, iso } from '../lib/cronograma.js';

const HORAS = [60, 90, 120, 180, 240];
const ICONE = { ler: '📖', questoes: '✍️', lista: '📝', prova: '⏱', erros: '🔁' };

function Viabilidade({ p }) {
  if (!p) return null;
  if (p.sobra.length) return <div className="cron-viab ruim">Não cabe tudo: ficam de fora cerca de <b>{durTxt(p.minutosSobra)}</b> de estudo. Aumente o tempo por dia, inclua mais dias ou estude menos disciplinas.</div>;
  if (!p.fimConteudo) return <div className="cron-viab ok">Todo o conteúdo escolhido já está feito. Os dias viram provas cronometradas e revisões.</div>;
  const folga = p.fimConteudo < p.inicioProvas;
  return <div className={'cron-viab ' + (folga ? 'ok' : 'meio')}>Cabe: o conteúdo termina em <b>{dataBonita(p.fimConteudo)}</b>{folga ? <>, e de <b>{dataBonita(p.inicioProvas, false)}</b> até a prova os dias são de provas cronometradas e revisão.</> : <>, já dentro das semanas reservadas para provas. Se puder, aumente um pouco o tempo por dia.</>}</div>;
}

// Formulário curto (4 perguntas). Na versão com o Euclides já vem preenchido.
function Configurar({ atual, onPronto, onCancelar }) {
  const [c, setC] = useState(() => atual || configPadrao(!!CLAUDE));
  const sim = useMemo(() => (c.discs.length && c.dias.length ? simular(c) : null), [JSON.stringify(c)]);
  const tog = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v].sort());
  const salvar = () => {
    const cur = getState().cronograma || {};
    setCron({ config: { ...c, criado: cur.config?.criado || Date.now(), versao: (cur.config?.versao || 0) + 1 } });
    onPronto();
  };
  return (
    <div className="card pad cron-form">
      <h2 style={{ marginTop: 0 }}>{atual ? 'Ajustar o cronograma' : CLAUDE ? 'Seu cronograma até o ENQ' : 'Monte seu cronograma'}</h2>
      <p className="small muted">{atual ? 'Pode mudar quando quiser: o plano é refeito a partir de hoje, sem perder nada do que você já estudou.' : 'Quatro perguntas e pronto. O site distribui o que falta estudar pelos dias e vai marcando sozinho o que você fizer.'}</p>

      <div className="cron-q">
        <div className="cron-qn">1</div>
        <div><b>De quando até quando?</b>
          <div className="row mt" style={{ gap: 12 }}>
            <label className="field">Começo<input className="input" type="date" value={c.inicio} onChange={(e) => setC({ ...c, inicio: e.target.value })} /></label>
            <label className="field">Dia da prova<input className="input" type="date" value={c.prova} onChange={(e) => setC({ ...c, prova: e.target.value })} /></label>
          </div>
          <div className="tiny muted mt">Confira a data oficial do ENQ no edital do PROFMAT.</div>
        </div>
      </div>

      <div className="cron-q">
        <div className="cron-qn">2</div>
        <div><b>Em quais dias você estuda?</b>
          <div className="row mt cron-chips">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => <button key={d} className={'chip' + (c.dias.includes(d) ? ' on' : '')} onClick={() => setC({ ...c, dias: tog(c.dias, d) })}>{DIAS_SEMANA[d]}</button>)}
          </div>
          <div className="tiny muted mt">Depois dá para tirar ou incluir dias soltos clicando no calendário (feriados, uma viagem…).</div>
        </div>
      </div>

      <div className="cron-q">
        <div className="cron-qn">3</div>
        <div><b>Quanto tempo por dia?</b>
          <div className="row mt cron-chips">
            {HORAS.map((m) => <button key={m} className={'chip' + (c.minutos === m ? ' on' : '')} onClick={() => setC({ ...c, minutos: m })}>{durTxt(m)}</button>)}
            <label className="small row" style={{ gap: 6, alignItems: 'center' }}>outro: <input className="input" type="number" min={30} step={15} value={c.minutos} onChange={(e) => setC({ ...c, minutos: Math.max(30, +e.target.value || 30) })} style={{ width: 80 }} /> min</label>
          </div>
        </div>
      </div>

      <div className="cron-q">
        <div className="cron-qn">4</div>
        <div><b>O que estudar?</b>
          <div className="row mt cron-chips">
            {DISCIPLINAS.map((d) => <button key={d.id} className={'chip' + (c.discs.includes(d.id) ? ' on' : '')} onClick={() => setC({ ...c, discs: tog(c.discs, d.id) })}><span style={{ color: d.cor }}>{d.icone}</span> {d.nome}</button>)}
          </div>
          <label className="small row mt" style={{ gap: 8, alignItems: 'center' }}>Reservar as últimas
            <select className="input" style={{ width: 'auto' }} value={c.semanasProvas} onChange={(e) => setC({ ...c, semanasProvas: +e.target.value })}>{[0, 1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}</select>
            semanas só para provas cronometradas e revisão</label>
        </div>
      </div>

      {sim ? <Viabilidade p={sim} /> : <div className="cron-viab ruim">Escolha pelo menos um dia e uma disciplina.</div>}
      <div className="row mt" style={{ gap: 10 }}>
        <button className="btn btn-primary btn-lg" disabled={!sim || c.prova <= c.inicio} onClick={salvar}>{atual ? 'Salvar e refazer o plano' : 'Montar meu cronograma'}</button>
        {onCancelar && <button className="btn" onClick={onCancelar}>Cancelar</button>}
      </div>
    </div>
  );
}

function Tarefa({ t, ok, hoje }) {
  return (
    <a className={'cron-tarefa' + (ok ? ' ok' : '')} href={href(t.href)}>
      <span className="cron-check" aria-label={ok ? 'feita' : 'a fazer'}>{ok ? '✓' : ''}</span>
      <span className="cron-ico" aria-hidden="true">{ICONE[t.tipo]}</span>
      <span className="cron-txt"><b>{t.titulo}</b><span>{t.sub} · ~{durTxt(t.min)}</span></span>
      {hoje && !ok && <span className="cron-ir">Ir →</span>}
    </a>
  );
}

// A meta de hoje (também aparece no início)
export function MetaDeHoje({ compacto = false }) {
  const c = useCronograma();
  if (!c.ativo) return compacto ? (
    <a className="card pad cron-mini vazio" href={href('cronograma')}><b>Monte seu cronograma de estudos</b><span className="small muted">Quatro perguntas e o site diz o que estudar a cada dia até a prova.</span></a>
  ) : null;
  const total = c.status.length, nOk = total - c.faltam.length;
  if (!total) {
    return (
      <div className={'card pad cron-hoje ' + (compacto ? 'cron-mini' : '')}>
        <div className="eyebrow">hoje · {dataBonita(hojeIso())}</div>
        <h2 style={{ margin: '4px 0' }}>{c.hoje.estudo === false ? 'Hoje é folga' : 'Nada marcado para hoje'}</h2>
        <p className="small muted" style={{ margin: 0 }}>Descanse. Se quiser adiantar, {compacto ? <a href={href('cronograma')}>abra o cronograma</a> : 'use o botão abaixo'}.</p>
        {!compacto && <button className="btn mt" onClick={() => setCron((cr) => ({ config: { ...cr.config, extras: [...(cr.config.extras || []), hojeIso()], folgas: (cr.config.folgas || []).filter((d) => d !== hojeIso()), versao: cr.config.versao + 1 } }))}>Estudar hoje mesmo assim</button>}
      </div>
    );
  }
  return (
    <div className={'card pad cron-hoje ' + (compacto ? 'cron-mini' : '') + (c.meta ? ' batida' : '')}>
      <div className="row between" style={{ alignItems: 'baseline', gap: 10 }}>
        <div className="eyebrow">meta de hoje · {dataBonita(hojeIso())}</div>
        {compacto && <a className="small" href={href('cronograma')}>ver cronograma</a>}
      </div>
      <h2 style={{ margin: '4px 0 2px' }}>{c.meta ? 'Meta de hoje batida!' : `Faltam ${c.faltam.length} de ${total} ${total === 1 ? 'atividade' : 'atividades'}`}</h2>
      <p className="small muted" style={{ margin: 0 }}>{c.meta ? 'Tudo o que estava marcado para hoje está feito. O que você estudar a mais adianta os próximos dias.' : `Cerca de ${durTxt(c.faltaMin)} para fechar o dia. Clique numa atividade para ir direto a ela.`}</p>
      <div className="progress mt"><i style={{ width: (100 * nOk) / total + '%' }} /></div>
      <div className="cron-lista mt">{c.status.map((t) => <Tarefa key={t.id} t={t} ok={t.ok} hoje />)}</div>
    </div>
  );
}

function Calendario({ p }) {
  const [tudo, setTudo] = useState(false);
  const st = getState();
  const dias = tudo ? p.dias : p.dias.slice(0, 15);
  const alternar = (d) => setCron((cr) => {
    const cfg = cr.config; const estuda = ehDiaDeEstudo(cfg, d.data);
    const semanal = cfg.dias.includes(new Date(d.data + 'T12:00').getDay());
    let folgas = (cfg.folgas || []).filter((x) => x !== d.data), extras = (cfg.extras || []).filter((x) => x !== d.data);
    if (estuda) { if (semanal && d.data >= cfg.inicio && !(cfg.extras || []).includes(d.data)) folgas = [...folgas, d.data]; } else if (!semanal || d.data < cfg.inicio || (cfg.folgas || []).includes(d.data) === false) extras = [...extras, d.data];
    return { config: { ...cfg, folgas, extras, versao: cfg.versao + 1 } };
  });
  let semana = null;
  return (
    <div className="card pad mt">
      <div className="row between" style={{ alignItems: 'baseline' }}>
        <h3 style={{ margin: 0 }}>Próximos dias</h3>
        <span className="tiny muted">Clique na data para virar folga (ou dia de estudo).</span>
      </div>
      <div className="cron-cal mt">
        {dias.map((d) => {
          const dt = new Date(d.data + 'T12:00');
          const seg = new Date(dt); seg.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
          const nova = iso(seg) !== semana; semana = iso(seg);
          const min = d.tarefas.reduce((a, t) => a + t.min, 0);
          return (
            <React.Fragment key={d.data}>
              {nova && <div className="cron-semana">semana de {seg.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</div>}
              <div className={'cron-dia' + (d.hoje ? ' hoje' : '') + (d.estudo ? '' : ' folga')}>
                <button className="cron-data" onClick={() => !d.hoje && alternar(d)} disabled={d.hoje} title={d.hoje ? 'Hoje' : d.estudo ? 'Transformar em folga' : 'Transformar em dia de estudo'}>
                  <b>{d.hoje ? 'Hoje' : dataBonita(d.data)}</b>
                  <span>{d.estudo ? durTxt(min) : 'folga'}</span>
                </button>
                <div className="cron-dia-tarefas">
                  {d.estudo ? d.tarefas.map((t) => <Tarefa key={t.id} t={t} ok={feita(t, st)} hoje={d.hoje} />) : <span className="small muted">{d.data < p.cfg.inicio ? 'Antes do começo do cronograma.' : 'Descanso' + ((p.cfg.folgas || []).includes(d.data) ? ' (você marcou).' : '.')}</span>}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {p.dias.length > 15 && <button className="btn mt" onClick={() => setTudo(!tudo)}>{tudo ? 'Mostrar só os próximos dias' : `Ver o plano completo até a prova (${p.dias.length} dias)`}</button>}
    </div>
  );
}

export default function Cronograma() {
  const st = useStore();
  const [editando, setEditando] = useState(false);
  const cfg = st.cronograma?.config;
  const p = cfg ? planejar(st) : null;

  if (!cfg || editando) {
    return (
      <div className="page fade-in">
        <div className="sheet-head"><h1><span className="hl">Cronograma</span></h1>
          <p>O que estudar a cada dia até a prova. O site reconhece sozinho o que você leu, resolveu e corrigiu, avisa quanto falta para a meta do dia e refaz o plano se você adiantar ou atrasar.</p></div>
        <Configurar atual={editando ? cfg : null} onPronto={() => setEditando(false)} onCancelar={editando ? () => setEditando(false) : null} />
      </div>
    );
  }
  const pct = p.totalConteudo ? Math.round((100 * p.feitasConteudo) / p.totalConteudo) : 0;
  return (
    <div className="page fade-in">
      <div className="sheet-head">
        <h1><span className="hl">Cronograma</span></h1>
        <p>{cfg.dias.map((d) => DIAS_SEMANA[d]).join(', ')} · {durTxt(cfg.minutos)} por dia · até {dataBonita(cfg.prova, false)}. <button className="linkbtn" onClick={() => setEditando(true)}>Ajustar</button></p>
      </div>
      <div className="stats" style={{ marginTop: 0 }}>
        <div className="stat"><b>{p.diasAteProva}</b><span>dias até a prova</span></div>
        <div className="stat"><b>{pct}%</b><span>do conteúdo feito ({p.feitasConteudo} de {p.totalConteudo} atividades)</span></div>
        <div className="stat"><b>{streak()}</b><span>dias seguidos estudando</span></div>
        <div className="stat"><b>{p.fimConteudo ? dataBonita(p.fimConteudo, false) : p.sobra.length ? '—' : 'feito'}</b><span>{p.sobra.length ? 'não cabe no ritmo atual' : 'previsão de terminar o conteúdo'}</span></div>
      </div>
      <Viabilidade p={p} />
      <div className="mt"><MetaDeHoje /></div>
      <Calendario p={p} />
    </div>
  );
}
