// Geradores paramétricos de Matemática Discreta.
// Cada módulo define seus geradores (export const geradores) no próprio arquivo mNN-*.js;
// aqui eles são reunidos num único objeto, como a plataforma espera.
import { geradores as g01 } from './m01-inducao.js';
import { geradores as g02 } from './m02-progressoes-aritmeticas.js';
import { geradores as g03 } from './m03-progressoes-geometricas.js';
import { geradores as g04 } from './m04-matematica-financeira.js';
import { geradores as g05 } from './m05-recorrencias-1a-ordem.js';
import { geradores as g06 } from './m06-recorrencias-2a-ordem.js';
import { geradores as g07 } from './m07-principios-contagem.js';
import { geradores as g08 } from './m08-permutacoes-combinacoes.js';
import { geradores as g09 } from './m09-binomio-pascal.js';
import { geradores as g10 } from './m10-inclusao-exclusao-pombos.js';
import { geradores as g11 } from './m11-probabilidade.js';

export default { ...g01, ...g02, ...g03, ...g04, ...g05, ...g06, ...g07, ...g08, ...g09, ...g10, ...g11 };
