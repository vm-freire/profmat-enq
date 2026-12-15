// Tela de entrada: cada aluno com a sua trilha.
import React, { useState } from 'react';
import { cadastrar, entrar, entrarGoogle, recuperarSenha, authErro } from '../lib/firebase.js';

function Olho({ aberto }) {
  return aberto
    ? <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>
    : <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 3l18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>;
}

export default function Login() {
  const [modo, setModo] = useState('entrar'); // entrar | criar
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [ver, setVer] = useState(false);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [busy, setBusy] = useState(false);

  async function run(fn) {
    setErro(''); setAviso(''); setBusy(true);
    try { await fn(); } catch (e) { setErro(authErro(e)); } finally { setBusy(false); }
  }
  function enviar(e) {
    e.preventDefault();
    if (modo === 'criar' && !nome.trim()) { setErro('Digite seu nome.'); return; }
    run(() => (modo === 'criar' ? cadastrar(nome, email, senha) : entrar(email, senha)));
  }
  function esqueci() {
    if (!email.trim()) { setErro('Digite seu e-mail acima e toque de novo em "Esqueci a senha".'); return; }
    run(async () => { await recuperarSenha(email); setAviso('Enviamos um link para ' + email.trim() + '. Confira também o spam.'); });
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="sheet-head login-head">
          <div className="eyebrow">PROFMAT · ENQ</div>
          <h1><span className="hl">ProfMat ENQ</span></h1>
          <p className="muted">Caderno de estudos. Entre para guardar a sua trilha: o que você leu, as questões que fez e o seu progresso ficam salvos na sua conta, em qualquer aparelho.</p>
        </div>

        <div className="seg login-seg" role="tablist">
          <button role="tab" aria-selected={modo === 'entrar'} className={modo === 'entrar' ? 'on' : ''} onClick={() => { setModo('entrar'); setErro(''); }}>Entrar</button>
          <button role="tab" aria-selected={modo === 'criar'} className={modo === 'criar' ? 'on' : ''} onClick={() => { setModo('criar'); setErro(''); }}>Criar conta</button>
        </div>

        <form onSubmit={enviar} className="login-form">
          {modo === 'criar' && (
            <label className="field">Nome
              <input className="input" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como você quer ser chamado" />
            </label>
          )}
          <label className="field">E-mail
            <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com" />
          </label>
          <label className="field">Senha
            <span className="pw">
              <input className="input" type={ver ? 'text' : 'password'} autoComplete={modo === 'criar' ? 'new-password' : 'current-password'}
                value={senha} onChange={(e) => setSenha(e.target.value)} placeholder={modo === 'criar' ? 'Pelo menos 6 caracteres' : ''} />
              <button type="button" className="pw-eye" onClick={() => setVer(!ver)} aria-label={ver ? 'Esconder senha' : 'Mostrar senha'} title={ver ? 'Esconder senha' : 'Mostrar senha'}><Olho aberto={ver} /></button>
            </span>
          </label>
          {erro && <div className="login-msg erro" role="alert">{erro}</div>}
          {aviso && <div className="login-msg ok">{aviso}</div>}
          <button className="btn btn-dark btn-lg login-main" disabled={busy}>{busy ? 'Aguarde…' : modo === 'criar' ? 'Criar conta' : 'Entrar'}</button>
          {modo === 'entrar' && <button type="button" className="login-link" onClick={esqueci}>Esqueci a senha</button>}
        </form>

        <div className="login-ou"><span>ou</span></div>
        <button className="btn btn-lg login-google" disabled={busy} onClick={() => run(entrarGoogle)}>
          <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.9 6.2C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.6 28.6A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.6l-7.9-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.7 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>
          Continuar com o Google
        </button>
        <p className="tiny muted login-foot">© {new Date().getFullYear()} Vitor Malicki Freire · material independente, sem vínculo com a SBM ou o PROFMAT.</p>
      </div>
    </div>
  );
}
