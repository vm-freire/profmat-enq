import aritmetica from './aritmetica/index.js';
import discreta from './discreta/index.js';
import geometria from './geometria/index.js';
import funcoes from './funcoes/index.js';
import genAr from './aritmetica/geradores.js';
import genMd from './discreta/geradores.js';
import genGe from './geometria/geradores.js';
import genFn from './funcoes/geradores.js';
import enqAr from './aritmetica/enq.js';
import enqMd from './discreta/enq.js';
import enqGe from './geometria/enq.js';
import enqFn from './funcoes/enq.js';

export const DISCIPLINAS = [
  { ...aritmetica, cor: '#b07a00', cor2: '#f5c518', icone: '÷', geradores: genAr, enq: enqAr },
  { ...discreta, cor: '#1d6fa5', cor2: '#7cc4ee', icone: '∑', geradores: genMd, enq: enqMd },
  { ...geometria, cor: '#2b7a4b', cor2: '#86d6a3', icone: '△', geradores: genGe, enq: enqGe },
  { ...funcoes, cor: '#b8325e', cor2: '#f79ab8', icone: 'ƒ', geradores: genFn, enq: enqFn },
];
export const byId = Object.fromEntries(DISCIPLINAS.map((d) => [d.id, d]));
