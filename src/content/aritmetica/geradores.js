// Geradores paramétricos de questões — Aritmética (MA14).
// Cada gerador calcula a resposta em código (nada de resposta "chutada").
import { gcd, lcm, mod, isPrime, factorize, divisors, numDivisors, sumDivisors, phi, modpow, egcd, modinv, toBase, digitSum } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- helpers locais ----------
const $ = (s) => '$' + s + '$';
const ftex = (n) => factorize(n).map(([p, e]) => (e > 1 ? p + '^{' + e + '}' : '' + p)).join(' \\cdot ');
const near = (rng, x, s = 5, min = -Infinity) => () => Math.max(min, x + rng.intExcept(-s, s, [0]));
const big = (n) => BigInt(n);
function eqTex(a, b, c, x = 'x', y = 'y') {
  return a + x + (b < 0 ? ' - ' + -b : ' + ' + b) + y + ' = ' + c;
}
function firstSolution(a, b, c) { // a,b>0, gcd | c
  const [g, x0, y0] = egcd(a, b);
  const k = c / g;
  return { g, x: x0 * k, y: y0 * k };
}

export default {
  // =====================================================================
  // 1. INDUÇÃO
  // =====================================================================
  'ar-gen-soma-n': {
    modulo: 'inducao', titulo: 'Soma de Gauss 1 + 2 + … + n', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(1, 30), n = rng.int(a + 20, 250);
      const S = (n * (n + 1)) / 2 - ((a - 1) * a) / 2;
      const enunciado = a === 1
        ? 'Calcule a soma ' + $('1 + 2 + 3 + \\cdots + ' + n) + '.'
        : 'Calcule a soma dos inteiros consecutivos ' + $(a + ' + ' + (a + 1) + ' + \\cdots + ' + n) + '.';
      const solucao = 'Pela fórmula provada por indução, ' + $('1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}') + '. ' +
        (a === 1
          ? 'Com ' + $('n = ' + n) + ': ' + $('\\frac{' + n + '\\cdot ' + (n + 1) + '}{2} = ' + S) + '.'
          : 'Subtraímos a soma até ' + (a - 1) + ': ' + $('\\frac{' + n + '\\cdot ' + (n + 1) + '}{2} - \\frac{' + (a - 1) + '\\cdot ' + a + '}{2} = ' + (n * (n + 1)) / 2 + ' - ' + ((a - 1) * a) / 2 + ' = ' + S) + '.');
      return { tipo: 'num', enunciado, resposta: S, solucao };
    },
  },
  'ar-gen-somas-classicas': {
    modulo: 'inducao', titulo: 'Somas clássicas (ímpares, quadrados, cubos)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(5, 30);
      const tipo = rng.pick(['impares', 'quadrados', 'cubos']);
      const imp = n * n, quad = (n * (n + 1) * (2 * n + 1)) / 6, cub = ((n * (n + 1)) / 2) ** 2, gauss = (n * (n + 1)) / 2;
      let enun, corr, form;
      if (tipo === 'impares') { enun = '1 + 3 + 5 + \\cdots + ' + (2 * n - 1); corr = imp; form = 'n^2'; }
      else if (tipo === 'quadrados') { enun = '1^2 + 2^2 + \\cdots + ' + n + '^2'; corr = quad; form = '\\frac{n(n+1)(2n+1)}{6}'; }
      else { enun = '1^3 + 2^3 + \\cdots + ' + n + '^3'; corr = cub; form = '\\left(\\frac{n(n+1)}{2}\\right)^2'; }
      const { opcoes, correta } = mcOptions(rng, corr, [imp, quad, cub, gauss, (n + 1) * (n + 1), corr + n], { fill: near(rng, corr, 20, 1) });
      return {
        tipo: 'mc', enunciado: 'O valor de ' + $(enun) + ' é:', opcoes, correta,
        solucao: 'A soma tem ' + $('n = ' + n) + ' parcelas. A fórmula (demonstrável por indução) é ' + $(form) + '. Substituindo ' + $('n = ' + n) + ', obtemos ' + $(String(corr)) + '.',
      };
    },
  },
  'ar-gen-soma-pg': {
    modulo: 'inducao', titulo: 'Soma de potências de mesma base', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const r = rng.int(2, 5), n = rng.int(4, r === 2 ? 20 : 9);
      const S = (r ** (n + 1) - 1) / (r - 1);
      return {
        tipo: 'num',
        enunciado: 'Calcule ' + $('1 + ' + r + ' + ' + r + '^2 + \\cdots + ' + r + '^{' + n + '}') + '.',
        resposta: S,
        solucao: 'Por indução prova-se que ' + $('1 + r + \\cdots + r^n = \\frac{r^{n+1} - 1}{r - 1}') + ' para ' + $('r \\neq 1') +
          ' (passo: somar ' + $('r^{n+1}') + ' a ambos os lados). Aqui ' + $('r = ' + r) + ', ' + $('n = ' + n) + ': ' +
          $('\\frac{' + r + '^{' + (n + 1) + '} - 1}{' + (r - 1) + '} = \\frac{' + (r ** (n + 1) - 1) + '}{' + (r - 1) + '} = ' + S) + '.',
      };
    },
  },
  'ar-gen-passo-indutivo': {
    modulo: 'inducao', titulo: 'O que somar no passo indutivo', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const F = [
        { lhs: '1 + 2 + \\cdots + n', rhs: '\\frac{n(n+1)}{2}', t: 'k+1', w: ['k', '(k+1)^2', '2k+1', 'k+2'] },
        { lhs: '1 + 3 + \\cdots + (2n-1)', rhs: 'n^2', t: '2k+1', w: ['2k-1', '2k+3', 'k+1', '(k+1)^2'] },
        { lhs: '1^2 + 2^2 + \\cdots + n^2', rhs: '\\frac{n(n+1)(2n+1)}{6}', t: '(k+1)^2', w: ['k^2', 'k+1', '(2k+1)^2', '2k+1'] },
        { lhs: '1^3 + 2^3 + \\cdots + n^3', rhs: '\\left(\\frac{n(n+1)}{2}\\right)^2', t: '(k+1)^3', w: ['k^3', '(k+1)^2', '3k+1', '(2k+1)^3'] },
        { lhs: '1 + 2 + 4 + \\cdots + 2^{n-1}', rhs: '2^n - 1', t: '2^k', w: ['2^{k+1}', '2^{k-1}', '2k', 'k+1'] },
        { lhs: '2 + 4 + 6 + \\cdots + 2n', rhs: 'n(n+1)', t: '2k+2', w: ['2k', 'k+1', '2k+1', '(k+1)^2'] },
        { lhs: '1\\cdot 2 + 2\\cdot 3 + \\cdots + n(n+1)', rhs: '\\frac{n(n+1)(n+2)}{3}', t: '(k+1)(k+2)', w: ['k(k+1)', '(k+2)(k+3)', 'k+1', '(k+1)^2'] },
        { lhs: '1 + 5 + 9 + \\cdots + (4n-3)', rhs: 'n(2n-1)', t: '4k+1', w: ['4k-3', '4k+5', '4k', 'k+1'] },
      ];
      const f = rng.pick(F);
      const { opcoes, correta } = mcOptions(rng, $(f.t), f.w.map($));
      return {
        tipo: 'mc',
        enunciado: 'Queremos provar por indução que ' + $(f.lhs + ' = ' + f.rhs) + ' para todo ' + $('n \\ge 1') +
          '. No passo indutivo, supondo a igualdade válida para ' + $('n = k') + ', que termo devemos somar a ambos os lados para chegar ao caso ' + $('n = k+1') + '?',
        opcoes, correta,
        solucao: 'O lado esquerdo para ' + $('n = k+1') + ' é o lado esquerdo para ' + $('n = k') + ' acrescido do ' + $('(k+1)') + '-ésimo termo. Basta trocar ' + $('n') + ' por ' + $('k+1') + ' na expressão do termo geral: o termo é ' + $(f.t) + '. Depois, manipula-se ' + $(f.rhs.replace(/n/g, 'k') + ' + ' + f.t) + ' até obter a fórmula com ' + $('k+1') + ' no lugar de ' + $('n') + '.',
      };
    },
  },

  // =====================================================================
  // 2. DIVISIBILIDADE
  // =====================================================================
  'ar-gen-resto': {
    modulo: 'divisibilidade', titulo: 'Resto da divisão euclidiana (inclusive negativos)', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const b = rng.int(3, 15), q = rng.int(-30, 80), r = rng.int(0, b - 1), a = b * q + r;
      const { opcoes, correta } = mcOptions(rng, r, [b - r, (r + 1) % b, Math.abs(a) % b, r + b], { fill: () => rng.int(0, b + 4) });
      return {
        tipo: 'mc', enunciado: 'Qual é o resto da divisão euclidiana de ' + $(String(a)) + ' por ' + $(String(b)) + '?', opcoes, correta,
        solucao: 'Procuramos ' + $('q, r') + ' inteiros com ' + $(a + ' = ' + b + 'q + r') + ' e ' + $('0 \\le r < ' + b) + '. ' +
          'Tomando ' + $('q = ' + q) + ': ' + $(b + '\\cdot (' + q + ') = ' + b * q) + ' e ' + $(a + ' - (' + b * q + ') = ' + r) + '. ' +
          'Como ' + $('0 \\le ' + r + ' < ' + b) + ', o resto é ' + $('r = ' + r) + '.' + (a < 0 ? ' Atenção: o resto nunca é negativo, mesmo com dividendo negativo.' : ''),
      };
    },
  },
  'ar-gen-quociente-negativo': {
    modulo: 'divisibilidade', titulo: 'Quociente com dividendo negativo', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const b = rng.int(3, 19), q = -rng.int(2, 60), r = rng.int(1, b - 1), a = b * q + r;
      return {
        tipo: 'num',
        enunciado: 'Na divisão euclidiana de ' + $(String(a)) + ' por ' + $(String(b)) + ' (resto ' + $('0 \\le r < ' + b) + '), qual é o quociente ' + $('q') + '?',
        resposta: q,
        solucao: 'Dividindo ' + $(String(-a)) + ' por ' + b + ' obtemos ' + $(-a + ' = ' + b + '\\cdot ' + Math.floor(-a / b) + ' + ' + mod(-a, b)) + '. ' +
          'Logo ' + $(a + ' = ' + b + '\\cdot (' + -Math.floor(-a / b) + ') - ' + mod(-a, b)) + ', e o "resto" ficou negativo. Ajustamos tirando mais um ' + b + ': ' +
          $(a + ' = ' + b + '\\cdot (' + q + ') + ' + r) + ', com ' + $('0 \\le ' + r + ' < ' + b) + '. Assim ' + $('q = ' + q) + '.',
      };
    },
  },
  'ar-gen-multiplos-intervalo': {
    modulo: 'divisibilidade', titulo: 'Quantos múltiplos num intervalo', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const k = rng.int(3, 23), A = rng.int(10, 400), B = rng.int(A + 100, 3000);
      const ans = Math.floor(B / k) - Math.floor((A - 1) / k);
      return {
        tipo: 'num', enunciado: 'Quantos múltiplos de ' + $(String(k)) + ' existem entre ' + $(String(A)) + ' e ' + $(String(B)) + ', inclusive?',
        resposta: ans,
        solucao: 'O número de múltiplos positivos de ' + $('k') + ' que são ' + $('\\le N') + ' é ' + $('\\lfloor N/k \\rfloor') + ' (pela divisão euclidiana ' + $('N = kq + r') + ', os múltiplos são ' + $('k, 2k, \\dots, qk') + '). ' +
          'Até ' + B + ': ' + $('\\lfloor ' + B + '/' + k + '\\rfloor = ' + Math.floor(B / k)) + '. Até ' + (A - 1) + ': ' + $('\\lfloor ' + (A - 1) + '/' + k + '\\rfloor = ' + Math.floor((A - 1) / k)) + '. ' +
          'Resposta: ' + $(Math.floor(B / k) + ' - ' + Math.floor((A - 1) / k) + ' = ' + ans) + '.',
      };
    },
  },
  'ar-gen-n-mais-a-divide': {
    modulo: 'divisibilidade', titulo: 'n + a divide n² + b', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const a = rng.int(1, 9), b = rng.int(1, 60), N = a * a + b;
      const ds = divisors(N).filter((d) => d > a);
      return {
        tipo: 'num',
        enunciado: 'Para quantos inteiros positivos ' + $('n') + ' o número ' + $('n + ' + a) + ' divide ' + $('n^2 + ' + b) + '?',
        resposta: ds.length,
        solucao: 'Como ' + $('n^2 + ' + b + ' = (n + ' + a + ')(n - ' + a + ') + ' + N) + ', temos ' + $('n + ' + a + ' \\mid n^2 + ' + b + ' \\iff n + ' + a + ' \\mid ' + N) + '. ' +
          'Os divisores positivos de ' + $(N + (isPrime(N) ? '' : ' = ' + ftex(N))) + ' são ' + $(divisors(N).join(', ')) + '. Como ' + $('n \\ge 1') + ', precisamos ' + $('n + ' + a + ' \\ge ' + (a + 1)) + ': servem ' + $(ds.join(', ')) +
          ', ou seja, ' + $('n \\in \\{' + ds.map((d) => d - a).join(', ') + '\\}') + '. Total: ' + $(String(ds.length)) + '.',
      };
    },
  },

  // =====================================================================
  // 3. SISTEMAS DE NUMERAÇÃO E CRITÉRIOS
  // =====================================================================
  'ar-gen-base-para-decimal': {
    modulo: 'numeracao', titulo: 'De uma base qualquer para a base 10', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const b = rng.int(2, 9), n = rng.int(b ** 3, b === 2 ? 255 : Math.min(3000, b ** 5 - 1));
      const s = toBase(n, b), L = s.length;
      const termos = s.split('').map((d, i) => d + '\\cdot ' + b + '^{' + (L - 1 - i) + '}').join(' + ');
      return {
        tipo: 'num', enunciado: 'Escreva na base 10 o número ' + $('(' + s + ')_{' + b + '}') + '.', resposta: n,
        solucao: 'Cada algarismo vale seu valor vezes uma potência da base: ' + $('(' + s + ')_{' + b + '} = ' + termos + ' = ' + n) + '.',
      };
    },
  },
  'ar-gen-decimal-para-base': {
    modulo: 'numeracao', titulo: 'Da base 10 para outra base', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const b = rng.int(2, 8), n = rng.int(40, b === 2 ? 300 : 999);
      const s = toBase(n, b), rev = s.split('').reverse().join('');
      const steps = []; let x = n;
      while (x > 0) { steps.push($(x + ' = ' + b + '\\cdot ' + Math.floor(x / b) + ' + ' + (x % b))); x = Math.floor(x / b); }
      const wrap = (t) => $('(' + t + ')_{' + b + '}');
      const { opcoes, correta } = mcOptions(rng, wrap(s), [wrap(rev), wrap(toBase(n + 1, b)), wrap(toBase(n - 1, b)), wrap(toBase(n + b, b))],
        { fill: () => wrap(toBase(n + rng.intExcept(-9, 9, [0]), b)) });
      return {
        tipo: 'mc', enunciado: 'A representação de ' + $(String(n)) + ' na base ' + $(String(b)) + ' é:', opcoes, correta,
        solucao: 'Divisões sucessivas por ' + b + ': ' + steps.join('; ') + '. Lendo os restos de baixo para cima: ' + wrap(s) + '.',
      };
    },
  },
  'ar-gen-digito-faltante': {
    modulo: 'numeracao', titulo: 'Algarismo que torna o número divisível', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      for (let tries = 0; tries < 100; tries++) {
        const d = rng.pick([9, 11, 3]);
        const L = rng.int(5, 7), pos = rng.int(1, L - 2);
        const digs = Array.from({ length: L }, (_, i) => (i === 0 ? rng.int(1, 9) : rng.int(0, 9)));
        const valid = [];
        for (let x = 0; x <= 9; x++) { const t = digs.slice(); t[pos] = x; if (big(t.join('')) % big(d) === 0n) valid.push(x); }
        if (d !== 3 && valid.length !== 1) continue;
        if (d === 3 && valid.length < 1) continue;
        const shown = digs.map((v, i) => (i === pos ? 'x' : v)).join('');
        const ans = valid[0];
        let sol;
        if (d === 11) {
          const signs = digs.map((v, i) => ((L - 1 - i) % 2 === 0 ? 1 : -1));
          const expr = digs.map((v, i) => (i === pos ? 'x' : String(v))).map((t, i) => (i === 0 ? (signs[i] < 0 ? '-' : '') + t : (signs[i] < 0 ? ' - ' : ' + ') + t)).join('');
          sol = 'Critério do 11: a soma alternada dos algarismos (a partir das unidades, com sinais +, −, +, …) deve ser múltipla de 11. Ela vale ' + $(expr) + '. Testando ' + $('x \\in \\{0,\\dots,9\\}') + ', a única opção é ' + $('x = ' + ans) + '.';
        } else {
          const s = digs.reduce((acc, v, i) => (i === pos ? acc : acc + v), 0);
          sol = 'Critério do ' + d + ': a soma dos algarismos deve ser múltipla de ' + d + '. A soma é ' + $(s + ' + x') + '. ' +
            (d === 9 ? 'O único algarismo que funciona é ' : 'Os algarismos que funcionam são ' + $(valid.join(', ')) + '; o menor é ') + $('x = ' + ans) + ' (soma ' + $(String(s + ans)) + ').';
        }
        return {
          tipo: 'num',
          enunciado: (d === 3 ? 'Qual o menor algarismo ' : 'Qual algarismo ') + $('x') + ' torna o número ' + $(shown) + ' divisível por ' + $(String(d)) + '?',
          resposta: ans, solucao: sol,
        };
      }
      return { tipo: 'num', enunciado: 'Qual algarismo ' + $('x') + ' torna ' + $('12x4') + ' divisível por 9?', resposta: 2, solucao: 'Soma ' + $('1+2+x+4 = 7 + x') + ', múltiplo de 9 só para ' + $('x = 2') + '.' };
    },
  },
  'ar-gen-resto-9-11': {
    modulo: 'numeracao', titulo: 'Resto por 9 ou por 11 de um número grande', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const d = rng.pick([9, 11]);
      const L = rng.int(9, 14);
      const s = String(rng.int(1, 9)) + Array.from({ length: L - 1 }, () => rng.int(0, 9)).join('');
      const r = Number(big(s) % big(d));
      let sol;
      if (d === 9) {
        const ds = digitSum(Number(s));
        sol = 'Como ' + $('10 \\equiv 1 \\pmod 9') + ', todo número é congruente à soma de seus algarismos módulo 9. Soma dos algarismos: ' + $(String(ds)) + '. Resto de ' + ds + ' por 9: ' + $(String(r)) + '.';
      } else {
        const digs = s.split('').reverse().map(Number);
        const alt = digs.reduce((acc, v, i) => acc + (i % 2 ? -v : v), 0);
        sol = 'Como ' + $('10 \\equiv -1 \\pmod{11}') + ', o número é congruente à soma alternada dos algarismos (unidades com +, dezenas com −, …). Essa soma vale ' + $(String(alt)) + ', e ' + $(alt + ' \\equiv ' + r + ' \\pmod{11}') + '.';
      }
      return { tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $(s) + ' por ' + $(String(d)) + '?', resposta: r, solucao: sol };
    },
  },

  // =====================================================================
  // 4. MDC, MMC, EUCLIDES, BÉZOUT
  // =====================================================================
  'ar-gen-mdc': {
    modulo: 'mdc-mmc', titulo: 'MDC pelo algoritmo de Euclides', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      let u, v; do { u = rng.int(2, 40); v = rng.int(2, 40); } while (gcd(u, v) !== 1 || u === v);
      const g = rng.int(2, 36), a = g * Math.max(u, v), b = g * Math.min(u, v);
      const steps = []; let x = a, y = b;
      while (y) { steps.push($(x + ' = ' + y + '\\cdot ' + Math.floor(x / y) + ' + ' + (x % y))); [x, y] = [y, x % y]; }
      const { opcoes, correta } = mcOptions(rng, g, [g * 2, Math.floor(g / 2) || 1, g * u, g + 1, gcd(a, b + 1)], { fill: near(rng, g, 6, 1) });
      return {
        tipo: 'mc', enunciado: 'O valor de ' + $('\\operatorname{mdc}(' + a + ', ' + b + ')') + ' é:', opcoes, correta,
        solucao: 'Algoritmo de Euclides: ' + steps.join('; ') + '. O último resto não nulo é ' + $(String(g)) + ', logo ' + $('\\operatorname{mdc}(' + a + ', ' + b + ') = ' + g) + '.',
      };
    },
  },
  'ar-gen-mmc': {
    modulo: 'mdc-mmc', titulo: 'MMC via MDC', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(6, 120), b = rng.intExcept(6, 120, [a]);
      const g = gcd(a, b), L = lcm(a, b);
      return {
        tipo: 'num', enunciado: 'Calcule ' + $('\\operatorname{mmc}(' + a + ', ' + b + ')') + '.', resposta: L,
        solucao: 'Usamos ' + $('\\operatorname{mdc}(a,b)\\cdot \\operatorname{mmc}(a,b) = ab') + '. Temos ' + $('\\operatorname{mdc}(' + a + ', ' + b + ') = ' + g) + ', logo ' + $('\\operatorname{mmc} = \\frac{' + a + '\\cdot ' + b + '}{' + g + '} = ' + L) + '.',
      };
    },
  },
  'ar-gen-mdc-mmc-produto': {
    modulo: 'mdc-mmc', titulo: 'Relação mdc · mmc = produto', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      let u, v; do { u = rng.int(2, 15); v = rng.int(2, 15); } while (gcd(u, v) !== 1 || u === v);
      const g = rng.int(2, 20), a = g * u, b = g * v, L = lcm(a, b);
      if (rng.chance(0.5)) {
        return {
          tipo: 'num', enunciado: 'Dois inteiros positivos têm produto ' + $(String(a * b)) + ' e máximo divisor comum ' + $(String(g)) + '. Qual é o mínimo múltiplo comum deles?', resposta: L,
          solucao: 'Como ' + $('\\operatorname{mdc}(a,b)\\cdot \\operatorname{mmc}(a,b) = ab') + ', vem ' + $('\\operatorname{mmc} = \\frac{' + a * b + '}{' + g + '} = ' + L) + '.',
        };
      }
      return {
        tipo: 'num', enunciado: 'Sabe-se que ' + $('\\operatorname{mdc}(' + a + ', b) = ' + g) + ' e ' + $('\\operatorname{mmc}(' + a + ', b) = ' + L) + ', com ' + $('b > 0') + '. Determine ' + $('b') + '.', resposta: b,
        solucao: 'De ' + $(a + '\\cdot b = \\operatorname{mdc}\\cdot\\operatorname{mmc} = ' + g + '\\cdot ' + L + ' = ' + g * L) + ' obtemos ' + $('b = ' + g * L + '/' + a + ' = ' + b) + '.',
      };
    },
  },
  'ar-gen-bezout': {
    modulo: 'mdc-mmc', titulo: 'Coeficiente de Bézout', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      let a, b; do { a = rng.int(20, 200); b = rng.int(11, 150); } while (a === b || gcd(a, b) > 12);
      const [d, x0, y0] = egcd(a, b);
      const step = b / d, x = mod(x0, step) || step, y = (d - a * x) / b;
      return {
        tipo: 'num',
        enunciado: 'Seja ' + $('d = \\operatorname{mdc}(' + a + ', ' + b + ')') + '. Qual é o menor inteiro positivo ' + $('x') + ' para o qual existe ' + $('y \\in \\mathbb{Z}') + ' com ' + $(a + 'x + ' + b + 'y = d') + '?',
        resposta: x,
        solucao: 'Pelo algoritmo de Euclides estendido, ' + $('d = ' + d) + ' e ' + $(a + '\\cdot (' + x0 + ') + ' + b + '\\cdot (' + y0 + ') = ' + d) + '. ' +
          'Todas as soluções são ' + $('x = ' + x0 + ' + ' + step + 't') + ', ' + $('y = ' + y0 + ' - ' + a / d + 't') + ' (' + $('t \\in \\mathbb{Z}') + '). ' +
          'O menor ' + $('x > 0') + ' é ' + $(String(x)) + ', com ' + $('y = ' + y) + ': ' + $(a + '\\cdot ' + x + ' + ' + b + '\\cdot (' + y + ') = ' + d) + '.',
      };
    },
  },
  'ar-gen-euclides-divisoes': {
    modulo: 'mdc-mmc', titulo: 'Número de divisões no algoritmo de Euclides', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(100, 999), b = rng.int(20, a - 1);
      const steps = []; let x = a, y = b;
      while (y) { steps.push($(x + ' = ' + y + '\\cdot ' + Math.floor(x / y) + ' + ' + (x % y))); [x, y] = [y, x % y]; }
      return {
        tipo: 'num',
        enunciado: 'Aplicando o algoritmo de Euclides a ' + $(String(a)) + ' e ' + $(String(b)) + ', quantas divisões são efetuadas até se obter resto zero (incluindo a última)?',
        resposta: steps.length,
        solucao: 'As divisões são: ' + steps.join('; ') + '. Total: ' + $(String(steps.length)) + ' divisões, e ' + $('\\operatorname{mdc} = ' + x) + '.',
      };
    },
  },

  // =====================================================================
  // 5. DIOFANTINAS
  // =====================================================================
  'ar-gen-dio-existe': {
    modulo: 'diofantinas', titulo: 'Qual equação tem solução inteira?', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const mk = (ok) => {
        for (;;) {
          const g = rng.int(2, 9), a = g * rng.int(2, 12), b = g * rng.int(2, 12);
          const d = gcd(a, b), c = ok ? d * rng.int(5, 40) : d * rng.int(5, 40) + rng.int(1, d - 1);
          if (ok || c % d) return { s: eqTex(a, b, c), a, b, c, d };
        }
      };
      const inv = rng.chance(0.5);
      const odd = mk(!inv), others = [mk(inv), mk(inv), mk(inv), mk(inv)];
      const { opcoes, correta } = mcOptions(rng, $(odd.s), others.map((e) => $(e.s)), { fill: () => $(mk(inv).s) });
      const frase = rng.pick(['Qual das equações abaixo ', 'Assinale a equação que ', 'Entre as equações diofantinas abaixo, a única que ']);
      return {
        tipo: 'mc', enunciado: frase + (inv ? '**não** possui' : 'possui') + ' solução em inteiros ' + $('x, y') + (frase.startsWith('Qual') ? '?' : frase.startsWith('Assinale') ? '.' : ' é:'), opcoes, correta,
        solucao: 'A equação ' + $('ax + by = c') + ' tem solução inteira se, e somente se, ' + $('\\operatorname{mdc}(a,b) \\mid c') + '. ' +
          'Em ' + $(odd.s) + ': ' + $('\\operatorname{mdc}(' + odd.a + ',' + odd.b + ') = ' + odd.d) + (inv ? ' não divide ' : ' divide ') + odd.c + '. ' +
          'Nas demais ocorre o contrário; por exemplo, em ' + $(others[0].s) + ', ' + $(String(others[0].d)) + (inv ? ' divide ' : ' não divide ') + others[0].c + '.',
      };
    },
  },
  'ar-gen-dio-positivas': {
    modulo: 'diofantinas', titulo: 'Soluções inteiras positivas de ax + by = c', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let a, b; do { a = rng.int(2, 13); b = rng.int(2, 13); } while (a === b || gcd(a, b) !== 1);
      const c = rng.int(a * b + 1, 6 * a * b);
      const sols = [];
      for (let x = 1; a * x < c; x++) if ((c - a * x) % b === 0) sols.push([x, (c - a * x) / b]);
      const { x: px, y: py } = firstSolution(a, b, c);
      return {
        tipo: 'num', enunciado: 'Quantas soluções em inteiros positivos ' + $('(x, y)') + ' tem a equação ' + $(eqTex(a, b, c)) + '?', resposta: sols.length,
        solucao: 'Como ' + $('\\operatorname{mdc}(' + a + ',' + b + ') = 1') + ', há solução. Uma solução particular (Euclides estendido) é ' + $('(' + px + ', ' + py + ')') + ', e a geral é ' +
          $('x = ' + px + ' + ' + b + 't,\\ y = ' + py + ' - ' + a + 't') + '. Impondo ' + $('x > 0') + ' e ' + $('y > 0') + ' obtemos um intervalo de valores para ' + $('t') + '. ' +
          (sols.length ? 'As soluções positivas são ' + $(sols.map(([x, y]) => '(' + x + ',' + y + ')').join(', ')) + ': ' : 'Não há valores de t possíveis: ') + 'total ' + $(String(sols.length)) + '.',
      };
    },
  },
  'ar-gen-dio-moedas': {
    modulo: 'diofantinas', titulo: 'Problema das caixas / selos', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let a, b; do { a = rng.int(3, 12); b = rng.int(4, 15); } while (a >= b || gcd(a, b) !== 1);
      const c = rng.int(3 * b, 12 * b);
      const sols = [];
      for (let x = 0; a * x <= c; x++) if ((c - a * x) % b === 0) sols.push([x, (c - a * x) / b]);
      const ctx = rng.pick([
        ['Uma loja vende parafusos em caixas de ', ' e de ', ' unidades. De quantas maneiras é possível comprar exatamente ', ' parafusos (sem abrir caixas)?'],
        ['Com selos de ', ' e de ', ' centavos, de quantas maneiras se pode formar exatamente ', ' centavos?'],
        ['Um teatro tem fileiras de ', ' e de ', ' cadeiras. De quantas maneiras se pode combinar fileiras inteiras para acomodar exatamente ', ' pessoas, sem sobrar cadeiras?'],
      ]);
      return {
        tipo: 'num', enunciado: ctx[0] + a + ctx[1] + b + ctx[2] + c + ctx[3], resposta: sols.length,
        solucao: 'Queremos soluções com ' + $('x, y \\ge 0') + ' de ' + $(eqTex(a, b, c)) + '. Como ' + $('\\operatorname{mdc}(' + a + ',' + b + ') = 1') + ', as soluções formam uma progressão: ' +
          'quando ' + $('x') + ' aumenta ' + b + ', ' + $('y') + ' diminui ' + a + '. ' +
          (sols.length ? 'Listando: ' + $(sols.map(([x, y]) => '(' + x + ',' + y + ')').join(', ')) + '. ' : 'Nenhuma combinação funciona. ') + 'Total: ' + $(String(sols.length)) + '.',
      };
    },
  },
  'ar-gen-dio-geral': {
    modulo: 'diofantinas', titulo: 'Forma da solução geral', categoria: 'conceito', dificuldade: 3,
    gen: (rng) => {
      let a, b, g; do { g = rng.int(2, 6); a = g * rng.int(2, 9); b = g * rng.int(2, 9); } while (a === b || gcd(a / g, b / g) !== 1);
      const d = gcd(a, b), c = d * rng.int(3, 30);
      const { x: x0, y: y0 } = firstSolution(a, b, c);
      const opt = (sx, sy) => $('x = ' + x0 + ' + ' + sx + 't,\\ y = ' + y0 + ' - ' + sy + 't');
      const optP = (sx, sy) => $('x = ' + x0 + ' + ' + sx + 't,\\ y = ' + y0 + ' + ' + sy + 't');
      const { opcoes, correta } = mcOptions(rng, opt(b / d, a / d), [opt(b, a), opt(a / d, b / d), optP(b / d, a / d), opt(a, b), opt(b / d, a)]);
      return {
        tipo: 'mc',
        enunciado: 'O par ' + $('(' + x0 + ', ' + y0 + ')') + ' é solução de ' + $(eqTex(a, b, c)) + '. A solução geral em inteiros é (' + $('t \\in \\mathbb{Z}') + '):', opcoes, correta,
        solucao: 'Se ' + $('(x_0, y_0)') + ' é solução de ' + $('ax + by = c') + ' e ' + $('d = \\operatorname{mdc}(a,b)') + ', todas as soluções são ' +
          $('x = x_0 + \\frac{b}{d}t,\\ y = y_0 - \\frac{a}{d}t') + '. Aqui ' + $('d = ' + d) + ', ' + $('b/d = ' + b / d) + ', ' + $('a/d = ' + a / d) + '. ' +
          'Erro comum: esquecer de dividir por ' + $('d') + ' (isso perde soluções) ou trocar o sinal.',
      };
    },
  },

  // =====================================================================
  // 6. PRIMOS E TFA
  // =====================================================================
  'ar-gen-tau': {
    modulo: 'primos', titulo: 'Número de divisores', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      let n; do { n = 2 ** rng.int(0, 5) * 3 ** rng.int(0, 3) * 5 ** rng.int(0, 2) * rng.pick([1, 1, 7, 11, 13]); } while (n < 24 || n > 200000);
      const f = factorize(n), t = numDivisors(n);
      return {
        tipo: 'num', enunciado: 'Quantos divisores positivos tem ' + $(String(n)) + '?', resposta: t,
        solucao: 'Fatoramos: ' + $(n + ' = ' + ftex(n)) + '. Se ' + $('n = p_1^{a_1}\\cdots p_k^{a_k}') + ', então ' + $('\\tau(n) = (a_1+1)\\cdots(a_k+1)') + '. ' +
          'Logo ' + $('\\tau(' + n + ') = ' + f.map(([, e]) => '(' + e + '+1)').join('') + ' = ' + t) + '.',
      };
    },
  },
  'ar-gen-sigma': {
    modulo: 'primos', titulo: 'Soma dos divisores', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let n; do { n = 2 ** rng.int(0, 4) * 3 ** rng.int(0, 2) * rng.pick([1, 5, 7, 25, 11]); } while (n < 12 || n > 5000);
      const f = factorize(n), s = sumDivisors(n);
      const parts = f.map(([p, e]) => '\\frac{' + p + '^{' + (e + 1) + '} - 1}{' + (p - 1) + '}');
      const { opcoes, correta } = mcOptions(rng, s, [s - n, 2 * n, numDivisors(n), s + 1, s - 1], { fill: near(rng, s, 15, 1) });
      return {
        tipo: 'mc', enunciado: 'A soma de todos os divisores positivos de ' + $(String(n)) + ' é:', opcoes, correta,
        solucao: $(n + ' = ' + ftex(n)) + '. A função ' + $('\\sigma') + ' é multiplicativa e ' + $('\\sigma(p^a) = 1 + p + \\cdots + p^a = \\frac{p^{a+1}-1}{p-1}') + '. ' +
          'Então ' + $('\\sigma(' + n + ') = ' + parts.join('\\cdot ') + ' = ' + s) + '.',
      };
    },
  },
  'ar-gen-legendre': {
    modulo: 'primos', titulo: 'Expoente de um primo em n! (Legendre)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = rng.pick([2, 3, 5, 7]), n = rng.int(20, 300);
      const terms = []; let pk = p, e = 0;
      while (pk <= n) { const t = Math.floor(n / pk); terms.push(t); e += t; pk *= p; }
      return {
        tipo: 'num', enunciado: 'Qual é o maior expoente ' + $('k') + ' tal que ' + $(p + '^k') + ' divide ' + $(n + '!') + '?', resposta: e,
        solucao: 'Fórmula de Legendre: ' + $('e_p(n!) = \\lfloor n/p \\rfloor + \\lfloor n/p^2 \\rfloor + \\cdots') + '. ' +
          'Aqui: ' + $(terms.map((t, i) => '\\lfloor ' + n + '/' + p ** (i + 1) + '\\rfloor').join(' + ') + ' = ' + terms.join(' + ') + ' = ' + e) + '.',
      };
    },
  },
  'ar-gen-zeros-fatorial': {
    modulo: 'primos', titulo: 'Zeros finais de n!', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(25, 1000);
      const terms = []; let pk = 5, z = 0;
      while (pk <= n) { terms.push(Math.floor(n / pk)); z += Math.floor(n / pk); pk *= 5; }
      const { opcoes, correta } = mcOptions(rng, z, [Math.floor(n / 5), Math.floor(n / 10), z + 1, z - 1, Math.floor(n / 5) + Math.floor(n / 10)], { fill: near(rng, z, 8, 1) });
      return {
        tipo: 'mc', enunciado: 'Em quantos zeros termina a representação decimal de ' + $(n + '!') + '?', opcoes, correta,
        solucao: 'Cada zero final vem de um fator ' + $('10 = 2\\cdot 5') + '; como há mais fatores 2 do que 5, contamos os fatores 5 (Legendre): ' +
          $(terms.map((t, i) => '\\lfloor ' + n + '/' + 5 ** (i + 1) + '\\rfloor').join(' + ') + ' = ' + terms.join(' + ') + ' = ' + z) + '.',
      };
    },
  },
  'ar-gen-qual-primo': {
    modulo: 'primos', titulo: 'Identificar o primo', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      let p; do { p = rng.int(100, 999); } while (!isPrime(p));
      const P = [7, 11, 13, 17, 19, 23, 29, 31];
      const comps = new Set();
      while (comps.size < 6) {
        const c = rng.pick(P) * rng.pick(P);
        if (c >= 100 && c <= 999) comps.add(c);
        else { const c2 = rng.pick(P) * rng.int(11, 99); if (c2 >= 100 && c2 <= 999 && c2 % 2 && c2 % 3 && c2 % 5) comps.add(c2); }
      }
      const { opcoes, correta } = mcOptions(rng, String(p), [...comps].map(String));
      const used = opcoes.filter((o) => o !== String(p)).map(Number);
      return {
        tipo: 'mc', enunciado: 'Qual dos números abaixo, todos ímpares e menores que ' + $(String(100 * Math.ceil((Math.max(p, ...used) + 1) / 100))) + ', é primo?', opcoes, correta,
        solucao: 'Basta testar divisores primos até ' + $('\\sqrt{n} < 32') + '. ' +
          used.map((c) => $(c + ' = ' + ftex(c))).join(', ') + ' são compostos. Já ' + $(String(p)) + ' não é divisível por nenhum primo ' + $('\\le ' + Math.floor(Math.sqrt(p))) + ', logo é primo.',
      };
    },
  },

  // =====================================================================
  // 7. CONGRUÊNCIAS
  // =====================================================================
  'ar-gen-potencia-mod': {
    modulo: 'congruencias', titulo: 'Resto de potência por ciclos', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const m = rng.int(5, 13), a = rng.int(2, 30), k = rng.int(20, 300);
      const r = modpow(a, k, m);
      const pw = []; for (let i = 1; i <= Math.min(m, 8); i++) pw.push(a + '^{' + i + '} \\equiv ' + modpow(a, i, m));
      return {
        tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $(a + '^{' + k + '}') + ' por ' + $(String(m)) + '?', resposta: r,
        solucao: 'Calculamos as primeiras potências módulo ' + m + ': ' + $(pw.join(',\\ ')) + ' — elas acabam se repetindo periodicamente. ' +
          'Usando o período (ou exponenciação rápida), ' + $(a + '^{' + k + '} \\equiv ' + r + ' \\pmod{' + m + '}') + '. Resto: ' + $(String(r)) + '.',
      };
    },
  },
  'ar-gen-inverso': {
    modulo: 'congruencias', titulo: 'Inverso multiplicativo módulo m', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let m, a; do { m = rng.int(7, 40); a = rng.int(2, m - 1); } while (gcd(a, m) !== 1 || (modinv(a, m) === a && rng.chance(0.7)));
      const inv = modinv(a, m);
      const [, x0, y0] = egcd(a, m);
      const { opcoes, correta } = mcOptions(rng, inv, [m - inv, mod(-a, m), a, mod(inv + 1, m)], { fill: () => rng.int(1, m - 1) });
      return {
        tipo: 'mc', enunciado: 'O inverso de ' + $(String(a)) + ' módulo ' + $(String(m)) + ' (no intervalo ' + $('1, \\dots, ' + (m - 1)) + ') é:', opcoes, correta,
        solucao: 'Como ' + $('\\operatorname{mdc}(' + a + ',' + m + ') = 1') + ', o inverso existe. Por Euclides estendido: ' + $(a + '\\cdot (' + x0 + ') + ' + m + '\\cdot (' + y0 + ') = 1') + ', logo ' +
          $(a + '\\cdot (' + x0 + ') \\equiv 1 \\pmod{' + m + '}') + ' e o inverso é ' + $(x0 + ' \\equiv ' + inv) + '. Verificação: ' + $(a + '\\cdot ' + inv + ' = ' + a * inv + ' \\equiv 1 \\pmod{' + m + '}') + '.',
      };
    },
  },
  'ar-gen-resto-expressao': {
    modulo: 'congruencias', titulo: 'Resto de expressão com números grandes', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const m = rng.int(6, 13), A = rng.int(1000, 99999), B = rng.int(1000, 99999), C = rng.int(100, 9999);
      const ra = A % m, rb = B % m, rc = C % m, r = (ra * rb + rc) % m;
      return {
        tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $(A + '\\cdot ' + B + ' + ' + C) + ' por ' + $(String(m)) + '?', resposta: r,
        solucao: 'Congruências respeitam soma e produto. Módulo ' + m + ': ' + $(A + ' \\equiv ' + ra) + ', ' + $(B + ' \\equiv ' + rb) + ', ' + $(C + ' \\equiv ' + rc) + '. ' +
          'Então a expressão ' + $('\\equiv ' + ra + '\\cdot ' + rb + ' + ' + rc + ' = ' + (ra * rb + rc) + ' \\equiv ' + r + ' \\pmod{' + m + '}') + '.',
      };
    },
  },
  'ar-gen-dia-semana': {
    modulo: 'congruencias', titulo: 'Dia da semana (aritmética mod 7)', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const dias = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
      const h = rng.int(0, 6), N = rng.int(50, 5000), alvo = (h + N) % 7;
      const { opcoes, correta } = mcOptions(rng, dias[alvo], rng.shuffle(dias.filter((_, i) => i !== alvo)));
      return {
        tipo: 'mc', enunciado: 'Hoje é ' + dias[h] + '. Que dia da semana será daqui a ' + $(String(N)) + ' dias?', opcoes, correta,
        solucao: 'Os dias da semana se repetem a cada 7 dias, então só importa ' + $(N + ' \\bmod 7') + '. Como ' + $(N + ' = 7\\cdot ' + Math.floor(N / 7) + ' + ' + (N % 7)) + ', ' +
          'andamos ' + (N % 7) + ' dia(s) a partir de ' + dias[h] + ': ' + dias[alvo] + '.',
      };
    },
  },

  // =====================================================================
  // 8. FERMAT, EULER, WILSON
  // =====================================================================
  'ar-gen-phi': {
    modulo: 'fermat-euler', titulo: 'Função φ de Euler', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const n = rng.int(20, 1000), f = factorize(n), v = phi(n);
      const { opcoes, correta } = mcOptions(rng, v, [n - 1, v / 2, n - f.length, numDivisors(n), v + 2 * f.length], { fill: near(rng, v, 10, 1) });
      return {
        tipo: 'mc', enunciado: 'O valor de ' + $('\\varphi(' + n + ')') + ' é:', opcoes, correta,
        solucao: $(n + (isPrime(n) ? '' : ' = ' + ftex(n))) + '. Usamos ' + $('\\varphi(n) = n\\prod_{p \\mid n}\\left(1 - \\frac1p\\right)') + ': ' +
          $('\\varphi(' + n + ') = ' + n + f.map(([p]) => '\\cdot \\frac{' + (p - 1) + '}{' + p + '}').join('') + ' = ' + v) + '.',
      };
    },
  },
  'ar-gen-fermat-resto': {
    modulo: 'fermat-euler', titulo: 'Resto de potência gigante (Fermat)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = rng.pick([7, 11, 13, 17, 19, 23, 29, 31]);
      let a; do { a = rng.int(2, 99); } while (a % p === 0);
      const N = rng.int(1000, 999999), e = N % (p - 1), r = modpow(a, N, p);
      return {
        tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $(a + '^{' + N + '}') + ' por ' + $(String(p)) + '?', resposta: r,
        solucao: 'Como ' + p + ' é primo e não divide ' + a + ', o Pequeno Teorema de Fermat dá ' + $(a + '^{' + (p - 1) + '} \\equiv 1 \\pmod{' + p + '}') + '. ' +
          'Dividindo o expoente: ' + $(N + ' = ' + (p - 1) + '\\cdot ' + Math.floor(N / (p - 1)) + ' + ' + e) + '. Logo ' + $(a + '^{' + N + '} \\equiv ' + a + '^{' + e + '} \\equiv ' + (a % p) + '^{' + e + '} \\equiv ' + r + ' \\pmod{' + p + '}') + '.',
      };
    },
  },
  'ar-gen-euler-resto': {
    modulo: 'fermat-euler', titulo: 'Resto de potência via Euler', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const m = rng.pick([9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 26, 28, 30, 36, 40]);
      let a; do { a = rng.int(2, 97); } while (gcd(a, m) !== 1);
      const f = phi(m), N = rng.int(500, 99999), e = N % f, r = modpow(a, N, m);
      return {
        tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $(a + '^{' + N + '}') + ' por ' + $(String(m)) + '?', resposta: r,
        solucao: $('\\operatorname{mdc}(' + a + ',' + m + ') = 1') + ' e ' + $('\\varphi(' + m + ') = ' + f) + '. Pelo Teorema de Euler, ' + $(a + '^{' + f + '} \\equiv 1 \\pmod{' + m + '}') + '. ' +
          'Como ' + $(N + ' = ' + f + '\\cdot ' + Math.floor(N / f) + ' + ' + e) + ', temos ' + $(a + '^{' + N + '} \\equiv ' + a + '^{' + e + '} \\equiv ' + r + ' \\pmod{' + m + '}') + '.',
      };
    },
  },
  'ar-gen-wilson': {
    modulo: 'fermat-euler', titulo: 'Teorema de Wilson e variações', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = rng.pick([7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]), j = rng.int(1, 3), n = p - j;
      let r = 1; for (let i = 2; i <= n; i++) r = (r * i) % p;
      const expl = j === 1
        ? 'Pelo Teorema de Wilson, ' + $('(p-1)! \\equiv -1 \\pmod p') + ', ou seja, resto ' + $(String(p - 1)) + '.'
        : j === 2
          ? 'Wilson: ' + $('(p-1)! = (p-1)\\cdot (p-2)! \\equiv -1') + '. Como ' + $('p - 1 \\equiv -1') + ', vem ' + $('-(p-2)! \\equiv -1') + ', logo ' + $('(p-2)! \\equiv 1 \\pmod p') + '.'
          : 'Wilson: ' + $('(p-1)! = (p-1)(p-2)(p-3)! \\equiv (-1)(-2)(p-3)! = 2(p-3)! \\equiv -1 \\pmod p') + '. Multiplicando pelo inverso de 2, ' + $('(p-3)! \\equiv \\frac{p-1}{2} = ' + (p - 1) / 2 + ' \\pmod{' + p + '}') + '.';
      return {
        tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $(n + '!') + ' por ' + $(String(p)) + '?', resposta: r,
        solucao: $(String(p)) + ' é primo. ' + expl + ' Resposta: ' + $(String(r)) + '.',
      };
    },
  },
  'ar-gen-ordem': {
    modulo: 'fermat-euler', titulo: 'Ordem de um elemento módulo p', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const p = rng.pick([7, 11, 13, 17, 19, 23]);
      const a = rng.int(2, p - 2);
      let k = 1; while (modpow(a, k, p) !== 1) k++;
      const pw = []; for (let i = 1; i <= k; i++) pw.push(a + '^{' + i + '} \\equiv ' + modpow(a, i, p));
      const { opcoes, correta } = mcOptions(rng, k, rng.shuffle(divisors(p - 1).filter((d) => d !== k)).concat([p, p - 2]), { fill: () => rng.int(1, p) });
      return {
        tipo: 'mc', enunciado: 'A ordem de ' + $(String(a)) + ' módulo ' + $(String(p)) + ' (menor ' + $('k \\ge 1') + ' com ' + $(a + '^k \\equiv 1 \\pmod{' + p + '}') + ') é:', opcoes, correta,
        solucao: 'Pela teoria (Fermat), a ordem divide ' + $('p - 1 = ' + (p - 1)) + '. Calculando: ' + $(pw.join(',\\ ')) + '. A primeira potência igual a 1 é a de expoente ' + $(String(k)) + ', que de fato divide ' + (p - 1) + '.',
      };
    },
  },

  // =====================================================================
  // 9. CONGRUÊNCIAS LINEARES E TEOREMA CHINÊS DOS RESTOS
  // =====================================================================
  'ar-gen-cong-linear': {
    modulo: 'congruencias-lineares', titulo: 'Menor solução positiva de ax ≡ b (mod m)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let a, m, d;
      do { m = rng.int(8, 60); a = rng.int(2, 200); d = gcd(a, m); } while (a % m === 0 || d > 6 || d === m);
      const b = d * rng.int(1, 40);
      const m1 = m / d, a1 = mod(a / d, m1), b1 = mod(b / d, m1), inv = modinv(a1, m1);
      const x0 = mod(b1 * inv, m1);
      const x = x0 === 0 ? m1 : x0;
      return {
        tipo: 'num', enunciado: 'Qual é a menor solução inteira positiva de ' + $(a + 'x \\equiv ' + b + ' \\pmod{' + m + '}') + '?', resposta: x,
        solucao: $('d = \\operatorname{mdc}(' + a + ',' + m + ') = ' + d) + ' divide ' + b + ', então há solução. ' +
          (d > 1 ? 'Dividindo tudo por ' + d + ': ' + $((a / d) + 'x \\equiv ' + b / d + ' \\pmod{' + m1 + '}') + '. ' : '') +
          'Reduzindo, ' + $(a1 + 'x \\equiv ' + b1 + ' \\pmod{' + m1 + '}') + '; o inverso de ' + a1 + ' módulo ' + m1 + ' é ' + inv + ', logo ' + $('x \\equiv ' + b1 + '\\cdot ' + inv + ' \\equiv ' + x0 + ' \\pmod{' + m1 + '}') + '. ' +
          'A menor solução positiva é ' + $(String(x)) + '. Verificação: ' + $(a + '\\cdot ' + x + ' - ' + b + ' = ' + (a * x - b)) + ', múltiplo de ' + m + '.',
      };
    },
  },
  'ar-gen-num-solucoes': {
    modulo: 'congruencias-lineares', titulo: 'Número de soluções incongruentes', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      let a, m, d;
      do { m = rng.int(12, 90); a = rng.int(2, m - 1); d = gcd(a, m); } while (d === 1 && rng.chance(0.7));
      const b = rng.chance(0.75) || d === 1 ? d * rng.int(1, 20) : d * rng.int(1, 20) + rng.int(1, d - 1);
      const ans = b % d === 0 ? d : 0;
      const { opcoes, correta } = mcOptions(rng, ans, [0, 1, d, m / d, m, (a % 10) + 2], { fill: () => rng.int(0, 12) });
      return {
        tipo: 'mc', enunciado: 'Quantas soluções incongruentes módulo ' + $(String(m)) + ' tem a congruência ' + $(a + 'x \\equiv ' + b + ' \\pmod{' + m + '}') + '?', opcoes, correta,
        solucao: 'Teorema: ' + $('ax \\equiv b \\pmod m') + ' tem solução se, e só se, ' + $('d = \\operatorname{mdc}(a,m) \\mid b') + '; nesse caso há exatamente ' + $('d') + ' soluções incongruentes módulo ' + $('m') + '. ' +
          'Aqui ' + $('d = ' + d) + (ans ? ' divide ' + b + ', logo há ' + $(String(d)) + ' solução(ões).' : ' não divide ' + b + ', logo não há solução (0).'),
      };
    },
  },
  'ar-gen-tcr': {
    modulo: 'congruencias-lineares', titulo: 'Teorema Chinês dos Restos (dois módulos)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let m1, m2; do { m1 = rng.int(3, 15); m2 = rng.int(4, 19); } while (m1 === m2 || gcd(m1, m2) !== 1);
      const r1 = rng.int(0, m1 - 1), r2 = rng.int(0, m2 - 1), M = m1 * m2;
      let x = 1; while (!(x % m1 === r1 && x % m2 === r2)) x++;
      const inv = modinv(m1 % m2, m2), dif = mod(r2 - r1, m2), k = mod(dif * inv, m2);
      return {
        tipo: 'num', enunciado: 'Qual é o menor inteiro positivo ' + $('x') + ' tal que ' + $('x \\equiv ' + r1 + ' \\pmod{' + m1 + '}') + ' e ' + $('x \\equiv ' + r2 + ' \\pmod{' + m2 + '}') + '?', resposta: x,
        solucao: 'Como ' + $('\\operatorname{mdc}(' + m1 + ',' + m2 + ') = 1') + ', o TCR garante solução única módulo ' + M + '. Escreva ' + $('x = ' + r1 + ' + ' + m1 + 'k') + '. ' +
          'Então ' + $(r1 + ' + ' + m1 + 'k \\equiv ' + r2 + ' \\pmod{' + m2 + '}') + ', isto é, ' + $(m1 + 'k \\equiv ' + dif + ' \\pmod{' + m2 + '}') + '. ' +
          'O inverso de ' + (m1 % m2) + ' módulo ' + m2 + ' é ' + inv + ', logo ' + $('k \\equiv ' + k + ' \\pmod{' + m2 + '}') + ' e ' + $('x \\equiv ' + (r1 + m1 * k) + ' \\pmod{' + M + '}') + '. ' +
          'Menor positivo: ' + $(String(x)) + '.',
      };
    },
  },
  'ar-gen-tcr3': {
    modulo: 'congruencias-lineares', titulo: 'Problema de restos com três módulos', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const ms = rng.sample([3, 4, 5, 7, 11], 3).sort((u, v) => u - v);
      const rs = ms.map((m) => rng.int(1, m - 1));
      const M = ms[0] * ms[1] * ms[2];
      let x = 1; while (!ms.every((m, i) => x % m === rs[i])) x++;
      const enun = rng.chance(0.5)
        ? 'Uma cesta tem menos de ' + M + ' ovos. Contando-os de ' + ms.map((m, i) => m + ' em ' + m + ' sobram ' + rs[i]).join('; de ') + '. Quantos ovos há na cesta?'
        : 'Um inteiro positivo ' + $('x < ' + M) + ' deixa resto ' + ms.map((m, i) => rs[i] + ' na divisão por ' + m).join(', ') + '. Qual é ' + $('x') + '?';
      const Ms = ms.map((m) => M / m), ys = ms.map((m, i) => modinv(Ms[i] % m, m));
      return {
        tipo: 'num', enunciado: enun, resposta: x,
        solucao: 'Sistema: ' + ms.map((m, i) => $('x \\equiv ' + rs[i] + ' \\pmod{' + m + '}')).join(', ') + '. Módulos coprimos dois a dois, ' + $('M = ' + M) + '. ' +
          'Fórmula do TCR: ' + $('x \\equiv \\sum r_i M_i y_i') + ' com ' + $('M_i = M/m_i') + ' e ' + $('M_i y_i \\equiv 1 \\pmod{m_i}') + ': ' +
          ms.map((m, i) => $('M_' + (i + 1) + ' = ' + Ms[i] + ',\\ y_' + (i + 1) + ' = ' + ys[i])).join('; ') + '. ' +
          'Então ' + $('x \\equiv ' + ms.map((m, i) => rs[i] + '\\cdot ' + Ms[i] + '\\cdot ' + ys[i]).join(' + ') + ' \\equiv ' + x + ' \\pmod{' + M + '}') + '. Como ' + $('x < ' + M) + ', a resposta é ' + $(String(x)) + '.',
      };
    },
  },

  // =====================================================================
  // 10. APLICAÇÕES NÍVEL ENQ
  // =====================================================================
  'ar-gen-ultimos-dois': {
    modulo: 'aplicacoes', titulo: 'Dois últimos algarismos de uma potência', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      let a; do { a = rng.int(3, 99); } while (gcd(a, 10) !== 1);
      const N = rng.int(100, 99999), e = N % 40, r = modpow(a, N, 100);
      return {
        tipo: 'num', enunciado: 'Qual é o número formado pelos dois últimos algarismos de ' + $(a + '^{' + N + '}') + '? (Ex.: se terminar em 07, responda 7.)', resposta: r,
        solucao: 'Queremos ' + $(a + '^{' + N + '} \\bmod 100') + '. Como ' + $('\\operatorname{mdc}(' + a + ',100) = 1') + ' e ' + $('\\varphi(100) = 40') + ', Euler dá ' + $(a + '^{40} \\equiv 1 \\pmod{100}') + '. ' +
          $(N + ' = 40\\cdot ' + Math.floor(N / 40) + ' + ' + e) + ', logo ' + $(a + '^{' + N + '} \\equiv ' + a + '^{' + e + '} \\equiv ' + r + ' \\pmod{100}') + '. Os dois últimos algarismos são ' + (r < 10 ? '0' : '') + r + '.',
      };
    },
  },
  'ar-gen-ultimo-digito-soma': {
    modulo: 'aplicacoes', titulo: 'Último algarismo de soma de potências', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(2, 19), b = rng.intExcept(2, 19, [a]), m = rng.int(50, 9999), n = rng.int(50, 9999);
      const ra = modpow(a, m, 10), rb = modpow(b, n, 10), r = (ra + rb) % 10;
      const { opcoes, correta } = mcOptions(rng, r, [ra, rb, (ra * rb) % 10, (r + 5) % 10], { fill: () => rng.int(0, 9) });
      return {
        tipo: 'mc', enunciado: 'O algarismo das unidades de ' + $(a + '^{' + m + '} + ' + b + '^{' + n + '}') + ' é:', opcoes, correta,
        solucao: 'O último algarismo de ' + $('x^k') + ' só depende de ' + $('x \\bmod 10') + ' e se repete com período que divide 4 (para ' + $('k \\ge 1') + '). ' +
          $(a + '^{' + m + '}') + ' termina em ' + ra + ' (expoente ' + $(m + ' \\equiv ' + (m % 4) + ' \\pmod 4') + '); ' +
          $(b + '^{' + n + '}') + ' termina em ' + rb + ' (expoente ' + $(n + ' \\equiv ' + (n % 4) + ' \\pmod 4') + '). Soma: ' + $(ra + ' + ' + rb + ' = ' + (ra + rb)) + ', algarismo das unidades ' + $(String(r)) + '.',
      };
    },
  },
  'ar-gen-classifica': {
    modulo: 'aplicacoes', titulo: 'Perfeito, abundante ou deficiente', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const n = rng.chance(0.2) ? rng.pick([6, 28, 496]) : rng.int(10, 600);
      const s = sumDivisors(n);
      const O = ['perfeito', 'abundante', 'deficiente e primo', 'deficiente e composto'];
      const corr = s === 2 * n ? O[0] : s > 2 * n ? O[1] : isPrime(n) ? O[2] : O[3];
      const { opcoes, correta } = mcOptions(rng, corr, O.filter((o) => o !== corr), { total: 4 });
      return {
        tipo: 'mc', enunciado: 'Um inteiro ' + $('n') + ' é perfeito se ' + $('\\sigma(n) = 2n') + ', abundante se ' + $('\\sigma(n) > 2n') + ' e deficiente se ' + $('\\sigma(n) < 2n') + '. O número ' + $(String(n)) + ' é:', opcoes, correta,
        solucao: $(n + (isPrime(n) ? '' : ' = ' + ftex(n))) + '. Pela fórmula multiplicativa, ' + $('\\sigma(' + n + ') = ' + s) + ', e ' + $('2n = ' + 2 * n) + '. ' +
          (s === 2 * n ? 'Igualdade: perfeito.' : s > 2 * n ? $(s + ' > ' + 2 * n) + ': abundante.' : $(s + ' < ' + 2 * n) + ': deficiente; ' + (isPrime(n) ? 'e é primo.' : 'e é composto.')),
      };
    },
  },
  'ar-gen-divisor-universal': {
    modulo: 'aplicacoes', titulo: 'Maior inteiro que divide f(n) para todo n', categoria: 'conceito', dificuldade: 3,
    gen: (rng) => {
      const F = [
        { t: 'n^3 - n', f: (n) => n ** 3 - n, why: 'n^3 - n = (n-1)n(n+1)' },
        { t: 'n^5 - n', f: (n) => n ** 5 - n, why: 'n^5 - n = (n-1)n(n+1)(n^2+1)' },
        { t: 'n^7 - n', f: (n) => n ** 7 - n, why: 'n^7 - n = n(n^6 - 1)' },
        { t: 'n(n+1)(n+2)(n+3)', f: (n) => n * (n + 1) * (n + 2) * (n + 3), why: 'n(n+1)(n+2)(n+3) = 4!\\binom{n+3}{4}' },
        { t: 'n^2(n^2 - 1)', f: (n) => n * n * (n * n - 1), why: 'n^2(n^2-1) = n\\cdot (n-1)n(n+1)' },
        { t: 'n^3 + 5n', f: (n) => n ** 3 + 5 * n, why: 'n^3 + 5n = (n^3 - n) + 6n' },
        { t: 'n^3 + 11n', f: (n) => n ** 3 + 11 * n, why: 'n^3 + 11n = (n^3 - n) + 12n' },
        { t: 'n^4 + 2n^3 - n^2 - 2n', f: (n) => n ** 4 + 2 * n ** 3 - n * n - 2 * n, why: 'n^4 + 2n^3 - n^2 - 2n = (n-1)n(n+1)(n+2)' },
      ];
      const e = rng.pick(F);
      let g = 0; for (let n = 2; n <= 30; n++) g = gcd(g, e.f(n));
      const { opcoes, correta } = mcOptions(rng, g, rng.shuffle([g / 2, g * 2, g / 3, g + 6, 2, 6, 12, 24, 30, 42].filter((v) => Number.isInteger(v) && v > 0 && v !== g)), { fill: () => rng.int(2, 60) });
      return {
        tipo: 'mc', enunciado: 'Qual é o maior inteiro positivo que divide ' + $(e.t) + ' para todo inteiro ' + $('n') + '?', opcoes, correta,
        solucao: 'Cota superior: a resposta divide ' + $('f(2) = ' + e.f(2)) + ' e ' + $('f(3) = ' + e.f(3)) + ' (e os demais valores), cujo mdc é ' + $(String(g)) + '. ' +
          'Cota inferior: ' + $(e.why) + '; analisando módulo cada fator primo de ' + $(g + ' = ' + ftex(g)) + ' (produtos de inteiros consecutivos, ou Fermat: ' + $('n^p \\equiv n \\pmod p') + '), mostra-se que ' + $(String(g)) + ' divide ' + $('f(n)') + ' para todo ' + $('n') + '. Resposta: ' + $(String(g)) + '.',
      };
    },
  },
  'ar-gen-soma-potencias-mod': {
    modulo: 'aplicacoes', titulo: 'Resto de uma soma de potências', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const m = rng.pick([3, 4, 5, 7, 9, 10, 11]), N = rng.int(20, 120), k = rng.int(2, 2000);
      let r = 0; for (let i = 1; i <= N; i++) r = (r + modpow(i, k, m)) % m;
      const full = Math.floor(N / m), rest = N % m;
      let cyc = 0; for (let i = 1; i <= m; i++) cyc = (cyc + modpow(i, k, m)) % m;
      let tail = 0; for (let i = 1; i <= rest; i++) tail = (tail + modpow(i, k, m)) % m;
      return {
        tipo: 'num', enunciado: 'Qual é o resto da divisão de ' + $('1^{' + k + '} + 2^{' + k + '} + \\cdots + ' + N + '^{' + k + '}') + ' por ' + $(String(m)) + '?', resposta: r,
        solucao: 'Módulo ' + m + ', ' + $('i^{' + k + '}') + ' só depende de ' + $('i \\bmod ' + m) + '. Os ' + N + ' termos formam ' + full + ' bloco(s) completo(s) de ' + m + ' resíduos e ' + rest + ' termo(s) extra(s). ' +
          'Um bloco completo soma ' + $('\\equiv ' + cyc + ' \\pmod{' + m + '}') + (rest ? ' e os termos extras ' + $('1^{' + k + '} + \\cdots + ' + rest + '^{' + k + '} \\equiv ' + tail) : '') + '. ' +
          'Total: ' + $(full + '\\cdot ' + cyc + (rest ? ' + ' + tail : '') + ' \\equiv ' + r + ' \\pmod{' + m + '}') + '.',
      };
    },
  },
};
