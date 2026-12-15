import React, { useEffect, useState } from 'react';
import { useRoute, href } from './lib/router.js';
import { DISCIPLINAS } from './content/index.js';
import { CLAUDE } from './lib/features.js';
import Home from './pages/Home.jsx';
import Trilha from './pages/Trilha.jsx';
import Modulo from './pages/Modulo.jsx';
import Listas from './pages/Listas.jsx';
import Enq from './pages/Enq.jsx';
import Cola from './pages/Cola.jsx';
import Progresso from './pages/Progresso.jsx';
import Erros from './pages/Erros.jsx';
import Cronograma from './pages/Cronograma.jsx';
import MetaBatida from './components/MetaBatida.jsx';
import { useCronograma } from './lib/cronograma.js';
import { useStore, errosParaHoje } from './lib/store.js';
import Login from './pages/Login.jsx';
import { useAuth, sair } from './lib/firebase.js';

// Só o modo papel (claro).
function useTheme() {
  useEffect(() => { document.documentElement.dataset.theme = 'light'; try { localStorage.removeItem('pm-theme'); } catch {} }, []);
}

export default function App() {
  const conta = useAuth();
  useTheme();
  if (conta.status === 'carregando') return <div className="login-loading">abrindo o caderno…</div>;
  if (conta.status === 'fora') return <Login />;
  return <Shell user={conta.user} />;
}

function Shell({ user }) {
  const r = useRoute();
  const st = useStore();
  const nErros = errosParaHoje(st).length;
  const cron = useCronograma();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [r.join('/')]);
  const page = r[0] || '';
  const on = (p) => (page === p ? ' on' : '');

  let view;
  if (page === 'trilha' && r[1]) view = <Trilha discId={r[1]} />;
  else if (page === 'modulo' && r[2]) view = <Modulo discId={r[1]} modId={r[2]} tab={r[3]} />;
  else if (page === 'listas') view = <Listas />;
  else if (page === 'enq') view = <Enq tab={r[1]} />;
  else if (page === 'cola') view = <Cola discId={r[1]} />;
  else if (page === 'progresso') view = <Progresso />;
  else if (page === 'erros') view = <Erros />;
  else if (page === 'cronograma') view = <Cronograma />;
  else if (page === 'claude' && CLAUDE) view = <CLAUDE.ClaudePage />;
  else view = <Home />;

  return (
    <div className="app">
      <div className="mobile-top">
        <button className="icon-btn" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <b>ProfMat ENQ</b>
      </div>
      <aside className={'side' + (open ? ' open' : '')}>
        <a className="logo" href={href('')}>
          <b>ProfMat ENQ</b><span>caderno de estudos</span>
        </a>
        <a className={'nav-link' + on('')} href={href('')}>Início</a>
        <a className={'nav-link' + on('cronograma')} href={href('cronograma')}>Cronograma{cron.ativo && cron.faltam.length ? <span className="nav-badge cinza" title="Atividades que faltam hoje">{cron.faltam.length}</span> : cron.ativo && cron.meta ? <span className="nav-badge ok" title="Meta de hoje batida">✓</span> : null}</a>
        <div className="nav-sec">Trilhas</div>
        {DISCIPLINAS.map((d) => (
          <a key={d.id} className={'nav-link' + ((page === 'trilha' || page === 'modulo') && r[1] === d.id ? ' on' : '')} href={href('trilha/' + d.id)}>
            <span className="ico" style={{ color: d.cor }}>{d.icone}</span>{d.nome}
          </a>
        ))}
        <div className="nav-sec">Praticar</div>
        <a className={'nav-link' + on('listas')} href={href('listas')}>Gerador de listas</a>
        <a className={'nav-link' + on('enq')} href={href('enq')}>ENQs anteriores</a>
        <a className={'nav-link' + on('erros')} href={href('erros')}>Caderno de erros{nErros ? <span className="nav-badge" title="Questões para revisar hoje">{nErros}</span> : null}</a>
        <a className={'nav-link' + on('cola')} href={href('cola')}>Cola Legal</a>
        <a className={'nav-link' + on('progresso')} href={href('progresso')}>Meu progresso</a>
        {CLAUDE && <>
          <div className="nav-sec">Tutor do ENQ</div>
          <a className={'nav-link' + on('claude')} href={href('claude')}>Euclides</a>
        </>}
        <div className="side-foot">
          <div className="side-user"><b>{user.displayName || 'Aluno'}</b>{user.email}</div>
          <button className="btn btn-sm" onClick={sair}>Sair</button>
        </div>
      </aside>
      <MetaBatida />
      <main className="main">
        {view}
        <footer className="site-foot no-print">
          <p><b>© {new Date().getFullYear()} Vitor Malicki Freire.</b> Feito por Vitor Malicki Freire. Todos os direitos reservados.</p>
          <p>Material de estudo independente para o Exame Nacional de Qualificação do PROFMAT. Não é um site oficial e não tem vínculo com a SBM nem com o PROFMAT. As questões são inéditas, escritas no estilo do ENQ, e não são cópias de provas oficiais. Achou um erro? Avise o autor.</p>
        </footer>
      </main>
    </div>
  );
}
