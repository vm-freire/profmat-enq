import m01 from './m01-inducao.js';
import m02 from './m02-divisibilidade.js';
import m03 from './m03-numeracao.js';
import m04 from './m04-mdc-mmc.js';
import m05 from './m05-diofantinas.js';
import m06 from './m06-primos.js';
import m07 from './m07-congruencias.js';
import m08 from './m08-fermat-euler.js';
import m09 from './m09-congruencias-lineares.js';
import m10 from './m10-aplicacoes.js';

export default {
  id: 'aritmetica', nome: 'Aritmética', codigo: 'MA14',
  descricao: 'Do princípio da indução às congruências: divisibilidade, MDC, equações diofantinas, primos, Fermat, Euler, Wilson e o Teorema Chinês dos Restos — do básico ao nível ENQ.',
  modulos: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10],
};
