// Módulo 2 — Progressões aritméticas (e de ordem superior)
import { gcd } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- utilidades locais ----------
const P = (v) => (v < 0 ? '(' + v + ')' : String(v));
const sgn = (v) => (v < 0 ? ' - ' + (-v) : ' + ' + v);
const polyN = (A, B, C) => { // A n^2 + B n + C, em TeX
  let s = '';
  if (A) s += (A === 1 ? '' : A === -1 ? '-' : A) + 'n^2';
  if (B) s += s ? (B < 0 ? ' - ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + 'n' : (B === 1 ? '' : B === -1 ? '-' : B) + 'n';
  if (C) s += s ? sgn(C) : String(C);
  return s || '0';
};

// ---------- figura: PA como pontos de uma reta ----------
const figPA = (() => {
  const pts = [2, 5, 8, 11, 14, 17].map((a, i) => ({ n: i + 1, a, x: 60 + 52 * (i + 1), y: 200 - 9 * a }));
  let s = '<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="60" y1="200" x2="430" y2="200" stroke="currentColor" stroke-opacity="0.6"/>';
  s += '<line x1="60" y1="200" x2="60" y2="20" stroke="currentColor" stroke-opacity="0.6"/>';
  const x0 = 60 + 52 * 0.5, y0 = 200 - 9 * (2 - 1.5), x1 = 60 + 52 * 6.8, y1 = 200 - 9 * (2 + 3 * 5.8);
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="var(--accent-2)" stroke-dasharray="6 5" stroke-width="2"/>';
  pts.forEach((p, i) => {
    s += '<line x1="' + p.x + '" y1="200" x2="' + p.x + '" y2="' + p.y + '" stroke="var(--muted)" stroke-dasharray="3 4"/>';
    s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="6" fill="var(--accent)" stroke="var(--card)" stroke-width="2"/>';
    s += '<text x="' + (p.x - 4) + '" y="216" fill="currentColor" font-size="13">' + p.n + '</text>';
    s += '<text x="' + (p.x - 22) + '" y="' + (p.y - 10) + '" fill="currentColor" font-size="13">' + p.a + '</text>';
    if (i < pts.length - 1) {
      const q = pts[i + 1];
      s += '<path d="M' + p.x + ' ' + p.y + ' H' + q.x + ' V' + q.y + '" fill="none" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="1.5"/>';
    }
  });
  s += '<text x="300" y="215" fill="var(--ink-2)" font-size="12">n</text>';
  s += '<text x="68" y="30" fill="var(--ink-2)" font-size="12">aₙ = 2 + 3(n − 1)</text>';
  s += '<text x="250" y="100" fill="var(--ink-2)" font-size="12">degrau: avança 1, sobe r = 3</text>';
  s += '</svg>';
  return s;
})();

// ---------- geradores ----------
export const geradores = {
  'md-gen-pa-termo': {
    modulo: 'progressoes-aritmeticas',
    titulo: 'Termo geral de uma PA',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a1 = rng.int(-20, 30), r = rng.intExcept(-9, 12, [0]), n = rng.int(12, 80);
      const an = a1 + (n - 1) * r;
      const t = [a1, a1 + r, a1 + 2 * r, a1 + 3 * r];
      const { opcoes, correta } = mcOptions(rng, an, [a1 + n * r, a1 + (n - 2) * r, n * r, a1 * n + r], { fill: () => an + r * rng.intExcept(-3, 3, [0]) + rng.int(-2, 2) });
      return {
        tipo: 'mc',
        enunciado: 'Na progressão aritmética $(' + t.join(',\\ ') + ',\\ \\dots)$, o termo de ordem ' + n + ', $a_{' + n + '}$, vale:',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'A razão é $r = ' + t[1] + ' - ' + P(a1) + ' = ' + r + '$. Pelo termo geral $a_n = a_1 + (n-1)r$: $a_{' + n + '} = ' + a1 + ' + ' + (n - 1) + '\\cdot (' + r + ') = ' + an + '$.',
      };
    },
  },
  'md-gen-pa-soma': {
    modulo: 'progressoes-aritmeticas',
    titulo: 'Soma dos n primeiros termos',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a1 = rng.int(-15, 25), r = rng.intExcept(-6, 9, [0]), n = rng.int(10, 60);
      const an = a1 + (n - 1) * r, S = (n * (a1 + an)) / 2;
      return {
        tipo: 'num',
        enunciado: 'Uma PA tem primeiro termo $a_1 = ' + a1 + '$ e razão $r = ' + r + '$. Calcule a soma $S_{' + n + '}$ dos seus ' + n + ' primeiros termos.',
        resposta: S,
        solucao: 'Primeiro, $a_{' + n + '} = ' + a1 + ' + ' + (n - 1) + '\\cdot(' + r + ') = ' + an + '$. Depois, $S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{' + n + '\\cdot(' + a1 + ' + (' + an + '))}{2} = ' + S + '$.',
      };
    },
  },
  'md-gen-pa-doistermos': {
    modulo: 'progressoes-aritmeticas',
    titulo: 'PA determinada por dois termos',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a1 = rng.int(-10, 20), r = rng.intExcept(-7, 8, [0]);
      const p = rng.int(2, 8), q = rng.int(p + 2, 15), m = rng.intExcept(16, 40, []);
      const a = (k) => a1 + (k - 1) * r;
      const val = a(m);
      const { opcoes, correta } = mcOptions(rng, val, [a(m) + r, a(m) - r, a1 + m * r, a(p) + (m - p + 1) * r, val + (q - p)], { fill: () => val + rng.intExcept(-12, 12, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Numa PA, $a_{' + p + '} = ' + a(p) + '$ e $a_{' + q + '} = ' + a(q) + '$. Quanto vale $a_{' + m + '}$?',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'De $a_q = a_p + (q - p)r$: $' + a(q) + ' = ' + a(p) + ' + ' + (q - p) + 'r$, logo $r = ' + r + '$. Então $a_{' + m + '} = a_{' + p + '} + (' + m + ' - ' + p + ')r = ' + a(p) + ' + ' + (m - p) + '\\cdot(' + r + ') = ' + val + '$.',
      };
    },
  },
  'md-gen-pa-multiplos': {
    modulo: 'progressoes-aritmeticas',
    titulo: 'Quantos múltiplos num intervalo (e sua soma)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const d = rng.int(3, 19), A = rng.int(10, 300), B = A + rng.int(200, 2000);
      const first = Math.ceil(A / d) * d, last = Math.floor(B / d) * d, cnt = (last - first) / d + 1;
      const pedeSoma = rng.chance(0.5);
      const S = (cnt * (first + last)) / 2;
      return {
        tipo: 'num',
        enunciado: pedeSoma
          ? 'Qual é a soma de todos os múltiplos de $' + d + '$ compreendidos entre $' + A + '$ e $' + B + '$ (inclusive)?'
          : 'Quantos múltiplos de $' + d + '$ existem entre $' + A + '$ e $' + B + '$ (inclusive)?',
        resposta: pedeSoma ? S : cnt,
        solucao: 'Os múltiplos formam uma PA de razão $' + d + '$: o primeiro é $' + first + '$ e o último é $' + last + '$. Número de termos: $\\frac{' + last + ' - ' + first + '}{' + d + '} + 1 = ' + cnt + '$.' + (pedeSoma ? ' Soma: $\\frac{' + cnt + '\\cdot(' + first + ' + ' + last + ')}{2} = ' + S + '$.' : ''),
      };
    },
  },
  'md-gen-pa-sn': {
    modulo: 'progressoes-aritmeticas',
    titulo: 'Termo a partir da fórmula de S_n',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const A = rng.intExcept(-4, 6, [0]), B = rng.int(-9, 9), m = rng.int(5, 30);
      const S = (n) => A * n * n + B * n;
      const val = S(m) - S(m - 1);
      const { opcoes, correta } = mcOptions(rng, val, [S(m), S(m) - S(m - 2), 2 * A * m + B, val + 2 * A, A * m + B], { fill: () => val + rng.intExcept(-9, 9, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'A soma dos $n$ primeiros termos de uma sequência é $S_n = ' + polyN(A, B, 0) + '$ para todo $n \\ge 1$. O termo $a_{' + m + '}$ vale:',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'Temos $a_n = S_n - S_{n-1}$ para $n \\ge 2$. Assim $a_{' + m + '} = S_{' + m + '} - S_{' + (m - 1) + '} = ' + S(m) + ' - (' + S(m - 1) + ') = ' + val + '$. (Em geral, $a_n = ' + polyN(0, 2 * A, B - A) + '$: é uma PA de razão $' + 2 * A + '$.)',
      };
    },
  },
  'md-gen-pa-ordem2': {
    modulo: 'progressoes-aritmeticas',
    titulo: 'PA de segunda ordem: achar um termo distante',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const A = rng.intExcept(-3, 4, [0]), B = rng.int(-6, 6), C = rng.int(-5, 10), m = rng.int(10, 30);
      const f = (n) => A * n * n + B * n + C;
      const t = [1, 2, 3, 4, 5].map(f);
      return {
        tipo: 'num',
        enunciado: 'A sequência $(' + t.join(',\\ ') + ',\\ \\dots)$ tem segundas diferenças constantes. Supondo que esse padrão continue, calcule $a_{' + m + '}$.',
        resposta: f(m),
        solucao: 'Primeiras diferenças: $' + [t[1] - t[0], t[2] - t[1], t[3] - t[2], t[4] - t[3]].join(',\\ ') + '$; segundas diferenças: constantes iguais a $' + 2 * A + '$. Logo $a_n$ é um polinômio de grau 2, $a_n = An^2 + Bn + C$, com $2A = ' + 2 * A + '$. Resolvendo com $a_1, a_2, a_3$: $a_n = ' + polyN(A, B, C) + '$. Portanto $a_{' + m + '} = ' + f(m) + '$.',
      };
    },
  },
};

// ---------- questões estilo ENQ (inéditas) ----------
export const enq = [
  {
    id: 'md-enq-pa-01', modulo: 'progressoes-aritmeticas', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Um anfiteatro tem 20 fileiras de cadeiras. A primeira fileira tem 15 cadeiras e cada fileira seguinte tem 2 cadeiras a mais que a anterior. O número total de cadeiras do anfiteatro é:`,
    opcoes: ['$530$', '$600$', '$680$', '$700$', '$1060$'],
    correta: 2,
    solucao: String.raw`PA com $a_1 = 15$, $r = 2$, $n = 20$: $a_{20} = 15 + 19\cdot 2 = 53$ e $S_{20} = \frac{20(15 + 53)}{2} = 680$.`,
  },
  {
    id: 'md-enq-pa-02', modulo: 'progressoes-aritmeticas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`A soma de todos os inteiros de $1$ a $200$ que **não** são divisíveis por $4$ é:`,
    opcoes: ['$5100$', '$14\\,900$', '$15\\,000$', '$15\\,100$', '$20\\,100$'],
    correta: 2,
    solucao: String.raw`Soma total: $\frac{200\cdot 201}{2} = 20100$. Múltiplos de 4: $4 + 8 + \cdots + 200 = 4(1 + \cdots + 50) = 4\cdot 1275 = 5100$. Resposta: $20100 - 5100 = 15000$.`,
  },
  {
    id: 'md-enq-pa-03', modulo: 'progressoes-aritmeticas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Os números pentagonais são $1, 5, 12, 22, 35, \dots$, em que as diferenças entre termos consecutivos formam a PA $4, 7, 10, 13, \dots$ O $10^{\circ}$ número pentagonal é:`,
    opcoes: ['$117$', '$135$', '$145$', '$155$', '$176$'],
    correta: 2,
    solucao: String.raw`$p_n = 1 + \sum_{k=1}^{n-1}(3k + 1) = 1 + \frac{3(n-1)n}{2} + (n - 1) = \frac{n(3n - 1)}{2}$. Para $n = 10$: $\frac{10\cdot 29}{2} = 145$.`,
  },
  {
    id: 'md-enq-pa-04', modulo: 'progressoes-aritmeticas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`As medidas dos ângulos internos de um pentágono convexo estão em progressão aritmética, e o menor deles mede $90^\circ$. O maior ângulo mede:`,
    opcoes: [String.raw`$108^\circ$`, String.raw`$117^\circ$`, String.raw`$120^\circ$`, String.raw`$126^\circ$`, String.raw`$135^\circ$`],
    correta: 3,
    solucao: String.raw`Soma dos ângulos internos: $540^\circ$. Numa PA de 5 termos, o termo do meio é a média: $540/5 = 108^\circ$. Como o menor é $90^\circ = 108^\circ - 2r$, temos $r = 9^\circ$ e o maior é $108^\circ + 2r = 126^\circ$ (menor que $180^\circ$, logo o pentágono é convexo).`,
  },
  {
    id: 'md-enq-pa-05', modulo: 'progressoes-aritmeticas', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $(a_n)$ uma progressão aritmética de razão $r$.`,
    itens: [
      { enunciado: String.raw`(a) Demonstre que a soma dos $n$ primeiros termos é $S_n = \dfrac{n(a_1 + a_n)}{2}$.`, valor: 0.75,
        solucao: String.raw`Escreva $S_n = a_1 + a_2 + \cdots + a_n$ e, na ordem inversa, $S_n = a_n + a_{n-1} + \cdots + a_1$. Somando termo a termo: $2S_n = \sum_{i=1}^{n}(a_i + a_{n+1-i})$. Cada par vale $a_i + a_{n+1-i} = [a_1 + (i-1)r] + [a_1 + (n-i)r] = 2a_1 + (n-1)r = a_1 + a_n$. Há $n$ pares, logo $2S_n = n(a_1 + a_n)$.` },
      { enunciado: String.raw`(b) Calcule a soma de todos os inteiros entre $1$ e $1000$ que deixam resto $3$ na divisão por $7$.`, valor: 0.5,
        solucao: String.raw`São $3, 10, 17, \dots$; o maior $\le 1000$ é $3 + 7\cdot 142 = 997$. Número de termos: $143$. Soma: $\frac{143(3 + 997)}{2} = 71500$.` },
    ],
    rubrica: ['0,25: escreve a soma nas duas ordens', '0,5: mostra que cada par soma $a_1 + a_n$ (usando o termo geral) e conclui', '0,25: identifica a PA, o último termo e o número de termos', '0,25: calcula 71500'],
    solucao: String.raw`Argumento de Gauss em (a); em (b), PA de razão 7 com 143 termos.`,
  },
  {
    id: 'md-enq-pa-06', modulo: 'progressoes-aritmeticas', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`A sequência $(a_n)$ é definida por $a_1 = 2$ e $a_{n+1} = a_n + 4n$ para $n \ge 1$.`,
    itens: [
      { enunciado: String.raw`(a) Calcule $a_2, a_3, a_4, a_5$ e justifique por que $(a_n)$ é uma PA de segunda ordem.`, valor: 0.25,
        solucao: String.raw`$a_2 = 6$, $a_3 = 14$, $a_4 = 26$, $a_5 = 42$. As diferenças $a_{n+1} - a_n = 4n$ formam uma PA ($4, 8, 12, \dots$) não constante, logo $(a_n)$ é PA de 2ª ordem.` },
      { enunciado: String.raw`(b) Prove que $a_n = 2n^2 - 2n + 2$ para todo $n \ge 1$.`, valor: 0.5,
        solucao: String.raw`Por indução. Base: $a_1 = 2 = 2 - 2 + 2$. Passo: se $a_k = 2k^2 - 2k + 2$, então $a_{k+1} = 2k^2 - 2k + 2 + 4k = 2k^2 + 2k + 2 = 2(k+1)^2 - 2(k+1) + 2$, pois $2(k+1)^2 - 2(k+1) = 2k^2 + 2k$. (Alternativa: $a_n = 2 + 4(1 + \cdots + (n-1)) = 2 + 2n(n-1)$.)` },
      { enunciado: String.raw`(c) Calcule $a_1 + a_2 + \cdots + a_n$ em função de $n$.`, valor: 0.5,
        solucao: String.raw`$\sum_{k=1}^n (2k^2 - 2k + 2) = \frac{n(n+1)(2n+1)}{3} - n(n+1) + 2n = \frac{n\,[(n+1)(2n+1) - 3(n+1) + 6]}{3} = \frac{n(2n^2 + 4)}{3}$. Conferência: $n = 3$ dá $22 = 2 + 6 + 14$.` },
    ],
    rubrica: ['0,25: termos corretos e justificativa da 2ª ordem', '0,5: prova da fórmula fechada (indução ou soma telescópica)', '0,25: uso correto das fórmulas de $\\sum k^2$ e $\\sum k$', '0,25: simplificação final $\\frac{n(2n^2+4)}{3}$'],
    solucao: String.raw`Recorrência do tipo $a_{n+1} = a_n + f(n)$: some as diferenças (soma telescópica) para obter a fórmula fechada.`,
  },
];

// ---------- módulo ----------
export default {
  id: 'progressoes-aritmeticas',
  titulo: 'Progressões aritméticas',
  nivel: 1,
  duracao: 55,
  resumo: 'Sequências que crescem "de degrau em degrau": termo geral, soma de Gauss, PAs de ordem superior e somas de potências.',
  objetivos: [
    'Reconhecer uma PA e calcular sua razão e seu termo geral.',
    'Demonstrar e aplicar a fórmula da soma dos n primeiros termos.',
    'Usar a propriedade dos termos equidistantes e a média aritmética.',
    'Relacionar PA com funções afins e somas $S_n$ quadráticas.',
    'Entender PAs de ordem superior pela tabela de diferenças.',
    'Calcular somas de potências como $\\sum k^2$ por somas telescópicas.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Sequências: uma lista com ordem',
      md: String.raw`Uma **sequência** é uma lista de números em que a ordem importa: há um primeiro termo $a_1$, um segundo $a_2$, e assim por diante. Formalmente, é uma função $a: \mathbb{N} \to \mathbb{R}$, $n \mapsto a_n$.

Algumas sequências têm uma regra muito simples. Pense nas cadeiras de um teatro: a primeira fila tem 20 cadeiras, a segunda 22, a terceira 24... A cada fila **somamos sempre o mesmo número** (2). Ou num táxi: bandeirada de 5 reais e 3 reais por quilômetro — o preço após $1, 2, 3, \dots$ km é $8, 11, 14, \dots$

Sequências assim, que andam em **degraus iguais**, são as **progressões aritméticas**. Elas são o exemplo mais simples de crescimento linear e aparecem o tempo todo no ENQ, sozinhas ou dentro de problemas de contagem e recorrência.`,
    },
    {
      tipo: 'definicao', titulo: 'Progressão aritmética (PA)',
      md: String.raw`Uma sequência $(a_1, a_2, a_3, \dots)$ é uma **progressão aritmética** de **razão** $r$ se
$$a_{n+1} - a_n = r \quad \text{para todo } n \ge 1,$$
ou seja, cada termo é o anterior **mais** a constante $r$.

- $r > 0$: PA **crescente** (ex.: $3, 7, 11, 15, \dots$, $r = 4$);
- $r < 0$: PA **decrescente** (ex.: $10, 7, 4, 1, -2, \dots$, $r = -3$);
- $r = 0$: PA **constante** (ex.: $5, 5, 5, \dots$).

Para achar a razão, basta subtrair **qualquer termo do seu sucessor**: $r = a_2 - a_1 = a_3 - a_2 = \cdots$`,
    },
    {
      tipo: 'teorema', titulo: 'Termo geral',
      md: String.raw`Numa PA de primeiro termo $a_1$ e razão $r$,
$$a_n = a_1 + (n - 1)\,r \qquad (n \ge 1).$$
Mais geralmente, para quaisquer índices $m, n$: $\;a_n = a_m + (n - m)\,r$.

*Intuição:* para ir de $a_1$ até $a_n$ damos $n - 1$ "degraus", cada um de altura $r$.`,
      prova: String.raw`Por indução em $n$. **Base:** $n = 1$: $a_1 = a_1 + 0\cdot r$. Confere.

**Passo:** suponha $a_k = a_1 + (k-1)r$. Pela definição de PA, $a_{k+1} = a_k + r = a_1 + (k-1)r + r = a_1 + k\,r = a_1 + ((k+1) - 1)\,r$. Confere.

Pelo PIM, a fórmula vale para todo $n$. Para a forma geral, subtraia: $a_n - a_m = (n-1)r - (m-1)r = (n-m)r$. $\blacksquare$`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — Termo distante e contagem de múltiplos',
      md: String.raw`(a) Qual é o $100^{\circ}$ termo da PA $(3, 7, 11, \dots)$?

(b) Quantos múltiplos de $7$ existem entre $100$ e $1000$?`,
      solucao: String.raw`**(a)** $a_1 = 3$, $r = 4$. Então $a_{100} = 3 + 99\cdot 4 = 399$.

**(b)** Os múltiplos de 7 formam uma PA de razão 7. O primeiro múltiplo de 7 maior que 100 é $105 = 7\cdot 15$; o último menor que 1000 é $994 = 7\cdot 142$. Usando $a_n = a_1 + (n-1)r$:
$$994 = 105 + (n-1)\cdot 7 \;\Rightarrow\; n - 1 = 127 \;\Rightarrow\; n = 128.$$
Atalho equivalente: os múltiplos são $7k$ com $15 \le k \le 142$, que são $142 - 15 + 1 = 128$ valores.

*Repare no "$+1$"*: de 15 até 142 não há $127$ números, há $128$. É o famoso erro das "cercas e postes".`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Numa PA, $a_5 = 17$ e $a_{12} = 38$. Qual é a razão?`,
      opcoes: ['$2$', '$3$', '$4$', String.raw`$\frac{21}{12}$`],
      correta: 1,
      explicacao: String.raw`$a_{12} = a_5 + (12 - 5)r \Rightarrow 38 = 17 + 7r \Rightarrow r = 3$. Não é preciso descobrir $a_1$.`,
    },
    {
      tipo: 'teorema', titulo: 'Média aritmética e termos equidistantes',
      md: String.raw`Numa PA:

1. **Cada termo (exceto o primeiro) é a média aritmética de seus vizinhos:** $\;a_n = \dfrac{a_{n-1} + a_{n+1}}{2}$.
2. **Termos equidistantes dos extremos têm a mesma soma:** se $i + j = m + k$, então $a_i + a_j = a_m + a_k$. Em particular, numa PA finita $a_1, \dots, a_n$, temos $a_1 + a_n = a_2 + a_{n-1} = a_3 + a_{n-2} = \cdots$

Reciprocamente, se $b = \frac{a + c}{2}$, então $(a, b, c)$ é uma PA.`,
      prova: String.raw`(1) $a_{n-1} + a_{n+1} = (a_n - r) + (a_n + r) = 2a_n$.

(2) $a_i + a_j = 2a_1 + (i + j - 2)r$ depende só de $i + j$. Se $i + j = m + k$, as somas coincidem. $\blacksquare$`,
    },
    {
      tipo: 'dica', md: String.raw`**Três termos em PA? Escreva $x - r,\ x,\ x + r$.** Com essa notação simétrica, a soma fica $3x$ e o $r$ some. Exemplo: três números em PA têm soma $15$ e produto $105$. Então $3x = 15 \Rightarrow x = 5$ e $(5 - r)\cdot 5 \cdot (5 + r) = 105 \Rightarrow 25 - r^2 = 21 \Rightarrow r = \pm 2$. Os números são $3, 5, 7$.

Para **cinco** termos, use $x - 2r, x - r, x, x + r, x + 2r$. Para **quatro**, use $x - 3y, x - y, x + y, x + 3y$ (razão $2y$).`,
    },
    {
      tipo: 'texto', titulo: 'A história do pequeno Gauss',
      md: String.raw`Conta-se que, por volta de 1785, um professor mandou sua turma somar todos os números de 1 a 100, esperando sossego por um bom tempo. O pequeno Carl Friedrich Gauss, com uns 9 anos, entregou a resposta em instantes: **5050**.

O truque dele: escrever a soma duas vezes, uma de trás para frente,
$$\begin{array}{rcccccc} S = & 1 & + & 2 & + \cdots + & 100 \\ S = & 100 & + & 99 & + \cdots + & 1 \\ \hline 2S = & 101 & + & 101 & + \cdots + & 101 \end{array}$$
São 100 parcelas iguais a 101, então $2S = 100\cdot 101$ e $S = 5050$.

O que funcionou aqui foi exatamente a propriedade dos **termos equidistantes**: $1 + 100 = 2 + 99 = 3 + 98 = \cdots$ E isso vale para **qualquer** PA.`,
    },
    {
      tipo: 'teorema', titulo: 'Soma dos $n$ primeiros termos',
      md: String.raw`Numa PA, a soma $S_n = a_1 + a_2 + \cdots + a_n$ vale
$$S_n = \frac{n\,(a_1 + a_n)}{2} = n\,a_1 + \frac{n(n-1)}{2}\,r.$$
Em palavras: **número de termos vezes a média entre o primeiro e o último**.`,
      prova: String.raw`Escreva a soma nas duas ordens:
$$S_n = a_1 + a_2 + \cdots + a_n, \qquad S_n = a_n + a_{n-1} + \cdots + a_1.$$
Somando coluna a coluna, a $i$-ésima coluna é $a_i + a_{n+1-i}$. Pela propriedade dos termos equidistantes (os índices somam $n + 1$, como em $a_1 + a_n$), cada coluna vale $a_1 + a_n$. Há $n$ colunas:
$$2S_n = n(a_1 + a_n) \;\Rightarrow\; S_n = \frac{n(a_1 + a_n)}{2}.$$
Substituindo $a_n = a_1 + (n-1)r$ obtemos a segunda forma. $\blacksquare$

*(Também se prova por indução: $S_{k+1} = S_k + a_{k+1}$.)*`,
    },
    { tipo: 'widget', widget: 'PAVisual', props: { a1: 2, r: 3, n: 8 } },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — Somando múltiplos',
      md: String.raw`Calcule a soma de todos os múltiplos de $7$ que têm três algarismos.`,
      solucao: String.raw`**Passo 1: identificar a PA.** Os múltiplos de 7 com três algarismos vão de $105$ a $994$, com razão $7$.

**Passo 2: contar os termos.** Do Exemplo 1, são $n = 128$ termos.

**Passo 3: aplicar a fórmula.**
$$S = \frac{128\,(105 + 994)}{2} = 64 \cdot 1099 = 70336.$$

**Conferência rápida:** a média dos termos é $\frac{105+994}{2} = 549{,}5$ e $128 \cdot 549{,}5 = 70336$. Confere.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quanto vale $2 + 4 + 6 + \cdots + 100$?`,
      opcoes: ['$2500$', '$2550$', '$5050$', '$5100$'],
      correta: 1,
      explicacao: String.raw`São $50$ termos, primeiro $2$ e último $100$: $S = \frac{50(2 + 100)}{2} = 2550$. Ou: $2(1 + \cdots + 50) = 2\cdot 1275 = 2550$.`,
    },
    { tipo: 'figura', svg: figPA, legenda: 'Os pontos $(n, a_n)$ de uma PA estão sobre uma reta de inclinação $r$: a PA é a restrição de uma função afim $f(x) = a_1 + (x - 1)r$ aos naturais.' },
    {
      tipo: 'teorema', titulo: 'Caracterização pela soma: $S_n = An^2 + Bn$',
      md: String.raw`Uma sequência $(a_n)$ é uma PA **se e somente se** existem constantes $A, B$ tais que
$$S_n = a_1 + \cdots + a_n = A n^2 + B n \quad \text{para todo } n \ge 1.$$
Nesse caso, a razão é $r = 2A$ e $a_1 = A + B$. Note: **sem termo constante**!`,
      prova: String.raw`($\Rightarrow$) Da fórmula da soma, $S_n = n a_1 + \frac{n(n-1)}{2}r = \frac{r}{2}n^2 + \left(a_1 - \frac{r}{2}\right)n$. Basta tomar $A = \frac r2$, $B = a_1 - \frac r2$.

($\Leftarrow$) Para $n \ge 2$: $a_n = S_n - S_{n-1} = An^2 + Bn - A(n-1)^2 - B(n-1) = 2An - A + B$. Para $n = 1$: $a_1 = S_1 = A + B$, que também é $2A\cdot 1 - A + B$. Assim $a_n = 2An + (B - A)$ para todo $n \ge 1$, e $a_{n+1} - a_n = 2A$ é constante. $\blacksquare$

*Por que não pode haver termo constante?* Se $S_n = An^2 + Bn + C$ com $C \ne 0$, a fórmula $a_n = S_n - S_{n-1}$ vale para $n \ge 2$, mas $a_1 = S_1 = A + B + C$ "destoa" — a sequência só é PA a partir do segundo termo.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — Da soma para o termo',
      md: String.raw`A soma dos $n$ primeiros termos de uma sequência é $S_n = 2n^2 + 3n$. Determine $a_n$ e $a_{10}$.`,
      solucao: String.raw`Para $n \ge 2$: $a_n = S_n - S_{n-1} = (2n^2 + 3n) - (2(n-1)^2 + 3(n-1)) = 2n^2 + 3n - 2n^2 + 4n - 2 - 3n + 3 = 4n + 1$.

Para $n = 1$: $a_1 = S_1 = 5 = 4\cdot 1 + 1$. Confere. Logo $a_n = 4n + 1$ para todo $n$ (PA de razão $4 = 2A$).

$a_{10} = 41$. Conferência: $S_{10} - S_9 = 230 - 189 = 41$. Confere.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas frequentes com PA:**
- **Contar termos:** de $a_1$ até $a_n$ há $\frac{a_n - a_1}{r} + 1$ termos — não esqueça o $+1$.
- **"Inserir $k$ meios aritméticos"** entre $a$ e $b$ gera uma PA com $k + 2$ termos, logo $r = \frac{b - a}{k + 1}$.
- $S_n \neq n\cdot a_n$; a soma usa a **média** $\frac{a_1 + a_n}{2}$.
- Se $S_n$ tem termo constante, a sequência **não** é PA desde o início (o primeiro termo destoa).`,
    },
    {
      tipo: 'definicao', titulo: 'Operador diferença e PA de ordem $k$',
      md: String.raw`Dada uma sequência $(a_n)$, sua **sequência de diferenças** é $\Delta a_n = a_{n+1} - a_n$. Aplicando de novo, $\Delta^2 a_n = \Delta a_{n+1} - \Delta a_n$, e assim por diante.

- Uma **PA (de 1ª ordem)** é uma sequência cuja diferença $\Delta a_n$ é constante (e não nula).
- Uma **PA de ordem $k$** é uma sequência cujas diferenças $\Delta a_n$ formam uma PA de ordem $k - 1$. Equivalentemente: $\Delta^k a_n$ é constante não nula.

Exemplo: os quadrados $1, 4, 9, 16, 25, \dots$ têm diferenças $3, 5, 7, 9, \dots$ (uma PA) e segundas diferenças $2, 2, 2, \dots$ São uma **PA de 2ª ordem**.`,
    },
    {
      tipo: 'teorema', titulo: 'PA de ordem $k$ ⟺ termo geral polinomial de grau $k$',
      md: String.raw`Uma sequência é uma PA de ordem $k$ se e somente se seu termo geral é um **polinômio em $n$ de grau $k$**. Além disso, se $a_n = c_k n^k + \cdots$, então $\Delta^k a_n = k!\,c_k$.`,
      prova: String.raw`**Ideia central:** o operador $\Delta$ **baixa o grau em uma unidade**. Se $p(n) = c_k n^k + (\text{grau} < k)$, então
$$\Delta p(n) = p(n+1) - p(n) = c_k\big[(n+1)^k - n^k\big] + \cdots = c_k\,k\,n^{k-1} + (\text{grau} < k-1),$$
pois, pelo binômio, $(n+1)^k - n^k = k n^{k-1} + \dots$ Aplicando $k$ vezes, $\Delta^k p$ é a constante $k!\,c_k \ne 0$. Isso prova ($\Leftarrow$).

($\Rightarrow$) Por indução em $k$. Para $k = 1$, é o termo geral da PA (grau 1). Se $(a_n)$ é PA de ordem $k$, então $b_n = \Delta a_n$ é PA de ordem $k - 1$ e, pela HI, é um polinômio de grau $k - 1$. Como $a_n = a_1 + \sum_{j=1}^{n-1} b_j$ e a soma dos valores de um polinômio de grau $k - 1$ é um polinômio de grau $k$ (fato visto mais abaixo, com as somas de potências), $a_n$ é polinomial de grau $k$. $\blacksquare$`,
    },
    { tipo: 'widget', widget: 'TabelaDiferencas' },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — Descobrindo o termo geral pela tabela',
      md: String.raw`Encontre o termo geral da sequência $1, 3, 7, 13, 21, 31, \dots$ (supondo que o padrão das diferenças continua).`,
      solucao: String.raw`**Tabela de diferenças:**
- $a_n$: $1, 3, 7, 13, 21, 31$
- $\Delta$: $2, 4, 6, 8, 10$
- $\Delta^2$: $2, 2, 2, 2$ (constante)

Logo é PA de 2ª ordem e $a_n = An^2 + Bn + C$ com $2!\,A = 2$, isto é, $A = 1$.

Usando $a_1 = 1$ e $a_2 = 3$: $1 + B + C = 1$ e $4 + 2B + C = 3$. Subtraindo: $3 + B = 2 \Rightarrow B = -1$, e $C = 1$.

$$a_n = n^2 - n + 1.$$
Conferência: $a_3 = 9 - 3 + 1 = 7$, $a_6 = 36 - 6 + 1 = 31$. Confere.

**Outro caminho (soma telescópica):** $a_n = a_1 + \sum_{j=1}^{n-1}\Delta a_j = 1 + \sum_{j=1}^{n-1} 2j = 1 + (n-1)n$. Mesma resposta.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`A sequência $2, 5, 10, 17, 26, \dots$ (com segundas diferenças constantes) tem termo geral:`,
      opcoes: [String.raw`$a_n = 3n - 1$`, String.raw`$a_n = n^2 + 1$`, String.raw`$a_n = 2n^2$`, String.raw`$a_n = n^2 + n$`],
      correta: 1,
      explicacao: String.raw`Diferenças $3, 5, 7, 9$; segundas diferenças $2$, logo $A = 1$. Testando, $n^2 + 1$ dá $2, 5, 10, 17, 26$. Confere.`,
    },
    {
      tipo: 'teorema', titulo: 'Somas de potências pelo método telescópico',
      md: String.raw`Para todo $n \ge 1$:
$$\sum_{k=1}^n k = \frac{n(n+1)}{2},\qquad \sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6},\qquad \sum_{k=1}^n k^3 = \left[\frac{n(n+1)}{2}\right]^2.$$
Em geral, $\sum_{k=1}^n k^p$ é um polinômio em $n$ de grau $p + 1$ — e por isso a soma dos termos de uma PA de ordem $k$ é uma PA de ordem $k + 1$.`,
      prova: String.raw`**Soma telescópica:** se $b_k = f(k+1) - f(k)$, então $\sum_{k=1}^n b_k = f(n+1) - f(1)$, porque os termos intermediários se cancelam aos pares.

**Dedução de $\sum k^2$.** Use $f(k) = k^3$: $(k+1)^3 - k^3 = 3k^2 + 3k + 1$. Somando de $k = 1$ a $n$:
$$(n+1)^3 - 1 = 3\sum k^2 + 3\sum k + n = 3\sum k^2 + \frac{3n(n+1)}{2} + n.$$
Isolando:
$$3\sum k^2 = (n+1)^3 - (n+1) - \frac{3n(n+1)}{2} = (n+1)\left[(n+1)^2 - 1 - \frac{3n}{2}\right] = (n+1)\cdot\frac{2n^2 + n}{2},$$
logo $\sum k^2 = \frac{n(n+1)(2n+1)}{6}$.

**Caso geral:** usando $f(k) = k^{p+1}$, a expansão de $(k+1)^{p+1} - k^{p+1} = (p+1)k^p + \dots$ expressa $\sum k^p$ em termos de somas de potências menores; por indução em $p$, obtém-se um polinômio de grau $p + 1$. $\blacksquare$`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — Nível ENQ: a pilha de laranjas',
      md: String.raw`Um feirante empilha laranjas em forma de pirâmide de base triangular: a camada do topo tem 1 laranja, a segunda tem $1 + 2 = 3$, a terceira tem $1 + 2 + 3 = 6$, e assim por diante (números triangulares). Quantas laranjas há numa pilha com $n$ camadas? E com $10$ camadas?`,
      solucao: String.raw`A $k$-ésima camada tem $T_k = \frac{k(k+1)}{2}$ laranjas (PA de 2ª ordem). O total é
$$P_n = \sum_{k=1}^n \frac{k^2 + k}{2} = \frac12\left[\frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2}\right] = \frac{n(n+1)}{12}\,(2n + 1 + 3) = \frac{n(n+1)(n+2)}{6}.$$
Para $n = 10$: $P_{10} = \frac{10\cdot 11\cdot 12}{6} = 220$ laranjas.

Repare na escada de ordens: camadas $T_k$ são PA de 2ª ordem (grau 2) e o total $P_n$ é PA de 3ª ordem (grau 3). Conferência pela tabela: $P_n = 1, 4, 10, 20, 35$; $\Delta = 3, 6, 10, 15$; $\Delta^2 = 3, 4, 5$; $\Delta^3 = 1, 1$ — e de fato $3!\cdot\frac{1}{6} = 1$. Confere.`,
    },
  ],
  pontosChave: [
    { ideia: 'PA: diferença constante r entre termos consecutivos', termos: ['razao', 'diferenca constante', 'a_{n+1} - a_n', 'soma r', 'mesmo numero'] },
    { ideia: 'Termo geral a_n = a_1 + (n-1)r (ou a_n = a_m + (n-m)r)', termos: ['termo geral', 'a_1 + (n-1)r', '(n-1)r', 'n-1'] },
    { ideia: 'Soma S_n = n(a_1 + a_n)/2, pelo truque de Gauss (somar na ordem inversa)', termos: ['soma', 'gauss', 'n(a_1+a_n)/2', 'ordem inversa', 'media'] },
    { ideia: 'Termos equidistantes têm mesma soma; cada termo é média dos vizinhos', termos: ['equidistantes', 'media aritmetica', 'vizinhos', 'x-r, x, x+r'] },
    { ideia: 'PA ⟺ S_n = An² + Bn (sem termo constante); a_n = S_n - S_{n-1}', termos: ['s_n - s_{n-1}', 'quadratica', 'an^2+bn', 'sem termo constante'] },
    { ideia: 'PA de ordem k ⟺ termo geral polinomial de grau k; tabela de diferenças', termos: ['ordem superior', 'segunda ordem', 'diferencas', 'polinomio', 'grau'] },
    { ideia: 'Somas de potências via soma telescópica', termos: ['telescopica', 'soma de quadrados', 'k^2', 'cancelam', '(k+1)^3 - k^3'] },
  ],
  questoes: [
    {
      id: 'md-pa-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O $20^{\circ}$ termo da PA $(5, 9, 13, \dots)$ é:`,
      opcoes: ['$77$', '$81$', '$85$', '$80$', '$84$'],
      correta: 1,
      solucao: String.raw`$a_{20} = 5 + 19\cdot 4 = 81$.`,
    },
    {
      id: 'md-pa-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quantos múltiplos de $7$ existem entre $100$ e $1000$?`,
      resposta: 128,
      solucao: String.raw`De $105 = 7\cdot 15$ até $994 = 7\cdot 142$: $142 - 15 + 1 = 128$.`,
    },
    {
      id: 'md-pa-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule a soma dos $50$ primeiros números pares positivos.`,
      resposta: 2550,
      solucao: String.raw`$2 + 4 + \cdots + 100 = \frac{50(2 + 100)}{2} = 2550$.`,
    },
    {
      id: 'md-pa-q04', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Numa PA, $a_3 = 10$ e $a_8 = 30$. O termo $a_{20}$ vale:`,
      opcoes: ['$74$', '$78$', '$80$', '$82$', '$86$'],
      correta: 1,
      solucao: String.raw`$30 = 10 + 5r \Rightarrow r = 4$. $a_{20} = a_8 + 12r = 30 + 48 = 78$.`,
    },
    {
      id: 'md-pa-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Três números em PA crescente têm soma $15$ e produto $105$. O maior deles é:`,
      opcoes: ['$5$', '$6$', '$7$', '$8$', '$9$'],
      correta: 2,
      solucao: String.raw`$x - r, x, x + r$: $3x = 15 \Rightarrow x = 5$; $5(25 - r^2) = 105 \Rightarrow r^2 = 4$, $r = 2$ (crescente). Números: $3, 5, 7$.`,
    },
    {
      id: 'md-pa-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A soma dos $n$ primeiros termos de uma sequência é $S_n = 3n^2 + n$. Calcule $a_{10}$.`,
      resposta: 58,
      solucao: String.raw`$a_{10} = S_{10} - S_9 = 310 - 252 = 58$. (Em geral, $a_n = 6n - 2$.)`,
    },
    {
      id: 'md-pa-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A soma dos múltiplos de $3$ compreendidos entre $1$ e $300$ é:`,
      opcoes: ['$15\\,000$', '$15\\,150$', '$15\\,300$', '$45\\,150$', '$5\\,050$'],
      correta: 1,
      solucao: String.raw`$3 + 6 + \cdots + 300 = 3(1 + \cdots + 100) = 3\cdot 5050 = 15150$.`,
    },
    {
      id: 'md-pa-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Mantido o padrão de segundas diferenças constantes, o $20^{\circ}$ termo da sequência $2, 5, 10, 17, 26, \dots$ é:`,
      opcoes: ['$381$', '$399$', '$401$', '$420$', '$441$'],
      correta: 2,
      solucao: String.raw`$a_n = n^2 + 1$, logo $a_{20} = 401$.`,
    },
    {
      id: 'md-pa-q09', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $1^2 + 2^2 + 3^2 + \cdots + 20^2$.`,
      resposta: 2870,
      solucao: String.raw`$\frac{20\cdot 21\cdot 41}{6} = 2870$.`,
    },
    {
      id: 'md-pa-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A sequência $1, 3, 9, 19, 33, \dots$ tem segundas diferenças constantes. Seu $10^{\circ}$ termo é:`,
      opcoes: ['$153$', '$163$', '$171$', '$181$', '$199$'],
      correta: 1,
      solucao: String.raw`Diferenças: $2, 6, 10, 14$; segundas: $4$, logo $A = 2$. Com $a_n = 2n^2 + Bn + C$: $a_1 = 1 \Rightarrow B + C = -1$; $a_2 = 3 \Rightarrow 2B + C = -5$. Assim $B = -4$, $C = 3$, $a_n = 2n^2 - 4n + 3$ e $a_{10} = 200 - 40 + 3 = 163$.`,
    },
    {
      id: 'md-pa-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Laranjas são empilhadas em pirâmide de base triangular com $10$ camadas (o topo tem 1 laranja e a $k$-ésima camada tem $\frac{k(k+1)}{2}$). O total de laranjas é:`,
      opcoes: ['$165$', '$210$', '$220$', '$286$', '$385$'],
      correta: 2,
      solucao: String.raw`$\sum_{k=1}^{n}\frac{k(k+1)}{2} = \frac{n(n+1)(n+2)}{6}$; para $n = 10$: $220$.`,
    },
    {
      id: 'md-pa-q12', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Inserem-se $9$ meios aritméticos entre $3$ e $43$. Qual é a razão da PA obtida?`,
      resposta: 4,
      solucao: String.raw`A PA terá $9 + 2 = 11$ termos: $43 = 3 + 10r \Rightarrow r = 4$.`,
    },
    {
      id: 'md-pa-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 1, valor: 1.0,
      enunciado: String.raw`Seja $(a_n)$ uma PA de razão $r$. Prove, por indução, que $a_n = a_1 + (n-1)r$ e que $S_n = n a_1 + \frac{n(n-1)}{2}r$ para todo $n \ge 1$.`,
      solucao: String.raw`**Termo geral.** Base: $a_1 = a_1 + 0$. Passo: $a_{k+1} = a_k + r = a_1 + (k-1)r + r = a_1 + kr$.

**Soma.** Base: $S_1 = a_1$. Passo: $S_{k+1} = S_k + a_{k+1} = k a_1 + \frac{k(k-1)}{2}r + a_1 + kr = (k+1)a_1 + \frac{k(k-1) + 2k}{2}r = (k+1)a_1 + \frac{(k+1)k}{2}r$. Pelo PIM, ambas valem para todo $n$. $\blacksquare$`,
      rubrica: ['0,25: base e passo do termo geral', '0,25: base da soma', '0,25: passo da soma usando $S_{k+1} = S_k + a_{k+1}$ e o termo geral', '0,25: álgebra final e conclusão'],
    },
    {
      id: 'md-pa-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Prove que uma sequência $(a_n)$ é uma PA se e somente se existem constantes reais $A$ e $B$ tais que $S_n = a_1 + \cdots + a_n = An^2 + Bn$ para todo $n \ge 1$.`,
      solucao: String.raw`($\Rightarrow$) $S_n = na_1 + \frac{n(n-1)}{2}r = \frac r2 n^2 + (a_1 - \frac r2)n$.

($\Leftarrow$) Para $n \ge 2$, $a_n = S_n - S_{n-1} = A(2n - 1) + B$; para $n = 1$, $a_1 = S_1 = A + B = A(2\cdot 1 - 1) + B$. Logo $a_n = 2An + (B - A)$ para todo $n$ e $a_{n+1} - a_n = 2A$, constante: é PA de razão $2A$. $\blacksquare$`,
      rubrica: ['0,5: ida, a partir da fórmula da soma', '0,25: volta: cálculo de $a_n = S_n - S_{n-1}$ para $n\\ge2$', '0,25: verificação do caso $n = 1$', '0,25: conclusão de que a diferença é constante'],
    },
    {
      id: 'md-pa-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Sejam $a, b, c$ números reais em PA (nessa ordem). Prove que $a^2 + ab + b^2$, $\;a^2 + ac + c^2$ e $\;b^2 + bc + c^2$ também estão em PA (nessa ordem).`,
      solucao: String.raw`Sejam $X = a^2 + ab + b^2$, $Y = a^2 + ac + c^2$, $Z = b^2 + bc + c^2$. Então
$$Y - X = ac - ab + c^2 - b^2 = (c - b)(a + b + c),$$
$$Z - Y = b^2 - a^2 + bc - ac = (b - a)(a + b + c).$$
Como $(a, b, c)$ é PA, $c - b = b - a$; logo $Y - X = Z - Y$, isto é, $X, Y, Z$ estão em PA. $\blacksquare$`,
      rubrica: ['0,25: reduz o problema a provar $Y - X = Z - Y$', '0,5: fatoração correta das duas diferenças', '0,25: usa $c - b = b - a$', '0,25: conclusão'],
    },
    {
      id: 'md-pa-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Usando a identidade $(k+1)^3 - k^3 = 3k^2 + 3k + 1$ e uma soma telescópica (sem usar indução), deduza a fórmula $\displaystyle\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$.`,
      solucao: String.raw`Somando a identidade para $k = 1, \dots, n$, o lado esquerdo telescopa: $\sum_{k=1}^n[(k+1)^3 - k^3] = (n+1)^3 - 1$. O lado direito é $3\sum k^2 + 3\cdot\frac{n(n+1)}{2} + n$. Logo
$$3\sum k^2 = (n+1)^3 - (n+1) - \frac{3n(n+1)}{2} = (n+1)\frac{2(n+1)^2 - 2 - 3n}{2} = \frac{(n+1)(2n^2 + n)}{2} = \frac{n(n+1)(2n+1)}{2},$$
e $\sum k^2 = \frac{n(n+1)(2n+1)}{6}$. $\blacksquare$`,
      rubrica: ['0,25: soma a identidade de 1 a n', '0,25: justifica o cancelamento telescópico', '0,25: usa $\\sum k = n(n+1)/2$', '0,5: isola e simplifica corretamente'],
    },
    {
      id: 'md-pa-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $a_n = \alpha n^2 + \beta n + \gamma$, com $\alpha \neq 0$. (a) Mostre que $(a_n)$ tem segundas diferenças constantes iguais a $2\alpha$. (b) Use isso para achar o termo geral da sequência $4, 7, 12, 19, 28, \dots$`,
      solucao: String.raw`(a) $\Delta a_n = \alpha[(n+1)^2 - n^2] + \beta = \alpha(2n + 1) + \beta$, uma PA de razão $2\alpha$; logo $\Delta^2 a_n = 2\alpha$.

(b) Diferenças $3, 5, 7, 9$; segundas $2 \Rightarrow \alpha = 1$. De $a_1 = 4$ e $a_2 = 7$: $1 + \beta + \gamma = 4$, $4 + 2\beta + \gamma = 7 \Rightarrow \beta = 0$, $\gamma = 3$. Logo $a_n = n^2 + 3$ (confere: $12, 19, 28$).`,
      rubrica: ['0,25: cálculo de $\\Delta a_n$', '0,25: conclusão $\\Delta^2 a_n = 2\\alpha$', '0,25: identifica $\\alpha = 1$ pela tabela', '0,5: resolve o sistema e confere'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'PA', md: String.raw`$(a_n)$ com $a_{n+1} - a_n = r$ constante (a razão).` },
      { nome: 'Meios aritméticos', md: String.raw`Inserir $k$ meios entre $a$ e $b$: PA de $k+2$ termos, $r = \frac{b-a}{k+1}$.` },
      { nome: 'Operador diferença', md: String.raw`$\Delta a_n = a_{n+1} - a_n$; $\;\Delta^k = \Delta(\Delta^{k-1})$.` },
      { nome: 'PA de ordem $k$', md: String.raw`Sequência com $\Delta^k a_n$ constante não nula.` },
      { nome: 'Soma telescópica', md: String.raw`$\sum_{k=1}^n [f(k+1) - f(k)] = f(n+1) - f(1)$.` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Termo geral', md: String.raw`$a_n = a_1 + (n-1)r = a_m + (n-m)r$.` },
      { tipo: 'Fórmula', nome: 'Soma', md: String.raw`$S_n = \frac{n(a_1 + a_n)}{2} = na_1 + \frac{n(n-1)}{2}r$.` },
      { tipo: 'Propriedade', nome: 'Média e equidistantes', md: String.raw`$a_n = \frac{a_{n-1} + a_{n+1}}{2}$; se $i + j = m + k$ então $a_i + a_j = a_m + a_k$.` },
      { tipo: 'Fórmula', nome: 'Número de termos', md: String.raw`$n = \frac{a_n - a_1}{r} + 1$.` },
      { tipo: 'Teorema', nome: 'Caracterização pela soma', md: String.raw`$(a_n)$ é PA $\iff S_n = An^2 + Bn$; então $r = 2A$, $a_1 = A + B$, e $a_n = S_n - S_{n-1}$ ($n\ge2$).` },
      { tipo: 'Teorema', nome: 'Ordem superior', md: String.raw`PA de ordem $k \iff a_n$ polinômio de grau $k$; se o coeficiente líder é $c_k$, $\Delta^k a_n = k!\,c_k$.` },
      { tipo: 'Fórmula', nome: 'Somas de potências', md: String.raw`$\sum k = \frac{n(n+1)}{2}$, $\sum k^2 = \frac{n(n+1)(2n+1)}{6}$, $\sum k^3 = \left[\frac{n(n+1)}{2}\right]^2$.` },
      { tipo: 'Fórmula', nome: 'Triangulares e tetraédricos', md: String.raw`$T_n = \frac{n(n+1)}{2}$; $\sum_{k=1}^n T_k = \frac{n(n+1)(n+2)}{6}$.` },
      { tipo: 'Propriedade', nome: 'PA e função afim', md: String.raw`Os pontos $(n, a_n)$ estão sobre a reta $y = a_1 + (x-1)r$.` },
    ],
    dicas: [
      String.raw`Três termos em PA: $x - r, x, x + r$; cinco: $x - 2r, \dots, x + 2r$.`,
      String.raw`Dados dois termos, use $a_q - a_p = (q - p)r$ direto, sem achar $a_1$.`,
      String.raw`Sequência "estranha"? Monte a tabela de diferenças até ficar constante.`,
      String.raw`Recorrência $a_{n+1} = a_n + f(n)$: $a_n = a_1 + \sum_{j=1}^{n-1} f(j)$.`,
    ],
    erros: [
      String.raw`Esquecer o $+1$ ao contar termos (de 15 a 142 há 128 números).`,
      String.raw`Usar $S_n = n a_n$ em vez de $n\frac{a_1 + a_n}{2}$.`,
      String.raw`Com $S_n = An^2 + Bn + C$, $C \ne 0$, achar que é PA desde $a_1$.`,
      String.raw`Inserir $k$ meios e usar $k$ (em vez de $k+1$) no denominador da razão.`,
    ],
  },
};
