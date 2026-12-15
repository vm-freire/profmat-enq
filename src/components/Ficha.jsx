import React from 'react';
import { Md } from './Md.jsx';

// Resumo pronto de um módulo (definições, resultados, dicas, pegadinhas).
export default function Ficha({ mod, disc, numero, compact }) {
  const f = mod.ficha;
  if (!f) return null;
  return (
    <section className="ficha disc-scope" style={{ '--accent': disc.cor, '--accent-2': disc.cor2 }}>
      <div className="ficha-head">
        {numero !== undefined && <span className="eyebrow">{disc.codigo}.{numero}</span>}
        <h3>{mod.titulo}</h3>
      </div>
      <div className={compact ? 'ficha-cols' : ''}>
        {f.definicoes?.length > 0 && <>
          <div className="ficha-sec">Definições</div>
          {f.definicoes.map((x, i) => (
            <div key={i} className="ficha-item"><span className="fi-name"><Md inline>{x.nome}</Md>.</span> <Md inline>{x.md}</Md></div>
          ))}
        </>}
        {f.resultados?.length > 0 && <>
          <div className="ficha-sec">Resultados e propriedades</div>
          {f.resultados.map((x, i) => (
            <div key={i} className="ficha-item">
              <span className={'fi-tipo ' + x.tipo}>{x.tipo}</span>
              {x.nome && <span className="fi-name"><Md inline>{x.nome}</Md>. </span>}
              <Md inline>{x.md}</Md>
            </div>
          ))}
        </>}
        {f.dicas?.length > 0 && <>
          <div className="ficha-sec">Macetes para as questões</div>
          <ul className="ficha-list">{f.dicas.map((x, i) => <li key={i} className="ficha-item"><Md inline>{x}</Md></li>)}</ul>
        </>}
        {f.erros?.length > 0 && <>
          <div className="ficha-sec">Pegadinhas</div>
          <ul className="ficha-list ficha-erros">{f.erros.map((x, i) => <li key={i} className="ficha-item"><Md inline>{x}</Md></li>)}</ul>
        </>}
      </div>
    </section>
  );
}
