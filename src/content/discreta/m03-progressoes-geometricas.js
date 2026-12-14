import { gcd } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- utilidades locais ----------
const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : p + '/' + q; };
const frTex = (p, q) => {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (q === 1) return String(p);
  return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}';
};
const par = (x) => (x < 0 ? '(' + x + ')' : String(x));
const MOD = 'progressoes-geometricas';

// ---------- geradores ----------
export const geradores = {
  'md-gen-pg-termo': {
    modulo: MOD, titulo: 'Termo geral da PG', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a1 = rng.int(1, 6), q = rng.pick([2, 3, -2, -3, 4]), n = Math.abs(q) === 4 ? rng.int(4, 6) : rng.int(4, 8);
      const ans = a1 * q ** (n - 1);
      const t = [a1, a1 * q, a1 * q * q];
      const { opcoes, correta } = mcOptions(rng, ans, [a1 * q ** n, a1 * q ** (n - 2), -ans, a1 + (n - 1) * q, (a1 * q) ** (n - 1)],
        { fill: () => ans + rng.intExcept(-12, 12, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Considere a progressão geométrica $(' + t.join(',\\ ') + ',\\ \\dots)$. Qual é o termo $a_{' + n + '}$?',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'A razão é $q = \\dfrac{a_2}{a_1} = \\dfrac{' + t[1] + '}{' + a1 + '} = ' + q + '$. Pelo termo geral, $a_n = a_1 q^{n-1}$, logo $a_{' + n + '} = ' + a1 + '\\cdot ' + par(q) + '^{' + (n - 1) + '} = ' + ans + '$.',
      };
    },
  },
  'md-gen-pg-soma': {
    modulo: MOD, titulo: 'Soma dos termos de uma PG finita', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const q = rng.pick([2, 2, 3, 3, 4, 5]), a1 = rng.int(1, 6), n = q >= 4 ? rng.int(4, 7) : rng.int(5, 10);
      const an = a1 * q ** (n - 1), S = (a1 * (q ** n - 1)) / (q - 1);
      return {
        tipo: 'num',
        enunciado: 'Calcule a soma $' + a1 + ' + ' + a1 * q + ' + ' + a1 * q * q + ' + \\dots + ' + an + '$, cujas parcelas formam uma progressão geométrica.',
        resposta: S,
        solucao: 'A razão é $q = ' + q + '$. Primeiro descobrimos quantos termos há: $' + a1 + '\\cdot ' + q + '^{n-1} = ' + an + '\\Rightarrow ' + q + '^{n-1} = ' + an / a1 + '\\Rightarrow n = ' + n + '$. Depois, $S_n = a_1\\dfrac{q^n - 1}{q - 1} = ' + a1 + '\\cdot\\dfrac{' + q + '^{' + n + '} - 1}{' + (q - 1) + '} = ' + S + '$.',
      };
    },
  },
  'md-gen-pg-infinita': {
    modulo: MOD, titulo: 'Soma de uma série geométrica', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a1 = rng.int(1, 12), k = rng.int(2, 6), neg = rng.chance(0.4);
      const sNum = a1 * k, sDen = neg ? k + 1 : k - 1;
      const sign = neg ? ' - ' : ' + ';
      const termos = '$' + a1 + sign + frTex(a1, k) + ' + ' + frTex(a1, k * k) + sign + frTex(a1, k * k * k) + ' + \\cdots$';
      return {
        tipo: 'num',
        enunciado: 'Calcule a soma da série geométrica ' + termos + ' (responda como inteiro ou fração irredutível p/q).',
        resposta: fr(sNum, sDen),
        solucao: 'Aqui $a_1 = ' + a1 + '$ e $q = ' + (neg ? '-' : '') + '\\frac{1}{' + k + '}$. Como $|q| < 1$, a série converge e $S = \\dfrac{a_1}{1-q} = \\dfrac{' + a1 + '}{1 ' + (neg ? '+' : '-') + ' \\frac{1}{' + k + '}} = \\dfrac{' + a1 + '}{\\frac{' + sDen + '}{' + k + '}} = ' + frTex(sNum, sDen) + '$.',
      };
    },
  },
  'md-gen-pg-dizima': {
    modulo: MOD, titulo: 'Dízima periódica como fração', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const tipo = rng.pick(['pura1', 'pura2', 'mista']);
      if (tipo === 'pura1') {
        const b = rng.int(1, 8);
        return {
          tipo: 'num', enunciado: 'Escreva a dízima $0{,}\\overline{' + b + '}$ como fração irredutível (formato p/q).', resposta: fr(b, 9),
          solucao: '$0{,}\\overline{' + b + '} = \\dfrac{' + b + '}{10} + \\dfrac{' + b + '}{100} + \\cdots$, série geométrica com $a_1 = \\frac{' + b + '}{10}$ e $q = \\frac{1}{10}$. Logo a soma é $\\dfrac{' + b + '/10}{1 - 1/10} = \\dfrac{' + b + '}{9} = ' + frTex(b, 9) + '$.',
        };
      }
      if (tipo === 'pura2') {
        let ab = rng.int(10, 98); while (ab % 11 === 0) ab = rng.int(10, 98);
        return {
          tipo: 'num', enunciado: 'Escreva a dízima $0{,}\\overline{' + ab + '}$ como fração irredutível (formato p/q).', resposta: fr(ab, 99),
          solucao: '$0{,}\\overline{' + ab + '} = \\dfrac{' + ab + '}{100} + \\dfrac{' + ab + '}{100^2} + \\cdots$, série geométrica com $a_1 = \\frac{' + ab + '}{100}$ e $q = \\frac{1}{100}$. A soma é $\\dfrac{' + ab + '/100}{1 - 1/100} = \\dfrac{' + ab + '}{99} = ' + frTex(ab, 99) + '$.',
        };
      }
      const a = rng.int(1, 9), b = rng.intExcept(1, 8, [a]);
      return {
        tipo: 'num', enunciado: 'Escreva a dízima $0{,}' + a + '\\overline{' + b + '}$ como fração irredutível (formato p/q).', resposta: fr(9 * a + b, 90),
        solucao: '$0{,}' + a + '\\overline{' + b + '} = \\dfrac{' + a + '}{10} + 0{,}0\\overline{' + b + '} = \\dfrac{' + a + '}{10} + \\dfrac{1}{10}\\cdot\\dfrac{' + b + '}{9} = \\dfrac{9\\cdot ' + a + ' + ' + b + '}{90} = \\dfrac{' + (9 * a + b) + '}{90} = ' + frTex(9 * a + b, 90) + '$.',
      };
    },
  },
  'md-gen-pg-dois-termos': {
    modulo: MOD, titulo: 'PG a partir de dois termos', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const q = rng.pick([2, 3, -2, -3]), a1 = rng.int(1, 4), m = rng.int(2, 3), d = rng.pick([1, 3]), n = m + d, k = n + rng.int(1, 2);
      const am = a1 * q ** (m - 1), an = a1 * q ** (n - 1), ak = a1 * q ** (k - 1);
      const { opcoes, correta } = mcOptions(rng, ak, [-ak, a1 * q ** k, a1 * q ** (k - 2), ak + q], { fill: () => ak + rng.intExcept(-20, 20, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Numa progressão geométrica de termos reais, $a_{' + m + '} = ' + am + '$ e $a_{' + n + '} = ' + an + '$. Quanto vale $a_{' + k + '}$?',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'Use $a_n = a_m q^{n-m}$: $q^{' + d + '} = \\dfrac{' + an + '}{' + am + '} = ' + q ** d + '$; como o expoente é ímpar, há uma única razão real, $q = ' + q + '$. Então $a_{' + k + '} = a_{' + n + '}\\cdot q^{' + (k - n) + '} = ' + an + '\\cdot ' + par(q) + '^{' + (k - n) + '} = ' + ak + '$.',
      };
    },
  },
};

// ---------- ENQ (inéditas, estilo ENQ) ----------
export const enq = [
  {
    id: 'md-enq-pg-01', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um quadrado $Q_1$ tem lado $1$. Unindo os pontos médios dos lados de $Q_1$ obtém-se um quadrado $Q_2$; unindo os pontos médios dos lados de $Q_2$ obtém-se $Q_3$, e assim indefinidamente. A soma das áreas de todos os quadrados $Q_1, Q_2, Q_3, \dots$ é igual a`,
    opcoes: ['$2$', '$\\frac{3}{2}$', '$4$', '$1 + \\sqrt{2}$', 'infinita'],
    correta: 0,
    solucao: String.raw`O lado de $Q_{n+1}$ é a metade da diagonal de $Q_n$, ou seja, $\ell_{n+1} = \frac{\ell_n\sqrt{2}}{2}$. Portanto a área fica multiplicada por $\frac{1}{2}$ a cada passo: as áreas são $1, \frac12, \frac14, \dots$, uma PG de razão $\frac12$. A soma é $\dfrac{1}{1 - 1/2} = 2$.`,
  },
  {
    id: 'md-enq-pg-02', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Três números reais formam, nessa ordem, uma progressão geométrica crescente. A soma deles é $7$ e o produto é $8$. O sexto termo dessa progressão é`,
    opcoes: ['$32$', '$16$', '$64$', '$\\frac{1}{8}$', '$48$'],
    correta: 0,
    solucao: String.raw`Escreva os termos como $\frac{x}{q}, x, xq$. O produto é $x^3 = 8$, logo $x = 2$. A soma dá $\frac{2}{q} + 2 + 2q = 7$, isto é, $2q^2 - 5q + 2 = 0$, com raízes $q = 2$ e $q = \frac12$. Como a PG é crescente (e positiva), $q = 2$ e os termos são $1, 2, 4$. Então $a_6 = 1\cdot 2^5 = 32$.`,
  },
  {
    id: 'md-enq-pg-03', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Os números $a, b, c$ formam, nessa ordem, uma progressão aritmética crescente de soma $15$. Somando-se $1$, $3$ e $9$, respectivamente, a esses números, obtém-se uma progressão geométrica. O produto $abc$ vale`,
    opcoes: ['$105$', '$80$', '$120$', '$75$', '$45$'],
    correta: 0,
    solucao: String.raw`Na PA, $a + b + c = 3b = 15$, logo $b = 5$, $a = 5 - r$, $c = 5 + r$ com $r > 0$. A PG é $(6 - r, 8, 14 + r)$, e a condição $8^2 = (6 - r)(14 + r)$ dá $64 = 84 - 8r - r^2$, ou seja, $r^2 + 8r - 20 = 0$, com raízes $r = 2$ e $r = -10$. Como a PA é crescente, $r = 2$: os números são $3, 5, 7$ (e a PG é $4, 8, 16$). Logo $abc = 105$.`,
  },
  {
    id: 'md-enq-pg-04', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Dízimas periódicas e séries geométricas.`,
    itens: [
      { enunciado: String.raw`(a) Seja $N$ o número natural formado pelos algarismos $a_1a_2\dots a_k$ (o período). Mostre que $0{,}\overline{a_1a_2\dots a_k} = \dfrac{N}{10^k - 1}$.`, valor: 0.5,
        solucao: String.raw`Por definição, $0{,}\overline{a_1\dots a_k} = \dfrac{N}{10^k} + \dfrac{N}{10^{2k}} + \dfrac{N}{10^{3k}} + \cdots$, série geométrica de primeiro termo $\frac{N}{10^k}$ e razão $q = \frac{1}{10^k}$, com $|q| < 1$. Logo a soma é $\dfrac{N/10^k}{1 - 1/10^k} = \dfrac{N}{10^k - 1}$.` },
      { enunciado: String.raw`(b) Escreva $1{,}2\overline{45}$ como fração irredutível.`, valor: 0.75,
        solucao: String.raw`$1{,}2\overline{45} = 1 + \frac{2}{10} + \frac{1}{10}\cdot 0{,}\overline{45}$. Pelo item (a), $0{,}\overline{45} = \frac{45}{99} = \frac{5}{11}$. Então o número é $1 + \frac15 + \frac{1}{22} = \frac{110 + 22 + 5}{110} = \frac{137}{110}$, que é irredutível ($137$ é primo e não divide $110$).` },
    ],
    rubrica: ['(a) 0,25: escreve a dízima como série geométrica com razão correta', '(a) 0,25: aplica a fórmula da soma com justificativa |q| < 1', '(b) 0,25: separa a parte não periódica', '(b) 0,25: converte 0,(45) = 5/11', '(b) 0,25: chega a 137/110 irredutível'],
    solucao: String.raw`Toda dízima periódica é uma série geométrica disfarçada; por isso todo decimal periódico é racional.`,
  },
  {
    id: 'md-enq-pg-05', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`O floco de neve de Koch é construído assim: parte-se de um triângulo equilátero de área $A_0$ e perímetro $P_0$. Em cada etapa, cada segmento do contorno é dividido em três partes iguais e, sobre a parte do meio, constrói-se para fora um triângulo equilátero, removendo-se a base.`,
    itens: [
      { enunciado: String.raw`(a) Mostre que o perímetro após $n$ etapas é $P_n = P_0\left(\frac{4}{3}\right)^n$ e conclua que o perímetro cresce sem limite.`, valor: 0.5,
        solucao: String.raw`Em cada etapa, cada segmento de comprimento $s$ é trocado por $4$ segmentos de comprimento $s/3$, isto é, por um caminho de comprimento $\frac43 s$. Logo $P_{n+1} = \frac43 P_n$, e $(P_n)$ é uma PG de razão $\frac43$: $P_n = P_0(4/3)^n$. Como $\frac43 > 1$, $P_n \to +\infty$.` },
      { enunciado: String.raw`(b) Mostre que a área da figura limite é $\frac{8}{5}A_0$.`, valor: 0.75,
        solucao: String.raw`O contorno inicial tem $3$ lados e o número de lados é multiplicado por $4$ a cada etapa; assim, na etapa $n$ acrescentam-se $3\cdot 4^{n-1}$ triângulos. O lado deles é o lado original dividido por $3^n$, logo cada um tem área $\frac{A_0}{9^n}$. A área acrescentada no total é
$$\sum_{n\ge 1} 3\cdot 4^{n-1}\frac{A_0}{9^n} = \frac{A_0}{3}\sum_{n\ge1}\left(\frac49\right)^{n-1} = \frac{A_0}{3}\cdot\frac{1}{1 - 4/9} = \frac{A_0}{3}\cdot\frac95 = \frac{3A_0}{5}.$$
A área limite é $A_0 + \frac35 A_0 = \frac85 A_0$.` },
    ],
    rubrica: ['(a) 0,25: justifica o fator 4/3 por etapa', '(a) 0,25: conclui PG e divergência', '(b) 0,25: conta 3·4^(n-1) triângulos novos', '(b) 0,25: área de cada um A0/9^n', '(b) 0,25: soma a série e obtém 8A0/5'],
    solucao: String.raw`Curiosidade clássica: perímetro infinito envolvendo área finita.`,
  },
  {
    id: 'md-enq-pg-06', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $S_n = \displaystyle\sum_{k=1}^{n} \frac{k}{2^k}$.`,
    itens: [
      { enunciado: String.raw`(a) Calculando $S_n - \frac12 S_n$, mostre que $S_n = 2 - \dfrac{n+2}{2^n}$.`, valor: 0.75,
        solucao: String.raw`$S_n = \frac12 + \frac{2}{4} + \frac{3}{8} + \cdots + \frac{n}{2^n}$ e $\frac12 S_n = \frac14 + \frac{2}{8} + \cdots + \frac{n-1}{2^n} + \frac{n}{2^{n+1}}$. Subtraindo, alinhando as mesmas potências de 2:
$$\tfrac12 S_n = \tfrac12 + \tfrac14 + \cdots + \tfrac{1}{2^n} - \tfrac{n}{2^{n+1}} = \left(1 - \tfrac{1}{2^n}\right) - \tfrac{n}{2^{n+1}}.$$
Multiplicando por 2: $S_n = 2 - \frac{2}{2^n} - \frac{n}{2^n} = 2 - \frac{n+2}{2^n}$.` },
      { enunciado: String.raw`(b) Sabendo que $\frac{n+2}{2^n} \to 0$, determine $\displaystyle\sum_{k\ge1}\frac{k}{2^k}$ e verifique a fórmula de (a) para $n = 3$.`, valor: 0.5,
        solucao: String.raw`A soma infinita é $\lim S_n = 2$. Verificação: $S_3 = \frac12 + \frac24 + \frac38 = \frac{4 + 4 + 3}{8} = \frac{11}{8}$ e $2 - \frac{5}{8} = \frac{11}{8}$.` },
    ],
    rubrica: ['(a) 0,25: escreve S_n e S_n/2 alinhados', '(a) 0,25: reconhece a PG na diferença', '(a) 0,25: simplifica até a fórmula', '(b) 0,25: limite 2', '(b) 0,25: verificação correta'],
    solucao: String.raw`Técnica da soma aritmético-geométrica: multiplicar pela razão e subtrair.`,
  },
];

// ---------- figura ----------
const FIG = `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="30" y1="190" x2="400" y2="190" stroke="currentColor" stroke-width="1.5"/>
  <line x1="30" y1="190" x2="30" y2="15" stroke="currentColor" stroke-width="1.5"/>
  <line x1="30" y1="30" x2="400" y2="30" stroke="var(--accent-2)" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="300" y="24" fill="currentColor" font-size="12">limite S = 2</text>
  <rect x="45" y="110" width="30" height="80" fill="var(--accent)" opacity="0.85"/>
  <rect x="90" y="70" width="30" height="120" fill="var(--accent)" opacity="0.85"/>
  <rect x="135" y="50" width="30" height="140" fill="var(--accent)" opacity="0.85"/>
  <rect x="180" y="40" width="30" height="150" fill="var(--accent)" opacity="0.85"/>
  <rect x="225" y="35" width="30" height="155" fill="var(--accent)" opacity="0.85"/>
  <rect x="270" y="32.5" width="30" height="157.5" fill="var(--accent)" opacity="0.85"/>
  <rect x="315" y="31.25" width="30" height="158.75" fill="var(--accent)" opacity="0.85"/>
  <rect x="360" y="30.6" width="30" height="159.4" fill="var(--accent)" opacity="0.85"/>
  <text x="50" y="206" fill="currentColor" font-size="11">S₁</text><text x="95" y="206" fill="currentColor" font-size="11">S₂</text>
  <text x="140" y="206" fill="currentColor" font-size="11">S₃</text><text x="185" y="206" fill="currentColor" font-size="11">S₄</text>
  <text x="230" y="206" fill="currentColor" font-size="11">S₅</text><text x="275" y="206" fill="currentColor" font-size="11">S₆</text>
  <text x="320" y="206" fill="currentColor" font-size="11">S₇</text><text x="365" y="206" fill="currentColor" font-size="11">S₈</text>
  <text x="47" y="104" fill="var(--ink-2)" font-size="11">1</text><text x="92" y="64" fill="var(--ink-2)" font-size="11">1,5</text>
  <text x="135" y="44" fill="var(--ink-2)" font-size="11">1,75</text>
</svg>`;

// ---------- módulo ----------
export default {
  id: MOD,
  titulo: 'Progressões geométricas',
  nivel: 2,
  duracao: 50,
  resumo: 'Sequências em que cada termo é o anterior multiplicado por uma razão fixa: termo geral, soma, produto, séries infinitas e dízimas.',
  objetivos: [
    'Reconhecer uma PG e classificá-la pela razão',
    'Usar o termo geral $a_n = a_1 q^{n-1}$ e a relação $a_n = a_m q^{n-m}$',
    'Deduzir e aplicar as fórmulas da soma finita e do produto dos termos',
    'Entender quando uma série geométrica converge e calcular sua soma',
    'Converter dízimas periódicas em frações e resolver problemas que misturam PA e PG',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Dobrando, dobrando, dobrando…', md: String.raw`Pegue uma folha de papel e dobre ao meio. Agora são **2** camadas. Dobre de novo: **4**. Mais uma vez: **8**. Depois **16**, **32**, …

Repare no padrão: não estamos *somando* uma quantidade fixa (isso seria uma PA), estamos **multiplicando** por um número fixo — no caso, por 2. Sequências assim aparecem em todo lugar:

- uma colônia de bactérias que dobra a cada hora;
- um remédio cuja concentração no sangue cai pela metade a cada 6 horas;
- um capital aplicado a juros compostos (assunto do próximo módulo!).

Elas se chamam **progressões geométricas**. O nome vem da *média geométrica*: cada termo é a média geométrica dos seus vizinhos, como veremos.` },
    { tipo: 'definicao', titulo: 'Progressão geométrica (PG)', md: String.raw`Uma **progressão geométrica** é uma sequência $(a_1, a_2, a_3, \dots)$ em que cada termo, a partir do segundo, é o anterior multiplicado por uma constante $q$, chamada **razão**:
$$a_{n+1} = a_n \cdot q \quad \text{para todo } n \ge 1.$$
Se os termos são não nulos, a razão é o quociente entre um termo e o anterior: $q = \dfrac{a_{n+1}}{a_n}$.

**Classificação** (pensando em $a_1 > 0$):
- $q > 1$: **crescente** — ex.: $3, 6, 12, 24, \dots$
- $0 < q < 1$: **decrescente** — ex.: $80, 40, 20, 10, \dots$
- $q = 1$: **constante** — ex.: $5, 5, 5, \dots$
- $q < 0$: **alternante** (os sinais se alternam) — ex.: $2, -6, 18, -54, \dots$
- $q = 0$: **estacionária** a partir do 2º termo — ex.: $7, 0, 0, 0, \dots$

Se $a_1 < 0$, "crescente" e "decrescente" trocam de lugar: $-1, -2, -4, \dots$ tem $q = 2$ mas é decrescente!` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — Reconhecendo PGs', md: String.raw`Quais sequências são PG? Dê a razão e classifique.
(a) $5, 15, 45, 135, \dots$ (b) $64, -32, 16, -8, \dots$ (c) $1, 4, 9, 16, \dots$ (d) $\sqrt2, 2, 2\sqrt2, 4, \dots$`,
      solucao: String.raw`Basta dividir cada termo pelo anterior e ver se o quociente é sempre o mesmo.

(a) $15/5 = 45/15 = 135/45 = 3$. PG de razão $3$, crescente.

(b) $-32/64 = 16/(-32) = -8/16 = -\frac12$. PG de razão $-\frac12$, alternante.

(c) $4/1 = 4$, mas $9/4 \ne 4$. **Não** é PG (são os quadrados perfeitos).

(d) $2/\sqrt2 = \sqrt2$, $2\sqrt2/2 = \sqrt2$, $4/(2\sqrt2) = \sqrt2$. PG de razão $\sqrt2$, crescente.` },
    { tipo: 'quiz', pergunta: String.raw`A sequência $(-3, -6, -12, -24, \dots)$ é uma PG`, opcoes: ['crescente de razão 2', 'decrescente de razão 2', 'decrescente de razão $-2$', 'alternante de razão $-2$'], correta: 1,
      explicacao: String.raw`A razão é $-6/(-3) = 2$. Mas os termos ficam cada vez mais negativos ($-3 > -6 > -12$), então a PG é **decrescente**. Razão maior que 1 só garante crescimento quando $a_1 > 0$.` },
    { tipo: 'teorema', titulo: 'Termo geral', md: String.raw`Numa PG de primeiro termo $a_1$ e razão $q$,
$$a_n = a_1 \cdot q^{\,n-1}.$$
Mais geralmente, para quaisquer índices $m, n$: $a_n = a_m \cdot q^{\,n-m}$.

**Intuição:** para ir de $a_1$ até $a_n$ damos $n - 1$ "passos", e cada passo multiplica por $q$.`,
      prova: String.raw`Por indução em $n$. Para $n = 1$: $a_1 = a_1 q^0$. Confere.

Suponha que $a_k = a_1 q^{k-1}$ para algum $k \ge 1$ (hipótese de indução). Pela definição de PG, $a_{k+1} = a_k \cdot q = a_1 q^{k-1}\cdot q = a_1 q^{k}$, que é exatamente a fórmula para $n = k+1$. Pelo princípio de indução, vale para todo $n \ge 1$.

Para a forma geral (com $n \ge m$): $a_n = a_1 q^{n-1} = (a_1 q^{m-1})\, q^{n-m} = a_m q^{n-m}$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — Dois termos determinam a PG', md: String.raw`Numa PG de termos reais, $a_3 = 12$ e $a_6 = 96$. Encontre $a_1$, $q$ e $a_{10}$.`,
      solucao: String.raw`Use $a_6 = a_3 \, q^{6-3}$: $96 = 12\,q^3 \Rightarrow q^3 = 8 \Rightarrow q = 2$ (a única raiz cúbica real de 8).

Agora $a_3 = a_1 q^2 \Rightarrow 12 = 4a_1 \Rightarrow a_1 = 3$.

Por fim $a_{10} = a_1 q^9 = 3\cdot 512 = 1536$.

**Cuidado:** se o enunciado desse $a_2$ e $a_4$, teríamos $q^2 = \dots$, com **duas** soluções $\pm q$; aí é preciso alguma informação extra (por exemplo, "PG crescente").` },
    { tipo: 'dica', md: String.raw`**Três termos consecutivos.** Quando o problema fala de três números em PG com produto conhecido, escreva-os como
$$\frac{x}{q},\quad x,\quad xq.$$
O produto fica simplesmente $x^3$! E vale a propriedade da **média geométrica**: se $(a, b, c)$ é PG, então $b^2 = ac$ (o termo do meio ao quadrado é o produto dos vizinhos). Em particular, para termos positivos, $b = \sqrt{ac}$.` },
    { tipo: 'widget', widget: 'PGVisual', props: { a1: 1, q: 2, n: 8 } },
    { tipo: 'teorema', titulo: 'Soma dos $n$ primeiros termos', md: String.raw`Se $q \ne 1$, a soma $S_n = a_1 + a_2 + \cdots + a_n$ de uma PG vale
$$S_n = a_1\,\frac{q^n - 1}{q - 1} \;=\; a_1\,\frac{1 - q^n}{1 - q}.$$
Se $q = 1$, todos os termos são iguais e $S_n = n\,a_1$.

As duas formas são a mesma coisa (multiplique em cima e embaixo por $-1$). Use a primeira quando $q > 1$ e a segunda quando $q < 1$ — fica tudo positivo e você erra menos sinal.`,
      prova: String.raw`O truque é **multiplicar pela razão e subtrair**. Escreva
$$S_n = a_1 + a_1 q + a_1 q^2 + \cdots + a_1 q^{n-1}.$$
Multiplicando por $q$:
$$q\,S_n = a_1 q + a_1 q^2 + \cdots + a_1 q^{n-1} + a_1 q^n.$$
Quase todas as parcelas aparecem nas duas linhas! Subtraindo a primeira da segunda, sobram só a última de baixo e a primeira de cima:
$$q S_n - S_n = a_1 q^n - a_1 \;\Longrightarrow\; (q-1) S_n = a_1 (q^n - 1).$$
Como $q \ne 1$, podemos dividir por $q - 1$ e obtemos a fórmula. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — A lenda do tabuleiro de xadrez', md: String.raw`Conta a lenda que o inventor do xadrez pediu como recompensa 1 grão de trigo na 1ª casa do tabuleiro, 2 na 2ª, 4 na 3ª, e assim por diante, dobrando até a 64ª casa. Quantos grãos ele pediu?`,
      solucao: String.raw`Os grãos formam a PG $1, 2, 4, \dots, 2^{63}$, com $a_1 = 1$, $q = 2$, $n = 64$. Logo
$$S_{64} = 1\cdot\frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615.$$
São mais de 18 quintilhões de grãos — muito mais trigo do que a humanidade já produziu. Moral: crescimento geométrico é **explosivo**.` },
    { tipo: 'quiz', pergunta: String.raw`Quanto vale $1 + 3 + 9 + \cdots + 3^{7}$?`, opcoes: ['$3280$', '$6561$', '$3^8$', '$2187$'], correta: 0,
      explicacao: String.raw`São $8$ termos ($3^0$ até $3^7$), $a_1 = 1$, $q = 3$: $S_8 = \frac{3^8 - 1}{3 - 1} = \frac{6560}{2} = 3280$.` },
    { tipo: 'figura', svg: FIG, legenda: 'Somas parciais de 1 + 1/2 + 1/4 + …: cada barra fecha metade do que falta até 2. As somas se aproximam de 2 sem nunca ultrapassá-lo.' },
    { tipo: 'teorema', titulo: 'Produto dos $n$ primeiros termos', md: String.raw`O produto $P_n = a_1 a_2 \cdots a_n$ dos $n$ primeiros termos de uma PG é
$$P_n = a_1^{\,n}\, q^{\frac{n(n-1)}{2}}, \qquad\text{e também}\qquad P_n^2 = (a_1 a_n)^n.$$`,
      prova: String.raw`Multiplicando $a_k = a_1 q^{k-1}$ para $k = 1, \dots, n$:
$$P_n = a_1^n \, q^{0 + 1 + 2 + \cdots + (n-1)} = a_1^n\, q^{\frac{n(n-1)}{2}},$$
pois o expoente é a soma de uma PA (Módulo 2!). Para a segunda forma, eleve ao quadrado: $P_n^2 = a_1^{2n} q^{n(n-1)} = \left(a_1 \cdot a_1 q^{n-1}\right)^n = (a_1 a_n)^n$.

Repare na semelhança com a PA: lá, $S_n = \frac{(a_1 + a_n)n}{2}$ ("termos equidistantes têm a mesma soma"); aqui, termos equidistantes dos extremos têm o mesmo **produto**: $a_k\, a_{n+1-k} = a_1 a_n$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — Produto com potências', md: String.raw`Calcule o produto dos 10 primeiros termos da PG $\left(\frac{1}{16}, \frac18, \frac14, \dots\right)$.`,
      solucao: String.raw`Aqui $a_1 = 2^{-4}$ e $q = 2$. Pela fórmula,
$$P_{10} = (2^{-4})^{10}\cdot 2^{\frac{10\cdot 9}{2}} = 2^{-40}\cdot 2^{45} = 2^5 = 32.$$
Trabalhar com **potências de mesma base** deixa a conta trivial.` },
    { tipo: 'texto', titulo: 'Somando infinitos termos', md: String.raw`Imagine que você está a 2 metros de uma parede. Anda metade da distância (1 m), depois metade do que falta (0,5 m), depois metade do que falta (0,25 m)… Você nunca "chega", mas as distâncias percorridas
$$1 + \frac12 + \frac14 + \frac18 + \cdots$$
vão se aproximando de 2 tanto quanto quisermos. É isso que queremos dizer com "a soma infinita vale 2".

Formalmente: a soma infinita é o **limite** das somas parciais $S_n$. Pela fórmula, com $a_1 = 1$ e $q = \frac12$,
$$S_n = \frac{1 - (1/2)^n}{1 - 1/2} = 2 - \frac{1}{2^{n-1}},$$
e o termo $\frac{1}{2^{n-1}}$ fica tão pequeno quanto se queira. Brinque com o quadrado abaixo para ver as metades preenchendo tudo.` },
    { tipo: 'widget', widget: 'QuadradoInfinito', props: {} },
    { tipo: 'teorema', titulo: 'Série geométrica', md: String.raw`Se $|q| < 1$, a soma dos infinitos termos de uma PG existe e vale
$$S = a_1 + a_1 q + a_1 q^2 + \cdots = \frac{a_1}{1 - q}.$$
Se $|q| \ge 1$ (e $a_1 \ne 0$), a soma infinita **não existe** (não converge).`,
      prova: String.raw`As somas parciais são $S_n = \dfrac{a_1}{1-q} - \dfrac{a_1}{1-q}\,q^n$. Quando $|q| < 1$, temos $q^n \to 0$ (as potências de um número de módulo menor que 1 encolhem: por exemplo, $0{,}9^{100} \approx 0{,}0000266$). Logo $S_n \to \frac{a_1}{1-q}$.

Se $|q| \ge 1$, os termos $a_1 q^{n-1}$ não tendem a zero (seu módulo é pelo menos $|a_1|$), e uma soma infinita cujos termos não vão a zero não pode convergir: as somas parciais ficam "pulando" pelo menos $|a_1|$ a cada passo. Por exemplo, com $q = -1$: $S_n$ alterna entre $a_1$ e $0$.` },
    { tipo: 'atencao', md: String.raw`**Antes de usar $\frac{a_1}{1-q}$, confira que $|q| < 1$!** Aplicar a fórmula com $q = 2$ daria o absurdo $1 + 2 + 4 + \cdots = \frac{1}{1-2} = -1$. Outro erro comum: com razão negativa, $1 - q$ vira $1 + |q|$. Ex.: $8 - 4 + 2 - 1 + \cdots = \frac{8}{1 - (-1/2)} = \frac{8}{3/2} = \frac{16}{3}$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — Dízimas periódicas viram frações', md: String.raw`Escreva como fração: (a) $0{,}777\ldots$ (b) $0{,}1\overline{23} = 0{,}1232323\ldots$ (c) $0{,}999\ldots$`,
      solucao: String.raw`(a) $0{,}777\ldots = \frac{7}{10} + \frac{7}{100} + \cdots$ é uma série geométrica com $a_1 = \frac{7}{10}$ e $q = \frac{1}{10}$:
$$\frac{7/10}{1 - 1/10} = \frac{7/10}{9/10} = \frac79.$$

(b) Separe a parte que não repete: $0{,}1\overline{23} = \frac{1}{10} + \left(\frac{23}{1000} + \frac{23}{100000} + \cdots\right)$. A série tem $a_1 = \frac{23}{1000}$ e $q = \frac{1}{100}$, somando $\frac{23/1000}{99/100} = \frac{23}{990}$. Total: $\frac{99}{990} + \frac{23}{990} = \frac{122}{990} = \frac{61}{495}$.

(c) $0{,}999\ldots = \frac{9/10}{1 - 1/10} = 1$. Sim: $0{,}999\ldots$ **é** o número $1$ — duas escritas do mesmo real.` },
    { tipo: 'quiz', pergunta: String.raw`A soma $6 + 2 + \frac23 + \frac29 + \cdots$ é`, opcoes: ['$9$', '$8$', '$\\frac{26}{3}$', 'infinita'], correta: 0,
      explicacao: String.raw`$a_1 = 6$, $q = \frac13$ ($|q| < 1$). $S = \frac{6}{1 - 1/3} = \frac{6}{2/3} = 9$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 6 — A bola que quica (nível ENQ)', md: String.raw`Uma bola é solta de uma altura de $10$ m. Cada vez que toca o chão, sobe até $\frac35$ da altura anterior. Supondo que o processo continue indefinidamente, qual a distância vertical total percorrida?`,
      solucao: String.raw`A bola **desce** $10$ m. Depois sobe $6$ e desce $6$; sobe $3{,}6$ e desce $3{,}6$; e assim por diante. Cada altura "de subida" aparece **duas vezes** (sobe e desce), e essas alturas formam a PG $6, 3{,}6, 2{,}16, \dots$ de razão $\frac35$:
$$D = 10 + 2\left(6 + 3{,}6 + \cdots\right) = 10 + 2\cdot\frac{6}{1 - 3/5} = 10 + 2\cdot 15 = 40 \text{ m}.$$
**A pegadinha** é esquecer que a primeira queda aparece uma vez só, ou esquecer de dobrar as demais.` },
    { tipo: 'quiz', pergunta: String.raw`Uma bola é solta de $8$ m e cada quique a eleva a metade da altura anterior. A distância vertical total (processo infinito) é`, opcoes: ['$24$ m', '$16$ m', '$32$ m', '$12$ m'], correta: 0,
      explicacao: String.raw`$D = 8 + 2\cdot\frac{4}{1 - 1/2} = 8 + 16 = 24$ m.` },
    { tipo: 'exemplo', titulo: 'Exemplo 7 — PA misturada com PG', md: String.raw`Calcule $T = 1\cdot 2 + 2\cdot 2^2 + 3\cdot 2^3 + \cdots + 10\cdot 2^{10}$.`,
      solucao: String.raw`Os coeficientes $1, 2, 3, \dots$ formam uma PA e as potências uma PG: é uma soma **aritmético-geométrica**. O mesmo truque da soma da PG funciona — multiplique pela razão e subtraia:
$$T = 1\cdot 2 + 2\cdot 2^2 + \cdots + 10\cdot 2^{10}$$
$$2T = 1\cdot 2^2 + 2\cdot 2^3 + \cdots + 9\cdot 2^{10} + 10\cdot 2^{11}$$
Fazendo $2T - T$, cada potência $2^j$ com $2 \le j \le 10$ aparece com coeficiente $(j-1) - j = -1$, a potência $2^1$ aparece com $-1$ e sobra $10\cdot 2^{11}$:
$$T = 10\cdot 2^{11} - (2 + 2^2 + \cdots + 2^{10}) = 20480 - (2^{11} - 2) = 20480 - 2046 = 18434.$$` },
    { tipo: 'dica', md: String.raw`**"Quantos termos até passar de…"** pede logaritmos (ou testar potências). Ex.: quantos termos de $2, 6, 18, \dots$ são menores que $10^6$? Precisamos $2\cdot 3^{n-1} < 10^6$, ou seja, $3^{n-1} < 500\,000$. Como $3^{11} = 177\,147$ e $3^{12} = 531\,441$, o maior $n - 1$ é $11$: são **12** termos. Saber de cor $2^{10} = 1024$ e $3^5 = 243$ ajuda muito.` },
    { tipo: 'atencao', md: String.raw`**PG com termo nulo.** Se $a_1 = 0$ ou $q = 0$, a PG fica cheia de zeros e não dá para dividir termos para achar a razão. Por isso muitos enunciados dizem "PG de termos não nulos". Também a propriedade $b^2 = ac$ só caracteriza PG quando os termos são não nulos: $(0, 0, 5)$ satisfaz $0^2 = 0\cdot 5$, mas não é PG.` },
  ],
  pontosChave: [
    { ideia: 'Definição: cada termo é o anterior multiplicado pela razão q', termos: ['multiplic', 'razao', 'a_{n+1}', 'anterior vezes', 'quociente'] },
    { ideia: 'Termo geral a_n = a_1 q^(n-1) (ou a_n = a_m q^(n-m))', termos: ['termo geral', 'q^{n-1}', 'q^(n-1)', 'a_1 q', 'a1 q'] },
    { ideia: 'Soma finita S_n = a_1 (q^n - 1)/(q - 1), deduzida multiplicando por q e subtraindo', termos: ['soma', 'q^n - 1', 'q^n-1', 'multiplicar por q', 'subtrair'] },
    { ideia: 'Série geométrica converge para a_1/(1 - q) quando |q| < 1', termos: ['infinita', '1 - q', '1-q', '|q| < 1', 'converge', 'limite'] },
    { ideia: 'Dízimas periódicas são séries geométricas e portanto racionais', termos: ['dizima', 'periodica', 'fracao', 'racional', '0,999'] },
    { ideia: 'Média geométrica: em três termos consecutivos, b^2 = ac; escrever x/q, x, xq', termos: ['media geometrica', 'b^2 = ac', 'b^2=ac', 'x/q'] },
    { ideia: 'Produto dos termos P_n = a_1^n q^(n(n-1)/2)', termos: ['produto', 'n(n-1)/2', 'a_1^n'] },
  ],
  questoes: [
    { id: 'md-pg-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O 7º termo da PG $(2, 6, 18, \dots)$ é`,
      opcoes: ['$1458$', '$486$', '$4374$', '$42$', '$1462$'], correta: 0,
      solucao: String.raw`$q = 3$, $a_7 = 2\cdot 3^6 = 2\cdot 729 = 1458$.` },
    { id: 'md-pg-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $3 + 6 + 12 + \cdots + 384$.`, resposta: 765,
      solucao: String.raw`$q = 2$; $3\cdot 2^{n-1} = 384 \Rightarrow 2^{n-1} = 128 \Rightarrow n = 8$. $S_8 = 3\,(2^8 - 1) = 3\cdot 255 = 765$.` },
    { id: 'md-pg-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das sequências abaixo **não** é uma progressão geométrica?`,
      opcoes: ['$1, 4, 9, 16, \\dots$', '$5, 5, 5, 5, \\dots$', '$1, -1, 1, -1, \\dots$', '$9, 3, 1, \\frac13, \\dots$', '$\\sqrt3, 3, 3\\sqrt3, 9, \\dots$'], correta: 0,
      solucao: String.raw`Em $1, 4, 9, 16$ os quocientes são $4, \frac94, \frac{16}{9}$, não constantes. As demais têm razões $1$, $-1$, $\frac13$ e $\sqrt3$.` },
    { id: 'md-pg-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Uma PG tem $a_1 = 40$ e $q = -\frac12$. Ela é`,
      opcoes: ['alternante', 'crescente', 'decrescente', 'constante', 'estacionária'], correta: 0,
      solucao: String.raw`Com razão negativa, os sinais se alternam: $40, -20, 10, -5, \dots$ Não é monótona.` },
    { id: 'md-pg-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Escreva a dízima $0{,}454545\ldots$ como fração irredutível (formato p/q).`, resposta: '5/11',
      solucao: String.raw`$0{,}\overline{45} = \frac{45/100}{1 - 1/100} = \frac{45}{99} = \frac{5}{11}$.` },
    { id: 'md-pg-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule a soma $12 - 6 + 3 - \frac32 + \cdots$.`, resposta: 8,
      solucao: String.raw`$a_1 = 12$, $q = -\frac12$, $|q| < 1$: $S = \frac{12}{1 + 1/2} = \frac{12}{3/2} = 8$.` },
    { id: 'md-pg-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Os números $x$, $x + 3$ e $x + 9$ formam, nessa ordem, uma PG. A razão dessa PG é`,
      opcoes: ['$2$', '$3$', '$\\frac32$', '$\\frac12$', '$4$'], correta: 0,
      solucao: String.raw`$(x+3)^2 = x(x+9) \Rightarrow x^2 + 6x + 9 = x^2 + 9x \Rightarrow x = 3$. A PG é $3, 6, 12$, razão $2$.` },
    { id: 'md-pg-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule o produto dos 10 primeiros termos da PG $\left(\frac{1}{16}, \frac18, \frac14, \dots\right)$.`, resposta: 32,
      solucao: String.raw`$P_{10} = a_1^{10} q^{45} = 2^{-40}\cdot 2^{45} = 2^5 = 32$.` },
    { id: 'md-pg-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma bola é solta de $10$ m de altura e, a cada choque com o chão, sobe $\frac35$ da altura anterior. A distância vertical total percorrida (processo infinito) é`,
      opcoes: ['$40$ m', '$25$ m', '$30$ m', '$50$ m', '$16$ m'], correta: 0,
      solucao: String.raw`$D = 10 + 2\cdot\frac{6}{1 - 3/5} = 10 + 30 = 40$ m. (A alternativa 25 m soma só $\frac{10}{1 - 3/5}$, sem dobrar subidas e descidas.)` },
    { id: 'md-pg-q10', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Calcule $\displaystyle\sum_{k=1}^{10} k\cdot 2^k$.`, resposta: 18434,
      solucao: String.raw`Seja $T$ a soma. $2T - T = 10\cdot 2^{11} - (2 + 2^2 + \cdots + 2^{10}) = 20480 - 2046 = 18434$.` },
    { id: 'md-pg-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Qual o menor número $n$ de termos da série $1 + \frac12 + \frac14 + \cdots$ cuja soma ultrapassa $1{,}99$?`,
      opcoes: ['$8$', '$7$', '$9$', '$10$', '$100$'], correta: 0,
      solucao: String.raw`$S_n = 2\left(1 - 2^{-n}\right) > 1{,}99 \iff 2^{-n} < 0{,}005 \iff 2^n > 200$. Como $2^7 = 128$ e $2^8 = 256$, o menor é $n = 8$.` },
    { id: 'md-pg-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Quantos termos da PG $(2, 6, 18, \dots)$ são menores que $10^6$?`,
      opcoes: ['$12$', '$11$', '$13$', '$6$', '$10$'], correta: 0,
      solucao: String.raw`$2\cdot 3^{n-1} < 10^6 \iff 3^{n-1} < 500\,000$. Como $3^{11} = 177\,147 < 500\,000 < 531\,441 = 3^{12}$, vale para $n - 1 \le 11$, isto é, $n \le 12$: são $12$ termos.` },
    { id: 'md-pg-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove, por indução em $n$, que para $q \ne 1$: $\;1 + q + q^2 + \cdots + q^{n-1} = \dfrac{q^n - 1}{q - 1}$ para todo $n \ge 1$.`,
      solucao: String.raw`**Base** ($n = 1$): o lado esquerdo é $1$ e o direito é $\frac{q - 1}{q - 1} = 1$. Confere.

**Passo:** suponha válido para $n = k$. Então
$$1 + q + \cdots + q^{k-1} + q^k = \frac{q^k - 1}{q - 1} + q^k = \frac{q^k - 1 + q^{k+1} - q^k}{q - 1} = \frac{q^{k+1} - 1}{q - 1},$$
que é a fórmula para $n = k + 1$. Pelo princípio de indução, vale para todo $n \ge 1$. $\blacksquare$`,
      rubrica: ['0,25: verifica a base', '0,25: enuncia corretamente a hipótese de indução', '0,5: realiza o passo indutivo com álgebra correta e conclui'] },
    { id: 'md-pg-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`(a) Mostre que três números reais **não nulos** $a, b, c$ formam, nessa ordem, uma PG se e somente se $b^2 = ac$. (b) Mostre que, se $a, b, c$ (não nulos) formam simultaneamente uma PA e uma PG, então $a = b = c$.`,
      solucao: String.raw`(a) ($\Rightarrow$) Se é PG de razão $q$, então $b = aq$ e $c = aq^2$, logo $b^2 = a^2q^2 = a\cdot aq^2 = ac$. ($\Leftarrow$) Se $b^2 = ac$ com termos não nulos, então $\frac{b}{a} = \frac{c}{b}$ (divida por $ab \ne 0$); chamando esse quociente de $q$, temos $b = aq$ e $c = bq$: é PG.

(b) PA: $2b = a + c$. PG: $b^2 = ac$. Então $(a - c)^2 = (a + c)^2 - 4ac = 4b^2 - 4b^2 = 0$, logo $a = c$, e daí $2b = 2a$, $b = a$. $\blacksquare$`,
      rubrica: ['(a) 0,25: implicação direta', '(a) 0,25: recíproca usando termos não nulos', '(b) 0,5: usa (a-c)^2 = (a+c)^2 - 4ac ou argumento equivalente e conclui'] },
    { id: 'md-pg-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`(a) Usando série geométrica, prove que $0{,}999\ldots = 1$. (b) Prove que toda dízima periódica simples $0{,}\overline{d_1 d_2 \dots d_k}$ representa um número racional, e dê a fração em função do número $N = d_1 d_2\dots d_k$.`,
      solucao: String.raw`(a) $0{,}999\ldots = \sum_{n\ge1} \frac{9}{10^n}$ é série geométrica com $a_1 = \frac{9}{10}$ e $q = \frac{1}{10}$, $|q| < 1$. A soma é $\frac{9/10}{9/10} = 1$.

(b) $0{,}\overline{d_1\dots d_k} = \frac{N}{10^k} + \frac{N}{10^{2k}} + \cdots$, série geométrica com $a_1 = \frac{N}{10^k}$ e $q = 10^{-k}$, $|q| < 1$. Logo vale $\frac{N/10^k}{1 - 10^{-k}} = \frac{N}{10^k - 1}$, quociente de inteiros: racional. $\blacksquare$`,
      rubrica: ['(a) 0,25: identifica a série e a razão', '(a) 0,25: justifica |q|<1 e calcula', '(b) 0,5: escreve a dízima como série de razão 10^(-k)', '(b) 0,25: obtém N/(10^k - 1) e conclui racionalidade'] },
    { id: 'md-pg-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $x \ne 1$ real e $T_n = 1 + 2x + 3x^2 + \cdots + n x^{n-1}$. (a) Calculando $T_n - xT_n$, prove que $T_n = \dfrac{1 - (n+1)x^n + n x^{n+1}}{(1-x)^2}$. (b) Admitindo que $n x^n \to 0$ quando $|x| < 1$, conclua que $\sum_{k\ge 1} k x^{k-1} = \frac{1}{(1-x)^2}$ e calcule $\sum_{k\ge1} \frac{k}{2^{k-1}}$.`,
      solucao: String.raw`(a) $T_n - xT_n = 1 + x + x^2 + \cdots + x^{n-1} - n x^n$ (cada potência $x^j$, $1 \le j \le n-1$, aparece com coeficiente $(j+1) - j = 1$). Pela soma da PG, $(1 - x)T_n = \frac{1 - x^n}{1 - x} - n x^n$. Logo
$$T_n = \frac{1 - x^n - n x^n (1 - x)}{(1-x)^2} = \frac{1 - (n+1)x^n + n x^{n+1}}{(1-x)^2}.$$
(b) Se $|x| < 1$, $x^n \to 0$, $n x^n \to 0$ e $n x^{n+1} = x\cdot n x^n \to 0$, então $T_n \to \frac{1}{(1-x)^2}$. Com $x = \frac12$: $\sum k/2^{k-1} = \frac{1}{(1/2)^2} = 4$.`,
      rubrica: ['(a) 0,25: escreve T_n - xT_n corretamente', '(a) 0,5: soma a PG e simplifica até a fórmula', '(b) 0,25: passa ao limite justificando', '(b) 0,25: obtém 4'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Progressão geométrica', md: String.raw`Sequência com $a_{n+1} = a_n\cdot q$ para todo $n$; $q$ é a razão ($q = a_{n+1}/a_n$ se os termos são não nulos).` },
      { nome: 'Classificação (com $a_1 > 0$)', md: String.raw`$q > 1$ crescente; $0 < q < 1$ decrescente; $q = 1$ constante; $q < 0$ alternante; $q = 0$ estacionária.` },
      { nome: 'Série geométrica', md: String.raw`Soma infinita $\sum_{n\ge1} a_1 q^{n-1}$, definida como o limite das somas parciais $S_n$.` },
      { nome: 'Dízima periódica', md: String.raw`Decimal com bloco que se repete: $0{,}\overline{d_1\dots d_k} = \frac{N}{10^k - 1}$.` },
      { nome: 'Média geométrica', md: String.raw`De $a, c > 0$: $\sqrt{ac}$. Em PG, cada termo é média geométrica dos vizinhos.` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Termo geral', md: String.raw`$a_n = a_1 q^{n-1}$; $\;a_n = a_m q^{n-m}$.` },
      { tipo: 'Fórmula', nome: 'Soma finita', md: String.raw`$S_n = a_1\dfrac{q^n - 1}{q - 1}$ ($q \ne 1$); $S_n = n a_1$ se $q = 1$.` },
      { tipo: 'Teorema', nome: 'Série geométrica', md: String.raw`Se $|q| < 1$: $\sum_{n\ge1} a_1 q^{n-1} = \dfrac{a_1}{1-q}$. Se $|q| \ge 1$ e $a_1 \ne 0$: diverge.` },
      { tipo: 'Fórmula', nome: 'Produto dos termos', md: String.raw`$P_n = a_1^n q^{n(n-1)/2}$; $\;P_n^2 = (a_1 a_n)^n$.` },
      { tipo: 'Propriedade', nome: 'Três termos consecutivos', md: String.raw`Termos não nulos $a, b, c$ estão em PG $\iff b^2 = ac$. Escreva $\frac{x}{q}, x, xq$.` },
      { tipo: 'Propriedade', nome: 'Equidistantes', md: String.raw`$a_k\, a_{n+1-k} = a_1 a_n$ (produto constante).` },
      { tipo: 'Fórmula', nome: 'Aritmético-geométrica', md: String.raw`$\sum_{k\ge1} k x^{k-1} = \frac{1}{(1-x)^2}$ para $|x| < 1$; técnica: calcule $T - xT$.` },
      { tipo: 'Corolário', nome: 'Dízimas', md: String.raw`Toda dízima periódica é racional; $0{,}999\ldots = 1$.` },
    ],
    dicas: [
      String.raw`Para deduzir somas com PG: **multiplique pela razão e subtraia**.`,
      String.raw`Três termos em PG com produto dado: use $\frac{x}{q}, x, xq$ (produto $= x^3$).`,
      String.raw`Dois termos dados: $q^{n-m} = a_n/a_m$; expoente par gera duas razões $\pm q$.`,
      String.raw`Bola que quica: $D = h + 2\cdot\frac{hr}{1-r}$ (a primeira queda conta uma vez).`,
      String.raw`"Quantos termos até ultrapassar": compare potências ou use logaritmos.`,
    ],
    erros: [
      String.raw`Usar $\frac{a_1}{1-q}$ com $|q| \ge 1$.`,
      String.raw`Achar que $q > 1$ implica PG crescente (falso se $a_1 < 0$).`,
      String.raw`Contar errado o número de termos: de $q^0$ a $q^{7}$ são $8$ termos.`,
      String.raw`Com $q < 0$, esquecer que $1 - q = 1 + |q|$.`,
    ],
  },
};
