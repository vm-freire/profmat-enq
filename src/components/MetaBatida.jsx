// Quando a meta do dia é batida, o Euclides aparece na tela para dar os parabéns (uma vez por dia).
import React, { useEffect, useMemo } from 'react';
import { useCronograma, hojeIso, durTxt } from '../lib/cronograma.js';
import { setCron, streak } from '../lib/store.js';
import BustoEuclides from './BustoEuclides.jsx';

const FALAS = [
  'Meta de hoje cumprida! Eu disse ao rei Ptolomeu que não existe estrada real para a geometria. Mas você está mostrando que existe a estrada da constância.',
  'Como queríamos demonstrar: hoje você fez tudo o que tinha planejado. Amanhã tem mais um passo da demonstração.',
  'Parabéns! Nos Elementos, cada teorema se apoia nos anteriores. Cada dia de estudo como o de hoje sustenta o próximo.',
  'Meta batida! A constância é o primeiro postulado de quem passa no ENQ. Agora descanse, que mente cansada também erra conta.',
  'Excelente! Um ponto não tem partes, mas um dia bem estudado tem muitas, e você completou todas.',
  'Mais um dia somado à sua demonstração. Do jeito que vai, a banca vai ter pouca coisa para descontar.',
];

export default function MetaBatida() {
  const c = useCronograma();
  const fala = useMemo(() => FALAS[Math.floor(Math.random() * FALAS.length)], [c.meta]);
  const mostrar = c.ativo && c.meta && !c.comemorado;
  const fechar = () => setCron({ comemorado: hojeIso() });
  useEffect(() => {
    if (!mostrar) return;
    const f = (e) => e.key === 'Escape' && fechar();
    addEventListener('keydown', f); return () => removeEventListener('keydown', f);
  }, [mostrar]);
  if (!mostrar) return null;
  const min = c.status.reduce((a, t) => a + t.min, 0);
  const s = streak();
  return (
    <div className="meta-fundo no-print" role="dialog" aria-modal="true" aria-labelledby="meta-titulo" onClick={fechar}>
      <div className="meta-card" onClick={(e) => e.stopPropagation()}>
        <div className="meta-busto"><BustoEuclides size={150} title="Euclides" /></div>
        <div className="meta-balao">
          <div className="eyebrow" style={{ color: 'var(--pen)' }}>Euclides diz</div>
          <h2 id="meta-titulo">Parabéns, você bateu a meta de hoje!</h2>
          <p>{fala}</p>
          <div className="meta-num">
            <span><b>{c.status.length}</b> {c.status.length === 1 ? 'atividade' : 'atividades'}</span>
            <span><b>~{durTxt(min)}</b> de estudo</span>
            {s > 1 && <span><b>{s}</b> dias seguidos</span>}
          </div>
          <button className="btn btn-primary btn-lg" onClick={fechar} autoFocus>Valeu, Euclides!</button>
        </div>
      </div>
    </div>
  );
}
