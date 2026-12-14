// Módulo 1 — Princípio de Indução Matemática
import { fact, gcd } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- utilidades locais ----------
const frac = (p, q) => { const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : '\\frac{' + p + '}{' + q + '}'; };
const fracS = (p, q) => { const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : p + '/' + q; };

// Menor n0 >= 1 tal que f(n) vale para todo n em [n0, LIM]
function menorN0(f, LIM = 80) {
  let n0 = LIM + 1;
  for (let n = LIM; n >= 1; n--) { if (f(n)) n0 = n; else break; }
  return n0;
}
const bpow = (a, n) => BigInt(a) ** BigInt(n);
const bfact = (n) => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };

// ---------- figura: soma dos ímpares como camadas em L ----------
const figImpares = (() => {
  const s = 34, ox = 20, oy = 20, N = 5;
  let cells = '';
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const k = Math.max(i, j);
    const cor = k % 2 === 0 ? 'var(--accent)' : 'var(--accent-2)';
    cells += '<rect x="' + (ox + j * s) + '" y="' + (oy + (N - 1 - i) * s) + '" width="' + (s - 3) + '" height="' + (s - 3) + '" rx="4" fill="' + cor + '" fill-opacity="' + (0.35 + 0.12 * k) + '" stroke="currentColor" stroke-opacity="0.35"/>';
  }
  const labels = [1, 3, 5, 7, 9].map((v, k) => '<text x="' + (ox + N * s + 18) + '" y="' + (oy + (N - 1 - k) * s + 22) + '" fill="currentColor" font-size="14">' + 'camada ' + (k + 1) + ': +' + v + ' = ' + (k + 1) * (k + 1) + '</text>').join('');
  return '<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">' + cells + labels +
    '<text x="20" y="212" fill="var(--ink-2)" font-size="13">Cada camada em L acrescenta o próximo ímpar: o quadrado k×k vira (k+1)×(k+1).</text></svg>';
})();

// ---------- geradores ----------
export const geradores = {
  'md-gen-ind-somas': {
    modulo: 'inducao',
    titulo: 'Somas clássicas provadas por indução',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const tipo = rng.pick(['impares', 'naturais', 'quadrados', 'cubos', 'consecutivos']);
      const n = rng.int(6, 30);
      let enun, val, form, erradas;
      if (tipo === 'impares') {
        val = n * n; form = 'n^2';
        enun = 'Calcule $1 + 3 + 5 + \\cdots + ' + (2 * n - 1) + '$.';
        erradas = [(2 * n - 1) * (2 * n - 1), n * (n + 1), (n - 1) * (n - 1), n * (2 * n - 1)];
      } else if (tipo === 'naturais') {
        val = n * (n + 1) / 2; form = '\\frac{n(n+1)}{2}';
        enun = 'Calcule $1 + 2 + 3 + \\cdots + ' + n + '$.';
        erradas = [n * n, n * (n + 1), n * (n - 1) / 2, n * (n + 1) / 2 + n];
      } else if (tipo === 'quadrados') {
        val = n * (n + 1) * (2 * n + 1) / 6; form = '\\frac{n(n+1)(2n+1)}{6}';
        enun = 'Calcule $1^2 + 2^2 + \\cdots + ' + n + '^2$.';
        erradas = [(n * (n + 1) / 2) ** 2, n * (n + 1) * (2 * n + 1) / 3, n * n * n, n * (n + 1) * (n + 2) / 6];
      } else if (tipo === 'cubos') {
        val = (n * (n + 1) / 2) ** 2; form = '\\left(\\frac{n(n+1)}{2}\\right)^2';
        enun = 'Calcule $1^3 + 2^3 + \\cdots + ' + n + '^3$.';
        erradas = [n * (n + 1) * (2 * n + 1) / 6, n ** 4 / 4, (n * (n + 1)) ** 2, (n * (n - 1) / 2) ** 2];
      } else {
        val = n * (n + 1) * (n + 2) / 3; form = '\\frac{n(n+1)(n+2)}{3}';
        enun = 'Calcule $1\\cdot 2 + 2\\cdot 3 + \\cdots + ' + n + '\\cdot ' + (n + 1) + '$.';
        erradas = [n * (n + 1) * (n + 2) / 6, n * (n + 1) * (2 * n + 1) / 6, n * (n + 1) * (n + 2), (n + 1) * (n + 2) * (n + 3) / 3];
      }
      const { opcoes, correta } = mcOptions(rng, val, erradas.map((x) => Math.round(x)), { fill: () => val + rng.intExcept(-20, 20, [0]) });
      return {
        tipo: 'mc', enunciado: enun, opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'Pela fórmula fechada (demonstrável por indução), a soma vale $' + form + '$. Com $n = ' + n + '$ obtemos $' + val + '$.',
      };
    },
  },
  'md-gen-ind-n0': {
    modulo: 'inducao',
    titulo: 'A partir de qual n a desigualdade vale?',
    categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const casos = [
        { tex: '2^n > n^2', f: (n) => bpow(2, n) > BigInt(n) ** 2n },
        { tex: '2^n > n^3', f: (n) => bpow(2, n) > BigInt(n) ** 3n },
        { tex: '2^n > n^4', f: (n) => bpow(2, n) > BigInt(n) ** 4n },
        { tex: '3^n > n^3', f: (n) => bpow(3, n) > BigInt(n) ** 3n },
        { tex: '3^n > n^4', f: (n) => bpow(3, n) > BigInt(n) ** 4n },
        { tex: 'n! > 2^n', f: (n) => bfact(n) > bpow(2, n) },
        { tex: 'n! > 3^n', f: (n) => bfact(n) > bpow(3, n) },
        { tex: 'n! > 4^n', f: (n) => bfact(n) > bpow(4, n) },
        { tex: '2^n > 2n + 1', f: (n) => bpow(2, n) > BigInt(2 * n + 1) },
        { tex: '2^n > n^2 + n', f: (n) => bpow(2, n) > BigInt(n * n + n) },
      ];
      const c = rng.pick(casos);
      const n0 = menorN0(c.f);
      const { opcoes, correta } = mcOptions(rng, n0, [n0 - 1, n0 + 1, n0 - 2, n0 + 2].filter((x) => x >= 1), { fill: () => n0 + rng.intExcept(-4, 5, [0]) });
      const ant = n0 - 1;
      return {
        tipo: 'mc',
        enunciado: 'Seja $n_0$ o menor inteiro positivo tal que $' + c.tex + '$ vale para **todo** inteiro $n \\ge n_0$. Então $n_0$ é igual a:',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'Testando valores pequenos, a desigualdade ' + (ant >= 1 ? 'falha em $n = ' + ant + '$ e ' : '') + 'passa a valer em $n = ' + n0 + '$. A partir daí, uma indução com base $n_0 = ' + n0 + '$ mostra que ela continua valendo: no passo, o lado esquerdo é multiplicado por um fator (2, 3, 4 ou $n+1$) que supera o crescimento relativo do lado direito. Logo $n_0 = ' + n0 + '$.',
      };
    },
  },
  'md-gen-ind-divis': {
    modulo: 'inducao',
    titulo: 'Maior divisor comum de uma família a^n − b^n',
    categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(3, 15);
      const val = a - 1;
      const { opcoes, correta } = mcOptions(rng, val, [a, a + 1, 2 * (a - 1), (a - 1) * (a - 1), a * a - 1], { fill: () => val + rng.intExcept(-3, 6, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Qual é o **maior** inteiro positivo $d$ que divide $' + a + '^n - 1$ para **todo** inteiro $n \\ge 1$?',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'Para $n = 1$ o número vale $' + a + ' - 1 = ' + val + '$, então $d \\le ' + val + '$. Por outro lado, $' + val + '$ divide todos: indução em $n$. Base: $' + a + '^1 - 1 = ' + val + '$. Passo: $' + a + '^{k+1} - 1 = ' + a + '\\,(' + a + '^k - 1) + (' + a + ' - 1)$; as duas parcelas são múltiplas de $' + val + '$ (a primeira pela hipótese). Logo $d = ' + val + '$.',
      };
    },
  },
  'md-gen-ind-kfat': {
    modulo: 'inducao',
    titulo: 'Soma telescópica k·k!',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(3, 9);
      const val = fact(n + 1) - 1;
      return {
        tipo: 'num',
        enunciado: 'Calcule $\\displaystyle\\sum_{k=1}^{' + n + '} k\\cdot k! = 1\\cdot 1! + 2\\cdot 2! + \\cdots + ' + n + '\\cdot ' + n + '!$.',
        resposta: val,
        solucao: 'Como $k\\cdot k! = (k+1)! - k!$, a soma é telescópica e vale $(n+1)! - 1$ (fato que também se prova por indução). Com $n = ' + n + '$: $' + (n + 1) + '! - 1 = ' + fact(n + 1) + ' - 1 = ' + val + '$.',
      };
    },
  },
  'md-gen-ind-telesc': {
    modulo: 'inducao',
    titulo: 'Soma de 1/(k(k+1))',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(4, 60);
      return {
        tipo: 'num',
        enunciado: 'Calcule $\\dfrac{1}{1\\cdot 2} + \\dfrac{1}{2\\cdot 3} + \\cdots + \\dfrac{1}{' + n + '\\cdot ' + (n + 1) + '}$. (Responda como fração $p/q$.)',
        resposta: fracS(n, n + 1),
        solucao: 'Usando $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, a soma telescopa para $1 - \\frac{1}{n+1} = \\frac{n}{n+1}$ (prova por indução: some $\\frac{1}{(k+1)(k+2)}$ a $\\frac{k}{k+1}$ e obtenha $\\frac{k+1}{k+2}$). Com $n = ' + n + '$: $' + frac(n, n + 1) + '$.',
      };
    },
  },
};

// ---------- questões estilo ENQ (inéditas) ----------
export const enq = [
  {
    id: 'md-enq-ind-01', modulo: 'inducao', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: String.raw`Considere a seguinte "demonstração" de que $1 + 2 + \cdots + n = \dfrac{(2n+1)^2}{8}$ para todo $n \ge 1$: "Suponha que vale para $n = k$. Então $1 + \cdots + k + (k+1) = \dfrac{(2k+1)^2}{8} + (k+1) = \dfrac{4k^2 + 12k + 9}{8} = \dfrac{(2k+3)^2}{8}$, que é a fórmula para $n = k+1$." Sobre esse argumento, é correto afirmar que:`,
    opcoes: [
      String.raw`o argumento está correto e a fórmula vale para todo $n \ge 1$.`,
      String.raw`o passo indutivo está errado, pois a conta algébrica não confere.`,
      String.raw`o passo indutivo está certo, mas falta a base, que é falsa: para $n = 1$ o lado direito vale $\frac{9}{8} \ne 1$.`,
      String.raw`a fórmula vale apenas para $n$ par.`,
      String.raw`o erro está em usar a hipótese de indução para $n = k$ em vez de $n = k - 1$.`,
    ],
    correta: 2,
    solucao: String.raw`A conta do passo confere: $\frac{(2k+1)^2}{8} + k + 1 = \frac{4k^2+4k+1+8k+8}{8} = \frac{(2k+3)^2}{8}$. Porém a base falha: $\frac{(2\cdot 1+1)^2}{8} = \frac98 \ne 1$. Na verdade a fórmula nunca vale (o lado direito nem é inteiro). Moral: o passo sozinho não prova nada — a base é indispensável.`,
  },
  {
    id: 'md-enq-ind-02', modulo: 'inducao', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`O valor de $1\cdot 2 + 2 \cdot 3 + 3 \cdot 4 + \cdots + 20 \cdot 21$ é:`,
    opcoes: ['$1540$', '$2870$', '$3080$', '$3200$', '$6160$'],
    correta: 2,
    solucao: String.raw`Prova-se por indução que $\sum_{k=1}^{n} k(k+1) = \frac{n(n+1)(n+2)}{3}$. Com $n = 20$: $\frac{20\cdot 21\cdot 22}{3} = 3080$. (Conferência alternativa: $\sum k^2 + \sum k = 2870 + 210 = 3080$.)`,
  },
  {
    id: 'md-enq-ind-03', modulo: 'inducao', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: String.raw`Seja $P(n)$ uma propriedade dos inteiros positivos. Sabe-se que $P(1)$ e $P(2)$ são verdadeiras e que, para todo $k \ge 1$, se $P(k)$ é verdadeira então $P(k+2)$ é verdadeira. Pode-se concluir que:`,
    opcoes: [
      String.raw`$P(n)$ é verdadeira apenas para $n$ ímpar.`,
      String.raw`$P(n)$ é verdadeira apenas para $n \le 2$.`,
      String.raw`$P(n)$ é verdadeira para todo $n \ge 1$.`,
      String.raw`nada se pode concluir sem saber se $P(k) \Rightarrow P(k+1)$.`,
      String.raw`$P(n)$ é verdadeira apenas para $n$ par.`,
    ],
    correta: 2,
    solucao: String.raw`A partir de $P(1)$, o passo de 2 em 2 alcança $1, 3, 5, \dots$ (todos os ímpares); a partir de $P(2)$ alcança $2, 4, 6, \dots$ (todos os pares). Formalmente, defina $Q(m)$: "$P(2m-1)$ e $P(2m)$"; $Q(1)$ vale e $Q(m) \Rightarrow Q(m+1)$. Logo $P(n)$ vale para todo $n \ge 1$.`,
  },
  {
    id: 'md-enq-ind-04', modulo: 'inducao', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: String.raw`Para quantos inteiros $n$ com $1 \le n \le 10$ vale a desigualdade $2^n > n^3$?`,
    opcoes: ['$1$', '$2$', '$3$', '$9$', '$10$'],
    correta: 1,
    solucao: String.raw`Tabela: $n=1$: $2 > 1$ (vale); $n = 2$: $4 < 8$; $\dots$; $n = 9$: $512 < 729$; $n = 10$: $1024 > 1000$ (vale). De $2$ a $9$ falha. Logo vale para $n = 1$ e $n = 10$: **2** valores. (E, por indução com base $10$, vale para todo $n \ge 10$.)`,
  },
  {
    id: 'md-enq-ind-05', modulo: 'inducao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Considere a afirmação: para todo inteiro $n \ge 1$, $\displaystyle\sum_{k=1}^{n} k\cdot 2^k = (n-1)\,2^{n+1} + 2$.`,
    itens: [
      { enunciado: String.raw`(a) Verifique a afirmação para $n = 1, 2, 3$.`, valor: 0.25,
        solucao: String.raw`$n=1$: $2 = 0 + 2$. $n=2$: $2 + 8 = 10 = 1\cdot 8 + 2$. $n=3$: $10 + 24 = 34 = 2 \cdot 16 + 2$. Confere.` },
      { enunciado: String.raw`(b) Demonstre a afirmação por indução em $n$.`, valor: 1.0,
        solucao: String.raw`Base: feita em (a). Hipótese: $\sum_{k=1}^{m} k 2^k = (m-1)2^{m+1} + 2$. Passo: $\sum_{k=1}^{m+1} k2^k = (m-1)2^{m+1} + 2 + (m+1)2^{m+1} = 2m\cdot 2^{m+1} + 2 = m\cdot 2^{m+2} + 2 = ((m+1)-1)2^{(m+1)+1} + 2$, que é a fórmula para $m+1$. Pelo PIM, vale para todo $n \ge 1$.` },
    ],
    rubrica: ['0,25: verificação correta dos três casos', '0,25: enuncia a hipótese de indução corretamente', '0,5: usa a hipótese e faz a álgebra do passo até a forma da tese', '0,25: conclui invocando o Princípio de Indução'],
    solucao: String.raw`Indução simples: o passo consiste em somar o termo $(m+1)2^{m+1}$ e reagrupar $(m-1)+(m+1) = 2m$.`,
  },
  {
    id: 'md-enq-ind-06', modulo: 'inducao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`A sequência $(a_n)$ é definida por $a_1 = 2$, $a_2 = 3$ e $a_{n+2} = 3a_{n+1} - 2a_n$ para $n \ge 1$.`,
    itens: [
      { enunciado: String.raw`(a) Calcule $a_3$, $a_4$ e $a_5$.`, valor: 0.25,
        solucao: String.raw`$a_3 = 9 - 4 = 5$, $a_4 = 15 - 6 = 9$, $a_5 = 27 - 10 = 17$.` },
      { enunciado: String.raw`(b) Prove, usando indução (forte), que $a_n = 2^{n-1} + 1$ para todo $n \ge 1$.`, valor: 1.0,
        solucao: String.raw`Bases: $a_1 = 2 = 2^0 + 1$ e $a_2 = 3 = 2^1 + 1$. Hipótese (forte): a fórmula vale para todos os índices $\le m+1$, com $m \ge 1$. Passo: $a_{m+2} = 3(2^{m} + 1) - 2(2^{m-1} + 1) = 3\cdot 2^m - 2^m + 3 - 2 = 2\cdot 2^m + 1 = 2^{m+1} + 1$, que é a fórmula para $n = m+2$. Como o passo usa os dois termos anteriores, são necessárias as duas bases. Pelo princípio de indução (forte), vale para todo $n \ge 1$.` },
    ],
    rubrica: ['0,25: cálculo de $a_3, a_4, a_5$', '0,25: verifica as DUAS bases', '0,5: passo indutivo com a substituição correta das duas hipóteses', '0,25: conclusão e justificativa do uso de indução forte'],
    solucao: String.raw`Recorrência de 2ª ordem: a indução precisa de duas bases porque cada termo depende dos dois anteriores.`,
  },
];

// ---------- módulo ----------
export default {
  id: 'inducao',
  titulo: 'Princípio de indução matemática',
  nivel: 1,
  duracao: 50,
  resumo: 'Da ideia do dominó às demonstrações de nível ENQ: indução simples, com base deslocada e indução forte.',
  objetivos: [
    'Entender por que verificar muitos casos não é uma demonstração.',
    'Enunciar o Princípio de Indução Matemática e relacioná-lo à Boa Ordenação.',
    'Redigir demonstrações por indução com base, hipótese e passo bem identificados.',
    'Provar fórmulas de somas, divisibilidades e desigualdades por indução.',
    'Usar indução com base deslocada e indução forte (completa).',
    'Identificar erros típicos em "demonstrações" por indução.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Um padrão curioso',
      md: String.raw`Vamos começar brincando com números. Some os primeiros números ímpares:

$$1 = 1,\quad 1 + 3 = 4,\quad 1 + 3 + 5 = 9,\quad 1 + 3 + 5 + 7 = 16,\quad 1+3+5+7+9 = 25.$$

Apareceram $1, 4, 9, 16, 25$ — os quadrados perfeitos! Parece que **a soma dos $n$ primeiros ímpares é $n^2$**. Você testaria mais alguns casos e ficaria convencido. Mas... testar dez, cem ou um milhão de casos **prova** que vale para *todo* $n$?

Não. Existem infinitos números naturais, e nenhuma quantidade finita de testes cobre todos. Precisamos de uma ferramenta que, com um raciocínio **finito**, garanta uma afirmação para **infinitos** casos. Essa ferramenta é o **Princípio de Indução Matemática** (PIM), e ela é uma das ideias mais usadas em toda a Matemática Discreta — e em todo ENQ.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Padrão não é prova.** A expressão $p(n) = n^2 + n + 41$ (observada por Euler) dá números primos para $n = 0, 1, 2, \dots, 39$: são $41, 43, 47, 53, 61, \dots$ — quarenta primos seguidos! Mas para $n = 40$:
$$40^2 + 40 + 41 = 40\cdot 41 + 41 = 41^2 = 1681,$$
que não é primo. Quarenta confirmações e a afirmação "$p(n)$ é sempre primo" é **falsa**.`,
    },
    {
      tipo: 'texto', titulo: 'A ideia do dominó',
      md: String.raw`Imagine uma fila infinita de dominós em pé, numerados $1, 2, 3, \dots$ Para ter certeza de que **todos** vão cair, bastam duas coisas:

1. **O primeiro cai** (alguém empurra o dominó $1$).
2. **Cada um derruba o seguinte**: sempre que o dominó $k$ cai, o dominó $k+1$ também cai.

Com essas duas garantias, o $1$ derruba o $2$, que derruba o $3$, que derruba o $4$... e nenhum fica de pé. Repare que **não** precisamos olhar cada dominó individualmente: basta saber que a "regra de derrubar" funciona para um $k$ genérico.

Se faltar qualquer uma das duas condições, a conclusão pode falhar: sem empurrão inicial, nada cai; se a regra falhar em algum ponto (um dominó longe demais do próximo), a cadeia para ali.`,
    },
    { tipo: 'widget', widget: 'DominoInducao', props: { n: 12 } },
    {
      tipo: 'definicao', titulo: 'Princípio de Indução Matemática (PIM)',
      md: String.raw`Seja $S \subset \mathbb{N} = \{1, 2, 3, \dots\}$ um conjunto tal que:

- **(i)** $1 \in S$;
- **(ii)** para todo $k \in \mathbb{N}$, se $k \in S$ então $k + 1 \in S$.

Então $S = \mathbb{N}$.

**Versão com propriedades.** Seja $P(n)$ uma afirmação sobre o natural $n$. Se

- **(Base)** $P(1)$ é verdadeira, e
- **(Passo indutivo)** para todo $k \ge 1$, $P(k) \Rightarrow P(k+1)$,

então $P(n)$ é verdadeira para todo $n \in \mathbb{N}$. Basta tomar $S = \{ n : P(n) \text{ é verdadeira} \}$.

Na implicação $P(k) \Rightarrow P(k+1)$, a suposição "$P(k)$ é verdadeira" chama-se **hipótese de indução** (HI), e o que queremos obter, $P(k+1)$, é a **tese**.`,
    },
    {
      tipo: 'teorema', titulo: 'O PIM decorre da Boa Ordenação',
      md: String.raw`**Princípio da Boa Ordenação (PBO):** todo subconjunto não vazio de $\mathbb{N}$ possui um menor elemento.

**Teorema.** O PBO implica o PIM. (Na verdade, os dois são equivalentes; em muitos livros, como na coleção do PROFMAT, o PIM é tomado como axioma dos naturais.)`,
      prova: String.raw`Seja $S \subset \mathbb{N}$ satisfazendo (i) e (ii). Queremos mostrar que $S = \mathbb{N}$.

Vamos por **absurdo**: suponha que $S \neq \mathbb{N}$. Então o conjunto dos "fracassos" $F = \mathbb{N} \setminus S$ é **não vazio**.

Pelo PBO, $F$ tem um menor elemento; chame-o de $m$.

- Como $1 \in S$ (por (i)), temos $m \neq 1$, logo $m \ge 2$ e $m - 1$ é um natural.
- Como $m$ é o **menor** elemento de $F$ e $m - 1 < m$, temos $m - 1 \notin F$, isto é, $m - 1 \in S$.
- Por (ii), aplicado a $k = m-1$: $(m-1) + 1 = m \in S$.

Mas $m \in F$, ou seja, $m \notin S$. Contradição! Logo $F$ é vazio e $S = \mathbb{N}$. $\blacksquare$

*Comentário:* a ideia é procurar o "primeiro dominó que não caiu". Ele não pode ser o primeiro (que foi empurrado), e o anterior a ele caiu — então ele também teria caído.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — A soma dos ímpares',
      md: String.raw`Prove que, para todo $n \ge 1$, $\;1 + 3 + 5 + \cdots + (2n - 1) = n^2$.`,
      solucao: String.raw`Seja $P(n)$: "$1 + 3 + \cdots + (2n-1) = n^2$".

**Base ($n = 1$).** O lado esquerdo tem uma única parcela, $1$; o lado direito é $1^2 = 1$. Vale.

**Hipótese de indução.** Suponha que, para algum $k \ge 1$,
$$1 + 3 + \cdots + (2k-1) = k^2.$$

**Tese.** Queremos $1 + 3 + \cdots + (2k-1) + (2k+1) = (k+1)^2$. (O próximo ímpar depois de $2k-1$ é $2(k+1) - 1 = 2k+1$.)

**Passo.** Separamos a última parcela e usamos a HI no resto:
$$\underbrace{1 + 3 + \cdots + (2k-1)}_{= k^2 \text{ (HI)}} + (2k+1) = k^2 + 2k + 1 = (k+1)^2.$$

Logo $P(k) \Rightarrow P(k+1)$. Pelo PIM, $P(n)$ vale para todo $n \ge 1$. $\blacksquare$

*Repare no truque central:* a soma até $k+1$ **contém** a soma até $k$. Isolar essa parte é o que permite usar a hipótese.`,
    },
    { tipo: 'figura', svg: figImpares, legenda: 'Prova visual de $1 + 3 + \\cdots + (2n-1) = n^2$: cada novo ímpar é uma camada em L que transforma um quadrado $k \\times k$ em $(k+1)\\times(k+1)$ — exatamente o passo indutivo.' },
    {
      tipo: 'quiz',
      pergunta: String.raw`Numa demonstração por indução de que $P(n)$ vale para todo $n \ge 1$, o que exatamente se prova no **passo indutivo**?`,
      opcoes: [
        String.raw`Que $P(k)$ é verdadeira para todo $k$.`,
        String.raw`Que, para todo $k \ge 1$, **se** $P(k)$ é verdadeira **então** $P(k+1)$ é verdadeira.`,
        String.raw`Que $P(k+1)$ é verdadeira para algum $k$.`,
        String.raw`Que $P(1)$ e $P(2)$ são verdadeiras.`,
      ],
      correta: 1,
      explicacao: String.raw`O passo é uma **implicação**: não afirmamos que $P(k)$ é verdadeira (isso seria supor o que queremos provar), apenas que ela *acarreta* $P(k+1)$. Junto com a base, isso "derruba todos os dominós".`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — A soma de Gauss',
      md: String.raw`Prove que $1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}$ para todo $n \ge 1$.`,
      solucao: String.raw`**Base.** $n = 1$: $1 = \frac{1\cdot 2}{2}$. Confere.

**HI.** Para algum $k \ge 1$: $1 + 2 + \cdots + k = \frac{k(k+1)}{2}$.

**Passo.**
$$1 + 2 + \cdots + k + (k+1) \overset{\text{HI}}{=} \frac{k(k+1)}{2} + (k+1) = (k+1)\left(\frac{k}{2} + 1\right) = \frac{(k+1)(k+2)}{2},$$
que é a fórmula com $n = k+1$. Pelo PIM, vale para todo $n$. $\blacksquare$

*Dica de álgebra:* em vez de expandir tudo, **coloque em evidência** o fator que aparece na tese — aqui, $(k+1)$. Isso economiza contas e erros.`,
    },
    {
      tipo: 'dica', md: String.raw`**Roteiro de redação (use sempre na prova discursiva):**
1. Diga qual é a propriedade $P(n)$ e para quais $n$ ela deve valer.
2. **Base:** verifique explicitamente o primeiro caso.
3. **Hipótese de indução:** escreva "suponha que $P(k)$ vale para algum $k \ge n_0$" e *copie a fórmula com $k$*.
4. **Tese:** escreva o que precisa provar, com $k+1$ no lugar de $n$. Isso mostra o "alvo" da conta.
5. **Passo:** parta de um lado da tese, encontre dentro dele a expressão da HI, substitua e chegue ao outro lado.
6. **Conclusão:** "pelo Princípio de Indução, $P(n)$ vale para todo $n \ge n_0$".

Os corretores do ENQ costumam dar pontos separados para base, hipótese, passo e conclusão.`,
    },
    { tipo: 'widget', widget: 'VerificadorInducao' },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — Divisibilidade',
      md: String.raw`Prove que $6$ divide $n^3 - n$ para todo inteiro $n \ge 1$.`,
      solucao: String.raw`Seja $P(n)$: "$6 \mid n^3 - n$".

**Base.** $n = 1$: $1 - 1 = 0 = 6\cdot 0$. Confere.

**HI.** Suponha $6 \mid k^3 - k$, isto é, $k^3 - k = 6q$ para algum inteiro $q$.

**Passo.** Expandindo,
$$(k+1)^3 - (k+1) = k^3 + 3k^2 + 3k + 1 - k - 1 = (k^3 - k) + 3k^2 + 3k = 6q + 3k(k+1).$$
Agora, $k(k+1)$ é produto de dois inteiros consecutivos, logo é **par**: $k(k+1) = 2t$. Então $3k(k+1) = 6t$ e
$$(k+1)^3 - (k+1) = 6q + 6t = 6(q + t).$$
Logo $6 \mid (k+1)^3 - (k+1)$, e pelo PIM a afirmação vale para todo $n \ge 1$. $\blacksquare$

*Estratégia para divisibilidade:* escreva a expressão em $k+1$ como **(expressão em $k$) + (algo claramente múltiplo do divisor)**.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — Uma potência',
      md: String.raw`Prove que $9 \mid 4^n + 6n - 1$ para todo $n \ge 1$.`,
      solucao: String.raw`**Base.** $n = 1$: $4 + 6 - 1 = 9$. Confere.

**HI.** $4^k + 6k - 1 = 9q$, ou seja, $4^k = 9q - 6k + 1$.

**Passo.**
$$4^{k+1} + 6(k+1) - 1 = 4\cdot 4^k + 6k + 5 = 4(9q - 6k + 1) + 6k + 5 = 36q - 18k + 9 = 9(4q - 2k + 1).$$
Logo $9 \mid 4^{k+1} + 6(k+1) - 1$. $\blacksquare$

*Técnica:* quando aparece uma potência, **isole a potência na HI** ($4^k = \dots$) e substitua na expressão de $k+1$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Ao provar por indução que $3 \mid 4^n - 1$, qual identidade torna o passo imediato?`,
      opcoes: [
        String.raw`$4^{k+1} - 1 = 4^k + 4 - 1$`,
        String.raw`$4^{k+1} - 1 = 4(4^k - 1) + 3$`,
        String.raw`$4^{k+1} - 1 = (4 - 1)^{k+1}$`,
        String.raw`$4^{k+1} - 1 = 4^k \cdot (4 - 1)$`,
      ],
      correta: 1,
      explicacao: String.raw`$4(4^k - 1) + 3 = 4^{k+1} - 4 + 3 = 4^{k+1} - 1$. A primeira parcela é múltipla de 3 pela HI e a segunda é o próprio 3. As outras "identidades" são falsas.`,
    },
    {
      tipo: 'teorema', titulo: 'Indução a partir de um $n_0$ qualquer',
      md: String.raw`Seja $n_0$ um inteiro e $P(n)$ uma propriedade definida para $n \ge n_0$. Se

- $P(n_0)$ é verdadeira, e
- para todo $k \ge n_0$, $P(k) \Rightarrow P(k+1)$,

então $P(n)$ é verdadeira para todo $n \ge n_0$.

Isso é útil quando a afirmação **só vale a partir de certo ponto** — típico de desigualdades.`,
      prova: String.raw`Defina $Q(m) = P(m + n_0 - 1)$ para $m \ge 1$. Então $Q(1) = P(n_0)$ é verdadeira, e $Q(m) \Rightarrow Q(m+1)$ equivale a $P(k) \Rightarrow P(k+1)$ com $k = m + n_0 - 1 \ge n_0$. Pelo PIM usual, $Q(m)$ vale para todo $m \ge 1$, isto é, $P(n)$ vale para todo $n \ge n_0$. $\blacksquare$

*Comentário:* é só "renumerar os dominós" para que o primeiro empurrado receba o número 1.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — Uma desigualdade que demora a valer',
      md: String.raw`Mostre que $2^n > n^2$ para todo $n \ge 5$.`,
      solucao: String.raw`Antes, uma olhada na tabela: $n = 1$: $2 > 1$; $n=2$: $4 = 4$; $n=3$: $8 < 9$; $n = 4$: $16 = 16$; $n = 5$: $32 > 25$. Por isso a base é $n_0 = 5$.

**Base.** $2^5 = 32 > 25 = 5^2$. Confere.

**HI.** Para algum $k \ge 5$: $2^k > k^2$.

**Passo.** $2^{k+1} = 2\cdot 2^k > 2k^2$ (pela HI). Basta então mostrar que $2k^2 \ge (k+1)^2$, ou seja, $k^2 - 2k - 1 \ge 0$. Como $k \ge 5$,
$$k^2 - 2k - 1 = k(k-2) - 1 \ge 5\cdot 3 - 1 = 14 > 0.$$
Logo $2^{k+1} > 2k^2 \ge (k+1)^2$. Pelo PIM com base $5$, vale para todo $n \ge 5$. $\blacksquare$

*Estratégia para desigualdades:* use a HI para "trocar" o lado esquerdo e depois prove uma desigualdade auxiliar **mais simples**, onde se usa que $k \ge n_0$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — Desigualdade de Bernoulli',
      md: String.raw`Seja $x \ge -1$ um real. Prove que $(1 + x)^n \ge 1 + nx$ para todo $n \ge 1$.`,
      solucao: String.raw`**Base.** $n = 1$: $1 + x \ge 1 + x$. Confere.

**HI.** $(1+x)^k \ge 1 + kx$.

**Passo.** Como $x \ge -1$, temos $1 + x \ge 0$; multiplicar a HI por um número **não negativo** preserva o sentido da desigualdade:
$$(1+x)^{k+1} = (1+x)^k(1+x) \ge (1 + kx)(1 + x) = 1 + (k+1)x + kx^2 \ge 1 + (k+1)x,$$
pois $kx^2 \ge 0$. $\blacksquare$

*Onde a hipótese $x \ge -1$ entrou?* Exatamente ao multiplicar por $1 + x$. Na prova escrita, **mostre** onde cada hipótese é usada.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Todos os cavalos têm a mesma cor?** "Prova": $P(n)$: "em qualquer grupo de $n$ cavalos, todos têm a mesma cor". Base $n=1$: óbvia. Passo: dado um grupo de $k+1$ cavalos, retire o primeiro — os $k$ restantes têm a mesma cor (HI); retire o último — os $k$ restantes também; como os dois grupos se sobrepõem, todos têm a mesma cor.

**Onde está o erro?** O argumento de sobreposição exige que os dois grupos de $k$ tenham **algum cavalo em comum**, o que só acontece se $k + 1 \ge 3$. Para $k = 1$ (passar de 1 para 2 cavalos), os grupos $\{c_1\}$ e $\{c_2\}$ são disjuntos. O passo $P(1) \Rightarrow P(2)$ **falha** — e um único elo quebrado derruba a cadeia toda. Sempre teste o passo para os menores valores de $k$!`,
    },
    {
      tipo: 'teorema', titulo: 'Indução forte (ou completa)',
      md: String.raw`Seja $P(n)$ uma propriedade dos naturais $n \ge n_0$. Se

- $P(n_0)$ é verdadeira, e
- para todo $k \ge n_0$: **se $P(n_0), P(n_0 + 1), \dots, P(k)$ são todas verdadeiras, então $P(k+1)$ é verdadeira**,

então $P(n)$ é verdadeira para todo $n \ge n_0$.

A diferença é que, no passo, podemos usar **todos** os casos anteriores, e não apenas o imediatamente anterior. Isso é essencial quando $P(k+1)$ depende de casos "lá atrás" (como $P(k-1)$ ou $P(k/2)$).`,
      prova: String.raw`Seja $Q(n)$ a afirmação "$P(n_0), P(n_0+1), \dots, P(n)$ são todas verdadeiras". Vamos aplicar a indução **simples** a $Q$.

- **Base:** $Q(n_0)$ é exatamente $P(n_0)$, verdadeira.
- **Passo:** suponha $Q(k)$. Então $P(n_0), \dots, P(k)$ são verdadeiras e, pela hipótese do teorema, $P(k+1)$ também é. Logo $P(n_0), \dots, P(k+1)$ são verdadeiras, isto é, $Q(k+1)$.

Pela indução simples, $Q(n)$ vale para todo $n \ge n_0$, e em particular $P(n)$ vale. $\blacksquare$

*Comentário:* indução forte não é "mais poderosa" logicamente — ela é a indução simples aplicada a uma afirmação acumulada.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 7 — Selos de 4 e 5 centavos',
      md: String.raw`Prove que todo valor inteiro de $n \ge 12$ centavos pode ser pago usando apenas selos de $4$ e de $5$ centavos.`,
      solucao: String.raw`Queremos $n = 4a + 5b$ com $a, b \ge 0$ inteiros.

**Bases ($n = 12, 13, 14, 15$).** $12 = 4\cdot 3$; $\;13 = 4\cdot 2 + 5$; $\;14 = 4 + 5\cdot 2$; $\;15 = 5 \cdot 3$.

**Passo (indução forte).** Seja $k \ge 15$ e suponha que todos os valores de $12$ até $k$ podem ser pagos. Considere $k + 1 \ge 16$. Então $(k+1) - 4 = k - 3$ satisfaz $12 \le k - 3 \le k$; pela hipótese, $k - 3 = 4a + 5b$. Logo
$$k + 1 = 4(a + 1) + 5b.$$

**Por que quatro bases?** Porque o passo "volta 4 casas". Com uma só base ($12$), conseguiríamos apenas $12, 16, 20, \dots$ Com as quatro, cobrimos todas as classes de resto módulo $4$. $\blacksquare$`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Para provar que $a_n = 2^n + 1$, onde $a_1 = 3$, $a_2 = 5$ e $a_{n+2} = 3a_{n+1} - 2a_n$, qual é a forma adequada de indução?`,
      opcoes: [
        String.raw`Indução simples com uma única base $a_1$.`,
        String.raw`Indução forte com duas bases, $a_1$ e $a_2$, pois cada termo depende dos dois anteriores.`,
        String.raw`Basta verificar os casos $n = 1, 2, 3, 4$.`,
        String.raw`Indução simples com base $a_2$ apenas.`,
      ],
      correta: 1,
      explicacao: String.raw`O passo para obter $a_{k+2}$ usa a fórmula para $a_{k+1}$ **e** para $a_k$. Por isso precisamos das duas primeiras bases, e a hipótese envolve dois casos anteriores (indução forte ou "dupla").`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 8 — Nível ENQ: uma soma com fatoriais',
      md: String.raw`Prove que $\displaystyle\sum_{k=1}^{n} k\cdot k! = (n+1)! - 1$ para todo $n \ge 1$.`,
      solucao: String.raw`**Base.** $n = 1$: $1 \cdot 1! = 1 = 2! - 1$. Confere.

**HI.** $\sum_{k=1}^{m} k\cdot k! = (m+1)! - 1$.

**Passo.**
$$\sum_{k=1}^{m+1} k\cdot k! = (m+1)! - 1 + (m+1)(m+1)! = (m+1)!\,\big(1 + (m+1)\big) - 1 = (m+2)\,(m+1)! - 1 = (m+2)! - 1.$$
Que é a fórmula para $n = m+1$. $\blacksquare$

*Observação:* a mesma identidade sai sem indução notando que $k\cdot k! = (k+1)! - k!$ e somando (soma **telescópica**). No ENQ, porém, quando o enunciado pede "por indução", a prova deve ser por indução.`,
    },
    {
      tipo: 'texto', titulo: 'Resumo: quando usar cada forma',
      md: String.raw`| Situação | Ferramenta |
|---|---|
| Fórmula de soma $\sum_{k=1}^n$ | Indução simples: separe a última parcela |
| Divisibilidade $d \mid f(n)$ | Escreva $f(k+1) = c\cdot f(k) + (\text{múltiplo de } d)$ |
| Desigualdade que vale "a partir de" | Indução com base $n_0$ + desigualdade auxiliar |
| Recorrência de 2ª ordem | Indução forte com **duas** bases |
| "Todo $n \ge n_0$ se escreve como..." | Indução forte, voltando $p$ casas, com $p$ bases |

Com essas ferramentas, você tem tudo o que é necessário para os próximos módulos: progressões, recorrências e contagem usam indução o tempo todo.`,
    },
  ],
  pontosChave: [
    { ideia: 'Verificar muitos casos não prova uma afirmação para todo n (ex.: n²+n+41)', termos: ['casos', 'nao prova', 'padrao', 'contraexemplo', 'n^2+n+41', 'euler'] },
    { ideia: 'O PIM: base P(1) verdadeira e passo P(k) ⇒ P(k+1) implicam P(n) para todo n', termos: ['base', 'passo', 'p(k)', 'p(k+1)', 'implica', 'principio de inducao'] },
    { ideia: 'Hipótese de indução é suposta no passo; a tese é P(k+1)', termos: ['hipotese de inducao', 'hipotese', 'tese', 'supor'] },
    { ideia: 'O PIM equivale ao Princípio da Boa Ordenação (menor contraexemplo)', termos: ['boa ordenacao', 'menor elemento', 'absurdo', 'menor contraexemplo'] },
    { ideia: 'A base pode começar em qualquer n0 (desigualdades que valem a partir de certo ponto)', termos: ['n0', 'a partir de', 'base deslocada', '2^n > n^2', 'desigualdade'] },
    { ideia: 'Indução forte: no passo pode-se usar todos os casos anteriores; exige tantas bases quanto o passo recua', termos: ['inducao forte', 'completa', 'todos os anteriores', 'duas bases', 'varias bases'] },
    { ideia: 'Falhas típicas: esquecer a base ou passo que falha para k pequeno (cavalos)', termos: ['cavalos', 'esquecer a base', 'falha', 'sobreposicao', 'erro'] },
  ],
  questoes: [
    {
      id: 'md-ind-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Na demonstração por indução de "$P(n)$ vale para todo $n \ge 1$", a **base** consiste em:`,
      opcoes: [String.raw`supor $P(k)$ verdadeira`, String.raw`verificar que $P(1)$ é verdadeira`, String.raw`verificar $P(n)$ para $n = 1, \dots, 10$`, String.raw`provar que $P(k+1) \Rightarrow P(k)$`, String.raw`provar que $P(n)$ é falsa para $n = 0$`],
      correta: 1,
      solucao: String.raw`A base é a verificação do primeiro caso, $P(1)$ — o "empurrão no primeiro dominó".`,
    },
    {
      id: 'md-ind-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Usando a fórmula $1 + 3 + \cdots + (2n-1) = n^2$, calcule $1 + 3 + 5 + \cdots + 99$.`,
      resposta: 2500,
      solucao: String.raw`$2n - 1 = 99 \Rightarrow n = 50$. A soma é $50^2 = 2500$.`,
    },
    {
      id: 'md-ind-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $1^2 + 2^2 + \cdots + 10^2$ usando a fórmula $\frac{n(n+1)(2n+1)}{6}$.`,
      resposta: 385,
      solucao: String.raw`$\frac{10\cdot 11\cdot 21}{6} = \frac{2310}{6} = 385$.`,
    },
    {
      id: 'md-ind-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Qual é o menor inteiro $n_0 \ge 1$ tal que $2^n > n^2$ para todo $n \ge n_0$?`,
      opcoes: ['$1$', '$3$', '$4$', '$5$', '$6$'],
      correta: 3,
      solucao: String.raw`$n = 1$ vale, mas $n = 2$ ($4 = 4$), $n = 3$ ($8 < 9$) e $n = 4$ ($16 = 16$) falham. Em $n = 5$: $32 > 25$, e daí em diante a indução garante. Logo $n_0 = 5$.`,
    },
    {
      id: 'md-ind-q05', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Um aluno provou que "se $n^2 + n$ é ímpar, então $(n+1)^2 + (n+1)$ é ímpar" (o que é correto, pois $(n+1)^2 + (n+1) = (n^2 + n) + 2(n+1)$). Ele concluiu que $n^2 + n$ é ímpar para todo $n$. O erro foi:`,
      opcoes: [String.raw`o passo indutivo está errado`, String.raw`faltou a base: na verdade $n^2 + n = n(n+1)$ é sempre par`, String.raw`deveria ter usado indução forte`, String.raw`não há erro`, String.raw`a base deveria ser $n = 0$`],
      correta: 1,
      solucao: String.raw`O passo é válido, mas nenhum caso inicial é verdadeiro: $n(n+1)$ é produto de consecutivos, sempre par. Sem base, a indução não prova nada.`,
    },
    {
      id: 'md-ind-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule $1\cdot 1! + 2\cdot 2! + 3\cdot 3! + 4\cdot 4! + 5 \cdot 5!$.`,
      resposta: 719,
      solucao: String.raw`Pela identidade $\sum_{k=1}^n k\cdot k! = (n+1)! - 1$: $6! - 1 = 719$. (Conferindo: $1 + 4 + 18 + 96 + 600 = 719$.)`,
    },
    {
      id: 'md-ind-q07', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Qual das afirmações abaixo é verdadeira para **todo** inteiro $n \ge 1$?`,
      opcoes: [String.raw`$4 \mid n^3 - n$`, String.raw`$6 \mid n^3 - n$`, String.raw`$12 \mid n^3 - n$`, String.raw`$9 \mid n^3 - n$`, String.raw`$5 \mid n^3 - n$`],
      correta: 1,
      solucao: String.raw`$n^3 - n = (n-1)n(n+1)$ é produto de três consecutivos, logo múltiplo de $2$ e de $3$, portanto de $6$ (prova por indução no texto). Contraexemplos para as outras: $n = 2$ dá $6$, que não é múltiplo de $4, 9, 12$ nem de $5$.`,
    },
    {
      id: 'md-ind-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule $1\cdot 2 + 2\cdot 3 + \cdots + 10\cdot 11$.`,
      resposta: 440,
      solucao: String.raw`$\sum_{k=1}^{n} k(k+1) = \frac{n(n+1)(n+2)}{3}$; com $n = 10$: $\frac{10\cdot 11\cdot 12}{3} = 440$.`,
    },
    {
      id: 'md-ind-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O polinômio $p(n) = n^2 + n + 41$ produz primos para $n = 0, 1, \dots, 39$. O menor $n \ge 0$ para o qual $p(n)$ é composto é:`,
      opcoes: ['$40$', '$41$', '$39$', '$42$', String.raw`não existe; $p(n)$ é sempre primo`],
      correta: 0,
      solucao: String.raw`$p(40) = 40\cdot 41 + 41 = 41^2 = 1681$, composto. (Também $p(41) = 41\cdot 43$, mas $40$ vem antes.) Lição: casos não substituem prova.`,
    },
    {
      id: 'md-ind-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule $\dfrac{1}{1\cdot 2} + \dfrac{1}{2\cdot 3} + \cdots + \dfrac{1}{99 \cdot 100}$ (responda como fração $p/q$).`,
      resposta: '99/100',
      solucao: String.raw`Prova-se por indução que a soma até $\frac{1}{n(n+1)}$ é $\frac{n}{n+1}$. Com $n = 99$: $\frac{99}{100}$.`,
    },
    {
      id: 'md-ind-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Na falsa prova de que "todos os cavalos têm a mesma cor", o passo $P(k) \Rightarrow P(k+1)$ falha para qual valor de $k$?`,
      opcoes: ['$k = 1$', '$k = 2$', '$k = 3$', String.raw`para todo $k$`, String.raw`para nenhum $k$; o erro está na base`],
      correta: 0,
      solucao: String.raw`Para passar de 1 para 2 cavalos, os grupos "sem o primeiro" e "sem o último" são $\{c_2\}$ e $\{c_1\}$, disjuntos: nada liga as cores. Para $k \ge 2$ o argumento de sobreposição funciona.`,
    },
    {
      id: 'md-ind-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Prove por indução que, para todo $n \ge 1$, $\;1^3 + 2^3 + \cdots + n^3 = \left(\dfrac{n(n+1)}{2}\right)^2.$`,
      solucao: String.raw`**Base.** $n = 1$: $1 = 1^2$. **HI.** $\sum_{j=1}^k j^3 = \frac{k^2(k+1)^2}{4}$. **Passo.**
$$\sum_{j=1}^{k+1} j^3 = \frac{k^2(k+1)^2}{4} + (k+1)^3 = \frac{(k+1)^2\,(k^2 + 4k + 4)}{4} = \frac{(k+1)^2(k+2)^2}{4} = \left(\frac{(k+1)(k+2)}{2}\right)^2.$$
Pelo PIM, vale para todo $n \ge 1$. $\blacksquare$`,
      rubrica: ['0,25: base verificada', '0,25: hipótese de indução escrita corretamente', '0,5: passo: soma $(k+1)^3$, põe $(k+1)^2$ em evidência e fatora $k^2+4k+4$', '0,25: conclusão pelo PIM'],
    },
    {
      id: 'md-ind-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Prove que $n! > 2^n$ para todo inteiro $n \ge 4$.`,
      solucao: String.raw`**Base.** $4! = 24 > 16 = 2^4$. **HI.** $k! > 2^k$ para algum $k \ge 4$. **Passo.** $(k+1)! = (k+1)\cdot k! > (k+1)\cdot 2^k \ge 2\cdot 2^k = 2^{k+1}$, usando a HI e $k + 1 \ge 5 > 2$. Pelo PIM com base 4, vale para todo $n \ge 4$. $\blacksquare$ (Note que falha para $n = 1, 2, 3$: $1 < 2$, $2 < 4$, $6 < 8$.)`,
      rubrica: ['0,25: base $n=4$ (e percepção de que a base não é 1)', '0,25: hipótese de indução', '0,5: passo com uso da HI e de $k+1 \\ge 2$', '0,25: conclusão'],
    },
    {
      id: 'md-ind-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove, por indução forte, que todo inteiro $n \ge 8$ pode ser escrito na forma $n = 3a + 5b$, com $a, b$ inteiros não negativos.`,
      solucao: String.raw`**Bases.** $8 = 3 + 5$, $9 = 3\cdot 3$, $10 = 5\cdot 2$. **HI (forte).** Para algum $k \ge 10$, todo $m$ com $8 \le m \le k$ se escreve como $3a + 5b$. **Passo.** Como $k + 1 \ge 11$, temos $8 \le k - 2 \le k$; pela HI, $k - 2 = 3a + 5b$ e então $k + 1 = 3(a+1) + 5b$. São necessárias três bases porque o passo recua 3 unidades. Pelo princípio de indução forte, vale para todo $n \ge 8$. $\blacksquare$ (E $7$ não se escreve assim, por isso a base é $8$.)`,
      rubrica: ['0,25: as três bases $8, 9, 10$', '0,25: enuncia a hipótese forte', '0,5: passo usando $k-2$ e verificando que está no intervalo da HI', '0,25: justifica o número de bases e conclui'],
    },
    {
      id: 'md-ind-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`A sequência $(x_n)$ satisfaz $x_1 = 3$ e $x_{n+1} = 2x_n - 1$ para $n \ge 1$. Prove que $x_n = 2^n + 1$ para todo $n \ge 1$.`,
      solucao: String.raw`**Base.** $x_1 = 3 = 2^1 + 1$. **HI.** $x_k = 2^k + 1$. **Passo.** $x_{k+1} = 2x_k - 1 = 2(2^k + 1) - 1 = 2^{k+1} + 1$. Pelo PIM, $x_n = 2^n + 1$ para todo $n \ge 1$. $\blacksquare$`,
      rubrica: ['0,25: base', '0,25: hipótese', '0,25: passo usando a recorrência e a HI', '0,25: conclusão'],
    },
    {
      id: 'md-ind-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que $9 \mid 4^n + 6n - 1$ para todo inteiro $n \ge 1$.`,
      solucao: String.raw`**Base.** $4 + 6 - 1 = 9$. **HI.** $4^k + 6k - 1 = 9q$. **Passo.** $4^{k+1} + 6(k+1) - 1 = 4\,(4^k + 6k - 1) - 24k + 4 + 6k + 5 = 4\cdot 9q - 18k + 9 = 9(4q - 2k + 1)$. Logo $9$ divide a expressão para $k+1$. Pelo PIM, vale para todo $n \ge 1$. $\blacksquare$`,
      rubrica: ['0,25: base', '0,25: hipótese escrita como igualdade com múltiplo de 9', '0,5: manipulação algébrica correta do passo', '0,25: conclusão'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Princípio de Indução (conjuntos)', md: String.raw`Se $S \subset \mathbb{N}$, $1 \in S$ e $k \in S \Rightarrow k+1 \in S$, então $S = \mathbb{N}$.` },
      { nome: 'Base', md: String.raw`Verificação do primeiro caso $P(n_0)$.` },
      { nome: 'Hipótese de indução (HI)', md: String.raw`Suposição de que $P(k)$ vale (ou $P(n_0), \dots, P(k)$, na forma forte) para um $k \ge n_0$ genérico.` },
      { nome: 'Passo indutivo', md: String.raw`Prova da implicação $P(k) \Rightarrow P(k+1)$ para todo $k \ge n_0$.` },
      { nome: 'Princípio da Boa Ordenação', md: String.raw`Todo subconjunto não vazio de $\mathbb{N}$ tem menor elemento.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'PBO ⇒ PIM', md: String.raw`Prova por absurdo: o menor elemento $m$ de $\mathbb{N}\setminus S$ teria $m - 1 \in S$ e, pelo passo, $m \in S$.` },
      { tipo: 'Proposição', nome: 'Base deslocada', md: String.raw`$P(n_0)$ e $[P(k) \Rightarrow P(k+1),\ \forall k \ge n_0]$ implicam $P(n)$ para todo $n \ge n_0$.` },
      { tipo: 'Teorema', nome: 'Indução forte', md: String.raw`$P(n_0)$ e $[P(n_0) \wedge \dots \wedge P(k) \Rightarrow P(k+1)]$ implicam $P(n)$ para todo $n \ge n_0$. Se o passo recua $p$ casas, são necessárias $p$ bases.` },
      { tipo: 'Fórmula', nome: 'Somas clássicas', md: String.raw`$\sum_{k=1}^n k = \frac{n(n+1)}{2}$, $\;\sum_{k=1}^n (2k-1) = n^2$, $\;\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$, $\;\sum_{k=1}^n k^3 = \left(\frac{n(n+1)}{2}\right)^2$.` },
      { tipo: 'Fórmula', nome: 'Outras somas', md: String.raw`$\sum_{k=1}^n k(k+1) = \frac{n(n+1)(n+2)}{3}$, $\;\sum_{k=1}^n k\cdot k! = (n+1)! - 1$, $\;\sum_{k=1}^n \frac{1}{k(k+1)} = \frac{n}{n+1}$.` },
      { tipo: 'Proposição', nome: 'Desigualdade de Bernoulli', md: String.raw`Se $x \ge -1$ e $n \ge 1$, então $(1+x)^n \ge 1 + nx$.` },
      { tipo: 'Propriedade', nome: 'Desigualdades clássicas', md: String.raw`$2^n > n^2$ para $n \ge 5$; $\;2^n > n^3$ para $n \ge 10$; $\;n! > 2^n$ para $n \ge 4$.` },
      { tipo: 'Propriedade', nome: 'Divisibilidades clássicas', md: String.raw`$(a-1) \mid a^n - 1$; $\;6 \mid n^3 - n$; $\;9 \mid 4^n + 6n - 1$.` },
    ],
    dicas: [
      String.raw`Escreva SEMPRE a tese ($P(k+1)$) antes de fazer contas: ela é o alvo.`,
      String.raw`Somas: separe a última parcela, $\sum_{1}^{k+1} = \sum_1^k + a_{k+1}$, e use a HI.`,
      String.raw`Divisibilidade: escreva $f(k+1) = c\cdot f(k) + (\text{múltiplo de } d)$ ou isole a potência na HI.`,
      String.raw`Desigualdade: use a HI e depois prove uma desigualdade auxiliar simples usando $k \ge n_0$.`,
      String.raw`Recorrência com 2 termos anteriores ⇒ indução forte com 2 bases.`,
    ],
    erros: [
      String.raw`Esquecer a base: o passo sozinho "prova" afirmações falsas (ex.: $n^2 + n$ ímpar).`,
      String.raw`Supor $P(k+1)$ (o que se quer provar) em vez de deduzi-la.`,
      String.raw`Passo que não funciona para o menor $k$ (paradoxo dos cavalos).`,
      String.raw`Usar só uma base quando o passo recua mais de uma casa.`,
    ],
  },
};
