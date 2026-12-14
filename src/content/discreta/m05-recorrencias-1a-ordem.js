// Módulo 5 — Recorrências lineares de primeira ordem
import { binom } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

const MOD = 'recorrencias-primeira-ordem';

// ---------- ajudantes de LaTeX ----------
// combo([{c, t}]) -> "3\cdot 2^{n} - 5"; t = '' significa constante
function combo(parts) {
  let s = '';
  for (const { c, t } of parts) {
    if (!c) continue;
    const a = Math.abs(c);
    let body;
    if (t === '') body = String(a);
    else if (a === 1) body = t;
    else body = a + (t === 'n' || t === 'k' || t.startsWith('x') ? '' : '\\cdot ') + t;
    if (s === '') s = (c < 0 ? '-' : '') + body;
    else s += (c < 0 ? ' - ' : ' + ') + body;
  }
  return s || '0';
}
const pw = (r, e) => (r === 1 ? '' : r < 0 ? '(' + r + ')^{' + e + '}' : r + '^{' + e + '}');

// ---------- geradores ----------
export const geradores = {
  'md-gen-rec1-afim': {
    modulo: MOD,
    titulo: 'Calcular um termo de x(n+1) = a·x(n) + b',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.pick([2, 3, -2, -1, 4]);
      const b = rng.intExcept(-6, 6, [0]);
      const x1 = rng.int(-3, 5);
      const k = rng.int(4, 7);
      const xs = [x1];
      for (let i = 1; i < k; i++) xs.push(a * xs[i - 1] + b);
      const linhas = xs.map((v, i) => 'x_{' + (i + 1) + '} = ' + v).join(',\\quad ');
      return {
        tipo: 'num',
        enunciado: 'A sequência $(x_n)$ satisfaz $x_1 = ' + x1 + '$ e $x_{n+1} = ' + combo([{ c: a, t: 'x_n' }, { c: b, t: '' }]) + '$ para todo $n \\ge 1$. Calcule $x_{' + k + '}$.',
        resposta: xs[k - 1],
        solucao: 'Basta iterar a recorrência, um termo de cada vez, sempre usando o anterior:\n\n$$' + linhas + '.$$\n\nLogo $x_{' + k + '} = ' + xs[k - 1] + '$.',
      };
    },
  },
  'md-gen-rec1-soma': {
    modulo: MOD,
    titulo: 'Soma telescópica: x(n+1) = x(n) + pn + q',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = rng.int(1, 6), q = rng.int(-5, 5), c = rng.int(-4, 6), N = rng.int(10, 40);
      const ans = c + (p * (N - 1) * N) / 2 + q * (N - 1);
      return {
        tipo: 'num',
        enunciado: 'Seja $x_1 = ' + c + '$ e $x_{n+1} = x_n + (' + combo([{ c: p, t: 'n' }, { c: q, t: '' }]) + ')$ para $n \\ge 1$. Calcule $x_{' + N + '}$.',
        resposta: ans,
        solucao: 'Somando as igualdades $x_{k+1} - x_k = ' + combo([{ c: p, t: 'k' }, { c: q, t: '' }]) + '$ para $k = 1, \\dots, ' + (N - 1) + '$, os termos intermediários se cancelam (soma telescópica):\n\n$$x_{' + N + '} = x_1 + \\sum_{k=1}^{' + (N - 1) + '} (' + combo([{ c: p, t: 'k' }, { c: q, t: '' }]) + ') = ' + c + ' + ' + p + '\\cdot\\frac{' + (N - 1) + '\\cdot ' + N + '}{2} + (' + q + ')\\cdot ' + (N - 1) + ' = ' + ans + '.$$',
      };
    },
  },
  'md-gen-rec1-formula': {
    modulo: MOD,
    titulo: 'Fórmula fechada de x(n+1) = a·x(n) + b',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.pick([2, 3, 4, 5, -2]);
      const L = rng.int(-4, 6);
      const b = L * (1 - a);
      const d = rng.intExcept(-4, 5, [0]);
      const x1 = L + d;
      const f = (parts) => '$x_n = ' + combo(parts) + '$';
      const correct = f([{ c: d, t: pw(a, 'n-1') }, { c: L, t: '' }]);
      const wrongs = [
        f([{ c: d, t: pw(a, 'n') }, { c: L, t: '' }]),
        f([{ c: L + d, t: pw(a, 'n-1') }]),
        f([{ c: d, t: pw(a, 'n-1') }, { c: -L, t: '' }]),
        f([{ c: x1, t: pw(a, 'n-1') }, { c: b, t: '' }]),
      ];
      const { opcoes, correta } = mcOptions(rng, correct, wrongs, {
        fill: () => f([{ c: d + rng.intExcept(-3, 3, [0]), t: pw(a, 'n-1') }, { c: L, t: '' }]),
      });
      const rec = combo([{ c: a, t: 'x_n' }, { c: b, t: '' }]);
      return {
        tipo: 'mc',
        enunciado: 'A sequência definida por $x_1 = ' + x1 + '$ e $x_{n+1} = ' + rec + '$ ($n \\ge 1$) tem fórmula fechada:',
        opcoes, correta,
        solucao: 'Procure o ponto fixo $L$, solução de $L = ' + combo([{ c: a, t: 'L' }, { c: b, t: '' }]).replace(/(\d)\\cdot L/, '$1L') + '$: obtemos $L = ' + L + '$. Subtraindo $L$ dos dois lados da recorrência, $x_{n+1} - L = ' + a + '(x_n - L)$: a sequência $x_n - L$ é uma PG de razão $' + a + '$ e primeiro termo $x_1 - L = ' + d + '$. Assim $x_n - L = ' + d + '\\cdot ' + (a < 0 ? '(' + a + ')' : a) + '^{n-1}$, isto é, ' + correct + '. Confira: para $n = 1$ dá $' + x1 + '$.',
      };
    },
  },
  'md-gen-rec1-regioes': {
    modulo: MOD,
    titulo: 'Regiões do plano (retas ou circunferências)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const circ = rng.chance(0.5);
      const n = rng.int(4, 15);
      if (!circ) {
        const ans = 1 + (n * (n + 1)) / 2;
        const { opcoes, correta } = mcOptions(rng, ans, [(n * (n + 1)) / 2, 2 ** n > 2000 ? ans + n : 2 ** n, n * n + 1, ans + 1, 2 * n], { fill: () => ans + rng.intExcept(-6, 6, [0]) });
        return {
          tipo: 'mc',
          enunciado: 'Em quantas regiões $' + n + '$ retas dividem o plano, se não há duas paralelas nem três passando por um mesmo ponto?',
          opcoes, correta,
          solucao: 'Seja $R_k$ o número de regiões com $k$ retas. A $k$-ésima reta corta as $k-1$ anteriores em $k-1$ pontos distintos, ficando dividida em $k$ pedaços; cada pedaço parte uma região em duas. Logo $R_k = R_{k-1} + k$, com $R_0 = 1$. Somando (telescópica): $R_n = 1 + (1 + 2 + \\dots + n) = 1 + \\frac{n(n+1)}{2}$. Para $n = ' + n + '$: $R = 1 + ' + (n * (n + 1)) / 2 + ' = ' + ans + '$.',
        };
      }
      const ans = n * n - n + 2;
      const { opcoes, correta } = mcOptions(rng, ans, [n * n, 2 ** n > 2000 ? ans + 2 * n : 2 ** n, n * n - n + 1, 2 * n, n * n + n], { fill: () => ans + rng.intExcept(-6, 6, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Em quantas regiões $' + n + '$ circunferências dividem o plano, se quaisquer duas se cortam em exatamente dois pontos e não há três passando por um mesmo ponto?',
        opcoes, correta,
        solucao: 'Seja $C_k$ o número de regiões com $k$ circunferências. A $k$-ésima corta as $k-1$ anteriores em $2(k-1)$ pontos, que a dividem em $2(k-1)$ arcos; cada arco parte uma região em duas. Logo $C_k = C_{k-1} + 2(k-1)$ com $C_1 = 2$. Somando: $C_n = 2 + 2(1 + 2 + \\dots + (n-1)) = 2 + n(n-1) = n^2 - n + 2$. Para $n = ' + n + '$: $C = ' + ans + '$.',
      };
    },
  },
  'md-gen-rec1-produto': {
    modulo: MOD,
    titulo: 'Produto telescópico: x(n+1) = ((n+c)/n)·x(n)',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const c = rng.int(1, 3), n = rng.int(5, 12), m = rng.int(1, 4);
      const ans = m * binom(n + c - 1, c);
      const num = [], den = [];
      for (let k = 1; k <= n - 1; k++) { num.push(k + c); den.push(k); }
      return {
        tipo: 'num',
        enunciado: 'Seja $x_1 = ' + m + '$ e $x_{n+1} = \\dfrac{n + ' + c + '}{n}\\, x_n$ para $n \\ge 1$. Calcule $x_{' + n + '}$.',
        resposta: ans,
        solucao: 'Multiplicando as igualdades $\\frac{x_{k+1}}{x_k} = \\frac{k+' + c + '}{k}$ para $k = 1,\\dots,' + (n - 1) + '$, o produto "telescopa":\n\n$$x_{' + n + '} = x_1 \\prod_{k=1}^{' + (n - 1) + '} \\frac{k+' + c + '}{k} = ' + m + '\\cdot\\frac{' + num.join('\\cdot ') + '}{' + den.join('\\cdot ') + '}.$$\n\nCancelando os fatores comuns, sobra $' + m + '\\cdot\\binom{' + (n + c - 1) + '}{' + c + '} = ' + ans + '$.',
      };
    },
  },
};

// ---------- banco estilo ENQ (questões inéditas) ----------
export const enq = [
  {
    id: 'md-enq-rec1-01', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Uma pessoa deve 2000 reais. A cada mês, a dívida é acrescida de juros de $10\%$ e, logo em seguida, a pessoa paga 300 reais. Sendo $D_n$ a dívida após $n$ meses ($D_0 = 2000$), vale $D_{n+1} = 1{,}1\,D_n - 300$. O valor de $D_3$, em reais, é:`,
    opcoes: ['1669', '1700', '1790', '1631', '1600'], correta: 0,
    solucao: String.raw`$D_1 = 1{,}1\cdot 2000 - 300 = 1900$; $D_2 = 1{,}1 \cdot 1900 - 300 = 1790$; $D_3 = 1{,}1\cdot 1790 - 300 = 1969 - 300 = 1669$.`,
  },
  {
    id: 'md-enq-rec1-02', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`A sequência $(x_n)$ é definida por $x_1 = 1$ e $x_{n+1} = x_n + 3n^2$, para $n \ge 1$. O valor de $x_5$ é:`,
    opcoes: ['91', '76', '43', '106', '121'], correta: 0,
    solucao: String.raw`Por soma telescópica, $x_n = 1 + 3\sum_{k=1}^{n-1} k^2 = 1 + \frac{(n-1)n(2n-1)}{2}$. Para $n = 5$: $1 + \frac{4\cdot 5\cdot 9}{2} = 91$. Conferindo pela iteração: $x_2 = 4$, $x_3 = 16$, $x_4 = 43$, $x_5 = 43 + 48 = 91$.`,
  },
  {
    id: 'md-enq-rec1-03', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Seja $(x_n)$ dada por $x_1 = 1$ e $x_{n+1} = 2x_n + 2^n$ para $n \ge 1$. Então $x_{10}$ é igual a:`,
    opcoes: ['5120', '2560', '1023', '10240', '4608'], correta: 0,
    solucao: String.raw`A homogênea $a_{n+1} = 2a_n$ tem solução $a_n = 2^{n-1}$. Fazendo $x_n = 2^{n-1} y_n$: $2^n y_{n+1} = 2\cdot 2^{n-1}y_n + 2^n$, isto é, $y_{n+1} = y_n + 1$. Como $y_1 = x_1 = 1$, temos $y_n = n$ e $x_n = n\,2^{n-1}$. Logo $x_{10} = 10\cdot 2^9 = 5120$.`,
  },
  {
    id: 'md-enq-rec1-04', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Considere a sequência definida por $x_1 = 0$ e $x_{n+1} = x_n + n\cdot n!$ para $n \ge 1$.`,
    itens: [
      { enunciado: String.raw`(a) Mostre que $k\cdot k! = (k+1)! - k!$ para todo inteiro $k \ge 1$.`, valor: 0.25,
        solucao: String.raw`$(k+1)! - k! = (k+1)\cdot k! - k! = k!\,(k+1-1) = k\cdot k!$.` },
      { enunciado: String.raw`(b) Use o item (a) para obter uma fórmula fechada para $x_n$.`, valor: 0.5,
        solucao: String.raw`Somando $x_{k+1} - x_k = (k+1)! - k!$ para $k = 1, \dots, n-1$, a soma telescopa: $x_n - x_1 = n! - 1!$. Como $x_1 = 0$, $x_n = n! - 1$.` },
      { enunciado: String.raw`(c) Prove, por indução em $n$, que a fórmula obtida em (b) está correta.`, valor: 0.5,
        solucao: String.raw`Base: $n=1$, $1! - 1 = 0 = x_1$. Passo: supondo $x_n = n! - 1$, temos $x_{n+1} = n! - 1 + n\cdot n! = n!(1+n) - 1 = (n+1)! - 1$. Pelo princípio de indução, vale para todo $n \ge 1$.` },
    ],
    rubrica: ['0,25: identidade do item (a) com a fatoração correta', '0,25: montar a soma telescópica', '0,25: concluir $x_n = n! - 1$', '0,25: base da indução', '0,25: passo indutivo completo usando a hipótese'],
    solucao: String.raw`A chave é perceber que $n\cdot n!$ é a diferença de dois fatoriais consecutivos, o que transforma a recorrência numa soma telescópica: $x_n = n! - 1$.`,
  },
  {
    id: 'md-enq-rec1-05', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $(x_n)$ definida por $x_1 = 4$ e $x_{n+1} = 3x_n - 2$, para $n \ge 1$.`,
    itens: [
      { enunciado: String.raw`(a) Encontre uma fórmula fechada para $x_n$.`, valor: 0.5,
        solucao: String.raw`O ponto fixo satisfaz $L = 3L - 2$, logo $L = 1$. Então $x_{n+1} - 1 = 3(x_n - 1)$, e $x_n - 1$ é PG de razão 3 com primeiro termo $x_1 - 1 = 3$. Assim $x_n - 1 = 3\cdot 3^{n-1} = 3^n$, isto é, $x_n = 3^n + 1$.` },
      { enunciado: String.raw`(b) Demonstre por indução a fórmula encontrada.`, valor: 0.5,
        solucao: String.raw`Base: $3^1 + 1 = 4 = x_1$. Passo: se $x_n = 3^n + 1$, então $x_{n+1} = 3(3^n + 1) - 2 = 3^{n+1} + 1$.` },
      { enunciado: String.raw`(c) Mostre que nenhum termo da sequência é múltiplo de 3.`, valor: 0.25,
        solucao: String.raw`$x_n = 3^n + 1 = 3\cdot 3^{n-1} + 1$ deixa resto 1 na divisão por 3 (para $n \ge 1$), logo não é múltiplo de 3.` },
    ],
    rubrica: ['0,25: encontra o ponto fixo / técnica de solução', '0,25: fórmula $x_n = 3^n + 1$ correta', '0,25: base da indução', '0,25: passo indutivo', '0,25: argumento do resto na divisão por 3'],
    solucao: String.raw`Recorrência afim $x_{n+1} = ax_n + b$ com $a \ne 1$: translade pelo ponto fixo para cair numa PG.`,
  },
];

// ---------- módulo ----------
export default {
  id: MOD,
  titulo: 'Recorrências lineares de primeira ordem',
  nivel: 3,
  duracao: 50,
  resumo: 'Sequências em que cada termo depende do anterior: somas e produtos telescópicos, a recorrência afim, a técnica geral de substituição e muitos problemas de modelagem (Torre de Hanói, regiões do plano, dívidas).',
  objetivos: [
    'Entender o que é uma recorrência e por que ela precisa de condição inicial',
    'Resolver $x_{n+1} = x_n + f(n)$ por soma telescópica e $x_{n+1} = g(n)x_n$ por produto telescópico',
    'Resolver $x_{n+1} = ax_n + b$ pelo ponto fixo e pela técnica geral',
    'Usar a substituição $x_n = a_n y_n$ para recorrências não homogêneas',
    'Modelar problemas de contagem e de finanças com recorrências',
    'Provar fórmulas fechadas por indução',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Uma receita de "próximo passo"', md: String.raw`Imagine uma fila de pessoas em que cada uma só sabe o número da pessoa da frente e uma regra: "o meu número é o dobro do da frente, mais 1". Se a primeira pessoa disser "1", a segunda dirá 3, a terceira 7, a quarta 15... Ninguém precisou de uma fórmula geral: bastou **uma regra para passar de um termo ao seguinte** e **um ponto de partida**.

Isso é uma **recorrência**. Ela aparece o tempo todo:

- o saldo de uma poupança no mês seguinte depende do saldo deste mês;
- o número de movimentos para resolver a Torre de Hanói com $n+1$ discos depende do número para $n$ discos;
- as progressões aritméticas ($a_{n+1} = a_n + r$) e geométricas ($a_{n+1} = q\,a_n$) que você já conhece!

O grande objetivo deste módulo é **resolver** recorrências: sair da regra "passo a passo" e chegar a uma **fórmula fechada**, que dá $x_n$ diretamente, sem calcular todos os anteriores.` },
    { tipo: 'definicao', titulo: 'Recorrência de primeira ordem', md: String.raw`Uma **recorrência de primeira ordem** é uma regra que expressa cada termo $x_{n+1}$ de uma sequência em função do termo imediatamente anterior $x_n$ (e, eventualmente, de $n$):
$$x_{n+1} = F(n, x_n).$$
Ela é **linear** quando tem a forma
$$x_{n+1} = g(n)\,x_n + h(n),$$
e **homogênea** quando $h(n) = 0$ para todo $n$.

Uma recorrência sozinha **não** determina a sequência: $x_{n+1} = 2x_n$ é satisfeita por $1, 2, 4, 8, \dots$ e também por $3, 6, 12, \dots$ É preciso fixar uma **condição inicial** (por exemplo, $x_1 = 3$). Recorrência + condição inicial determinam **uma única** sequência — isso é, no fundo, o princípio de indução.

**Resolver** a recorrência significa achar uma expressão de $x_n$ em função de $n$ (a **fórmula fechada**).` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — PA e PG são recorrências', md: String.raw`Escreva como recorrências: (a) a PA $5, 8, 11, 14, \dots$; (b) a PG $3, 6, 12, 24, \dots$ Depois dê a fórmula fechada de cada uma.`, solucao: String.raw`**(a)** Cada termo é o anterior mais 3: $x_1 = 5$ e $x_{n+1} = x_n + 3$. Somando 3 um total de $n-1$ vezes a partir de $x_1$: $x_n = 5 + 3(n-1) = 3n + 2$.

**(b)** Cada termo é o dobro do anterior: $x_1 = 3$ e $x_{n+1} = 2x_n$. Multiplicando por 2 um total de $n-1$ vezes: $x_n = 3\cdot 2^{n-1}$.

Repare nos dois "motores" que aparecem aqui: **somar** repetidamente (PA) e **multiplicar** repetidamente (PG). As duas técnicas a seguir generalizam exatamente isso.` },
    { tipo: 'quiz', pergunta: String.raw`Se $x_1 = 2$ e $x_{n+1} = 3x_n - 1$, quanto vale $x_4$?`, opcoes: ['$14$', '$41$', '$40$', '$122$'], correta: 1, explicacao: String.raw`$x_2 = 3\cdot 2 - 1 = 5$, $x_3 = 3\cdot 5 - 1 = 14$, $x_4 = 3\cdot 14 - 1 = 41$.` },
    { tipo: 'texto', titulo: 'Técnica 1: somar e cancelar (soma telescópica)', md: String.raw`Considere $x_{n+1} = x_n + f(n)$: cada passo **soma** algo que depende de $n$. Escreva as igualdades uma embaixo da outra:
$$\begin{aligned} x_2 &= x_1 + f(1)\\ x_3 &= x_2 + f(2)\\ &\ \ \vdots\\ x_n &= x_{n-1} + f(n-1)\end{aligned}$$
Agora **some tudo**. Do lado esquerdo aparecem $x_2 + x_3 + \dots + x_n$; do lado direito, $x_1 + x_2 + \dots + x_{n-1}$ mais os valores de $f$. Os termos $x_2, \dots, x_{n-1}$ aparecem dos dois lados e **se cancelam** — como uma luneta que se fecha (por isso o nome *telescópica*). Sobra apenas
$$x_n = x_1 + \sum_{k=1}^{n-1} f(k).$$
Moral: resolver $x_{n+1} = x_n + f(n)$ é o mesmo que **calcular uma soma**.` },
    { tipo: 'teorema', titulo: 'Soma telescópica', md: String.raw`Se $x_{n+1} = x_n + f(n)$ para todo $n \ge 1$, então, para todo $n \ge 1$,
$$x_n = x_1 + \sum_{k=1}^{n-1} f(k)$$
(com a convenção de que a soma vazia, para $n = 1$, vale 0).`, prova: String.raw`Por indução em $n$. **Base** ($n = 1$): a soma é vazia e a fórmula diz $x_1 = x_1$. **Passo**: suponha que $x_n = x_1 + \sum_{k=1}^{n-1} f(k)$. Então, pela recorrência,
$$x_{n+1} = x_n + f(n) = x_1 + \sum_{k=1}^{n-1} f(k) + f(n) = x_1 + \sum_{k=1}^{n} f(k),$$
que é exatamente a fórmula para $n+1$. Pelo princípio de indução, vale para todo $n \ge 1$. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — dois clássicos', md: String.raw`Resolva: (a) $x_1 = 1$, $x_{n+1} = x_n + 2n + 1$; (b) $y_1 = 1$, $y_{n+1} = y_n + 2^n$.`, solucao: String.raw`**(a)** Pela soma telescópica,
$$x_n = 1 + \sum_{k=1}^{n-1}(2k+1) = 1 + 2\cdot\frac{(n-1)n}{2} + (n-1) = 1 + n^2 - n + n - 1 = n^2.$$
Faz sentido: os quadrados $1, 4, 9, 16, \dots$ vão aumentando de $3, 5, 7, \dots$ (os ímpares!).

**(b)** Agora somamos uma PG:
$$y_n = 1 + \sum_{k=1}^{n-1} 2^k = 1 + (2^n - 2) = 2^n - 1.$$
Confira: $y_2 = 1 + 2 = 3$, $y_3 = 3 + 4 = 7$, e de fato $2^2 - 1 = 3$, $2^3 - 1 = 7$.` },
    { tipo: 'teorema', titulo: 'Técnica 2: multiplicar e cancelar (produto telescópico)', md: String.raw`Se $x_{n+1} = g(n)\,x_n$ para todo $n \ge 1$ (recorrência **homogênea**), então
$$x_n = x_1 \cdot \prod_{k=1}^{n-1} g(k) = x_1\, g(1)\,g(2)\cdots g(n-1).$$
É a versão multiplicativa da técnica anterior: em vez de somar as igualdades, nós as **multiplicamos**.`, prova: String.raw`Por indução. Para $n = 1$ o produto é vazio (vale 1) e a fórmula dá $x_1$. Se $x_n = x_1 \prod_{k=1}^{n-1} g(k)$, então $x_{n+1} = g(n)\,x_n = x_1 \prod_{k=1}^{n-1} g(k)\cdot g(n) = x_1\prod_{k=1}^{n} g(k)$. $\blacksquare$

*Comentário:* quando os $x_n$ não se anulam, pode-se pensar assim: $\frac{x_2}{x_1}\cdot\frac{x_3}{x_2}\cdots\frac{x_n}{x_{n-1}} = \frac{x_n}{x_1}$, pois tudo no meio se cancela.` },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — produtos que telescopam', md: String.raw`Resolva: (a) $x_1 = 1$, $x_{n+1} = (n+1)\,x_n$; (b) $y_1 = 1$, $y_{n+1} = 2^n y_n$; (c) $z_1 = 1$, $z_{n+1} = \frac{n+2}{n}\, z_n$.`, solucao: String.raw`**(a)** $x_n = 1\cdot 2\cdot 3\cdots n = n!$.

**(b)** $y_n = 2^1\cdot 2^2 \cdots 2^{n-1} = 2^{1 + 2 + \dots + (n-1)} = 2^{n(n-1)/2}$.

**(c)** $z_n = \prod_{k=1}^{n-1}\frac{k+2}{k} = \frac{3\cdot 4\cdot 5\cdots (n+1)}{1\cdot 2\cdot 3\cdots (n-1)}$. Os fatores de $3$ a $n-1$ aparecem em cima e embaixo e se cancelam; sobra $\frac{n(n+1)}{1\cdot 2} = \frac{n(n+1)}{2}$. Que surpresa simpática: são os números triangulares!` },
    { tipo: 'quiz', pergunta: String.raw`Se $x_1 = 5$ e $x_{n+1} = x_n + 4$, qual é a fórmula fechada?`, opcoes: ['$x_n = 4n + 5$', '$x_n = 4n + 1$', '$x_n = 5\\cdot 4^{n-1}$', '$x_n = 5n + 4$'], correta: 1, explicacao: String.raw`Soma telescópica com $f(k) = 4$: $x_n = 5 + 4(n-1) = 4n + 1$. Confira: $x_1 = 5$.` },
    { tipo: 'teorema', titulo: 'A recorrência afim $x_{n+1} = a\\,x_n + b$', md: String.raw`Seja $x_{n+1} = a x_n + b$, com $a \ne 1$. O número $L = \dfrac{b}{1-a}$ (o **ponto fixo**, isto é, a solução de $L = aL + b$) satisfaz
$$x_n = L + (x_1 - L)\,a^{n-1}\qquad\text{para todo } n \ge 1.$$
Equivalentemente, $x_n = a^{n-1}x_1 + b\,\dfrac{a^{n-1} - 1}{a - 1}$. Se $a = 1$, a recorrência é uma PA: $x_n = x_1 + (n-1)b$.`, prova: String.raw`A ideia é **mudar a origem** para o ponto fixo. Como $L = aL + b$, subtraindo esta igualdade de $x_{n+1} = ax_n + b$:
$$x_{n+1} - L = a\,(x_n - L).$$
O $b$ sumiu! Então a sequência $y_n = x_n - L$ satisfaz $y_{n+1} = a\,y_n$: é uma **PG** de razão $a$. Logo $y_n = y_1 a^{n-1}$, isto é, $x_n - L = (x_1 - L)a^{n-1}$.

Para a segunda forma, substitua $L = \frac{b}{1-a}$: $x_n = a^{n-1}x_1 + L(1 - a^{n-1}) = a^{n-1}x_1 + b\,\frac{1 - a^{n-1}}{1-a} = a^{n-1}x_1 + b\,\frac{a^{n-1} - 1}{a - 1}$. $\blacksquare$

*Consequência:* se $|a| < 1$, então $a^{n-1}\to 0$ e $x_n \to L$, qualquer que seja $x_1$. O ponto fixo "atrai" a sequência.` },
    { tipo: 'widget', widget: 'IteradorRecorrencia', props: { a: 2, b: 1, x0: 0 } },
    { tipo: 'dica', md: String.raw`Para usar o ponto fixo sem decorar fórmula: (1) resolva $L = aL + b$; (2) escreva $x_n - L = (x_1 - L)a^{n-1}$; (3) **confira em $n = 1$ e $n = 2$**. Essa conferência leva dez segundos e evita o erro mais comum, que é trocar $a^{n-1}$ por $a^n$ (ou seja, confundir o índice inicial $x_0$ com $x_1$).` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — a Torre de Hanói', md: String.raw`A Torre de Hanói tem três hastes e $n$ discos de tamanhos diferentes, empilhados do maior (embaixo) para o menor numa haste. Um movimento leva o disco do topo de uma haste para outra, nunca pondo um disco sobre outro menor. Seja $H_n$ o **número mínimo** de movimentos para transferir a pilha para outra haste. Mostre que $H_{n+1} = 2H_n + 1$ e conclua que $H_n = 2^n - 1$.`, solucao: String.raw`**Estratégia que funciona com $2H_n + 1$ movimentos:** para mover $n+1$ discos de A para C, mova os $n$ de cima para B ($H_n$ movimentos, usando C como auxiliar), mova o disco maior de A para C (1 movimento) e traga os $n$ discos de B para C ($H_n$ movimentos). Logo $H_{n+1} \le 2H_n + 1$.

**Não dá para fazer melhor:** em algum momento o disco maior precisa sair de A. Nesse instante, os outros $n$ discos têm de estar todos numa única haste (a que não é o destino do maior) — isso exigiu pelo menos $H_n$ movimentos. Depois de o maior chegar ao destino final, os $n$ discos precisam ser colocados sobre ele: pelo menos mais $H_n$. Com o próprio movimento do maior, $H_{n+1} \ge 2H_n + 1$.

Portanto $H_{n+1} = 2H_n + 1$, com $H_1 = 1$. Ponto fixo: $L = 2L + 1 \Rightarrow L = -1$. Então $H_n + 1 = (H_1 + 1)2^{n-1} = 2^n$, ou seja, $H_n = 2^n - 1$. Com 64 discos (a lenda dos monges), seriam $2^{64} - 1 \approx 1{,}8\times 10^{19}$ movimentos!` },
    { tipo: 'widget', widget: 'TorreHanoi', props: { discos: 3 } },
    { tipo: 'figura', svg: '<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="400" height="200" rx="4" fill="var(--card)" stroke="var(--muted)"/><line x1="20" y1="180" x2="400" y2="60" stroke="var(--accent)" stroke-width="3"/><line x1="20" y1="40" x2="400" y2="190" stroke="var(--accent-2)" stroke-width="3"/><line x1="250" y1="15" x2="170" y2="205" stroke="currentColor" stroke-width="3"/><g fill="currentColor" font-size="16" text-anchor="middle"><text x="60" y="110">1</text><text x="210" y="45">2</text><text x="360" y="40">3</text><text x="370" y="140">4</text><text x="290" y="195">5</text><text x="80" y="200">6</text><text x="208" y="115">7</text></g></svg>', legenda: 'Três retas, sem paralelas e sem três concorrentes num ponto, dividem o plano em 7 regiões. A terceira reta cortou as duas anteriores em 2 pontos, ficou dividida em 3 pedaços e cada pedaço criou uma região nova: 4 + 3 = 7.' },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — retas cortando o plano', md: String.raw`Em quantas regiões $n$ retas dividem o plano, se não há duas paralelas nem três concorrentes num mesmo ponto?`, solucao: String.raw`Seja $R_n$ o número de regiões. Sem retas há 1 região: $R_0 = 1$.

Acrescente a $n$-ésima reta. Ela corta cada uma das $n-1$ anteriores em um ponto, e esses $n-1$ pontos são distintos (não há três concorrentes). Esses pontos dividem a nova reta em $n$ pedaços (duas semirretas e $n-2$ segmentos). Cada pedaço atravessa uma região antiga e a divide em duas. Logo surgem exatamente $n$ regiões novas:
$$R_n = R_{n-1} + n.$$
Soma telescópica: $R_n = 1 + (1 + 2 + \dots + n) = 1 + \dfrac{n(n+1)}{2}$. Confira: $R_1 = 2$, $R_2 = 4$, $R_3 = 7$ (figura acima). Com 10 retas, $R_{10} = 56$.` },
    { tipo: 'teorema', titulo: 'Técnica geral: $x_{n+1} = g(n)x_n + h(n)$', md: String.raw`Seja $a_n$ uma solução **não nula** da recorrência homogênea associada, $a_{n+1} = g(n)\,a_n$. Fazendo a substituição
$$x_n = a_n\, y_n,$$
a recorrência $x_{n+1} = g(n)x_n + h(n)$ se transforma em
$$y_{n+1} = y_n + \frac{h(n)}{a_{n+1}},$$
que se resolve por **soma telescópica**.`, prova: String.raw`Substituindo $x_n = a_n y_n$ e $x_{n+1} = a_{n+1}y_{n+1}$:
$$a_{n+1}\,y_{n+1} = g(n)\,a_n\,y_n + h(n).$$
Mas $g(n)\,a_n = a_{n+1}$ (é assim que escolhemos $a_n$). Então $a_{n+1}y_{n+1} = a_{n+1}y_n + h(n)$ e, dividindo por $a_{n+1} \ne 0$, obtemos $y_{n+1} = y_n + \frac{h(n)}{a_{n+1}}$. $\blacksquare$

*Por que funciona?* A parte homogênea "cuida" do fator multiplicativo; o que sobra para $y_n$ é só ir somando. É a mesma ideia da "variação das constantes" das equações diferenciais.` },
    { tipo: 'exemplo', titulo: 'Exemplo 6 — usando a substituição', md: String.raw`Resolva $x_1 = 2$, $x_{n+1} = 3x_n + 3^n$.`, solucao: String.raw`**Passo 1 (homogênea):** $a_{n+1} = 3a_n$ tem a solução não nula $a_n = 3^{n-1}$.

**Passo 2 (substituição):** $x_n = 3^{n-1}y_n$. Então $3^n y_{n+1} = 3\cdot 3^{n-1}y_n + 3^n = 3^n y_n + 3^n$. Dividindo por $3^n$: $y_{n+1} = y_n + 1$.

**Passo 3 (telescópica):** $y_1 = x_1/3^0 = 2$, então $y_n = 2 + (n-1) = n + 1$.

**Passo 4 (volta):** $x_n = (n+1)\,3^{n-1}$.

**Conferência:** $x_2 = 3\cdot 2 + 3 = 9$ e a fórmula dá $3\cdot 3 = 9$; $x_3 = 27 + 9 = 36$ e a fórmula dá $4 \cdot 9 = 36$. Confere.

Observe: o ponto fixo **não** funcionaria aqui, pois $h(n) = 3^n$ não é constante.` },
    { tipo: 'exemplo', titulo: 'Exemplo 7 — chutando uma solução particular', md: String.raw`Resolva $x_1 = 1$, $x_{n+1} = 2x_n + n$.`, solucao: String.raw`Um atalho muito usado: **toda solução = (uma solução particular) + (solução geral da homogênea)**. Isso vale porque, se $p_n$ e $x_n$ satisfazem a recorrência, a diferença $d_n = x_n - p_n$ satisfaz $d_{n+1} = 2d_n$.

**Solução particular:** como $h(n) = n$ é um polinômio de grau 1, tentamos $p_n = An + B$:
$$A(n+1) + B = 2(An + B) + n \iff An + (A + B) = (2A + 1)n + 2B.$$
Igualando coeficientes: $A = 2A + 1 \Rightarrow A = -1$; $A + B = 2B \Rightarrow B = A = -1$. Logo $p_n = -n - 1$.

**Homogênea:** $d_n = c\cdot 2^n$. **Geral:** $x_n = c\cdot 2^n - n - 1$.

**Condição inicial:** $x_1 = 2c - 2 = 1 \Rightarrow c = \frac{3}{2}$. Portanto $x_n = 3\cdot 2^{n-1} - n - 1$.

**Conferência:** $x_2 = 2 + 1 = 3$ e $6 - 3 = 3$ (confere); $x_3 = 6 + 2 = 8$ e $12 - 4 = 8$ (confere).` },
    { tipo: 'dica', md: String.raw`**Que forma chutar para a solução particular de $x_{n+1} = a\,x_n + h(n)$?**
- $h(n)$ constante → tente uma constante $A$ (é o ponto fixo!), se $a \ne 1$.
- $h(n)$ polinômio de grau $d$ → tente polinômio de grau $d$ (se $a = 1$, tente grau $d+1$).
- $h(n) = c\cdot s^n$ → tente $A\,s^n$ se $s \ne a$; se $s = a$ (caso "ressonante"), tente $A\,n\,s^n$.

Na dúvida, a substituição $x_n = a_n y_n$ **sempre** funciona — é mais lenta, mas nunca falha.` },
    { tipo: 'quiz', pergunta: String.raw`Para encontrar uma solução particular de $x_{n+1} = 5x_n + 5^n$, qual forma devemos tentar?`, opcoes: ['$A\\cdot 5^n$', '$A\\,n\\,5^n$', '$An + B$', '$A$ constante'], correta: 1, explicacao: String.raw`Como $5^n$ já é solução da homogênea $x_{n+1} = 5x_n$, a tentativa $A\cdot 5^n$ daria $A\cdot 5^{n+1} = A\cdot 5^{n+1} + 5^n$, impossível. No caso ressonante multiplicamos por $n$: $A\,n\,5^n$ (resulta $A = \frac15$).` },
    { tipo: 'exemplo', titulo: 'Exemplo 8 — modelagem financeira', md: String.raw`Uma pessoa deposita 100 reais no fim de cada mês numa aplicação que rende $1\%$ ao mês. Seja $S_n$ o saldo logo após o $n$-ésimo depósito. Escreva uma recorrência para $S_n$ e encontre a fórmula fechada.`, solucao: String.raw`No mês $n+1$, o saldo anterior rende $1\%$ e depois entra um novo depósito: $S_{n+1} = 1{,}01\,S_n + 100$, com $S_1 = 100$.

Ponto fixo: $L = 1{,}01L + 100 \Rightarrow L = -10000$. Então
$$S_n + 10000 = (S_1 + 10000)\cdot 1{,}01^{n-1} = 10100\cdot 1{,}01^{n-1} = 10000\cdot 1{,}01^{n},$$
e $S_n = 10000\,(1{,}01^n - 1)$. É exatamente a fórmula do valor futuro de uma série uniforme, $S_n = P\,\frac{(1+i)^n - 1}{i}$, com $P = 100$ e $i = 0{,}01$ — aqui deduzida por recorrência!` },
    { tipo: 'texto', titulo: 'Provar a fórmula fechada por indução', md: String.raw`Em prova discursiva, depois de **descobrir** a fórmula (por telescópica, ponto fixo ou chute), muitas vezes pede-se para **demonstrá-la**. A indução encaixa perfeitamente, porque a própria recorrência é o "passo" da indução:

1. **Base:** verifique que a fórmula dá o valor da condição inicial.
2. **Hipótese:** suponha que $x_n$ é dado pela fórmula.
3. **Passo:** calcule $x_{n+1}$ **usando a recorrência** e a hipótese, e manipule até chegar à fórmula com $n+1$ no lugar de $n$.

*Exemplo:* provar que $H_n = 2^n - 1$ se $H_1 = 1$ e $H_{n+1} = 2H_n + 1$. Base: $2^1 - 1 = 1$. Passo: $H_{n+1} = 2(2^n - 1) + 1 = 2^{n+1} - 1$. Pronto — três linhas e a nota é integral.` },
    { tipo: 'atencao', md: String.raw`**Pegadinhas frequentes:**
- **Índice inicial:** se a condição é $x_0$, a PG fica com $a^n$; se é $x_1$, fica com $a^{n-1}$. Sempre confira a fórmula no primeiro termo.
- **Caso $a = 1$:** a fórmula com $L = \frac{b}{1-a}$ não existe (divisão por zero); a recorrência é uma PA.
- **Ressonância:** em $x_{n+1} = a x_n + c\,a^n$ a tentativa $A\,a^n$ falha; use $A\,n\,a^n$ ou a substituição.
- **Recorrência não é fórmula:** "$x_n = 2x_{n-1}+1$" ainda não responde "quanto vale $x_{50}$?". O ENQ quer a forma fechada.` },
    { tipo: 'dica', md: String.raw`**Roteiro para questões de modelagem no ENQ:** (1) defina claramente a sequência ("seja $x_n$ o número de ..."); (2) calcule à mão os primeiros casos ($n = 1, 2, 3$); (3) pense no que acontece ao passar de $n$ para $n+1$ — o que o novo elemento acrescenta?; (4) escreva a recorrência e confira com os casos calculados; (5) resolva e prove por indução se for pedido.` },
  ],
  pontosChave: [
    { ideia: 'Recorrência define cada termo a partir do anterior e precisa de condição inicial para determinar a sequência', termos: ['condicao inicial', 'termo anterior', 'recorrencia', 'x_1', 'unica'] },
    { ideia: 'x(n+1) = x(n) + f(n) resolve-se por soma telescópica: x(n) = x(1) + soma de f(k)', termos: ['telescopica', 'soma', 'cancel', 'somatorio'] },
    { ideia: 'x(n+1) = g(n)x(n) resolve-se por produto telescópico', termos: ['produto', 'multiplicar', 'telescop'] },
    { ideia: 'x(n+1) = a x(n) + b com a ≠ 1: ponto fixo L = b/(1−a) e x(n) − L é PG de razão a', termos: ['ponto fixo', 'pg', 'razao a', 'b/(1-a)', 'translad'] },
    { ideia: 'Técnica geral: substituir x(n) = a(n)y(n), com a(n) solução da homogênea, recai em soma telescópica', termos: ['substituicao', 'homogenea', 'a_n y_n', 'variacao'] },
    { ideia: 'Solução geral = solução particular + solução da homogênea; caso ressonante multiplica por n', termos: ['particular', 'homogenea', 'ressonan', 'multiplica por n'] },
    { ideia: 'Torre de Hanói: H(n+1) = 2H(n) + 1, logo H(n) = 2^n − 1; retas: R(n) = 1 + n(n+1)/2', termos: ['hanoi', '2^n - 1', 'regioes', 'retas'] },
    { ideia: 'Fórmulas fechadas obtidas devem ser confirmadas/provadas por indução usando a recorrência no passo', termos: ['inducao', 'base', 'passo', 'hipotese'] },
  ],
  questoes: [
    { id: 'md-rec1-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Se $x_1 = 2$ e $x_{n+1} = x_n + 3$, então $x_{10}$ vale:`, opcoes: ['$29$', '$32$', '$30$', '$27$', '$31$'], correta: 0, solucao: String.raw`É uma PA de razão 3: $x_{10} = 2 + 9\cdot 3 = 29$.` },
    { id: 'md-rec1-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Seja $x_1 = 1$ e $x_{n+1} = 2x_n + 1$. Calcule $x_6$.`, resposta: 63, solucao: String.raw`$1, 3, 7, 15, 31, 63$. Em geral $x_n = 2^n - 1$, e $x_6 = 63$.` },
    { id: 'md-rec1-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`A sequência $x_1 = 1$, $x_{n+1} = x_n + n$ tem fórmula fechada:`, opcoes: ['$x_n = 1 + \\frac{n(n-1)}{2}$', '$x_n = \\frac{n(n+1)}{2}$', '$x_n = n^2$', '$x_n = 1 + \\frac{n(n+1)}{2}$', '$x_n = 2^{n-1}$'], correta: 0, solucao: String.raw`Soma telescópica: $x_n = 1 + \sum_{k=1}^{n-1} k = 1 + \frac{(n-1)n}{2}$. Confira: $x_1 = 1$, $x_2 = 2$, $x_3 = 4$.` },
    { id: 'md-rec1-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Seja $x_1 = 0$ e $x_{n+1} = x_n + 2n$ para $n \ge 1$. Calcule $x_{20}$.`, resposta: 380, solucao: String.raw`$x_n = \sum_{k=1}^{n-1} 2k = (n-1)n$. Logo $x_{20} = 19\cdot 20 = 380$.` },
    { id: 'md-rec1-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`A solução de $x_1 = 5$, $x_{n+1} = 3x_n - 4$ é:`, opcoes: ['$x_n = 3^n + 2$', '$x_n = 5\\cdot 3^{n-1}$', '$x_n = 3^{n-1} + 4$', '$x_n = 3^n + 4$', '$x_n = 5\\cdot 3^{n-1} - 2$'], correta: 0, solucao: String.raw`Ponto fixo: $L = 3L - 4 \Rightarrow L = 2$. Então $x_n - 2 = (5 - 2)3^{n-1} = 3^n$, isto é, $x_n = 3^n + 2$. Confira: $x_1 = 5$, $x_2 = 11 = 3\cdot 5 - 4$.` },
    { id: 'md-rec1-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Seja $x_1 = 1$ e $x_{n+1} = \dfrac{n+2}{n}\,x_n$. Calcule $x_{10}$.`, resposta: 55, solucao: String.raw`Produto telescópico: $x_n = \prod_{k=1}^{n-1}\frac{k+2}{k} = \frac{n(n+1)}{2}$. Logo $x_{10} = 55$.` },
    { id: 'md-rec1-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`O número mínimo de movimentos para resolver a Torre de Hanói com 7 discos é:`, opcoes: ['$127$', '$128$', '$63$', '$49$', '$255$'], correta: 0, solucao: String.raw`$H_n = 2^n - 1$, logo $H_7 = 127$.` },
    { id: 'md-rec1-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Em quantas regiões 10 retas dividem o plano, se não há duas paralelas nem três concorrentes num ponto?`, resposta: 56, solucao: String.raw`$R_n = 1 + \frac{n(n+1)}{2}$, logo $R_{10} = 1 + 55 = 56$.` },
    { id: 'md-rec1-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`Qual das recorrências abaixo é **linear de primeira ordem**?`, opcoes: ['$x_{n+1} = n^2 x_n + 2^n$', '$x_{n+1} = x_n^2 + 1$', '$x_{n+2} = x_{n+1} + x_n$', '$x_{n+1} = \\sqrt{x_n}$', '$x_{n+1} = x_n\\,x_{n-1}$'], correta: 0, solucao: String.raw`Linear de primeira ordem tem a forma $x_{n+1} = g(n)x_n + h(n)$: os coeficientes podem depender de $n$, mas $x_n$ aparece só elevado a 1 e só o termo anterior é usado. Só $x_{n+1} = n^2x_n + 2^n$ cumpre isso. $x_{n+2} = x_{n+1} + x_n$ é linear, mas de **segunda** ordem.` },
    { id: 'md-rec1-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Uma aplicação rende $10\%$ ao mês. Uma pessoa deposita 100 reais ao fim de cada mês, começando no mês 1. Sendo $S_n$ o saldo logo após o $n$-ésimo depósito, $S_1 = 100$ e $S_{n+1} = 1{,}1\,S_n + 100$. Calcule $S_3$ (em reais).`, resposta: 331, solucao: String.raw`$S_2 = 110 + 100 = 210$; $S_3 = 231 + 100 = 331$.` },
    { id: 'md-rec1-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: String.raw`A sequência $x_1 = 0$, $x_{n+1} = \frac{1}{2}x_n + 3$ converge para:`, opcoes: ['$6$', '$3$', '$0$', '$\\frac{3}{2}$', 'não converge'], correta: 0, solucao: String.raw`Ponto fixo: $L = \frac{L}{2} + 3 \Rightarrow L = 6$. Como $|a| = \frac12 < 1$, $x_n = 6 - 6\left(\frac12\right)^{n-1} \to 6$.` },
    { id: 'md-rec1-q12', tipo: 'num', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Seja $x_1 = 2$ e $x_{n+1} = 3x_n + 3^n$. Calcule $x_4$.`, resposta: 135, solucao: String.raw`Pela substituição $x_n = 3^{n-1}y_n$ obtém-se $x_n = (n+1)3^{n-1}$, logo $x_4 = 5\cdot 27 = 135$. Iterando: $x_2 = 9$, $x_3 = 36$, $x_4 = 108 + 27 = 135$.` },
    { id: 'md-rec1-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`A solução de $x_1 = 1$, $x_{n+1} = 2x_n + n$ é:`, opcoes: ['$x_n = 3\\cdot 2^{n-1} - n - 1$', '$x_n = 2^n - n$', '$x_n = 2^{n-1} + n - 1$', '$x_n = 3\\cdot 2^{n} - n - 1$', '$x_n = 2^{n+1} - n - 2$'], correta: 0, solucao: String.raw`Particular $p_n = -n - 1$ (tentativa $An+B$), homogênea $c\,2^n$. De $x_1 = 2c - 2 = 1$ vem $c = \frac32$, logo $x_n = 3\cdot 2^{n-1} - n - 1$. Confira: $x_2 = 3$, $x_3 = 8$. (As alternativas $2^n - n$ e $2^{n+1} - n - 2$ dão $x_1 = 1$, mas $x_2 = 2$ e $x_2 = 4$, respectivamente, em vez de 3.)` },
    { id: 'md-rec1-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $H_n$ o número mínimo de movimentos necessários para transferir uma pilha de $n$ discos na Torre de Hanói (três hastes). Prove que $H_{n+1} = 2H_n + 1$ e conclua, por indução, que $H_n = 2^n - 1$.`,
      solucao: String.raw`**Cota superior:** move-se os $n$ discos de cima para a haste auxiliar ($H_n$), o maior para o destino (1) e os $n$ discos sobre ele ($H_n$): $H_{n+1} \le 2H_n + 1$.

**Cota inferior:** para o maior disco sair da haste inicial, os outros $n$ precisam estar empilhados numa só haste diferente do destino dele, o que exige ao menos $H_n$ movimentos; depois que o maior faz seu último movimento, ainda é preciso colocar os $n$ discos sobre ele, ao menos $H_n$ movimentos. Somando o movimento do maior: $H_{n+1} \ge 2H_n + 1$.

**Fórmula:** $H_1 = 1 = 2^1 - 1$. Se $H_n = 2^n - 1$, então $H_{n+1} = 2(2^n - 1) + 1 = 2^{n+1} - 1$. Por indução, $H_n = 2^n - 1$ para todo $n \ge 1$.`,
      rubrica: ['0,25: estratégia que mostra $H_{n+1} \\le 2H_n + 1$', '0,5: argumento de minimalidade $H_{n+1} \\ge 2H_n + 1$', '0,25: base da indução', '0,25: passo indutivo'] },
    { id: 'md-rec1-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Sejam $a \ne 1$ e $b$ números reais. Prove que a sequência definida por $x_{n+1} = a x_n + b$ ($n \ge 1$) satisfaz $x_n = a^{n-1}x_1 + b\,\dfrac{a^{n-1} - 1}{a - 1}$ para todo $n \ge 1$.`,
      solucao: String.raw`Por indução. **Base** $n = 1$: $a^0x_1 + b\cdot\frac{1 - 1}{a-1} = x_1$. **Passo:** supondo a fórmula para $n$,
$$x_{n+1} = a\left(a^{n-1}x_1 + b\,\frac{a^{n-1}-1}{a-1}\right) + b = a^n x_1 + b\,\frac{a^n - a + a - 1}{a-1} = a^n x_1 + b\,\frac{a^n - 1}{a-1},$$
que é a fórmula para $n+1$. (Alternativa: com $L = \frac{b}{1-a}$, $x_{n+1} - L = a(x_n - L)$, e $x_n - L$ é PG.)`,
      rubrica: ['0,25: base correta', '0,25: uso da hipótese de indução na recorrência', '0,5: manipulação algébrica até a fórmula para n+1'] },
    { id: 'md-rec1-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Considere $n$ circunferências no plano tais que quaisquer duas se cortam em exatamente dois pontos e não há três passando por um mesmo ponto. Seja $C_n$ o número de regiões em que elas dividem o plano. (a) Mostre que $C_{n+1} = C_n + 2n$. (b) Conclua que $C_n = n^2 - n + 2$.`,
      solucao: String.raw`**(a)** A $(n+1)$-ésima circunferência corta cada uma das $n$ anteriores em 2 pontos, todos distintos: são $2n$ pontos sobre ela. Eles a dividem em $2n$ arcos. Cada arco atravessa uma região já existente e a divide em duas; logo surgem $2n$ regiões novas: $C_{n+1} = C_n + 2n$.

**(b)** $C_1 = 2$. Soma telescópica: $C_n = 2 + \sum_{k=1}^{n-1} 2k = 2 + (n-1)n = n^2 - n + 2$. (Ou por indução: $C_{n+1} = n^2 - n + 2 + 2n = (n+1)^2 - (n+1) + 2$.)`,
      rubrica: ['0,25: contar os 2n pontos de interseção', '0,25: 2n arcos ⇒ 2n novas regiões', '0,25: condição inicial C_1 = 2', '0,5: resolver a recorrência (telescópica ou indução)'] },
    { id: 'md-rec1-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Resolva a recorrência $x_1 = 1$, $x_{n+1} = 2x_n + n$, e prove por indução a fórmula obtida.`,
      solucao: String.raw`**Resolução:** tentando $p_n = An + B$: $A(n+1)+B = 2An + 2B + n$ dá $A = -1$, $B = -1$. A homogênea $d_{n+1} = 2d_n$ tem $d_n = c\,2^n$. Logo $x_n = c\,2^n - n - 1$, e $x_1 = 1$ dá $c = \frac32$: $x_n = 3\cdot 2^{n-1} - n - 1$.

**Prova:** base $3 - 1 - 1 = 1 = x_1$. Passo: $x_{n+1} = 2(3\cdot 2^{n-1} - n - 1) + n = 3\cdot 2^n - n - 2 = 3\cdot 2^{(n+1)-1} - (n+1) - 1$. $\blacksquare$`,
      rubrica: ['0,25: forma da solução particular e seus coeficientes', '0,25: solução da homogênea', '0,25: uso da condição inicial', '0,5: prova por indução (base + passo)'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Recorrência de 1ª ordem', md: String.raw`$x_{n+1} = F(n, x_n)$: cada termo depende só do anterior; com a condição inicial $x_1$ a sequência fica unicamente determinada.` },
      { nome: 'Linear', md: String.raw`$x_{n+1} = g(n)\,x_n + h(n)$; **homogênea** se $h \equiv 0$.` },
      { nome: 'Fórmula fechada', md: String.raw`Expressão de $x_n$ diretamente em função de $n$ (resolver a recorrência).` },
      { nome: 'Ponto fixo', md: String.raw`Para $x_{n+1} = ax_n + b$, $a \ne 1$: $L = \frac{b}{1-a}$, solução de $L = aL + b$ (sequência constante).` },
      { nome: 'Solução particular', md: String.raw`Qualquer sequência que satisfaz a recorrência (sem se preocupar com a condição inicial).` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Soma telescópica', md: String.raw`$x_{n+1} = x_n + f(n) \Rightarrow x_n = x_1 + \sum_{k=1}^{n-1} f(k)$.` },
      { tipo: 'Fórmula', nome: 'Produto telescópico', md: String.raw`$x_{n+1} = g(n)x_n \Rightarrow x_n = x_1\prod_{k=1}^{n-1} g(k)$.` },
      { tipo: 'Teorema', nome: 'Recorrência afim', md: String.raw`$x_{n+1} = ax_n + b$, $a\ne 1$: $x_n = L + (x_1 - L)a^{n-1} = a^{n-1}x_1 + b\frac{a^{n-1}-1}{a-1}$.` },
      { tipo: 'Propriedade', nome: 'Convergência', md: String.raw`Se $|a| < 1$, então $x_n \to L = \frac{b}{1-a}$ para qualquer $x_1$.` },
      { tipo: 'Teorema', nome: 'Técnica da substituição', md: String.raw`Se $a_{n+1} = g(n)a_n$, $a_n \ne 0$, então $x_n = a_n y_n$ transforma $x_{n+1} = g(n)x_n + h(n)$ em $y_{n+1} = y_n + \frac{h(n)}{a_{n+1}}$.` },
      { tipo: 'Proposição', nome: 'Estrutura das soluções', md: String.raw`Solução geral = solução particular + solução geral da homogênea.` },
      { tipo: 'Fórmula', nome: 'Torre de Hanói', md: String.raw`$H_{n+1} = 2H_n + 1$, $H_1 = 1$ $\Rightarrow$ $H_n = 2^n - 1$.` },
      { tipo: 'Fórmula', nome: 'Regiões do plano', md: String.raw`Retas: $R_n = R_{n-1} + n \Rightarrow R_n = 1 + \frac{n(n+1)}{2}$. Circunferências: $C_{n+1} = C_n + 2n \Rightarrow C_n = n^2 - n + 2$.` },
      { tipo: 'Fórmula', nome: 'Depósitos periódicos', md: String.raw`$S_{n+1} = (1+i)S_n + P$, $S_1 = P$ $\Rightarrow$ $S_n = P\,\frac{(1+i)^n - 1}{i}$.` },
    ],
    dicas: [
      String.raw`Calcule sempre $x_1, x_2, x_3$ à mão e confira a fórmula fechada neles.`,
      String.raw`Chute de particular para $x_{n+1} = ax_n + h(n)$: constante → $A$; polinômio de grau $d$ → grau $d$ (grau $d+1$ se $a = 1$); $c\,s^n$ → $A s^n$ ($A n s^n$ se $s = a$).`,
      String.raw`Em modelagem, pergunte: "o que o $(n+1)$-ésimo elemento acrescenta?" — isso dá a recorrência.`,
      String.raw`Fórmula descoberta + pedido de demonstração ⇒ indução, usando a recorrência no passo.`,
    ],
    erros: [
      String.raw`Trocar $a^{n-1}$ por $a^n$: depende de a condição inicial ser $x_1$ ou $x_0$.`,
      String.raw`Usar $L = \frac{b}{1-a}$ quando $a = 1$ (aí é PA).`,
      String.raw`Tentar $A\,a^n$ como particular de $x_{n+1} = ax_n + c\,a^n$ (caso ressonante: use $A\,n\,a^n$).`,
      String.raw`Aplicar a condição inicial à solução da homogênea antes de somar a particular.`,
    ],
  },
};
