// Login e trilha de cada aluno salva na nuvem (Firebase Auth + Firestore).
// A configuração web do Firebase é pública por natureza; a proteção está nas regras do Firestore.
import { useEffect, useState } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  updateProfile, GoogleAuthProvider, signInWithPopup, signOut, sendPasswordResetEmail,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { setAccountState, onSave, readLocal, hasProgress, getState } from './store.js';

const app = initializeApp({
  apiKey: 'AIzaSyBXxT8xPuZ1bPsMGJ81mmHK2d33kYGM3u8',
  authDomain: 'profmat-enq-vf.firebaseapp.com',
  projectId: 'profmat-enq-vf',
  storageBucket: 'profmat-enq-vf.firebasestorage.app',
  messagingSenderId: '189950030953',
  appId: '1:189950030953:web:79531a2486cc68d3391ef8',
});
export const auth = getAuth(app);
auth.languageCode = 'pt';
const db = getFirestore(app);

let timer = null, stopHook = null, pushNow = null;
const perfilSubs = new Set();
function startSync(user) {
  stopHook?.();
  const ref = doc(db, 'usuarios', user.uid);
  const push = () => setDoc(ref, {
    nome: user.displayName || '', email: user.email || '',
    progresso: JSON.parse(JSON.stringify(getState())), atualizado: serverTimestamp(),
  }, { merge: true }).catch((e) => console.warn('Falha ao salvar na nuvem', e));
  stopHook = onSave(() => { clearTimeout(timer); timer = setTimeout(push, 1500); });
  pushNow = push;
  window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); push(); } });
  return push;
}

async function loadAccount(user) {
  const local = readLocal(user.uid);
  let remote = null;
  try { const snap = await getDoc(doc(db, 'usuarios', user.uid)); remote = snap.exists() ? snap.data().progresso : null; }
  catch (e) { console.warn('Sem acesso à nuvem, usando o aparelho', e); }
  // Primeira vez nesta conta: aproveita o progresso feito antes do login neste aparelho.
  const anon = readLocal(null);
  const data = remote || local || (anon && hasProgress(anon) ? anon : null);
  setAccountState(user.uid, data);
  const push = startSync(user);
  if (!remote) push();
}

// status: 'carregando' | 'fora' | 'dentro'
export function useAuth() {
  const [s, set] = useState({ status: 'carregando', user: null });
  useEffect(() => onAuthStateChanged(auth, async (user) => {
    if (!user) { stopHook?.(); set({ status: 'fora', user: null }); return; }
    set({ status: 'carregando', user });
    await loadAccount(user);
    set({ status: 'dentro', user });
  }), []);
  useEffect(() => { const f = () => set((x) => ({ ...x, v: (x.v || 0) + 1 })); perfilSubs.add(f); return () => perfilSubs.delete(f); }, []);
  return s;
}

const MSG = {
  'auth/invalid-email': 'Esse e-mail não parece válido.',
  'auth/missing-password': 'Digite a senha.',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/email-already-in-use': 'Já existe uma conta com esse e-mail. Use "Entrar".',
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/wrong-password': 'E-mail ou senha incorretos.',
  'auth/user-not-found': 'Não há conta com esse e-mail. Use "Criar conta".',
  'auth/too-many-requests': 'Muitas tentativas. Espere alguns minutos e tente de novo.',
  'auth/popup-closed-by-user': 'A janela do Google foi fechada antes de terminar.',
  'auth/popup-blocked': 'O navegador bloqueou a janela do Google. Permita pop-ups e tente de novo.',
  'auth/network-request-failed': 'Sem conexão com a internet.',
  'auth/operation-not-allowed': 'Esse tipo de login ainda não foi ativado no Firebase.',
  'auth/unauthorized-domain': 'Este endereço ainda não foi autorizado no Firebase.',
};
export const authErro = (e) => MSG[e?.code] || 'Não deu certo: ' + (e?.message || e);

export async function cadastrar(nome, email, senha) {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), senha);
  await updateProfile(user, { displayName: nome.trim() });
  perfilSubs.forEach((f) => f());
  pushNow?.();
}
export const entrar = (email, senha) => signInWithEmailAndPassword(auth, email.trim(), senha);
export const entrarGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());
export const recuperarSenha = (email) => sendPasswordResetEmail(auth, email.trim());
export const sair = () => signOut(auth);
