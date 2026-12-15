import React, { useState, Component } from 'react';
import { Md } from './Md.jsx';
import { LETRAS } from '../lib/bank.js';
import W_ar from '../widgets/aritmetica.jsx';
import W_md from '../widgets/discreta.jsx';
import W_ge from '../widgets/geometria.jsx';
import W_fn from '../widgets/funcoes.jsx';

const WIDGETS = { aritmetica: W_ar, discreta: W_md, geometria: W_ge, funcoes: W_fn };

class Boundary extends Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) return <div className="box box-atencao small">Este elemento interativo não carregou. Recarregue a página.</div>;
    return this.props.children;
  }
}

function Reveal({ label, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="reveal">
      <button className="reveal-btn" onClick={() => setOpen(!open)}>{open ? 'Ocultar' : label}</button>
      {open && <div className="reveal-body">{children}</div>}
    </div>
  );
}

export function Quiz({ s, answered, onAnswer }) {
  const [sel, setSel] = useState(answered ? answered.sel : null);
  const done = sel !== null;
  const right = sel === s.correta;
  return (
    <div className="quiz">
      <div className="quiz-label">Confere aí:</div>
      <Md>{s.pergunta}</Md>
      <div className="opts">
        {s.opcoes.map((o, i) => {
          let cls = 'opt';
          if (done) { if (i === s.correta) cls += ' right'; else if (i === sel) cls += ' wrong'; }
          return (
            <button key={i} className={cls} disabled={done} onClick={() => { setSel(i); onAnswer && onAnswer({ sel: i, ok: i === s.correta }); }}>
              <span className="letter">{LETRAS[i]}</span><Md inline>{o}</Md>
            </button>
          );
        })}
      </div>
      {done && (
        <div className={'feedback ' + (right ? 'ok' : 'bad')}>
          <div className="feedback-title">{right ? 'Isso mesmo.' : 'Não é essa. Veja por quê:'}</div>
          {s.explicacao && <Md>{s.explicacao}</Md>}
        </div>
      )}
    </div>
  );
}

const LABEL = { definicao: 'Definição', teorema: 'Teorema', exemplo: 'Exemplo', dica: 'Dica', atencao: 'Cuidado' };

export function Section({ s, disc, quizState, onQuiz }) {
  switch (s.tipo) {
    case 'texto':
      return <div className="sec">{s.titulo && <h2 className="sec-title"><span><Md inline>{s.titulo}</Md></span></h2>}<Md>{s.md}</Md></div>;
    case 'definicao': case 'teorema': case 'exemplo': case 'dica': case 'atencao':
      return (
        <div className={'sec box box-' + s.tipo}>
          <div className="box-label">{LABEL[s.tipo]}{s.titulo && <b> (<Md inline>{s.titulo}</Md>)</b>}</div>
          <Md>{s.md}</Md>
          {s.prova && <Reveal label="Ver demonstração"><Md>{s.prova}</Md></Reveal>}
          {s.solucao && <Reveal label="Ver solução passo a passo"><Md>{s.solucao}</Md></Reveal>}
        </div>
      );
    case 'figura':
      return (
        <figure className="sec figure">
          <div dangerouslySetInnerHTML={{ __html: s.svg }} />
          {s.legenda && <figcaption><Md inline>{s.legenda}</Md></figcaption>}
        </figure>
      );
    case 'widget': {
      const C = WIDGETS[disc]?.[s.widget];
      if (!C) return null;
      return <div className="sec"><Boundary><C {...(s.props || {})} /></Boundary></div>;
    }
    case 'quiz':
      return <div className="sec"><Quiz s={s} answered={quizState} onAnswer={onQuiz} /></div>;
    default:
      return null;
  }
}
