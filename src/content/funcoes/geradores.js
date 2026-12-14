// Geradores paramétricos — Números e Funções Reais (MA11)
// Cada gerador produz uma questão nova a cada semente. Respostas calculadas a partir dos parâmetros.
import { gcd, lcm, polyTex, fracStr } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- utilitários locais ----------
// Fração irredutível em TeX (sem $). (Não usar fracTex de math.js.)
const fr = (p, q) => {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (q === 1) return String(p);
  return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}';
};
const M = (s) => '$' + s + '$';
const pa = (n) => (n < 0 ? '(' + n + ')' : String(n));
// " + 3" / " - 3" / "" (para somar a uma expressão)
const sg = (n) => (n === 0 ? '' : n > 0 ? ' + ' + n : ' - ' + -n);
const isSq = (n) => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
const cap = (s) => (/^[a-zà-ú]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s);
const money = (x) => x.toFixed(2).replace('.', ',');
const moneyTex = (x) => x.toFixed(2).replace('.', '{,}');
// múltiplo racional de pi: (n/d)·pi em TeX
const piStr = (n, d) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  if (n === 0) return '0';
  const sgn = n < 0 ? '-' : ''; const a = Math.abs(n);
  const top = a === 1 ? '\\pi' : a + '\\pi';
  return d === 1 ? sgn + top : sgn + '\\frac{' + top + '}{' + d + '}';
};
const degPi = (deg) => piStr(deg, 180);

// valores notáveis
const MAG = { half: '\\frac{1}{2}', r2: '\\frac{\\sqrt{2}}{2}', r3: '\\frac{\\sqrt{3}}{2}', t30: '\\frac{\\sqrt{3}}{3}', one: '1', s3: '\\sqrt{3}' };
const sinMag = { 30: 'half', 45: 'r2', 60: 'r3' };
const cosMag = { 30: 'r3', 45: 'r2', 60: 'half' };
const tanMag = { 30: 't30', 45: 'one', 60: 's3' };
const signed = (s, key) => (s < 0 ? '-' : '') + MAG[key];

export default {
  // =====================================================================
  // 1. CONJUNTOS E LÓGICA
  // =====================================================================
  'fn-gen-inclusao-exclusao': {
    modulo: 'conjuntos-logica', titulo: 'Inclusão-exclusão com dois conjuntos', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const temas = [
        ['pessoas entrevistadas', 'consomem o produto A', 'consomem o produto B', 'consomem os dois produtos', 'não consomem nenhum dos dois'],
        ['alunos de uma escola', 'gostam de Matemática', 'gostam de Física', 'gostam das duas disciplinas', 'não gostam de nenhuma das duas'],
        ['professores de uma rede', 'usam o aplicativo X', 'usam o aplicativo Y', 'usam os dois aplicativos', 'não usam nenhum dos dois'],
        ['leitores de uma revista', 'leem a seção de esportes', 'leem a seção de cultura', 'leem as duas seções', 'não leem nenhuma das duas'],
      ];
      const [g, A, B, AB, nen] = rng.pick(temas);
      const c = rng.int(5, 40), a = c + rng.int(10, 70), b = c + rng.int(10, 70);
      const uni = a + b - c, total = uni + rng.int(2, 40);
      const nenhum = total - uni;
      const { opcoes, correta } = mcOptions(rng, nenhum, [total - a - b, a + b - c, total - c, nenhum + c, total - (a + b) + 2 * c].filter((x) => x >= 0),
        { fill: () => Math.max(0, nenhum + rng.intExcept(-12, 12, [0])) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Numa pesquisa com ${total} ${g}, ${a} ${A}, ${b} ${B} e ${c} ${AB}. Quantos ${nen}?`,
        solucao: `Sejam $A$ e $B$ os dois grupos. Pelo princípio da inclusão-exclusão,\n\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = ${a} + ${b} - ${c} = ${uni}.$$\n\nSubtraímos $n(A\\cap B)$ porque quem está nos dois grupos foi contado duas vezes. Os que não estão em nenhum formam o complementar: $${total} - ${uni} = ${nenhum}$.`,
      };
    },
  },

  'fn-gen-tres-conjuntos': {
    modulo: 'conjuntos-logica', titulo: 'Inclusão-exclusão com três conjuntos', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const x1 = rng.int(1, 20), x2 = rng.int(1, 20), x3 = rng.int(1, 20);
      const ab = rng.int(0, 10), ac = rng.int(0, 10), bc = rng.int(0, 10), z = rng.int(1, 8);
      const nA = x1 + ab + ac + z, nB = x2 + ab + bc + z, nC = x3 + ac + bc + z;
      const nAB = ab + z, nAC = ac + z, nBC = bc + z;
      const uni = x1 + x2 + x3 + ab + ac + bc + z;
      return {
        tipo: 'num', resposta: uni,
        enunciado: `Sabe-se que $n(A) = ${nA}$, $n(B) = ${nB}$, $n(C) = ${nC}$, $n(A \\cap B) = ${nAB}$, $n(A \\cap C) = ${nAC}$, $n(B \\cap C) = ${nBC}$ e $n(A \\cap B \\cap C) = ${z}$. Calcule $n(A \\cup B \\cup C)$.`,
        solucao: `Para três conjuntos, a inclusão-exclusão diz:\n\n$$n(A\\cup B\\cup C) = n(A)+n(B)+n(C) - n(A\\cap B) - n(A\\cap C) - n(B\\cap C) + n(A\\cap B\\cap C).$$\n\nSomando os três conjuntos, quem está em exatamente dois deles conta duas vezes (corrigimos subtraindo as interseções duas a duas); quem está nos três é somado 3 vezes e subtraído 3 vezes, então somamos de volta uma vez.\n\n$$${nA}+${nB}+${nC}-${nAB}-${nAC}-${nBC}+${z} = ${uni}.$$`,
      };
    },
  },

  'fn-gen-contrapositiva': {
    modulo: 'conjuntos-logica', titulo: 'Recíproca, contrapositiva e negação de uma implicação', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const T = [
        ['sobre um número inteiro $n$', '$n$ é múltiplo de 6', '$n$ não é múltiplo de 6', '$n$ é par', '$n$ é ímpar'],
        ['sobre um número real $x$', '$x > 3$', '$x \\leq 3$', '$x^2 > 9$', '$x^2 \\leq 9$'],
        ['sobre um quadrilátero $Q$', '$Q$ é um quadrado', '$Q$ não é um quadrado', '$Q$ é um retângulo', '$Q$ não é um retângulo'],
        ['sobre inteiros $a$ e $b$', '$a$ e $b$ são ímpares', '$a$ é par ou $b$ é par', '$ab$ é ímpar', '$ab$ é par'],
        ['sobre uma função $f:\\mathbb{R}\\to\\mathbb{R}$', '$f$ é estritamente crescente', '$f$ não é estritamente crescente', '$f$ é injetiva', '$f$ não é injetiva'],
        ['sobre um número real $x$', '$x^2 = x$', '$x^2 \\neq x$', '$x = 0$ ou $x = 1$', '$x \\neq 0$ e $x \\neq 1$'],
        ['sobre um número natural $n$', '$n$ é primo e maior que 2', '$n$ não é primo ou $n \\leq 2$', '$n$ é ímpar', '$n$ é par'],
        ['sobre um triângulo $T$', '$T$ é equilátero', '$T$ não é equilátero', '$T$ é isósceles', '$T$ não é isósceles'],
      ];
      const [ctx, P, nP, Q, nQ] = rng.pick(T);
      const modo = rng.pick(['contrapositiva', 'negação', 'recíproca']);
      const contra = `Se ${nQ}, então ${nP}.`, rec = `Se ${Q}, então ${P}.`, inv = `Se ${nP}, então ${nQ}.`;
      const neg = `${cap(P)} e ${nQ}.`;
      let corr, wr;
      if (modo === 'contrapositiva') { corr = contra; wr = [rec, inv, neg, `Se ${nQ}, então ${P}.`]; }
      else if (modo === 'negação') { corr = neg; wr = [contra, inv, rec, `${cap(nP)} e ${nQ}.`]; }
      else { corr = rec; wr = [contra, inv, neg, `Se ${nQ}, então ${P}.`]; }
      const { opcoes, correta } = mcOptions(rng, corr, wr);
      const expl = {
        'contrapositiva': `A contrapositiva de $p \\Rightarrow q$ é $\\neg q \\Rightarrow \\neg p$: trocamos a ordem **e** negamos as duas partes. Ela é **equivalente** à afirmação original (tem sempre o mesmo valor lógico).`,
        'negação': `A implicação $p \\Rightarrow q$ só é falsa quando $p$ é verdadeira e $q$ é falsa. Por isso $\\neg(p \\Rightarrow q) \\equiv p \\wedge \\neg q$. A negação de uma implicação **não** é outra implicação.`,
        'recíproca': `A recíproca de $p \\Rightarrow q$ é $q \\Rightarrow p$: apenas trocamos a ordem, sem negar. Atenção: a recíproca **não** é equivalente à original (pode ser falsa mesmo com a original verdadeira).`,
      }[modo];
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Considere a seguinte afirmação ${ctx}:\n\n"Se ${P}, então ${Q}."\n\nQual alternativa apresenta a **${modo}** dessa afirmação?`,
        solucao: `Sejam $p$: ${P}; e $q$: ${Q}.\n\n${expl}\n\nResposta: ${corr}`,
      };
    },
  },

  'fn-gen-negacao-quantificador': {
    modulo: 'conjuntos-logica', titulo: 'Negação de proposições com quantificadores', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const D = rng.pick(['\\mathbb{R}', '\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{Q}']);
      const e = rng.pick(['x^2', '2x + 1', 'x^3 - x', '|x|', 'x^2 - 4x', '\\sqrt{x^2 + 1}', '3x - 5']);
      const k = rng.int(-5, 9);
      const R = rng.pick([['>', '\\leq', '<'], ['\\geq', '<', '\\leq'], ['<', '\\geq', '>'], ['\\leq', '>', '\\geq']]);
      const q = rng.pick(['A', 'E']), qn = q === 'A' ? 'E' : 'A';
      const pre = (t) => (t === 'A' ? `\\forall x \\in ${D},\\; ` : `\\exists\\, x \\in ${D} \\text{ tal que } `);
      const S = (t, r) => M(pre(t) + `${e} ${r} ${k}`);
      const corr = S(qn, R[1]);
      const { opcoes, correta } = mcOptions(rng, corr, [S(q, R[1]), S(qn, R[0]), S(qn, R[2]), S(q, R[2])]);
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Qual é a negação da proposição ${S(q, R[0])}?`,
        solucao: `Para negar uma proposição quantificada: troque o quantificador ($\\forall \\leftrightarrow \\exists$) e negue a propriedade.\n\n- Quantificador: ${q === 'A' ? '"para todo" vira "existe"' : '"existe" vira "para todo"'}.\n- Propriedade: a negação de $${e} ${R[0]} ${k}$ é $${e} ${R[1]} ${k}$ (cuidado: a negação de "$${R[0]}$" é "$${R[1]}$", não "$${R[2]}$").\n\nResposta: ${corr}.`,
      };
    },
  },

  // =====================================================================
  // 2. NATURAIS, INTEIROS E RACIONAIS
  // =====================================================================
  'fn-gen-dizima-pura': {
    modulo: 'naturais-racionais', titulo: 'Dízima periódica simples → fração', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const k = rng.pick([1, 2, 2, 3]);
      let ds;
      for (;;) {
        ds = Array.from({ length: k }, () => rng.int(0, 9));
        if (ds.every((d) => d === ds[0])) { if (k === 1 && ds[0] >= 1 && ds[0] <= 8) break; continue; }
        break;
      }
      const Ps = ds.join(''), P = Number(Ps), I = rng.int(0, 4);
      const t = 10 ** k, den = t - 1, num = I * den + P;
      const corr = M(fr(num, den));
      const { opcoes, correta } = mcOptions(rng, corr, [M(fr(I * t + P, t)), M(fr(I * t + P, den)), M(fr(num, 10 * den)), M(fr(P, den + 1 + I))],
        { fill: () => M(fr(num + rng.intExcept(-6, 6, [0]), den)) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Qual fração irredutível é igual à dízima periódica $${I}{,}\\overline{${Ps}} = ${I}{,}${Ps}${Ps}${Ps}\\ldots$?`,
        solucao: `Seja $x = ${I}{,}${Ps}${Ps}\\ldots$ O período tem ${k} algarismo(s), então multiplicamos por $10^{${k}} = ${t}$:\n\n$$${t}x = ${I * t + P}{,}${Ps}${Ps}\\ldots$$\n\nSubtraindo $x$, a parte periódica se cancela:\n\n$$${den}x = ${I * t + P} - ${I} = ${num} \\implies x = \\frac{${num}}{${den}} = ${fr(num, den)}.$$`,
      };
    },
  },

  'fn-gen-dizima-composta': {
    modulo: 'naturais-racionais', titulo: 'Dízima periódica composta → fração', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const k = rng.pick([1, 2]), A = rng.int(0, 9), I = rng.int(0, 3);
      let ds;
      for (;;) {
        ds = Array.from({ length: k }, () => rng.int(0, 9));
        if (k === 1 && (ds[0] === 0 || ds[0] === 9 || ds[0] === A)) continue;
        if (k === 2 && (ds[0] === ds[1] || ds[1] === A)) continue;
        break;
      }
      const Ps = ds.join(''), P = Number(Ps), t = 10 ** k;
      const den = 10 * (t - 1);
      const big = (I * 10 + A) * t + P, small = I * 10 + A;
      const num = big - small;
      return {
        tipo: 'num', resposta: fracStr(num, den),
        enunciado: `Escreva a dízima periódica $${I}{,}${A}\\overline{${Ps}} = ${I}{,}${A}${Ps}${Ps}${Ps}\\ldots$ como fração irredutível $p/q$.`,
        solucao: `Seja $x = ${I}{,}${A}${Ps}${Ps}\\ldots$ Primeiro "empurramos" o anteperíodo para antes da vírgula: $10x = ${small}{,}${Ps}${Ps}\\ldots$ Depois avançamos um período inteiro: $${10 * t}x = ${big}{,}${Ps}${Ps}\\ldots$\n\nSubtraindo, as caudas iguais se cancelam:\n\n$$${10 * t}x - 10x = ${big} - ${small} \\implies ${den}x = ${num} \\implies x = \\frac{${num}}{${den}} = ${fr(num, den)}.$$`,
      };
    },
  },

  'fn-gen-ordenar-racionais': {
    modulo: 'naturais-racionais', titulo: 'Comparação e ordenação de racionais', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      let F;
      for (;;) {
        F = [0, 1, 2].map(() => { const q = rng.int(2, 12); return [rng.intExcept(-q, 2 * q, [0]), q]; });
        const v = F.map(([p, q]) => p / q);
        if (new Set(v.map((x) => x.toFixed(9))).size === 3 && F.every(([p, q]) => p % q !== 0)) break;
      }
      const L = ['a', 'b', 'c'];
      const order = [0, 1, 2].sort((i, j) => F[i][0] / F[i][1] - F[j][0] / F[j][1]);
      const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
      const st = (p) => M(p.map((i) => L[i]).join(' < '));
      const corr = st(order);
      const { opcoes, correta } = mcOptions(rng, corr, rng.shuffle(perms.map(st)).filter((s) => s !== corr));
      const m = F.reduce((acc, [, q]) => lcm(acc, q), 1);
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Sejam $a = ${fr(...F[0])}$, $b = ${fr(...F[1])}$ e $c = ${fr(...F[2])}$. Qual ordenação está correta?`,
        solucao: `Reduzimos ao mesmo denominador, $\\operatorname{mmc} = ${m}$:\n\n$$a = \\frac{${F[0][0] * m / F[0][1]}}{${m}},\\quad b = \\frac{${F[1][0] * m / F[1][1]}}{${m}},\\quad c = \\frac{${F[2][0] * m / F[2][1]}}{${m}}.$$\n\nCom denominadores iguais (e positivos), basta comparar os numeradores: ${corr}.`,
      };
    },
  },

  'fn-gen-entre-racionais': {
    modulo: 'naturais-racionais', titulo: 'Densidade: um racional entre dois racionais', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      let a, b, c, d;
      for (;;) {
        b = rng.int(3, 12); d = rng.int(3, 12); a = rng.int(1, b - 1); c = rng.int(1, d);
        if (a * d < b * c) break;
      }
      const lo = a / b, hi = c / d;
      const mid = fr(a * d + b * c, 2 * b * d);
      const cands = [[a - 1, b], [c + 1, d], [a * d + b * c, b * d], [2 * c + d, 2 * d], [a, 2 * b], [c * 3, d * 2], [a - b, b], [c + d, d]];
      const out = cands.filter(([p, q]) => p / q <= lo - 1e-9 || p / q >= hi + 1e-9).map(([p, q]) => M(fr(p, q)));
      const { opcoes, correta } = mcOptions(rng, M(mid), out, { fill: () => M(fr(c * 10 + rng.int(1, 30), d * 10)) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Qual dos números abaixo está estritamente entre $${fr(a, b)}$ e $${fr(c, d)}$?`,
        solucao: `Entre dois racionais $r < s$ sempre existe outro: a média $\\frac{r+s}{2}$ (isto é a **densidade** de $\\mathbb{Q}$). Aqui\n\n$$\\frac{1}{2}\\left(${fr(a, b)} + ${fr(c, d)}\\right) = \\frac{${a * d} + ${b * c}}{${2 * b * d}} = ${mid}.$$\n\nAs demais alternativas ficam fora do intervalo (compare reduzindo ao mesmo denominador).`,
      };
    },
  },

  // =====================================================================
  // 3. NÚMEROS REAIS
  // =====================================================================
  'fn-gen-abs-intervalo': {
    modulo: 'reais', titulo: 'Desigualdade com valor absoluto → intervalo', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(-6, 6), r = rng.int(1, 7);
      const rels = ['<', '\\leq', '>', '\\geq'];
      const rel = rng.pick(rels);
      const iv = (rl, c, rr) => {
        const L = c - rr, R = c + rr;
        if (rl === '<') return M(`]${L},\\, ${R}[`);
        if (rl === '\\leq') return M(`[${L},\\, ${R}]`);
        if (rl === '>') return M(`]-\\infty,\\, ${L}[\\, \\cup\\, ]${R},\\, +\\infty[`);
        return M(`]-\\infty,\\, ${L}]\\, \\cup\\, [${R},\\, +\\infty[`);
      };
      const corr = iv(rel, a, r);
      const wr = rels.filter((x) => x !== rel).map((x) => iv(x, a, r)).concat([iv(rel, -a, r)]);
      const { opcoes, correta } = mcOptions(rng, corr, wr, { fill: () => iv(rel, a, r + rng.intExcept(-1, 2, [0])) });
      const dentro = rel === '<' || rel === '\\leq';
      const op = rel === '>' ? '<' : '\\leq';
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O conjunto solução, em $\\mathbb{R}$, da inequação $|${polyTex([1, -a])}| ${rel} ${r}$ é:`,
        solucao: `$|x - c|$ é a **distância** de $x$ a $c$ na reta. Aqui $c = ${a}$, e queremos distância ${dentro ? 'menor' : 'maior'} ${rel.includes('eq') ? 'ou igual ' : ''}que ${r}.\n\n${dentro ? `Isso equivale a $-${r} ${rel} x - (${a}) ${rel} ${r}$, ou seja, $${a - r} ${rel} x ${rel} ${a + r}$.` : `Isso equivale a $x - (${a}) ${op} -${r}$ ou $x - (${a}) ${rel} ${r}$, ou seja, $x ${op} ${a - r}$ ou $x ${rel} ${a + r}$.`}\n\nResposta: ${corr}.`,
      };
    },
  },

  'fn-gen-abs-linear-inteiros': {
    modulo: 'reais', titulo: 'Inteiros que satisfazem |px + q| ≤ c', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = rng.int(1, 4), q = rng.intExcept(-9, 9, [0]), c = rng.int(1, 12);
      const lo = Math.ceil((-c - q) / p), hi = Math.floor((c - q) / p);
      const n = Math.max(0, hi - lo + 1);
      const ex = polyTex([p, q]);
      return {
        tipo: 'num', resposta: n,
        enunciado: `Quantos números **inteiros** satisfazem a inequação $|${ex}| \\leq ${c}$?`,
        solucao: `$|y| \\leq ${c} \\iff -${c} \\leq y \\leq ${c}$. Logo\n\n$$-${c} \\leq ${ex} \\leq ${c} \\iff ${-c - q} \\leq ${p === 1 ? '' : p}x \\leq ${c - q} \\iff ${fr(-c - q, p)} \\leq x \\leq ${fr(c - q, p)}.$$\n\nOs inteiros nesse intervalo vão de $${lo}$ a $${hi}$: são $${hi} - (${lo}) + 1 = ${n}$ inteiros.`,
      };
    },
  },

  'fn-gen-racionalizar': {
    modulo: 'reais', titulo: 'Racionalização com conjugado', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const pool = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
      let [a, b] = rng.sample(pool, 2); if (a < b) [a, b] = [b, a];
      const mais = rng.chance(0.5);
      const sa = `\\sqrt{${a}}`, sb = `\\sqrt{${b}}`;
      const F = (numS, den) => (den === 1 ? numS : den === -1 ? `-(${numS})` : den < 0 ? `-\\frac{${numS}}{${-den}}` : `\\frac{${numS}}{${den}}`);
      const conj = mais ? `${sa} - ${sb}` : `${sa} + ${sb}`;
      const other = mais ? `${sa} + ${sb}` : `${sa} - ${sb}`;
      const corr = M(F(conj, a - b));
      const { opcoes, correta } = mcOptions(rng, corr, [M(F(other, a - b)), M(F(conj, a + b)), M(F(conj, b - a)), M(F(other, a + b)), M(conj)]);
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Racionalizando o denominador de $\\dfrac{1}{${other}}$, obtemos:`,
        solucao: `Multiplicamos numerador e denominador pelo **conjugado** $${conj}$ e usamos $(u+v)(u-v) = u^2 - v^2$:\n\n$$\\frac{1}{${other}}\\cdot\\frac{${conj}}{${conj}} = \\frac{${conj}}{(${sa})^2 - (${sb})^2} = \\frac{${conj}}{${a} - ${b}} = ${F(conj, a - b)}.$$`,
      };
    },
  },

  'fn-gen-qual-racional': {
    modulo: 'reais', titulo: 'Identificar número racional entre irracionais', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const s = rng.pick([2, 3, 5, 6, 7]);
      const [u, v] = rng.sample([1, 2, 3, 4], 2);
      const a = s * u * u, b = s * v * v;
      const corr = M(`\\sqrt{${a}}\\cdot\\sqrt{${b}}`);
      const t = rng.pick([2, 3, 5, 6, 7].filter((x) => x !== s && !isSq(s * x)));
      const cands = [
        M(`\\sqrt{${a}} + \\sqrt{${b}}`),
        M(`\\dfrac{\\sqrt{${a}}}{${v}}`),
        M(`\\sqrt{${a}} - ${u}`),
        M(`\\sqrt{${a}}\\cdot\\sqrt{${t}}`),
        isSq(a + b) ? null : M(`\\sqrt{${a + b}}`),
        M(`${u} + \\sqrt{${b}}`),
      ].filter(Boolean);
      const { opcoes, correta } = mcOptions(rng, corr, rng.shuffle(cands));
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Os números $${a}$ e $${b}$ não são quadrados perfeitos. Qual dos números abaixo é **racional**?`,
        solucao: `Note que $${a} = ${s}\\cdot ${u * u}$ e $${b} = ${s}\\cdot ${v * v}$, logo $\\sqrt{${a}} = ${u === 1 ? '' : u}\\sqrt{${s}}$ e $\\sqrt{${b}} = ${v === 1 ? '' : v}\\sqrt{${s}}$.\n\n- $\\sqrt{${a}}\\cdot\\sqrt{${b}} = ${u * v}\\cdot ${s} = ${u * v * s}$: **racional**.\n- As demais são da forma $r + t\\sqrt{m}$ com $r, t$ racionais, $t \\neq 0$ e $m$ não quadrado perfeito; como $\\sqrt{m}$ é irracional, essas expressões são irracionais (se $r + t\\sqrt m = q \\in \\mathbb{Q}$, então $\\sqrt m = (q-r)/t \\in \\mathbb{Q}$, absurdo).`,
      };
    },
  },

  // =====================================================================
  // 4. FUNÇÕES: CONCEITO, COMPOSIÇÃO, INVERSA
  // =====================================================================
  'fn-gen-composicao': {
    modulo: 'funcoes-conceito', titulo: 'Valor de uma função composta', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.intExcept(-5, 5, [0]), b = rng.int(-6, 6), c = rng.int(1, 3), d = rng.int(-5, 5), k = rng.intExcept(-3, 3, [0]);
      const f = (x) => a * x + b, g = (x) => c * x * x + d;
      const fog = rng.chance(0.5);
      const ans = fog ? f(g(k)) : g(f(k)), other = fog ? g(f(k)) : f(g(k));
      const { opcoes, correta } = mcOptions(rng, ans, [other, f(k) * g(k), f(k) + g(k), fog ? f(k) : g(k)], { fill: () => ans + rng.intExcept(-8, 8, [0]) });
      const nome = fog ? '(f \\circ g)' : '(g \\circ f)';
      const cT = c === 1 ? '' : c + '\\cdot';
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Sejam $f(x) = ${polyTex([a, b])}$ e $g(x) = ${polyTex([c, 0, d])}$. O valor de $${nome}(${k})$ é:`,
        solucao: fog
          ? `$(f\\circ g)(${k}) = f(g(${k}))$: primeiro aplicamos $g$, depois $f$.\n\n$g(${k}) = ${cT}${pa(k)}^2${sg(d)} = ${g(k)}$. Depois $f(${g(k)}) = ${a}\\cdot ${pa(g(k))}${sg(b)} = ${ans}$.`
          : `$(g\\circ f)(${k}) = g(f(${k}))$: primeiro aplicamos $f$, depois $g$.\n\n$f(${k}) = ${a}\\cdot ${pa(k)}${sg(b)} = ${f(k)}$. Depois $g(${f(k)}) = ${cT}${pa(f(k))}^2${sg(d)} = ${ans}$.`,
      };
    },
  },

  'fn-gen-inversa-homografica': {
    modulo: 'funcoes-conceito', titulo: 'Inversa de uma função homográfica', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let a, b, c, d;
      do { a = rng.int(-4, 4); b = rng.int(-5, 5); c = rng.pick([-3, -2, -1, 1, 2, 3]); d = rng.intExcept(-5, 5, [0]); } while (a * d - b * c === 0);
      const fx = (n1, n0, d1, d0, v = 'x') => `\\dfrac{${polyTex([n1, n0], v)}}{${polyTex([d1, d0], v)}}`;
      const corrT = [d, -b, -c, a];
      const ev = ([n1, n0, d1, d0], x) => (n1 * x + n0) / (d1 * x + d0);
      const same = (T) => [0.37, 1.91, -2.3, 4.7].every((x) => Math.abs(ev(T, x) - ev(corrT, x)) < 1e-9);
      const wrT = [[c, d, a, b], [d, b, c, -a], [a, -b, -c, d], [-d, b, -c, a], [d, -b, c, a], [-b, d, a, -c]]
        .filter((T) => !(T[2] === 0 && T[3] === 0) && !(T[0] === 0 && T[1] === 0) && !same(T));
      const { opcoes, correta } = mcOptions(rng, M(fx(...corrT)), wrT.map((T) => M(fx(...T))));
      const xd = fr(-d, c), xa = fr(a, c);
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `A função $f: \\mathbb{R}\\setminus\\{${xd}\\} \\to \\mathbb{R}\\setminus\\{${xa}\\}$, $f(x) = ${fx(a, b, c, d)}$, é bijetiva. Sua inversa é $f^{-1}(x) =$`,
        solucao: `Escrevemos $y = ${fx(a, b, c, d)}$ e isolamos $x$:\n\n$$y(${polyTex([c, d])}) = ${polyTex([a, b])} \\implies x(${polyTex([c, -a], 'y')}) = ${polyTex([-d, b], 'y')} \\implies x = ${fx(-d, b, c, -a, 'y')} = ${fx(d, -b, -c, a, 'y')}.$$\n\nTrocando o nome da variável: $f^{-1}(x) = ${fx(...corrT)}$. (Regra prática: para $\\frac{ax+b}{cx+d}$ a inversa é $\\frac{dx-b}{-cx+a}$.)`,
      };
    },
  },

  'fn-gen-dominio': {
    modulo: 'funcoes-conceito', titulo: 'Domínio de funções com raiz e fração', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const S = (cond) => M(`\\{x \\in \\mathbb{R} \\mid ${cond}\\}`);
      if (rng.chance(0.6)) {
        const a = rng.int(-5, 5), b = a + rng.intExcept(-4, 4, [0]);
        let corr, wr;
        if (b > a) {
          corr = S(`x \\geq ${a} \\text{ e } x \\neq ${b}`);
          wr = [S(`x \\geq ${a}`), S(`x > ${a} \\text{ e } x \\neq ${b}`), S(`x \\neq ${b}`), S(`x \\leq ${a}`), S(`x > ${b}`)];
        } else {
          corr = S(`x \\geq ${a}`);
          wr = [S(`x > ${a}`), S(`x \\neq ${b}`), S(`x \\geq ${b}`), S(`x \\leq ${a}`), S(`x \\leq ${b}`)];
        }
        const { opcoes, correta } = mcOptions(rng, corr, wr);
        return {
          tipo: 'mc', opcoes, correta,
          enunciado: `O domínio (maior subconjunto de $\\mathbb{R}$ onde a lei faz sentido) de $f(x) = \\dfrac{\\sqrt{${polyTex([1, -a])}}}{${polyTex([1, -b])}}$ é:`,
          solucao: `Duas condições:\n\n1. Radicando não negativo: $${polyTex([1, -a])} \\geq 0 \\iff x \\geq ${a}$.\n2. Denominador não nulo: $x \\neq ${b}$.\n\n${b > a ? `Como $${b} > ${a}$, o ponto $x = ${b}$ está dentro de $[${a}, +\\infty[$ e precisa ser excluído.` : `Como $${b} < ${a}$, o ponto $x = ${b}$ já está fora de $[${a}, +\\infty[$; a segunda condição não exclui mais nada.`}\n\nDomínio: ${corr}.`,
        };
      }
      const k = rng.int(1, 6), n = k * k;
      const corr = S(`x < -${k} \\text{ ou } x > ${k}`);
      const { opcoes, correta } = mcOptions(rng, corr, [S(`-${k} < x < ${k}`), S(`x \\leq -${k} \\text{ ou } x \\geq ${k}`), S(`x > ${k}`), S(`x \\neq \\pm ${k}`)]);
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O domínio de $f(x) = \\dfrac{1}{\\sqrt{x^2 - ${n}}}$ é:`,
        solucao: `A raiz está no denominador, então o radicando deve ser **estritamente** positivo: $x^2 - ${n} > 0 \\iff x^2 > ${n} \\iff |x| > ${k}$, isto é, $x < -${k}$ ou $x > ${k}$. (Com $\\geq$ o denominador se anularia em $x = \\pm ${k}$.)`,
      };
    },
  },

  'fn-gen-injetiva': {
    modulo: 'funcoes-conceito', titulo: 'Reconhecer função injetiva', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const a = rng.intExcept(-5, 5, [0]), b = rng.int(-6, 6), c = rng.intExcept(-6, 6, [0]), p = rng.int(1, 5);
      const nm = rng.pick(['f', 'g', 'h', 'F', 'T', '\\varphi']);
      const F = (s) => M(`${nm}(x) = ${s}`);
      const tipo = rng.int(0, 2);
      const corrS = [polyTex([a, b]), polyTex([1, 0, 0, c]), polyTex([1, 0, p, 0])][tipo];
      const wr = [polyTex([1, 0, c]), `|${polyTex([1, -c])}|`, polyTex([1, -2 * c, 0]), polyTex([1, 0, -p, 0]), polyTex([1, 0, 0, 0, c]), polyTex([-1, 0, c])];
      const { opcoes, correta } = mcOptions(rng, F(corrS), rng.shuffle(wr).map(F));
      const just = [
        `$f(x_1) = f(x_2) \\Rightarrow ${a}x_1 = ${a}x_2 \\Rightarrow x_1 = x_2$ (pois $${a} \\neq 0$).`,
        `$x^3$ é estritamente crescente: $x_1 < x_2 \\Rightarrow x_1^3 < x_2^3$, e somar uma constante preserva isso.`,
        `$x^3$ e $${p === 1 ? '' : p}x$ são estritamente crescentes, e a soma de funções estritamente crescentes é estritamente crescente, logo injetiva.`,
      ][tipo];
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Qual das funções $${nm}: \\mathbb{R} \\to \\mathbb{R}$ abaixo é **injetiva**?`,
        solucao: `$f$ é injetiva quando $x_1 \\neq x_2 \\Rightarrow f(x_1) \\neq f(x_2)$.\n\nA correta é ${F(corrS)}: ${just}\n\nAs outras falham: quadráticas e funções modulares têm eixo de simetria (pontos simétricos têm a mesma imagem); $x^4 + c$ é par; $x^3 - ${p === 1 ? '' : p}x$ se anula em $0$ e em $\\pm\\sqrt{${p}}$.`,
      };
    },
  },

  // =====================================================================
  // 5. FUNÇÃO AFIM
  // =====================================================================
  'fn-gen-afim-dois-pontos': {
    modulo: 'afim', titulo: 'Função afim determinada por dois valores', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const x1 = rng.int(-5, 5), x2 = rng.intExcept(-5, 5, [x1]), y1 = rng.int(-10, 10), y2 = rng.int(-10, 10);
      const x3 = rng.intExcept(-8, 8, [x1, x2]);
      const num = y1 * (x2 - x1) + (y2 - y1) * (x3 - x1), den = x2 - x1;
      return {
        tipo: 'num', resposta: fracStr(num, den),
        enunciado: `Uma função afim $f$ satisfaz $f(${x1}) = ${y1}$ e $f(${x2}) = ${y2}$. Calcule $f(${x3})$ (se não for inteiro, responda como fração $p/q$).`,
        solucao: `Taxa de variação: $a = \\dfrac{f(${x2}) - f(${x1})}{${x2} - (${x1})} = \\dfrac{${y2 - y1}}{${x2 - x1}} = ${fr(y2 - y1, x2 - x1)}$.\n\nEm uma função afim, o acréscimo de $f$ é proporcional ao acréscimo de $x$:\n\n$$f(${x3}) = f(${x1}) + a\\,(${x3} - (${x1})) = ${y1} + ${fr(y2 - y1, x2 - x1)}\\cdot ${pa(x3 - x1)} = ${fr(num, den)}.$$`,
      };
    },
  },

  'fn-gen-afim-lei': {
    modulo: 'afim', titulo: 'Lei da função afim pelo gráfico (dois pontos)', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.intExcept(-6, 6, [0]), b = rng.int(-9, 9);
      const x1 = rng.int(-4, 4), x2 = rng.intExcept(-4, 4, [x1]);
      const y1 = a * x1 + b, y2 = a * x2 + b;
      const F = (p, q) => M(`f(x) = ${polyTex([p, q])}`);
      const { opcoes, correta } = mcOptions(rng, F(a, b), [F(b === 0 ? a + 1 : b, a), F(a, -b), F(-a, b), F(a, y1 === b ? b + a : y1), F(2 * a, b)],
        { fill: () => F(a + rng.intExcept(-2, 2, [0]), b + rng.int(-2, 2)) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O gráfico de uma função afim $f$ passa pelos pontos $(${x1}, ${y1})$ e $(${x2}, ${y2})$. Qual é a lei de $f$?`,
        solucao: `$a = \\dfrac{${y2} - (${y1})}{${x2} - (${x1})} = \\dfrac{${y2 - y1}}{${x2 - x1}} = ${a}$.\n\nDe $f(${x1}) = ${y1}$: $${a}\\cdot ${pa(x1)} + b = ${y1} \\Rightarrow b = ${b}$.\n\nLogo $f(x) = ${polyTex([a, b])}$. Confira: $f(${x2}) = ${a}\\cdot${pa(x2)}${sg(b)} = ${y2}$.`,
      };
    },
  },

  'fn-gen-tarifa': {
    modulo: 'afim', titulo: 'Modelagem com função afim (tarifa)', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const F = rng.pick([3.5, 4, 4.5, 5, 5.5, 6]), p = rng.pick([1.8, 2, 2.2, 2.5, 2.75, 3, 3.2]), d = rng.int(3, 30);
      const tot = Math.round((F + p * d) * 100) / 100;
      const serv = rng.pick([['Um táxi', 'quilômetro rodado', 'uma corrida de', 'km'], ['Uma empresa de frete', 'quilômetro percorrido', 'um frete de', 'km'], ['Um estacionamento', 'hora de permanência', 'uma permanência de', 'horas']]);
      if (rng.chance(0.5)) {
        return {
          tipo: 'num', resposta: tot, tolerancia: 0.01,
          enunciado: `${serv[0]} cobra uma taxa fixa de ${money(F)} reais mais ${money(p)} reais por ${serv[1]}. Quanto custa, em reais, ${serv[2]} ${d} ${serv[3]}?`,
          solucao: `O preço é uma função afim da quantidade $x$: $P(x) = ${moneyTex(p)}\\,x + ${moneyTex(F)}$ (a taxa fixa é o valor inicial e o preço unitário é a taxa de variação).\n\n$P(${d}) = ${moneyTex(p)}\\cdot ${d} + ${moneyTex(F)} = ${moneyTex(p * d)} + ${moneyTex(F)} = ${moneyTex(tot)}$ reais.`,
        };
      }
      return {
        tipo: 'num', resposta: d,
        enunciado: `${serv[0]} cobra uma taxa fixa de ${money(F)} reais mais ${money(p)} reais por ${serv[1]}. Um cliente pagou ${money(tot)} reais. Quantos ${serv[3]} foram cobrados?`,
        solucao: `$P(x) = ${moneyTex(p)}\\,x + ${moneyTex(F)}$. Resolvendo $P(x) = ${moneyTex(tot)}$:\n\n$$${moneyTex(p)}\\,x = ${moneyTex(tot)} - ${moneyTex(F)} = ${moneyTex(tot - F)} \\implies x = \\frac{${moneyTex(tot - F)}}{${moneyTex(p)}} = ${d}.$$`,
      };
    },
  },

  'fn-gen-acrescimos': {
    modulo: 'afim', titulo: 'Acréscimos proporcionais na função afim', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const a = rng.intExcept(-6, 6, [0]);
      const x1 = rng.int(-5, 8), x2 = rng.intExcept(-5, 8, [x1]), x3 = rng.int(-5, 12), x4 = rng.intExcept(-5, 12, [x3]);
      const D = a * (x1 - x2), ans = a * (x3 - x4);
      return {
        tipo: 'num', resposta: ans,
        enunciado: `Seja $f: \\mathbb{R} \\to \\mathbb{R}$ uma função afim tal que $f(${x1}) - f(${x2}) = ${D}$. Calcule $f(${x3}) - f(${x4})$.`,
        solucao: `Se $f(x) = ax + b$, então $f(u) - f(v) = a(u - v)$: o acréscimo de $f$ só depende do acréscimo de $x$ (o $b$ some!).\n\n$f(${x1}) - f(${x2}) = a\\cdot ${pa(x1 - x2)} = ${D} \\Rightarrow a = ${a}$.\n\n$f(${x3}) - f(${x4}) = ${a}\\cdot ${pa(x3 - x4)} = ${ans}$.`,
      };
    },
  },

  // =====================================================================
  // 6. FUNÇÃO QUADRÁTICA
  // =====================================================================
  'fn-gen-vertice': {
    modulo: 'quadratica', titulo: 'Vértice da parábola', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.intExcept(-3, 3, [0]), h = rng.intExcept(-5, 5, [0]), k = rng.int(-9, 9);
      const b = -2 * a * h, c = a * h * h + k;
      const P = (x, y) => M(`(${x},\\, ${y})`);
      const { opcoes, correta } = mcOptions(rng, P(h, k), [P(-h, k), P(h, -k), P(k, h), P(h, c), P(-h, -k)], { fill: () => P(h + rng.intExcept(-2, 2, [0]), k) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O vértice da parábola $y = ${polyTex([a, b, c])}$ é o ponto:`,
        solucao: `$x_V = -\\dfrac{b}{2a} = -\\dfrac{${b}}{2\\cdot ${pa(a)}} = ${h}$ e $y_V = f(${h}) = ${a}\\cdot${pa(h)}^2 ${sg(b)}\\cdot${pa(h)}${sg(c)} = ${k}$.\n\nOu pela forma canônica: $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}(${polyTex([1, -h])})^2${sg(k)}$, de onde se lê $V = (${h}, ${k})$.`,
      };
    },
  },

  'fn-gen-maxmin': {
    modulo: 'quadratica', titulo: 'Valor máximo ou mínimo', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const a = rng.intExcept(-3, 3, [0]), h = rng.int(-5, 5), k = rng.int(-9, 9);
      const b = -2 * a * h, c = a * h * h + k;
      const tp = a < 0 ? 'máximo' : 'mínimo', ot = a < 0 ? 'mínimo' : 'máximo';
      const O = (t, v) => `Valor ${t} igual a $${v}$`;
      const { opcoes, correta } = mcOptions(rng, O(tp, k), [O(ot, k), O(tp, -k), O(tp, c), O(ot, c), O(tp, h)], { fill: () => O(tp, k + rng.intExcept(-3, 3, [0])) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Sobre a função $f(x) = ${polyTex([a, b, c])}$, definida em $\\mathbb{R}$, é correto afirmar que ela tem:`,
        solucao: `Como $a = ${a} ${a < 0 ? '< 0' : '> 0'}$, a parábola tem concavidade voltada para ${a < 0 ? 'baixo' : 'cima'}, então o vértice é ponto de **${tp}**.\n\n$x_V = -\\dfrac{b}{2a} = ${h}$ e o valor ${tp} é $f(${h}) = ${k}$ (equivalentemente, $-\\Delta/4a$).`,
      };
    },
  },

  'fn-gen-delta-param': {
    modulo: 'quadratica', titulo: 'Discriminante e parâmetro', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const b = rng.intExcept(-9, 9, [0]);
      const t = fr(b * b, 4);
      const modo = rng.pick([['duas raízes reais distintas', `m < ${t}`, '> 0'], ['nenhuma raiz real', `m > ${t}`, '< 0'], ['uma raiz real dupla', `m = ${t}`, '= 0']]);
      const all = [`m < ${t}`, `m > ${t}`, `m = ${t}`, `m < ${fr(b * b, 2)}`, `m > -${t}`, `m \\leq ${t}`, `m \\geq ${t}`];
      const { opcoes, correta } = mcOptions(rng, M(modo[1]), rng.shuffle(all.filter((s) => s !== modo[1])).map(M));
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Para quais valores reais de $m$ a equação $${polyTex([1, b, 0])} + m = 0$ tem ${modo[0]}?`,
        solucao: `$\\Delta = b^2 - 4ac = ${pa(b)}^2 - 4\\cdot 1\\cdot m = ${b * b} - 4m$.\n\nQueremos $\\Delta ${modo[2]}$: $${b * b} - 4m ${modo[2]} \\iff ${modo[1]}$.\n\n(Lembre: $\\Delta > 0$, duas raízes reais distintas; $\\Delta = 0$, raiz dupla; $\\Delta < 0$, nenhuma raiz real.)`,
      };
    },
  },

  'fn-gen-cerca': {
    modulo: 'quadratica', titulo: 'Otimização: área máxima com cerca', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const j = rng.int(3, 25), L = 8 * j;
      if (rng.chance(0.5)) {
        const A = (L * L) / 16;
        return {
          tipo: 'num', resposta: A,
          enunciado: `Com ${L} m de tela, deseja-se cercar um terreno retangular (os quatro lados). Qual é a maior área possível, em m²?`,
          solucao: `Lados $x$ e $y$ com $2x + 2y = ${L}$, logo $y = ${L / 2} - x$ e a área é\n\n$$A(x) = x(${L / 2} - x) = -x^2 + ${L / 2}x.$$\n\nParábola com $a < 0$: máximo no vértice $x_V = \\dfrac{${L / 2}}{2} = ${L / 4}$. Então $y = ${L / 4}$ (um quadrado!) e $A_{\\max} = ${L / 4}^2 = ${A}$ m².`,
        };
      }
      const A = (L * L) / 8;
      return {
        tipo: 'num', resposta: A,
        enunciado: `Um fazendeiro tem ${L} m de cerca para fechar um pasto retangular aproveitando um muro reto como um dos lados (o muro não precisa de cerca). Qual é a maior área possível, em m²?`,
        solucao: `Sejam $x$ os dois lados perpendiculares ao muro e $y$ o lado paralelo: $2x + y = ${L}$, logo $y = ${L} - 2x$.\n\n$$A(x) = x(${L} - 2x) = -2x^2 + ${L}x.$$\n\nMáximo no vértice: $x_V = -\\dfrac{${L}}{2\\cdot(-2)} = ${L / 4}$, $y = ${L / 2}$ e $A_{\\max} = ${L / 4}\\cdot ${L / 2} = ${A}$ m².`,
      };
    },
  },

  'fn-gen-soma-produto': {
    modulo: 'quadratica', titulo: 'Soma e produto das raízes', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const r = rng.intExcept(-7, 7, [0]), s = rng.intExcept(-7, 7, [0, -r]);
      const S = r + s, P = r * s;
      const eq = polyTex([1, -S, P]);
      const modo = rng.int(0, 2);
      if (modo === 0) return {
        tipo: 'num', resposta: S * S - 2 * P,
        enunciado: `Sejam $x_1$ e $x_2$ as raízes de $${eq} = 0$. Sem resolver a equação, calcule $x_1^2 + x_2^2$.`,
        solucao: `Soma e produto: $x_1 + x_2 = -\\frac{b}{a} = ${S}$ e $x_1 x_2 = \\frac{c}{a} = ${P}$.\n\n$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = ${pa(S)}^2 - 2\\cdot${pa(P)} = ${S * S - 2 * P}.$$`,
      };
      if (modo === 1) return {
        tipo: 'num', resposta: fracStr(S, P),
        enunciado: `Sejam $x_1$ e $x_2$ as raízes de $${eq} = 0$. Calcule $\\dfrac{1}{x_1} + \\dfrac{1}{x_2}$ (responda como fração $p/q$, se necessário).`,
        solucao: `$x_1 + x_2 = ${S}$ e $x_1x_2 = ${P}$.\n\n$$\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1x_2} = \\frac{${S}}{${P}} = ${fr(S, P)}.$$`,
      };
      return {
        tipo: 'num', resposta: S * S - 4 * P,
        enunciado: `Sejam $x_1$ e $x_2$ as raízes de $${eq} = 0$. Calcule $(x_1 - x_2)^2$.`,
        solucao: `$(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2 = ${pa(S)}^2 - 4\\cdot${pa(P)} = ${S * S - 4 * P}$ (que é exatamente o discriminante $\\Delta$ quando $a = 1$).`,
      };
    },
  },

  // =====================================================================
  // 7. POLINÔMIOS
  // =====================================================================
  'fn-gen-resto': {
    modulo: 'polinomiais', titulo: 'Teorema do Resto', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const deg = rng.pick([3, 4]);
      const co = Array.from({ length: deg + 1 }, (_, i) => (i === 0 ? rng.intExcept(-3, 3, [0]) : rng.int(-5, 5)));
      const P = (x) => co.reduce((acc, c) => acc * x + c, 0);
      const a = rng.intExcept(-3, 3, [0]);
      const ans = P(a);
      const { opcoes, correta } = mcOptions(rng, ans, [P(-a), P(0), P(1), -ans], { fill: () => ans + rng.intExcept(-10, 10, [0]) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Qual é o resto da divisão de $P(x) = ${polyTex(co)}$ por $${polyTex([1, -a])}$?`,
        solucao: `**Teorema do Resto:** o resto da divisão de $P(x)$ por $x - a$ é $P(a)$ (pois $P(x) = (x-a)Q(x) + r$; basta fazer $x = a$).\n\nAqui $a = ${a}$ (atenção ao sinal: $${polyTex([1, -a])} = x - (${a})$):\n\n$$P(${a}) = ${ans}.$$`,
      };
    },
  },

  'fn-gen-briot': {
    modulo: 'polinomiais', titulo: 'Dispositivo de Briot-Ruffini', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const co = [rng.intExcept(-3, 3, [0]), rng.int(-6, 6), rng.int(-6, 6), rng.int(-9, 9)];
      const a = rng.intExcept(-3, 3, [0]);
      const div = (r) => { const q = [co[0]]; for (let i = 1; i < co.length; i++) q.push(q[i - 1] * r + co[i]); return { q: q.slice(0, -1), r: q[q.length - 1] }; };
      const { q, r } = div(a), w = div(-a);
      const O = (qq, rr) => `$Q(x) = ${polyTex(qq)}$ e $R = ${rr}$`;
      const q2 = q.slice(); q2[1] += rng.intExcept(-2, 2, [0]);
      const { opcoes, correta } = mcOptions(rng, O(q, r), [O(w.q, w.r), O(q, w.r), O(w.q, r), O(q2, r), O(q, r + a)]);
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Na divisão de $P(x) = ${polyTex(co)}$ por $${polyTex([1, -a])}$, o quociente $Q(x)$ e o resto $R$ são:`,
        solucao: `Briot-Ruffini com a raiz do divisor, $a = ${a}$. Baixamos o primeiro coeficiente e, repetidamente, multiplicamos por $${a}$ e somamos ao próximo:\n\n- $${co[0]}$\n- $${co[0]}\\cdot${pa(a)} + ${pa(co[1])} = ${q[1]}$\n- $${q[1]}\\cdot${pa(a)} + ${pa(co[2])} = ${q[2]}$\n- $${q[2]}\\cdot${pa(a)} + ${pa(co[3])} = ${r}$ (resto)\n\nLogo $Q(x) = ${polyTex(q)}$ e $R = ${r}$. Conferência: $R = P(${a})$, pelo Teorema do Resto.`,
      };
    },
  },

  'fn-gen-girard': {
    modulo: 'polinomiais', titulo: 'Relações de Girard (grau 3)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let rs;
      do { rs = [rng.intExcept(-5, 5, [0]), rng.intExcept(-5, 5, [0]), rng.intExcept(-5, 5, [0])]; } while (new Set(rs).size < 2);
      const [r1, r2, r3] = rs, A = rng.pick([1, 1, 2, -1, 3]);
      const s1 = r1 + r2 + r3, s2 = r1 * r2 + r1 * r3 + r2 * r3, s3 = r1 * r2 * r3;
      const co = [A, -A * s1, A * s2, -A * s3];
      const base = `Sejam $x_1, x_2, x_3$ as raízes de $${polyTex(co)} = 0$.`;
      const gir = `Girard (para $ax^3+bx^2+cx+d$): $x_1+x_2+x_3 = -\\frac{b}{a} = ${s1}$, $x_1x_2+x_1x_3+x_2x_3 = \\frac{c}{a} = ${s2}$ e $x_1x_2x_3 = -\\frac{d}{a} = ${s3}$.`;
      if (rng.chance(0.5)) return {
        tipo: 'num', resposta: s1 * s1 - 2 * s2,
        enunciado: `${base} Calcule $x_1^2 + x_2^2 + x_3^2$.`,
        solucao: `${gir}\n\n$$x_1^2+x_2^2+x_3^2 = (x_1+x_2+x_3)^2 - 2(x_1x_2+x_1x_3+x_2x_3) = ${pa(s1)}^2 - 2\\cdot${pa(s2)} = ${s1 * s1 - 2 * s2}.$$`,
      };
      return {
        tipo: 'num', resposta: fracStr(s2, s3),
        enunciado: `${base} Calcule $\\dfrac{1}{x_1} + \\dfrac{1}{x_2} + \\dfrac{1}{x_3}$ (como fração $p/q$, se necessário).`,
        solucao: `${gir}\n\n$$\\frac{1}{x_1}+\\frac{1}{x_2}+\\frac{1}{x_3} = \\frac{x_2x_3 + x_1x_3 + x_1x_2}{x_1x_2x_3} = \\frac{${s2}}{${s3}} = ${fr(s2, s3)}.$$`,
      };
    },
  },

  'fn-gen-k-raiz': {
    modulo: 'polinomiais', titulo: 'Parâmetro para que um número seja raiz', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.intExcept(-3, 3, [0]), b = rng.int(-4, 4), k = rng.intExcept(-8, 8, [0]);
      const d = -(a ** 3 + b * a * a + k * a);
      const bT = b === 0 ? '' : (b > 0 ? ' + ' : ' - ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x^2';
      const Pk = `x^3${bT} + kx${sg(d)}`;
      const cst = a ** 3 + b * a * a + d;
      const aa = Math.abs(a) === 1 ? '' : Math.abs(a);
      return {
        tipo: 'num', resposta: k,
        enunciado: `Determine o valor de $k$ para que $${a}$ seja raiz de $P(x) = ${Pk}$.`,
        solucao: `$${a}$ é raiz $\\iff P(${a}) = 0$:\n\n$$${pa(a)}^3 ${b ? sg(b) + '\\cdot' + pa(a) + '^2' : ''} + k\\cdot${pa(a)}${sg(d)} = 0 \\implies ${cst} ${a > 0 ? '+' : '-'} ${aa}k = 0 \\implies k = ${k}.$$`,
      };
    },
  },

  // =====================================================================
  // 8. EXPONENCIAL
  // =====================================================================
  'fn-gen-eq-exp': {
    modulo: 'exponencial', titulo: 'Equação exponencial (mesma base)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const b = rng.pick([2, 3]);
      const maxE = b === 2 ? 5 : 4;
      let m, n, p, q, s, t;
      do {
        m = rng.int(1, maxE); n = rng.intExcept(1, maxE, [m]); p = rng.int(1, 3); s = rng.int(1, 3); q = rng.int(-4, 4); t = rng.int(-4, 4);
      } while (m * p === n * s);
      const A = b ** m, B = b ** n;
      const num = n * t - m * q, den = m * p - n * s;
      return {
        tipo: 'num', resposta: fracStr(num, den),
        enunciado: `Resolva em $\\mathbb{R}$: $\\;${A}^{${polyTex([p, q])}} = ${B}^{${polyTex([s, t])}}$. (Responda com o valor de $x$; use fração $p/q$ se necessário.)`,
        solucao: `Escrevemos tudo na base $${b}$: $${A} = ${b}^{${m}}$ e $${B} = ${b}^{${n}}$.\n\n$$${b}^{${m}(${polyTex([p, q])})} = ${b}^{${n}(${polyTex([s, t])})}.$$\n\nComo $x \\mapsto ${b}^x$ é injetiva, igualamos os expoentes: $${polyTex([m * p, m * q])} = ${polyTex([n * s, n * t])}$, logo $${den}x = ${num}$ e $x = ${fr(num, den)}$.`,
      };
    },
  },

  'fn-gen-meia-vida': {
    modulo: 'exponencial', titulo: 'Crescimento e decaimento exponencial', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const T = rng.pick([2, 3, 4, 5, 6, 8, 10]), k = rng.int(1, 6), t = k * T;
      if (rng.chance(0.5)) {
        const P0 = rng.int(1, 9) * 100, ans = P0 * 2 ** k;
        return {
          tipo: 'num', resposta: ans,
          enunciado: `Uma cultura de bactérias dobra de tamanho a cada ${T} horas. Se hoje há ${P0} bactérias, quantas haverá daqui a ${t} horas?`,
          solucao: `Modelo: $P(t) = P_0\\cdot 2^{t/${T}}$ (a cada ${T} h a população é multiplicada por 2).\n\n$P(${t}) = ${P0}\\cdot 2^{${t}/${T}} = ${P0}\\cdot 2^{${k}} = ${P0}\\cdot ${2 ** k} = ${ans}$.`,
        };
      }
      const c = rng.int(1, 20), m0 = c * 2 ** k;
      return {
        tipo: 'num', resposta: c,
        enunciado: `Um material radioativo tem meia-vida de ${T} anos. Partindo de ${m0} g, quantos gramas restarão após ${t} anos?`,
        solucao: `Meia-vida $T$: a cada $T$ anos a massa cai pela metade, $m(t) = m_0\\left(\\frac{1}{2}\\right)^{t/${T}}$.\n\n$m(${t}) = ${m0}\\cdot\\left(\\frac{1}{2}\\right)^{${k}} = \\frac{${m0}}{${2 ** k}} = ${c}$ g.`,
      };
    },
  },

  'fn-gen-juros-compostos': {
    modulo: 'exponencial', titulo: 'Juros compostos', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const C = rng.int(1, 10) * 1000, i = rng.pick([1, 2, 3, 4, 5, 10]), n = rng.int(2, 6);
      const Mt = Math.round(C * (1 + i / 100) ** n * 100) / 100;
      const fat = (1 + i / 100).toFixed(2).replace('.', '{,}');
      return {
        tipo: 'num', resposta: Mt, tolerancia: 0.02,
        enunciado: `Um capital de ${C} reais é aplicado a juros compostos de ${i}% ao mês. Qual o montante, em reais, após ${n} meses? (Arredonde para centavos.)`,
        solucao: `A cada mês o saldo é multiplicado por $1 + \\frac{${i}}{100} = ${fat}$, então o montante é uma função exponencial do tempo:\n\n$$M(n) = C(1+i)^n = ${C}\\cdot ${fat}^{${n}} \\approx ${moneyTex(Mt)}.$$`,
      };
    },
  },

  'fn-gen-ineq-exp': {
    modulo: 'exponencial', titulo: 'Inequação exponencial e monotonicidade', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(2, 5), frac = rng.chance(0.5);
      const a = rng.intExcept(-5, 5, [0]), c = rng.intExcept(-5, 5, [0, -a, a]);
      const rel = rng.pick(['>', '<']);
      const base = frac ? `\\left(\\frac{1}{${n}}\\right)` : `${n}`;
      const flip = frac ? (rel === '>' ? '<' : '>') : rel;
      const corr = M(`x ${flip} ${a + c}`);
      const all = ['>', '<'].flatMap((r) => [a + c, c - a, a - c].map((v) => M(`x ${r} ${v}`)));
      const { opcoes, correta } = mcOptions(rng, corr, rng.shuffle(all));
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O conjunto solução de $${base}^{${polyTex([1, -a])}} ${rel} ${base}^{${c}}$ é:`,
        solucao: `A função $y = b^x$ é crescente se $b > 1$ e **decrescente** se $0 < b < 1$.\n\nAqui $b = ${frac ? `\\frac{1}{${n}} < 1` : `${n} > 1`}$, então ${frac ? '**invertemos**' : 'mantemos'} o sentido da desigualdade ao comparar os expoentes:\n\n$$${polyTex([1, -a])} ${flip} ${c} \\iff x ${flip} ${a + c}.$$`,
      };
    },
  },

  // =====================================================================
  // 9. LOGARITMOS
  // =====================================================================
  'fn-gen-log-valor': {
    modulo: 'logaritmos', titulo: 'Cálculo de logaritmos pela definição', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = rng.pick([2, 3, 5, 7]);
      const maxPow = (lim) => { let e = 1; while (p ** (e + 1) <= lim) e++; return e; };
      const m = rng.int(1, Math.min(3, maxPow(343))), sm = rng.sign();
      const B = p ** m;
      const baseT = sm > 0 ? `${B}` : `\\frac{1}{${B}}`;
      const tipo = rng.int(0, 3);
      const n = rng.int(1, maxPow(3125));
      let argT, en, ed;
      if (tipo === 0) { argT = `${p ** n}`; en = n; ed = 1; }
      else if (tipo === 1) { argT = `\\frac{1}{${p ** n}}`; en = -n; ed = 1; }
      else if (tipo === 2) { argT = `\\sqrt{${p ** n}}`; en = n; ed = 2; }
      else { argT = `\\sqrt[3]{${p ** n}}`; en = n; ed = 3; }
      const num = en, den = ed * sm * m;
      return {
        tipo: 'num', resposta: fracStr(num, den),
        enunciado: `Calcule $\\log_{${baseT}} ${argT}$ (responda como inteiro ou fração $p/q$).`,
        solucao: `Escrevemos base e logaritmando como potências de $${p}$: base $= ${p}^{${sm * m}}$ e logaritmando $= ${p}^{${fr(en, ed)}}$.\n\nSe o logaritmo vale $y$, então $(${p}^{${sm * m}})^y = ${p}^{${fr(en, ed)}}$, isto é, $${sm * m}y = ${fr(en, ed)}$, logo $y = ${fr(num, den)}$.`,
      };
    },
  },

  'fn-gen-log-propriedades': {
    modulo: 'logaritmos', titulo: 'Propriedades operatórias com log 2 e log 3', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let a, b;
      do { a = rng.int(0, 4); b = rng.int(0, 3); } while (a + b === 0);
      const c = rng.int(-2, 1);
      const n = 2 ** a * 3 ** b;
      const dec = (x, e) => {
        if (e >= 0) return String(x * 10 ** e);
        let s = String(x); while (s.length <= -e) s = '0' + s;
        const i = s.length + e;
        return s.slice(0, i) + '{,}' + s.slice(i);
      };
      const N = dec(n, c);
      const val = Math.round((a * 0.301 + b * 0.477 + c) * 1000) / 1000;
      const terms = [a ? `${a === 1 ? '' : a}\\log 2` : '', b ? `${b === 1 ? '' : b}\\log 3` : ''].filter(Boolean).join(' + ');
      const fat = [a ? `2^{${a}}` : '', b ? `3^{${b}}` : '', c ? `10^{${c}}` : ''].filter(Boolean).join('\\cdot ');
      return {
        tipo: 'num', resposta: val, tolerancia: 0.001,
        enunciado: `Usando $\\log 2 \\approx 0{,}301$ e $\\log 3 \\approx 0{,}477$ (base 10), calcule $\\log ${N}$ (três casas decimais).`,
        solucao: `Fatoramos: $${N} = ${fat}$.\n\nPelas propriedades $\\log(xy) = \\log x + \\log y$, $\\log x^k = k\\log x$ e $\\log 10^{c} = c$:\n\n$$\\log ${N} = ${terms}${c ? sg(c) : ''} \\approx ${String(val).replace('.', '{,}')}.$$`,
      };
    },
  },

  'fn-gen-eq-log': {
    modulo: 'logaritmos', titulo: 'Equação logarítmica com verificação de existência', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const b = rng.pick([2, 3]), k = b === 2 ? rng.int(2, 4) : rng.int(1, 3);
      const m = b ** k;
      const divs = []; for (let i = 1; i <= m; i++) if (m % i === 0) divs.push(i);
      const u = rng.pick(divs), v = m / u;
      const p = rng.int(-5, 5), x0 = p + u, q = x0 - v, x1 = p + q - x0;
      const { opcoes, correta } = mcOptions(rng, x0, [x0 + x1, x1, p + q, x0 - x1], { fill: () => x0 + rng.intExcept(-5, 5, [0]) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `A soma de todas as soluções reais da equação $\\log_{${b}}(${polyTex([1, -p])}) + \\log_{${b}}(${polyTex([1, -q])}) = ${k}$ é:`,
        solucao: `**Condição de existência:** $${polyTex([1, -p])} > 0$ e $${polyTex([1, -q])} > 0$, ou seja, $x > ${Math.max(p, q)}$.\n\nPela propriedade do produto: $\\log_{${b}}[(${polyTex([1, -p])})(${polyTex([1, -q])})] = ${k} \\Rightarrow (${polyTex([1, -p])})(${polyTex([1, -q])}) = ${b}^{${k}} = ${m}$.\n\n$$${polyTex([1, -(p + q), p * q - m])} = 0 \\implies x = ${x0} \\text{ ou } x = ${x1}.$$\n\nSó $x = ${x0}$ satisfaz $x > ${Math.max(p, q)}$; $x = ${x1}$ deve ser descartado. Soma das soluções: $${x0}$. (Somar as duas raízes, obtendo $${x0 + x1}$, é a pegadinha.)`,
      };
    },
  },

  'fn-gen-mudanca-base': {
    modulo: 'logaritmos', titulo: 'Mudança de base em função de log₂3', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      let m, n, r, s;
      do { m = rng.int(0, 2); n = rng.int(0, 2); r = rng.int(0, 3); s = rng.int(0, 3); } while (m + n === 0 || r + s === 0 || r * n === s * m);
      const comb = (c0, c1) => {
        const t1 = c1 === 0 ? '' : (c1 === 1 ? 'a' : c1 + 'a');
        if (c0 === 0) return t1 || '0'; if (!t1) return String(c0); return `${c0} + ${t1}`;
      };
      const F = (nu, de) => (de === '1' ? nu : `\\dfrac{${nu}}{${de}}`);
      const nu = comb(r, s), de = comb(m, n);
      const corr = M(F(nu, de));
      const wr = [M(F(de, nu)), M(F(comb(s, r), de)), M(F(nu, comb(n, m))), M(`(${nu})(${de})`), M(F(nu, comb(m + 1, n)))];
      const { opcoes, correta } = mcOptions(rng, corr, wr, { fill: () => M(F(comb(r + rng.int(1, 2), s), de)) });
      const B = 2 ** m * 3 ** n, N = 2 ** r * 3 ** s;
      const pw = (x, y) => [x ? `2^{${x}}` : '', y ? `3^{${y}}` : ''].filter(Boolean).join('\\cdot ');
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Sabendo que $\\log_2 3 = a$, o valor de $\\log_{${B}} ${N}$ é:`,
        solucao: `Mudamos para a base 2: $\\log_{${B}} ${N} = \\dfrac{\\log_2 ${N}}{\\log_2 ${B}}$.\n\n- $${N} = ${pw(r, s)}$, logo $\\log_2 ${N} = ${r} + ${s}\\log_2 3 = ${nu}$.\n- $${B} = ${pw(m, n)}$, logo $\\log_2 ${B} = ${m} + ${n}\\log_2 3 = ${de}$.\n\nResposta: ${corr}.`,
      };
    },
  },

  // =====================================================================
  // 10. TRIGONOMÉTRICAS
  // =====================================================================
  'fn-gen-trig-notavel': {
    modulo: 'trigonometricas', titulo: 'Valores notáveis e redução ao 1º quadrante', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const ref = rng.pick([30, 45, 60]), qd = rng.int(1, 4);
      const ang = [ref, 180 - ref, 180 + ref, 360 - ref][qd - 1];
      const fn = rng.pick(['sin', 'cos', 'tg']);
      const sS = qd <= 2 ? 1 : -1, sC = qd === 1 || qd === 4 ? 1 : -1;
      const sign = fn === 'sin' ? sS : fn === 'cos' ? sC : sS * sC;
      const key = fn === 'sin' ? sinMag[ref] : fn === 'cos' ? cosMag[ref] : tanMag[ref];
      const coKey = fn === 'sin' ? cosMag[ref] : fn === 'cos' ? sinMag[ref] : tanMag[90 - ref];
      const corr = M(signed(sign, key));
      const pool = Object.keys(MAG).flatMap((k) => [M(signed(1, k)), M(signed(-1, k))]);
      const { opcoes, correta } = mcOptions(rng, corr, [M(signed(-sign, key)), M(signed(sign, coKey)), M(signed(-sign, coKey))], { fill: () => rng.pick(pool) });
      const rad = rng.chance(0.5);
      const angT = rad ? degPi(ang) : `${ang}^\\circ`;
      const fT = fn === 'tg' ? '\\operatorname{tg}' : '\\' + fn;
      const quad = ['1º', '2º', '3º', '4º'][qd - 1];
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O valor de $${fT}\\left(${angT}\\right)$ é:`,
        solucao: `${rad ? `Em graus, $${angT} = ${ang}^\\circ$. ` : ''}O ângulo $${ang}^\\circ$ está no ${quad} quadrante e seu ângulo de referência é $${ref}^\\circ$.\n\nNo ${quad} quadrante: seno ${sS > 0 ? 'positivo' : 'negativo'}, cosseno ${sC > 0 ? 'positivo' : 'negativo'}, tangente ${sS * sC > 0 ? 'positiva' : 'negativa'}.\n\nLogo $${fT}(${ang}^\\circ) = ${sign < 0 ? '-' : ''}${fT}(${ref}^\\circ) = ${signed(sign, key)}$.`,
      };
    },
  },

  'fn-gen-periodo-imagem': {
    modulo: 'trigonometricas', titulo: 'Período e imagem de a·sen(bx+c)+d', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.intExcept(-4, 4, [0]), [p, q] = rng.pick([[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 2]]);
      const d = rng.int(-3, 3), fn = rng.pick(['sin', 'cos']);
      const cT = rng.pick(['', ' + \\frac{\\pi}{4}', ' - \\frac{\\pi}{3}', ' + \\pi', ' - \\frac{\\pi}{6}']);
      const bx = q === 1 ? (p === 1 ? 'x' : p + 'x') : `\\frac{${p === 1 ? '' : p}x}{${q}}`;
      const aT = a === 1 ? '' : a === -1 ? '-' : String(a);
      const f = `${aT}\\${fn}\\left(${bx}${cT}\\right)${sg(d)}`;
      const A = Math.abs(a);
      const O = (per, lo, hi) => `Período $${per}$ e imagem $[${lo},\\, ${hi}]$`;
      const corr = O(piStr(2 * q, p), d - A, d + A);
      const wr = [O(piStr(2 * p, q), d - A, d + A), O(piStr(q, p), d - A, d + A), O(piStr(2 * q, p), -A, A), O(piStr(2 * q, p), d - 1, d + 1), O(piStr(2 * p, q), -A, A)];
      const { opcoes, correta } = mcOptions(rng, corr, wr, { fill: () => O(piStr(2 * q, p), d - A - 1, d + A + 1) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Considere $f(x) = ${f}$. O período e o conjunto imagem de $f$ são:`,
        solucao: `Para $f(x) = a\\,\\${fn}(bx + c) + d$:\n\n- **Período:** $\\frac{2\\pi}{|b|}$. Aqui $b = ${fr(p, q)}$, então $P = 2\\pi \\div ${fr(p, q)} = ${piStr(2 * q, p)}$. (O $c$ só desloca o gráfico horizontalmente.)\n- **Imagem:** $\\${fn}$ varia em $[-1, 1]$; multiplicando por $a = ${a}$ obtemos $[-${A}, ${A}]$ e, somando $d = ${d}$, $[${d - A}, ${d + A}]$.`,
      };
    },
  },

  'fn-gen-num-solucoes-trig': {
    modulo: 'trigonometricas', titulo: 'Número de soluções de equação trigonométrica', categoria: 'conceito', dificuldade: 3,
    gen: (rng) => {
      const fn = rng.pick(['sin', 'cos']), m = rng.int(1, 4);
      const K = rng.pick([['0', 0], ['1', 1], ['-1', -1], ['\\frac{1}{2}', 0.5], ['-\\frac{1}{2}', -0.5], ['\\frac{\\sqrt{3}}{2}', Math.sqrt(3) / 2], ['-\\frac{\\sqrt{2}}{2}', -Math.SQRT2 / 2], ['\\frac{3}{2}', 1.5]]);
      const [kT, kv] = K;
      const per = m === 1 ? '1 período completo' : `${m} períodos completos`;
      let n, why;
      if (Math.abs(kv) > 1) { n = 0; why = `Como $|${kT}| > 1$ e a imagem de $\\${fn}$ é $[-1, 1]$, não há solução.`; }
      else if (fn === 'sin') {
        if (kv === 0) { n = 2 * m + 1; why = `$\\sin(${m === 1 ? '' : m}x) = 0 \\iff ${m === 1 ? '' : m}x = j\\pi$, $j \\in \\mathbb{Z}$. Com $x \\in [0, 2\\pi]$ temos $${m === 1 ? '' : m}x \\in [0, ${2 * m}\\pi]$, então $j = 0, 1, \\ldots, ${2 * m}$: são $${2 * m + 1}$ soluções (as duas extremidades contam).`; }
        else if (Math.abs(kv) === 1) { n = m; why = `O valor $${kT}$ é atingido uma única vez por período do seno. Com $t = ${m === 1 ? '' : m}x \\in [0, ${2 * m}\\pi]$ cabem ${per}: $${m}$ solução(ões).`; }
        else { n = 2 * m; why = `Em cada período, $\\sin t = ${kT}$ tem duas soluções (o valor está estritamente entre $-1$ e $1$). Com $t = ${m === 1 ? '' : m}x \\in [0, ${2 * m}\\pi]$ cabem ${per}, e nos extremos ($\\sin t = 0$) não há solução: $${2 * m}$ soluções.`; }
      } else {
        if (kv === 1) { n = m + 1; why = `$\\cos(${m === 1 ? '' : m}x) = 1 \\iff ${m === 1 ? '' : m}x = 2j\\pi$. Com $${m === 1 ? '' : m}x \\in [0, ${2 * m}\\pi]$: $j = 0, \\ldots, ${m}$, total $${m + 1}$ (as extremidades contam).`; }
        else if (kv === -1) { n = m; why = `$\\cos(${m === 1 ? '' : m}x) = -1 \\iff ${m === 1 ? '' : m}x = \\pi + 2j\\pi$. Com $${m === 1 ? '' : m}x \\in [0, ${2 * m}\\pi]$: $j = 0, \\ldots, ${m - 1}$, total $${m}$.`; }
        else { n = 2 * m; why = `Em cada período, $\\cos t = ${kT}$ tem duas soluções. Com $t = ${m === 1 ? '' : m}x \\in [0, ${2 * m}\\pi]$ cabem ${per}, e nos extremos ($\\cos t = 1$) não há solução: $${2 * m}$ soluções.`; }
      }
      const arg = m === 1 ? 'x' : m + 'x';
      return {
        tipo: 'num', resposta: n,
        enunciado: `Quantas soluções a equação $\\${fn}(${arg}) = ${kT}$ possui no intervalo $[0, 2\\pi]$?`,
        solucao: why,
      };
    },
  },

  'fn-gen-soma-arcos': {
    modulo: 'trigonometricas', titulo: 'Seno e cosseno da soma de arcos', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const th = rng.pick([15, 75, 105, 165, 195, 255, 285, 345]), fn = rng.pick(['sin', 'cos']);
      const al = th - 45;
      const rad = (x) => (x * Math.PI) / 180;
      const val = fn === 'sin' ? Math.sin(rad(th)) : Math.cos(rad(th));
      const forms = [['\\frac{\\sqrt{6}+\\sqrt{2}}{4}', (Math.sqrt(6) + Math.SQRT2) / 4], ['\\frac{\\sqrt{6}-\\sqrt{2}}{4}', (Math.sqrt(6) - Math.SQRT2) / 4],
        ['-\\frac{\\sqrt{6}+\\sqrt{2}}{4}', -(Math.sqrt(6) + Math.SQRT2) / 4], ['-\\frac{\\sqrt{6}-\\sqrt{2}}{4}', -(Math.sqrt(6) - Math.SQRT2) / 4]];
      const corrF = forms.find(([, v]) => Math.abs(v - val) < 1e-9)[0];
      const extra = rng.pick(['\\frac{\\sqrt{3}+1}{2}', '\\frac{1+\\sqrt{2}}{2}', '\\frac{\\sqrt{3}-1}{2}']);
      const { opcoes, correta } = mcOptions(rng, M(corrF), forms.filter(([s]) => s !== corrF).map(([s]) => M(s)).concat([M(extra)]));
      const tab = { '-30': ['-\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 30: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 60: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 120: ['\\frac{\\sqrt{3}}{2}', '-\\frac{1}{2}'],
        150: ['\\frac{1}{2}', '-\\frac{\\sqrt{3}}{2}'], 210: ['-\\frac{1}{2}', '-\\frac{\\sqrt{3}}{2}'], 240: ['-\\frac{\\sqrt{3}}{2}', '-\\frac{1}{2}'], 300: ['-\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'] };
      const [sa, ca] = tab[al];
      const formula = fn === 'sin'
        ? `\\sin(\\alpha + 45^\\circ) = \\sin\\alpha\\cos 45^\\circ + \\cos\\alpha \\sin 45^\\circ = \\left(${sa}\\right)\\frac{\\sqrt{2}}{2} + \\left(${ca}\\right)\\frac{\\sqrt{2}}{2}`
        : `\\cos(\\alpha + 45^\\circ) = \\cos\\alpha\\cos 45^\\circ - \\sin\\alpha \\sin 45^\\circ = \\left(${ca}\\right)\\frac{\\sqrt{2}}{2} - \\left(${sa}\\right)\\frac{\\sqrt{2}}{2}`;
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O valor de $\\${fn}\\, ${th}^\\circ$ é:`,
        solucao: `Escrevemos $${th}^\\circ = ${al}^\\circ + 45^\\circ$ (com $\\alpha = ${al}^\\circ$, ângulo de seno e cosseno conhecidos).\n\n$$${formula}.$$\n\nUsando $\\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{6}}{4}$ e $\\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2}}{4}$, obtemos $${corrF}$.`,
      };
    },
  },

  'fn-gen-eq-trig-basica': {
    modulo: 'trigonometricas', titulo: 'Equação trigonométrica elementar em [0, 2π)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const fn = rng.pick(['sin', 'cos']), ref = rng.pick([30, 45, 60]), s = rng.sign();
      const key = fn === 'sin' ? sinMag[ref] : cosMag[ref];
      const mk = (r) => ({ A: [r, 180 - r], B: [180 + r, 360 - r], C: [r, 360 - r], D: [180 - r, 180 + r] });
      const pairs = mk(ref);
      const ck = fn === 'sin' ? (s > 0 ? 'A' : 'B') : (s > 0 ? 'C' : 'D');
      const setT = (pr) => M(`\\left\\{ ${pr.map(degPi).join(',\\ ')} \\right\\}`);
      const corr = setT(pairs[ck]);
      const wr = Object.keys(pairs).filter((k) => k !== ck).map((k) => setT(pairs[k])).concat([setT(mk(90 - ref)[ck])]);
      const { opcoes, correta } = mcOptions(rng, corr, wr, { fill: () => setT(mk(rng.pick([30, 45, 60]))[rng.pick(['A', 'B', 'C', 'D'])]) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `O conjunto das soluções de $\\${fn} x = ${signed(s, key)}$ no intervalo $[0, 2\\pi[$ é:`,
        solucao: `No 1º quadrante, $\\${fn}\\,${degPi(ref)} = ${MAG[key]}$, então o ângulo de referência é $${degPi(ref)}$ ($${ref}^\\circ$).\n\n${fn === 'sin' ? `O seno é ${s > 0 ? 'positivo no 1º e no 2º' : 'negativo no 3º e no 4º'} quadrantes` : `O cosseno é ${s > 0 ? 'positivo no 1º e no 4º' : 'negativo no 2º e no 3º'} quadrantes`}. Assim, as soluções são $${pairs[ck][0]}^\\circ$ e $${pairs[ck][1]}^\\circ$, ou seja, ${corr}.`,
      };
    },
  },

  // =====================================================================
  // 11. GRÁFICOS E TRANSFORMAÇÕES
  // =====================================================================
  'fn-gen-translacao-parabola': {
    modulo: 'graficos-transformacoes', titulo: 'Translação do gráfico de uma parábola', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const a = rng.pick([1, -1, 2]), h = rng.int(-4, 4), k = rng.int(-5, 5);
      const p = rng.intExcept(-5, 5, [0]), q = rng.intExcept(-5, 5, [0]);
      const f = polyTex([a, -2 * a * h, a * h * h + k]);
      const P = (x, y) => M(`(${x},\\, ${y})`);
      const { opcoes, correta } = mcOptions(rng, P(h + p, k + q), [P(h - p, k + q), P(h + p, k - q), P(h - p, k - q), P(h + q, k + p)], { fill: () => P(h + p + rng.intExcept(-2, 2, [0]), k + q) });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `Seja $f(x) = ${f}$ e $g(x) = f(${polyTex([1, -p])})${sg(q)}$. O vértice do gráfico de $g$ é:`,
        solucao: `Vértice de $f$: $x_V = ${h}$, $y_V = f(${h}) = ${k}$.\n\n- $f(x - c)$ desloca o gráfico $c$ unidades para a **direita** (se $c > 0$). Aqui temos $f(x - (${p}))$: ${p > 0 ? `${p} para a direita` : `${-p} para a esquerda`}.\n- Somar $${q}$ desloca ${q > 0 ? `${q} para cima` : `${-q} para baixo`}.\n\nNovo vértice: $(${h} + (${p}),\\ ${k} + (${q})) = (${h + p}, ${k + q})$.`,
      };
    },
  },

  'fn-gen-por-partes': {
    modulo: 'graficos-transformacoes', titulo: 'Função definida por partes', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const al = rng.int(-2, 0), be = rng.int(2, 4), c1 = rng.int(-5, 5), m = rng.intExcept(-3, 3, [0]), c2 = rng.int(-4, 4), c3 = rng.int(-6, 6);
      const f = (x) => (x < al ? x * x + c1 : x <= be ? m * x + c2 : c3);
      const ex = (x) => (x < al ? `${pa(x)}^2${sg(c1)}` : x <= be ? `${m}\\cdot${pa(x)}${sg(c2)}` : `${c3}`);
      const cases = `f(x) = \\begin{cases} ${polyTex([1, 0, c1])} & \\text{se } x < ${al} \\\\ ${polyTex([m, c2])} & \\text{se } ${al} \\leq x \\leq ${be} \\\\ ${c3} & \\text{se } x > ${be} \\end{cases}`;
      const faixa = (x) => (x < al ? `$${x} < ${al}$` : x <= be ? `$${al} \\leq ${x} \\leq ${be}$` : `$${x} > ${be}$`);
      if (rng.chance(0.5)) {
        const u = rng.int(al - 4, al - 1), v = rng.int(al, be), w = rng.int(be + 1, be + 5);
        const ans = f(u) + f(v) + f(w);
        return {
          tipo: 'num', resposta: ans,
          enunciado: `Considere $$${cases}$$ Calcule $f(${u}) + f(${v}) + f(${w})$.`,
          solucao: `Para cada valor, primeiro descubra **em qual faixa** ele está:\n\n- ${faixa(u)}: $f(${u}) = ${ex(u)} = ${f(u)}$.\n- ${faixa(v)}: $f(${v}) = ${ex(v)} = ${f(v)}$.\n- ${faixa(w)}: $f(${w}) = ${f(w)}$.\n\nSoma: $${ans}$.`,
        };
      }
      const u = rng.int(al - 3, be + 3), fu = f(u), ans = f(fu);
      return {
        tipo: 'num', resposta: ans,
        enunciado: `Considere $$${cases}$$ Calcule $f(f(${u}))$.`,
        solucao: `De dentro para fora. Como ${faixa(u)}, $f(${u}) = ${ex(u)} = ${fu}$.\n\nAgora $f(${fu})$: como ${faixa(fu)}, $f(${fu}) = ${ex(fu)} = ${ans}$.`,
      };
    },
  },

  'fn-gen-modular-solucoes': {
    modulo: 'graficos-transformacoes', titulo: 'Número de soluções de equação modular', categoria: 'conceito', dificuldade: 3,
    gen: (rng) => {
      if (rng.chance(0.5)) {
        const k = rng.int(1, 12), m = rng.int(1, 12);
        const d = k - m, n = 2 + (d > 0 ? 2 : d === 0 ? 1 : 0);
        return {
          tipo: 'num', resposta: n,
          enunciado: `Quantas soluções reais tem a equação $|x^2 - ${k}| = ${m}$?`,
          solucao: `$|y| = ${m} \\iff y = ${m}$ ou $y = -${m}$. Então:\n\n- $x^2 - ${k} = ${m} \\Rightarrow x^2 = ${k + m}$: duas soluções, $\\pm\\sqrt{${k + m}}$.\n- $x^2 - ${k} = -${m} \\Rightarrow x^2 = ${d}$: ${d > 0 ? `duas soluções, $\\pm\\sqrt{${d}}$` : d === 0 ? 'uma solução, $x = 0$' : 'nenhuma solução real'}.\n\nTotal: $${n}$. Graficamente: a reta $y = ${m}$ corta o "W" de $y = |x^2 - ${k}|$ (cuja altura no meio é $${k}$) em ${n} pontos.`,
        };
      }
      const a = rng.int(1, 8), b = rng.int(1, 8);
      const d = a - b, n = 2 + (d > 0 ? 2 : d === 0 ? 1 : 0);
      return {
        tipo: 'num', resposta: n,
        enunciado: `Quantas soluções reais tem a equação $\\big||x| - ${a}\\big| = ${b}$?`,
        solucao: `$\\big||x| - ${a}\\big| = ${b} \\iff |x| - ${a} = ${b}$ ou $|x| - ${a} = -${b}$, isto é, $|x| = ${a + b}$ ou $|x| = ${d}$.\n\n- $|x| = ${a + b}$: duas soluções ($\\pm ${a + b}$).\n- $|x| = ${d}$: ${d > 0 ? `duas soluções ($\\pm ${d}$)` : d === 0 ? 'uma solução ($x = 0$)' : 'nenhuma (módulo não é negativo)'}.\n\nTotal: $${n}$.`,
      };
    },
  },

  'fn-gen-paridade': {
    modulo: 'graficos-transformacoes', titulo: 'Funções pares e ímpares', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const a = rng.intExcept(-5, 5, [0]), b = rng.intExcept(-5, 5, [0]), c = rng.intExcept(-6, 6, [0]);
      const L = ['Par', 'Ímpar', 'Par e ímpar ao mesmo tempo', 'Nem par nem ímpar'];
      const aT = a === 1 ? '' : a === -1 ? '-' : String(a);
      const bx3 = (b > 0 ? ' + ' + (b === 1 ? '' : b) : ' - ' + (b === -1 ? '' : -b)) + 'x^3';
      const T = [
        [polyTex([a, 0, b, 0, c]), 0, 'só aparecem potências pares de $x$, logo $f(-x) = f(x)$'],
        [`|x|${sg(c)}`, 0, '$|-x| = |x|$, logo $f(-x) = f(x)$'],
        [`${aT}x^2\\cos x`, 0, '$(-x)^2 = x^2$ e $\\cos(-x) = \\cos x$, logo $f(-x) = f(x)$'],
        [polyTex([a, 0, b, 0]), 1, 'só aparecem potências ímpares de $x$, logo $f(-x) = -f(x)$'],
        ['x\\,|x|', 1, '$(-x)\\,|-x| = -x|x|$, logo $f(-x) = -f(x)$'],
        [`${aT}\\sin x${bx3}`, 1, '$\\sin(-x) = -\\sin x$ e $(-x)^3 = -x^3$, logo $f(-x) = -f(x)$'],
        [polyTex([a, b, 0]), 3, `$f(-x) = ${polyTex([a, -b, 0])}$, que não é $f(x)$ nem $-f(x)$`],
        [polyTex([a, 0, b, c]), 3, `$f(0) = ${c} \\neq 0$ (impede ser ímpar) e $f(-1) = ${-a - b + c} \\neq ${a + b + c} = f(1)$ (impede ser par)`],
        [`(${polyTex([1, c])})^2`, 3, `$f(1) = ${(1 + c) ** 2}$ e $f(-1) = ${(c - 1) ** 2}$ são diferentes e não são opostos`],
      ];
      // garante a justificativa do 8º modelo (a + b ≠ 0 para f(1) ≠ f(-1))
      const pool = a + b === 0 ? T.filter((_, i) => i !== 7) : T;
      const [ex, k, why] = rng.pick(pool);
      const { opcoes, correta } = mcOptions(rng, L[k], L.filter((_, i) => i !== k), { total: 4 });
      return {
        tipo: 'mc', opcoes, correta,
        enunciado: `A função $f: \\mathbb{R} \\to \\mathbb{R}$, $f(x) = ${ex}$, é:`,
        solucao: `Comparamos $f(-x)$ com $f(x)$: $f$ é par se $f(-x) = f(x)$ para todo $x$, e ímpar se $f(-x) = -f(x)$ para todo $x$.\n\nAqui: ${why}. Logo a resposta é: **${L[k]}**.`,
      };
    },
  },

  'fn-gen-piso': {
    modulo: 'graficos-transformacoes', titulo: 'Função maior inteiro (piso)', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let p, q, r, s, n;
      do { q = rng.int(2, 9); p = rng.int(1, 40); } while (p % q === 0);
      do { s = rng.int(2, 9); r = rng.int(1, 40); } while (r % s === 0);
      do { n = rng.int(2, 99); } while (isSq(n));
      const f1 = Math.floor(p / q), f2 = Math.floor(-r / s), f3 = Math.floor(Math.sqrt(n));
      const ans = f1 + f2 + f3;
      return {
        tipo: 'num', resposta: ans,
        enunciado: `Sendo $\\lfloor x \\rfloor$ o maior inteiro menor ou igual a $x$, calcule $\\left\\lfloor \\frac{${p}}{${q}} \\right\\rfloor + \\left\\lfloor -\\frac{${r}}{${s}} \\right\\rfloor + \\left\\lfloor \\sqrt{${n}} \\right\\rfloor$.`,
        solucao: `- $\\frac{${p}}{${q}} \\approx ${(p / q).toFixed(3).replace('.', '{,}')}$, logo o piso é $${f1}$.\n- $-\\frac{${r}}{${s}} \\approx ${(-r / s).toFixed(3).replace('.', '{,}')}$; para negativos o piso vai **para baixo**: $${f2}$ (e não $${f2 + 1}$!).\n- $${f3}^2 = ${f3 * f3} < ${n} < ${(f3 + 1) ** 2} = ${f3 + 1}^2$, logo $\\lfloor\\sqrt{${n}}\\rfloor = ${f3}$.\n\nSoma: $${ans}$.`,
      };
    },
  },
};
