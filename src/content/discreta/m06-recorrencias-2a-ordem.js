// Módulo 6 — Recorrências lineares de segunda ordem
import { mcOptions } from '../../lib/q.js';

const MOD = 'recorrencias-segunda-ordem';

// ---------- ajudantes de LaTeX ----------
function combo(parts) {
  let s = '';
  for (const { c, t } of parts) {
    if (!c) continue;
    const a = Math.abs(c);
    let body;
    if (t === '') body = String(a);
    else if (a === 1) body = t;
    else body = a + (t === 'n' || t.startsWith('x') ? '' : '\\cdot ') + t;
    if (s === '') s = (c < 0 ? '-' : '') + body;
    else s += (c < 0 ? ' - ' : ' + ') + body;
  }
  return s || '0';
}
const pw = (r, e) => (r === 1 ? '' : r < 0 ? '(' + r + ')^{' + e + '}' : r + '^{' + e + '}');
const fib = (n) => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; }; // F_0 = 0, F_1 = 1
const recTex = (p, q) => 'x_{n+2} = ' + combo([{ c: p, t: 'x_{n+1}' }, { c: q, t: 'x_n' }]);

// ---------- geradores ----------
export const geradores = {
  'md-gen-rec2-termo': {
    modulo: MOD,
    titulo: 'Calcular um termo de x(n+2) = p·x(n+1) + q·x(n)',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const p = rng.intExcept(-3, 3, [0]), q = rng.intExcept(-3, 3, [0]);
      const x0 = rng.int(-3, 4), x1 = rng.intExcept(-3, 4, [x0]);
      const k = rng.int(5, 8);
      const xs = [x0, x1];
      for (let i = 2; i <= k; i++) xs.push(p * xs[i - 1] + q * xs[i - 2]);
      return {
        tipo: 'num',
        enunciado: 'Seja $x_0 = ' + x0 + '$, $x_1 = ' + x1 + '$ e $' + recTex(p, q) + '$ para $n \\ge 0$. Calcule $x_{' + k + '}$.',
        resposta: xs[k],
        solucao: 'Cada termo usa os **dois** anteriores. Iterando:\n\n$$' + xs.map((v, i) => 'x_{' + i + '} = ' + v).join(',\\ ') + '.$$\n\nLogo $x_{' + k + '} = ' + xs[k] + '$.',
      };
    },
  },
  'md-gen-rec2-distintas': {
    modulo: MOD,
    titulo: 'Fórmula fechada: raízes reais distintas',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let r1, r2;
      do { [r1, r2] = rng.sample([-3, -2, -1, 1, 2, 3, 4, 5], 2); } while (r1 + r2 === 0);
      if (r1 > r2) [r1, r2] = [r2, r1];
      let C1, C2;
      do { C1 = rng.intExcept(-3, 3, [0]); C2 = rng.intExcept(-3, 3, [0]); } while (C1 === C2);
      const p = r1 + r2, q = -r1 * r2;
      const x0 = C1 + C2, x1 = C1 * r1 + C2 * r2;
      const f = (parts) => '$x_n = ' + combo(parts) + '$';
      const correct = f([{ c: C1, t: pw(r1, 'n') }, { c: C2, t: pw(r2, 'n') }]);
      const wrongs = [
        f([{ c: C2, t: pw(r1, 'n') }, { c: C1, t: pw(r2, 'n') }]),
        f([{ c: C1, t: pw(-r1, 'n') }, { c: C2, t: pw(-r2, 'n') }]),
        f([{ c: C1, t: pw(r1, 'n+1') }, { c: C2, t: pw(r2, 'n+1') }]),
      ];
      const { opcoes, correta } = mcOptions(rng, correct, wrongs, {
        fill: () => f([{ c: C1 + rng.intExcept(-3, 3, [0, C2 - C1]), t: pw(r1, 'n') }, { c: C2, t: pw(r2, 'n') }]),
      });
      const eq = 'r^2 ' + (p === 0 ? '' : (p > 0 ? '- ' : '+ ') + (Math.abs(p) === 1 ? '' : Math.abs(p)) + 'r ') + (q > 0 ? '- ' + q : '+ ' + -q) + ' = 0';
      return {
        tipo: 'mc',
        enunciado: 'A sequência com $x_0 = ' + x0 + '$, $x_1 = ' + x1 + '$ e $' + recTex(p, q) + '$ ($n \\ge 0$) é dada por:',
        opcoes, correta,
        solucao: 'Equação característica: $' + eq + '$, com raízes $' + r1 + '$ e $' + r2 + '$. Logo $x_n = C_1\\,' + (r1 < 0 ? '(' + r1 + ')' : r1) + '^n + C_2\\,' + (r2 < 0 ? '(' + r2 + ')' : r2) + '^n$. Das condições iniciais: $C_1 + C_2 = ' + x0 + '$ e $' + combo([{ c: r1, t: 'C_1' }, { c: r2, t: 'C_2' }]).replace(/(\d)\\cdot C/g, '$1C') + ' = ' + x1 + '$, donde $C_1 = ' + C1 + '$ e $C_2 = ' + C2 + '$. Portanto ' + correct + '.',
      };
    },
  },
  'md-gen-rec2-dupla': {
    modulo: MOD,
    titulo: 'Fórmula fechada: raiz dupla',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const r = rng.pick([2, 3, -2, -3, 4]);
      let C1, C2;
      do { C1 = rng.intExcept(-3, 3, [0]); C2 = rng.intExcept(-3, 3, [0]); } while (C1 === C2);
      const p = 2 * r, q = -r * r;
      const x0 = C1, x1 = (C1 + C2) * r;
      const f = (a, b, base) => '$x_n = (' + combo([{ c: a, t: '' }, { c: b, t: 'n' }]) + ')\\cdot ' + pw(base, 'n') + '$';
      const correct = f(C1, C2, r);
      const wrongs = [f(C2, C1, r), f(C1, C2, -r), f(C1, -C2, r), f(C1 + C2, C2, r)];
      const { opcoes, correta } = mcOptions(rng, correct, wrongs, { fill: () => f(C1, C2 + rng.intExcept(-3, 3, [0, -C2]), r) });
      return {
        tipo: 'mc',
        enunciado: 'A sequência com $x_0 = ' + x0 + '$, $x_1 = ' + x1 + '$ e $' + recTex(p, q) + '$ ($n \\ge 0$) é dada por:',
        opcoes, correta,
        solucao: 'A equação característica $r^2 ' + (p > 0 ? '- ' + p : '+ ' + -p) + 'r + ' + r * r + ' = 0$ é $(r ' + (r > 0 ? '- ' + r : '+ ' + -r) + ')^2 = 0$: raiz dupla $' + r + '$. Então $x_n = (C_1 + C_2 n)\\,' + (r < 0 ? '(' + r + ')' : r) + '^n$. De $x_0 = C_1 = ' + C1 + '$ e $x_1 = (C_1 + C_2)\\cdot ' + (r < 0 ? '(' + r + ')' : r) + ' = ' + x1 + '$ obtemos $C_2 = ' + C2 + '$. Portanto ' + correct + '.',
      };
    },
  },
  'md-gen-rec2-modelagem': {
    modulo: MOD,
    titulo: 'Modelagem com Fibonacci (ladrilhos, escadas, sequências binárias)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const tipo = rng.int(0, 2), n = rng.int(5, 15);
      if (tipo === 0) return {
        tipo: 'num',
        enunciado: 'De quantas maneiras é possível cobrir um retângulo $2 \\times ' + n + '$ com dominós $1 \\times 2$ (que podem ser colocados em pé ou deitados), sem sobreposição e sem sobras?',
        resposta: fib(n + 1),
        solucao: 'Seja $T_n$ o número de coberturas do $2\\times n$. Olhe a extremidade direita: ou há um dominó em pé (sobra um $2\\times(n-1)$) ou há dois dominós deitados empilhados (sobra um $2\\times(n-2)$). Logo $T_n = T_{n-1} + T_{n-2}$, com $T_1 = 1$, $T_2 = 2$. Assim $T_n = F_{n+1}$ (Fibonacci com $F_1 = F_2 = 1$) e $T_{' + n + '} = F_{' + (n + 1) + '} = ' + fib(n + 1) + '$.',
      };
      if (tipo === 1) return {
        tipo: 'num',
        enunciado: 'Uma escada tem $' + n + '$ degraus. Subindo um ou dois degraus de cada vez, de quantas maneiras diferentes é possível chegar ao topo?',
        resposta: fib(n + 1),
        solucao: 'Seja $E_n$ o número de maneiras. O último passo foi de 1 degrau (antes, $E_{n-1}$ maneiras) ou de 2 degraus (antes, $E_{n-2}$ maneiras): $E_n = E_{n-1} + E_{n-2}$, com $E_1 = 1$ e $E_2 = 2$. Logo $E_n = F_{n+1}$ e $E_{' + n + '} = ' + fib(n + 1) + '$.',
      };
      return {
        tipo: 'num',
        enunciado: 'Quantas sequências de comprimento $' + n + '$ formadas apenas pelos algarismos 0 e 1 **não** possuem dois algarismos 1 consecutivos?',
        resposta: fib(n + 2),
        solucao: 'Seja $b_n$ o número dessas sequências. Se a sequência termina em 0, o resto é qualquer sequência boa de comprimento $n-1$; se termina em 1, o penúltimo é obrigatoriamente 0 e o resto é boa de comprimento $n-2$. Logo $b_n = b_{n-1} + b_{n-2}$, com $b_1 = 2$ e $b_2 = 3$. Assim $b_n = F_{n+2}$ e $b_{' + n + '} = F_{' + (n + 2) + '} = ' + fib(n + 2) + '$.',
      };
    },
  },
  'md-gen-rec2-periodica': {
    modulo: MOD,
    titulo: 'Recorrência periódica x(n+2) = x(n+1) − x(n)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.intExcept(-6, 9, [0]), b = rng.intExcept(-6, 9, [0, a]);
      const N = rng.int(100, 3000);
      const ciclo = [a, b, b - a, -a, -b, a - b];
      const ans = ciclo[(N - 1) % 6];
      return {
        tipo: 'num',
        enunciado: 'Seja $x_1 = ' + a + '$, $x_2 = ' + b + '$ e $x_{n+2} = x_{n+1} - x_n$ para $n \\ge 1$. Calcule $x_{' + N + '}$.',
        resposta: ans,
        solucao: 'Calculando os primeiros termos: $' + ciclo.map((v, i) => 'x_{' + (i + 1) + '} = ' + v).join(',\\ ') + ',\\ x_7 = ' + a + ',\\ x_8 = ' + b + '$. Como dois termos consecutivos se repetem, a sequência é **periódica de período 6** (as raízes características são $\\cos\\frac{\\pi}{3} \\pm i\\,\\text{sen}\\frac{\\pi}{3}$). Como $' + N + ' = 6\\cdot ' + Math.floor((N - 1) / 6) + ' + ' + (((N - 1) % 6) + 1) + '$, temos $x_{' + N + '} = x_{' + (((N - 1) % 6) + 1) + '} = ' + ans + '$.',
      };
    },
  },
};

// ---------- banco estilo ENQ (questões inéditas) ----------
export const enq = [
  {
    id: 'md-enq-rec2-01', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`A sequência $(x_n)_{n \ge 0}$ satisfaz $x_0 = 1$, $x_1 = 6$ e $x_{n+2} = 6x_{n+1} - 9x_n$ para todo $n \ge 0$. Então $x_n$ é igual a:`,
    opcoes: [String.raw`$(n+1)\,3^n$`, String.raw`$2\cdot 3^n - 1$`, String.raw`$3^n + 3n$`, String.raw`$(1 + 2n)\,3^n$`, String.raw`$6^n$`], correta: 0,
    solucao: String.raw`$r^2 - 6r + 9 = (r-3)^2$: raiz dupla 3. Logo $x_n = (C_1 + C_2 n)3^n$. $x_0 = C_1 = 1$; $x_1 = 3(1 + C_2) = 6 \Rightarrow C_2 = 1$. Assim $x_n = (n+1)3^n$. (Conferência: $x_2 = 36 - 9 = 27 = 3\cdot 9$.)`,
  },
  {
    id: 'md-enq-rec2-02', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Uma pessoa sobe uma escada de 12 degraus, subindo a cada passo um ou dois degraus. O número de maneiras distintas de chegar ao topo é:`,
    opcoes: ['233', '144', '377', '78', '4096'], correta: 0,
    solucao: String.raw`$E_n = E_{n-1} + E_{n-2}$ (o último passo é de 1 ou de 2 degraus), com $E_1 = 1$, $E_2 = 2$. Então $E_n = F_{n+1}$: $1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233$. Logo $E_{12} = 233$.`,
  },
  {
    id: 'md-enq-rec2-03', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`A sequência $(x_n)$ é definida por $x_1 = 3$, $x_2 = 5$ e $x_{n+2} = x_{n+1} - x_n$ para $n \ge 1$. A soma $x_1 + x_2 + \cdots + x_{2026}$ vale:`,
    opcoes: ['7', '0', '10', '-3', '5'], correta: 0,
    solucao: String.raw`Os termos são $3, 5, 2, -3, -5, -2, 3, 5, \dots$: período 6 e soma de cada bloco de 6 termos igual a 0. Como $2026 = 6\cdot 337 + 4$, a soma é a dos 4 primeiros termos: $3 + 5 + 2 - 3 = 7$.`,
  },
  {
    id: 'md-enq-rec2-04', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $b_n$ o número de sequências de comprimento $n$, formadas por 0 e 1, que não possuem dois algarismos 1 consecutivos.`,
    itens: [
      { enunciado: String.raw`(a) Calcule $b_1$, $b_2$ e $b_3$, listando as sequências.`, valor: 0.25,
        solucao: String.raw`$b_1 = 2$ (0, 1); $b_2 = 3$ (00, 01, 10); $b_3 = 5$ (000, 001, 010, 100, 101).` },
      { enunciado: String.raw`(b) Mostre que $b_{n+2} = b_{n+1} + b_n$ para todo $n \ge 1$.`, valor: 0.75,
        solucao: String.raw`Divida as sequências boas de comprimento $n+2$ pelo último algarismo. Se termina em 0, retirando esse 0 obtemos uma sequência boa qualquer de comprimento $n+1$, e reciprocamente acrescentar 0 a uma boa mantém-na boa: são $b_{n+1}$. Se termina em 1, o penúltimo tem de ser 0 (senão haveria 11); retirando "01" sobra uma sequência boa qualquer de comprimento $n$, e acrescentar "01" a uma boa mantém-na boa: são $b_n$. As duas classes são disjuntas, logo $b_{n+2} = b_{n+1} + b_n$.` },
      { enunciado: String.raw`(c) Calcule $b_{10}$.`, valor: 0.25,
        solucao: String.raw`$2, 3, 5, 8, 13, 21, 34, 55, 89, 144$: $b_{10} = 144$.` },
    ],
    rubrica: ['0,25: valores corretos de b_1, b_2, b_3', '0,25: separar pelo último algarismo', '0,25: caso final 0 ↔ b_{n+1} (bijeção)', '0,25: caso final 1 ⇒ penúltimo 0 ↔ b_n', '0,25: b_10 = 144'],
    solucao: String.raw`Modelagem típica de Fibonacci: $b_n = F_{n+2}$.`,
  },
  {
    id: 'md-enq-rec2-05', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Considere a recorrência $x_{n+2} = 5x_{n+1} - 6x_n + 2^n$, $n \ge 0$, com $x_0 = x_1 = 0$.`,
    itens: [
      { enunciado: String.raw`(a) Determine a solução geral da recorrência homogênea associada.`, valor: 0.25,
        solucao: String.raw`$r^2 - 5r + 6 = 0$ tem raízes 2 e 3: $h_n = C_1 2^n + C_2 3^n$.` },
      { enunciado: String.raw`(b) Mostre que existe uma solução particular da forma $p_n = A\,n\,2^n$ e determine $A$.`, valor: 0.5,
        solucao: String.raw`Como $2^n$ resolve a homogênea, tentamos $An2^n$. Substituindo e dividindo por $2^n$: $4A(n+2) = 10A(n+1) - 6An + 1$, ou seja, $4An + 8A = 4An + 10A + 1$, donde $A = -\frac12$. Logo $p_n = -n\,2^{n-1}$.` },
      { enunciado: String.raw`(c) Encontre $x_n$.`, valor: 0.5,
        solucao: String.raw`$x_n = C_1 2^n + C_2 3^n - n2^{n-1}$. $x_0 = C_1 + C_2 = 0$; $x_1 = 2C_1 + 3C_2 - 1 = 0$. Daí $C_2 = 1$, $C_1 = -1$: $x_n = 3^n - 2^n - n\,2^{n-1}$. Conferência: $x_2 = 1$ e $9 - 4 - 4 = 1$; $x_3 = 7$ e $27 - 8 - 12 = 7$.` },
    ],
    rubrica: ['0,25: solução da homogênea', '0,25: justificar a forma A n 2^n (ressonância)', '0,25: A = −1/2', '0,25: montar o sistema com as condições iniciais', '0,25: x_n = 3^n − 2^n − n 2^{n−1}'],
    solucao: String.raw`Solução geral = homogênea + particular; caso ressonante, multiplica-se a tentativa por $n$.`,
  },
];

// ---------- módulo ----------
export default {
  id: MOD,
  titulo: 'Recorrências lineares de segunda ordem',
  nivel: 4,
  duracao: 55,
  resumo: 'Quando cada termo depende dos dois anteriores: equação característica (raízes distintas, dupla e complexas), Fibonacci e Binet, recorrências não homogêneas e modelagem de contagens.',
  objetivos: [
    'Reconhecer recorrências lineares de segunda ordem e a necessidade de duas condições iniciais',
    'Resolver recorrências homogêneas pela equação característica nos três casos',
    'Deduzir a fórmula de Binet e provar identidades de Fibonacci',
    'Encontrar soluções particulares de recorrências não homogêneas, inclusive no caso ressonante',
    'Modelar contagens (ladrilhamentos, escadas, palavras binárias) por recorrências',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Quando um termo só não basta', md: String.raw`Você está no pé de uma escada e pode subir **um ou dois degraus** por passo. De quantas maneiras chega ao 5º degrau?

Pense no **último passo**. Ou você estava no 4º degrau e deu um passo simples, ou estava no 3º e deu um passo duplo. Então
$$(\text{maneiras de chegar ao degrau 5}) = (\text{maneiras de chegar ao degrau 4}) + (\text{maneiras de chegar ao degrau 3}).$$
Cada termo depende dos **dois** anteriores! Começando com 1 maneira para o 1º degrau e 2 para o 2º: $1, 2, 3, 5, 8$. São 8 maneiras.

Esses números são os famosos **números de Fibonacci**. Neste módulo aprendemos a resolver recorrências desse tipo — e a descobrir fórmulas surpreendentes, como uma expressão com $\sqrt{5}$ que sempre dá número inteiro.` },
    { tipo: 'definicao', titulo: 'Recorrência linear de segunda ordem', md: String.raw`Uma **recorrência linear de segunda ordem com coeficientes constantes** é da forma
$$x_{n+2} = p\,x_{n+1} + q\,x_n + f(n),$$
com $p, q$ constantes e $q \neq 0$. Se $f(n) = 0$ para todo $n$, ela é **homogênea**.

Como cada termo usa os **dois** anteriores, são necessárias **duas condições iniciais** (por exemplo $x_0$ e $x_1$) para determinar a sequência. Com elas, a sequência fica unicamente determinada (por indução forte).

A sequência de **Fibonacci** é $F_1 = F_2 = 1$ e $F_{n+2} = F_{n+1} + F_n$: $1, 1, 2, 3, 5, 8, 13, 21, \dots$ É comum também usar $F_0 = 0$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — calculando termos', md: String.raw`Calcule os cinco primeiros termos de $x_{n+2} = 5x_{n+1} - 6x_n$ com $x_0 = 1$ e $x_1 = 4$. Arrisque um palpite para a fórmula.`, solucao: String.raw`$x_2 = 5\cdot 4 - 6\cdot 1 = 14$, $x_3 = 5\cdot 14 - 6\cdot 4 = 46$, $x_4 = 5\cdot 46 - 6\cdot 14 = 146$.

Os números $1, 4, 14, 46, 146$ não formam PA nem PG. Mas compare com potências: $2\cdot 3^n$ dá $2, 6, 18, 54, 162$ e $2^n$ dá $1, 2, 4, 8, 16$. A diferença $2\cdot 3^n - 2^n$ dá exatamente $1, 4, 14, 46, 146$! A seguir veremos que isso não é coincidência: as soluções são combinações de potências.` },
    { tipo: 'quiz', pergunta: String.raw`Quantas condições iniciais são necessárias para determinar uma sequência que satisfaz $x_{n+2} = 3x_{n+1} + x_n$?`, opcoes: ['Nenhuma', 'Uma', 'Duas', 'Três'], correta: 2, explicacao: String.raw`Cada termo depende dos dois anteriores, então precisamos conhecer dois termos consecutivos (por exemplo $x_0$ e $x_1$) para começar.` },
    { tipo: 'texto', titulo: 'A grande ideia: procurar soluções do tipo $r^n$', md: String.raw`Nas recorrências de primeira ordem $x_{n+1} = a\,x_n$, a solução é uma PG: $x_n = C a^n$. Então é natural **tentar** uma PG também aqui: $x_n = r^n$, com $r \neq 0$. Substituindo em $x_{n+2} = p x_{n+1} + q x_n$:
$$r^{n+2} = p\,r^{n+1} + q\,r^n \iff r^n\,(r^2 - p\,r - q) = 0 \iff r^2 = p\,r + q.$$
Ou seja: **$r^n$ é solução exatamente quando $r$ é raiz da equação**
$$r^2 - p\,r - q = 0,$$
chamada **equação característica**. Um problema sobre sequências virou uma equação do 2º grau!

Além disso, a recorrência é **linear**: se $a_n$ e $b_n$ são soluções, então $C_1 a_n + C_2 b_n$ também é (basta substituir e agrupar). Com duas raízes, temos duas PGs, e combinamos as duas.` },
    { tipo: 'teorema', titulo: 'Raízes reais distintas', md: String.raw`Se a equação característica $r^2 - pr - q = 0$ ($q \ne 0$) tem raízes **distintas** $r_1 \neq r_2$, então **todas** as soluções de $x_{n+2} = p x_{n+1} + q x_n$ são da forma
$$x_n = C_1\,r_1^{\,n} + C_2\,r_2^{\,n},$$
com $C_1, C_2$ constantes, determinadas pelas condições iniciais.`, prova: String.raw`**(1) Essas sequências são soluções.** Já vimos que $r_1^n$ e $r_2^n$ são soluções. Pela linearidade,
$$C_1r_1^{n+2} + C_2 r_2^{n+2} = C_1(p\,r_1^{n+1} + q\,r_1^n) + C_2(p\,r_2^{n+1} + q\,r_2^n) = p(C_1r_1^{n+1} + C_2r_2^{n+1}) + q(C_1r_1^n + C_2r_2^n).$$

**(2) Toda solução é dessa forma.** Seja $(x_n)$ uma solução qualquer. Queremos $C_1, C_2$ com
$$C_1 + C_2 = x_0,\qquad C_1 r_1 + C_2 r_2 = x_1.$$
O determinante desse sistema é $r_2 - r_1 \neq 0$, então ele tem solução única. Com esses $C_1, C_2$, a sequência $y_n = C_1r_1^n + C_2r_2^n$ coincide com $x_n$ em $n = 0$ e $n = 1$, e ambas satisfazem a mesma recorrência. Por indução forte, $y_n = x_n$ para todo $n$: se elas coincidem em $n$ e $n+1$, então $x_{n+2} = px_{n+1} + qx_n = py_{n+1} + qy_n = y_{n+2}$. $\blacksquare$

*Comentário:* o papel de $q \neq 0$ é garantir que 0 não é raiz (as PGs $r^n$ fazem sentido) e que a recorrência é de fato de segunda ordem.` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — o palpite confirmado', md: String.raw`Resolva $x_{n+2} = 5x_{n+1} - 6x_n$, $x_0 = 1$, $x_1 = 4$.`, solucao: String.raw`**Equação característica:** $r^2 - 5r + 6 = 0$, raízes $r_1 = 2$ e $r_2 = 3$.

**Solução geral:** $x_n = C_1 2^n + C_2 3^n$.

**Condições iniciais:** $n = 0$: $C_1 + C_2 = 1$. $n = 1$: $2C_1 + 3C_2 = 4$. Subtraindo o dobro da primeira da segunda: $C_2 = 2$, e então $C_1 = -1$.

**Resposta:** $x_n = 2\cdot 3^n - 2^n$, exatamente o palpite do Exemplo 1. Conferência: $x_2 = 18 - 4 = 14$ (confere).` },
    { tipo: 'widget', widget: 'Recorrencia2Ordem', props: { p: 5, q: -6, x0: 1, x1: 4 } },
    { tipo: 'teorema', titulo: 'Fórmula de Binet', md: String.raw`Os números de Fibonacci ($F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$) satisfazem
$$F_n = \frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^n - \left(\frac{1-\sqrt5}{2}\right)^n\right] = \frac{\varphi^n - \psi^n}{\sqrt5},$$
onde $\varphi = \frac{1+\sqrt5}{2} \approx 1{,}618$ (a **razão áurea**) e $\psi = \frac{1-\sqrt5}{2} \approx -0{,}618$.`, prova: String.raw`A equação característica é $r^2 - r - 1 = 0$, com raízes distintas $\varphi$ e $\psi$. Pelo teorema anterior, $F_n = C_1\varphi^n + C_2\psi^n$.

- $n = 0$: $C_1 + C_2 = 0$, logo $C_2 = -C_1$.
- $n = 1$: $C_1\varphi + C_2\psi = C_1(\varphi - \psi) = 1$. Como $\varphi - \psi = \sqrt5$, vem $C_1 = \frac{1}{\sqrt5}$.

Portanto $F_n = \frac{\varphi^n - \psi^n}{\sqrt5}$. $\blacksquare$

*Curiosidade:* como $|\psi| < 1$, o termo $\frac{\psi^n}{\sqrt5}$ tem módulo menor que $\frac12$; por isso $F_n$ é o **inteiro mais próximo** de $\frac{\varphi^n}{\sqrt5}$. E $\frac{F_{n+1}}{F_n} \to \varphi$.` },
    { tipo: 'widget', widget: 'FibonacciRetangulos', props: {} },
    { tipo: 'teorema', titulo: 'Identidades de Fibonacci (com $F_1 = F_2 = 1$)', md: String.raw`Para todo $n \ge 1$:
1. **Soma:** $F_1 + F_2 + \cdots + F_n = F_{n+2} - 1$.
2. **Soma dos quadrados:** $F_1^2 + F_2^2 + \cdots + F_n^2 = F_n\,F_{n+1}$.
3. **Cassini** ($n \ge 2$): $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$.
4. Dois termos consecutivos são **primos entre si**: $\text{mdc}(F_n, F_{n+1}) = 1$.`, prova: String.raw`**(1)** Indução. $n = 1$: $F_1 = 1 = F_3 - 1 = 2 - 1$. Se vale para $n$: $\sum_{k=1}^{n+1}F_k = F_{n+2} - 1 + F_{n+1} = F_{n+3} - 1$. (Ou por telescópica: $F_k = F_{k+2} - F_{k+1}$.)

**(2)** Indução. $n = 1$: $1 = F_1F_2$. Passo: $F_nF_{n+1} + F_{n+1}^2 = F_{n+1}(F_n + F_{n+1}) = F_{n+1}F_{n+2}$. (O retângulo do widget acima é exatamente essa identidade: quadrados de lados $F_1, \dots, F_n$ formam um retângulo $F_n \times F_{n+1}$.)

**(3)** Indução. $n = 2$: $F_3F_1 - F_2^2 = 2 - 1 = 1 = (-1)^2$. Passo: supondo $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$,
$$F_{n+2}F_n - F_{n+1}^2 = (F_{n+1} + F_n)F_n - F_{n+1}^2 = F_n^2 + F_{n+1}(F_n - F_{n+1}) = F_n^2 - F_{n+1}F_{n-1} = -(-1)^n = (-1)^{n+1}.$$

**(4)** Se $d$ divide $F_n$ e $F_{n+1}$, divide $F_{n+1} - F_n = F_{n-1}$; descendo, $d$ divide $F_1 = 1$. $\blacksquare$` },
    { tipo: 'quiz', pergunta: String.raw`Qual é a fórmula fechada de $x_{n+2} = x_{n+1} + 2x_n$ com $x_0 = 2$, $x_1 = 1$?`, opcoes: ['$x_n = 2^n + (-1)^n$', '$x_n = 2^{n+1}$', '$x_n = 2\\cdot 2^n - (-1)^n$', '$x_n = 2^n + 1$'], correta: 0, explicacao: String.raw`$r^2 - r - 2 = 0$ tem raízes 2 e $-1$. Então $x_n = C_12^n + C_2(-1)^n$, com $C_1 + C_2 = 2$ e $2C_1 - C_2 = 1$, logo $C_1 = C_2 = 1$.` },
    { tipo: 'teorema', titulo: 'Raiz dupla', md: String.raw`Se a equação característica tem uma **raiz dupla** $r \ne 0$ (isto é, $r^2 - pr - q = (x - r)^2$, ou seja, $p = 2r$ e $q = -r^2$), então todas as soluções são
$$x_n = (C_1 + C_2\,n)\,r^n.$$`, prova: String.raw`Com uma raiz só, $r^n$ dá apenas uma família; precisamos de uma segunda solução "independente". Vamos mostrar que $n\,r^n$ serve. Substituindo em $x_{n+2} = 2r\,x_{n+1} - r^2x_n$:
$$2r\,(n+1)r^{n+1} - r^2\,n\,r^n = r^{n+2}\,(2n + 2 - n) = (n+2)\,r^{n+2}. \checkmark$$
Por linearidade, $(C_1 + C_2n)r^n$ é solução. Dados $x_0, x_1$: $C_1 = x_0$ e $(C_1 + C_2)r = x_1$, que tem solução única pois $r \neq 0$. Pelo mesmo argumento de indução forte do caso anterior, toda solução é dessa forma. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — raiz dupla', md: String.raw`Resolva $x_{n+2} = 4x_{n+1} - 4x_n$, $x_0 = 1$, $x_1 = 4$, e calcule $x_{10}$.`, solucao: String.raw`$r^2 - 4r + 4 = (r-2)^2$: raiz dupla 2. Então $x_n = (C_1 + C_2n)2^n$.

$x_0 = C_1 = 1$; $x_1 = (1 + C_2)\cdot 2 = 4 \Rightarrow C_2 = 1$. Logo $x_n = (n+1)\,2^n$.

Conferência: $x_2 = 16 - 4 = 12 = 3\cdot 4$ (confere). E $x_{10} = 11\cdot 1024 = 11264$.` },
    { tipo: 'teorema', titulo: 'Raízes complexas', md: String.raw`Se as raízes da equação característica são complexas, $r = \rho(\cos\theta \pm i\,\text{sen}\,\theta)$ com $\rho > 0$ e $\text{sen}\,\theta \ne 0$, então as soluções **reais** são
$$x_n = \rho^n\left(C_1\cos(n\theta) + C_2\,\text{sen}(n\theta)\right).$$
Em particular, se $\rho = 1$ e $\theta = \frac{2\pi}{m}$, a sequência é **periódica** de período $m$.`, prova: String.raw`O teorema das raízes distintas vale também com números complexos: $x_n = A\,r_1^n + B\,r_2^n$. Pela fórmula de De Moivre, $r_{1,2}^n = \rho^n(\cos n\theta \pm i\,\text{sen}\, n\theta)$. Logo
$$x_n = \rho^n\left[(A + B)\cos n\theta + i(A - B)\,\text{sen}\,n\theta\right].$$
Chamando $C_1 = A + B$ e $C_2 = i(A - B)$, e escolhendo $A, B$ conjugados (o que acontece quando $x_0, x_1$ são reais), $C_1, C_2$ são reais. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — uma sequência que gira', md: String.raw`Resolva $x_{n+2} = x_{n+1} - x_n$ com $x_0 = 0$, $x_1 = 1$. Quanto vale $x_{100}$?`, solucao: String.raw`$r^2 - r + 1 = 0$ tem raízes $\frac{1 \pm i\sqrt3}{2} = \cos\frac{\pi}{3} \pm i\,\text{sen}\frac{\pi}{3}$ ($\rho = 1$, $\theta = \frac{\pi}{3}$). Então $x_n = C_1\cos\frac{n\pi}{3} + C_2\,\text{sen}\frac{n\pi}{3}$.

$x_0 = C_1 = 0$; $x_1 = C_2\frac{\sqrt3}{2} = 1 \Rightarrow C_2 = \frac{2}{\sqrt3}$. Assim $x_n = \frac{2}{\sqrt3}\,\text{sen}\frac{n\pi}{3}$.

Na prática, é mais rápido listar: $0, 1, 1, 0, -1, -1, 0, 1, \dots$ — período 6. Como $100 = 6\cdot 16 + 4$, $x_{100} = x_4 = -1$.` },
    { tipo: 'atencao', md: String.raw`**Periodicidade no ENQ:** se aparecer $x_{n+2} = x_{n+1} - x_n$ (período 6), $x_{n+2} = -x_n$ (período 4) ou $x_{n+2} = -x_{n+1} - x_n$ (período 3), **liste os termos** até que dois consecutivos se repitam. A partir daí tudo se repete. Cuidado com a contagem do índice: se a sequência começa em $x_1$, então $x_N = x_k$ com $k \equiv N \pmod 6$, $1 \le k \le 6$; se começa em $x_0$, use $0 \le k \le 5$.` },
    { tipo: 'teorema', titulo: 'Recorrências não homogêneas', md: String.raw`Considere $x_{n+2} = p\,x_{n+1} + q\,x_n + f(n)$. Se $a_n$ é **uma** solução particular, então toda solução é
$$x_n = a_n + h_n,$$
onde $h_n$ percorre as soluções da homogênea $h_{n+2} = p h_{n+1} + q h_n$.`, prova: String.raw`Se $x_n$ e $a_n$ são soluções da não homogênea, subtraindo as duas igualdades o $f(n)$ se cancela: $(x_{n+2} - a_{n+2}) = p(x_{n+1} - a_{n+1}) + q(x_n - a_n)$. Logo $h_n = x_n - a_n$ resolve a homogênea. Reciprocamente, $a_n + h_n$ é solução da não homogênea (some as igualdades). $\blacksquare$

*Importante:* as constantes $C_1, C_2$ são determinadas **depois** de somar a particular, usando as condições iniciais na solução completa.` },
    { tipo: 'dica', md: String.raw`**Tabela de chutes para a solução particular** de $x_{n+2} - p x_{n+1} - q x_n = f(n)$:

| $f(n)$ | tente | se... |
|---|---|---|
| constante $c$ | $A$ | 1 não é raiz característica |
| polinômio de grau $d$ | polinômio de grau $d$ | 1 não é raiz |
| $c\cdot s^n$ | $A\,s^n$ | $s$ não é raiz |

**Regra da ressonância:** se o chute já resolve a homogênea (1 ou $s$ é raiz característica), multiplique por $n$; se for raiz dupla, multiplique por $n^2$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — particular constante e polinomial', md: String.raw`(a) Ache uma solução particular de $x_{n+2} = 5x_{n+1} - 6x_n + 4$. (b) Resolva $x_{n+2} = 2x_{n+1} + 3x_n + 4n$ com $x_0 = 0$, $x_1 = 1$.`, solucao: String.raw`**(a)** Tente $a_n = A$: $A = 5A - 6A + 4 \Rightarrow 2A = 4 \Rightarrow A = 2$. A sequência constante 2 é solução.

**(b)** Homogênea: $r^2 - 2r - 3 = 0$, raízes $3$ e $-1$. Particular: tente $An + B$ (1 não é raiz):
$$A(n+2) + B = 2[A(n+1) + B] + 3(An + B) + 4n.$$
Coeficiente de $n$: $A = 2A + 3A + 4 \Rightarrow A = -1$. Termo constante: $2A + B = 2A + 2B + 3B \Rightarrow B = 0$. Logo $a_n = -n$.

Geral: $x_n = C_1 3^n + C_2(-1)^n - n$. Com $x_0 = 0$: $C_1 + C_2 = 0$. Com $x_1 = 1$: $3C_1 - C_2 - 1 = 1$. Daí $C_1 = \frac12$, $C_2 = -\frac12$:
$$x_n = \frac{3^n - (-1)^n}{2} - n.$$
Conferência: $x_2 = 2\cdot 1 + 0 + 0 = 2$ e $\frac{9 - 1}{2} - 2 = 2$ (confere); $x_3 = 4 + 3 + 4 = 11$ e $\frac{27+1}{2} - 3 = 11$ (confere).` },
    { tipo: 'exemplo', titulo: 'Exemplo 6 — o caso ressonante', md: String.raw`Ache uma solução particular de $x_{n+2} = 5x_{n+1} - 6x_n + 2^n$.`, solucao: String.raw`As raízes características são 2 e 3. Como $2^n$ **já é** solução da homogênea, a tentativa $A\,2^n$ daria $0 = 2^n$ — impossível. Multiplicamos por $n$: $a_n = A\,n\,2^n$.

Substituindo e dividindo por $2^n$:
$$4A(n+2) = 10A(n+1) - 6An + 1 \iff 4An + 8A = 4An + 10A + 1 \iff A = -\tfrac12.$$
Logo $a_n = -n\,2^{n-1}$. Note como os termos em $n$ se cancelaram sozinhos: isso é a assinatura da ressonância.` },
    { tipo: 'quiz', pergunta: String.raw`Qual a forma da solução particular de $x_{n+2} - 4x_{n+1} + 4x_n = 2^n$?`, opcoes: ['$A\\cdot 2^n$', '$A\\,n\\,2^n$', '$A\\,n^2\\,2^n$', '$An + B$'], correta: 2, explicacao: String.raw`$r^2 - 4r + 4 = (r-2)^2$: 2 é raiz **dupla**. Tanto $2^n$ quanto $n2^n$ resolvem a homogênea, então multiplicamos por $n^2$: $A\,n^2\,2^n$ (resulta $A = \frac18$).` },
    { tipo: 'figura', svg: '<svg viewBox="0 0 440 200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="2"><rect x="20" y="40" width="150" height="80" fill="none" stroke-dasharray="6 4"/><rect x="170" y="40" width="40" height="80" fill="var(--accent)" fill-opacity="0.35"/><rect x="240" y="40" width="110" height="80" fill="none" stroke-dasharray="6 4"/><rect x="350" y="40" width="80" height="40" fill="var(--accent-2)" fill-opacity="0.35"/><rect x="350" y="80" width="80" height="40" fill="var(--accent-2)" fill-opacity="0.35"/></g><g fill="currentColor" font-size="14" text-anchor="middle"><text x="95" y="85">2 × (n−1)</text><text x="295" y="85">2 × (n−2)</text><text x="115" y="150">fim com dominó em pé</text><text x="115" y="170">T(n−1) maneiras</text><text x="335" y="150">fim com dois deitados</text><text x="335" y="170">T(n−2) maneiras</text></g><text x="220" y="25" fill="var(--ink-2)" font-size="13" text-anchor="middle">T(n) = T(n−1) + T(n−2)</text></svg>', legenda: 'Cobrindo um retângulo 2 × n com dominós: olhando a ponta direita, ou há um dominó em pé (sobra 2 × (n−1)) ou dois dominós deitados empilhados (sobra 2 × (n−2)). Os dois casos não se misturam e esgotam as possibilidades.' },
    { tipo: 'exemplo', titulo: 'Exemplo 7 — três modelagens, a mesma recorrência', md: String.raw`(a) De quantas maneiras se cobre um retângulo $2\times 10$ com dominós $1\times 2$? (b) Quantas sequências binárias de comprimento 8 não têm dois 1 consecutivos?`, solucao: String.raw`**(a)** Pela figura, $T_n = T_{n-1} + T_{n-2}$, com $T_1 = 1$ (um dominó em pé) e $T_2 = 2$ (dois em pé ou dois deitados). Assim $T_n = F_{n+1}$: $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$. Resposta: $T_{10} = 89$.

**(b)** Seja $b_n$ o número. Se termina em 0, o resto é uma sequência boa de comprimento $n-1$; se termina em 1, o penúltimo é 0 e o resto é boa de comprimento $n-2$. Logo $b_n = b_{n-1} + b_{n-2}$, com $b_1 = 2$, $b_2 = 3$: $2, 3, 5, 8, 13, 21, 34, 55$. Resposta: $b_8 = 55 = F_{10}$.

**Moral:** o mesmo raciocínio — "olhe para o final e separe em casos" — gera recorrências de segunda ordem em contextos bem diferentes.` },
    { tipo: 'exemplo', titulo: 'Exemplo 8 — ladrilhos com quadrados', md: String.raw`De quantas maneiras se cobre um retângulo $2\times n$ usando dominós $1\times 2$ e quadrados $2\times 2$? Dê a fórmula fechada.`, solucao: String.raw`Olhando a ponta direita: um dominó em pé (sobra $2\times(n-1)$), **ou** dois dominós deitados (sobra $2\times(n-2)$), **ou** um quadrado $2\times 2$ (sobra $2\times(n-2)$). Logo
$$T_n = T_{n-1} + 2\,T_{n-2},\qquad T_1 = 1,\ T_2 = 3.$$
Equação característica: $r^2 - r - 2 = 0$, raízes $2$ e $-1$. Então $T_n = C_12^n + C_2(-1)^n$. De $2C_1 - C_2 = 1$ e $4C_1 + C_2 = 3$: $C_1 = \frac23$, $C_2 = \frac13$. Portanto
$$T_n = \frac{2^{n+1} + (-1)^n}{3}.$$
Conferência: $T_3 = T_2 + 2T_1 = 5$ e $\frac{16 - 1}{3} = 5$ (confere); $T_6 = \frac{128 + 1}{3} = 43$.` },
    { tipo: 'dica', md: String.raw`**Roteiro ENQ para recorrências de 2ª ordem:**
1. Escreva a equação característica $r^2 - pr - q = 0$ (cuidado com os sinais!).
2. Classifique as raízes: distintas → $C_1r_1^n + C_2r_2^n$; dupla → $(C_1 + C_2n)r^n$; complexas → $\rho^n(C_1\cos n\theta + C_2\,\text{sen}\,n\theta)$ ou periodicidade.
3. Se não homogênea, some uma particular (com a regra da ressonância).
4. Só **então** use as duas condições iniciais para achar $C_1$ e $C_2$.
5. Confira com $x_2$ calculado diretamente pela recorrência.` },
  ],
  pontosChave: [
    { ideia: 'Recorrência linear de 2ª ordem: cada termo depende dos dois anteriores e são necessárias duas condições iniciais', termos: ['dois anteriores', 'duas condicoes', 'segunda ordem', 'x_0', 'x_1'] },
    { ideia: 'Tentar x(n) = r^n leva à equação característica r² − pr − q = 0', termos: ['equacao caracteristica', 'r^2', 'r^n', 'raizes'] },
    { ideia: 'Raízes distintas: x(n) = C1·r1^n + C2·r2^n; raiz dupla: (C1 + C2·n)r^n', termos: ['distintas', 'raiz dupla', 'c1', 'c2', 'n r^n'] },
    { ideia: 'Raízes complexas dão senos e cossenos; com módulo 1 a sequência pode ser periódica', termos: ['complexas', 'periodica', 'periodo', 'seno', 'cosseno'] },
    { ideia: 'Fórmula de Binet: F(n) = (φ^n − ψ^n)/√5, com φ a razão áurea', termos: ['binet', 'razao aurea', 'phi', 'raiz de 5', 'fibonacci'] },
    { ideia: 'Não homogênea: solução geral = particular + homogênea; se o chute resolve a homogênea, multiplicar por n', termos: ['particular', 'homogenea', 'ressonan', 'multiplicar por n'] },
    { ideia: 'Modelagem: ladrilhamentos 2×n, escadas de 1 ou 2 degraus e sequências binárias sem 11 seguem Fibonacci (separar pelo final)', termos: ['ladrilh', 'domino', 'escada', 'binaria', 'ultimo'] },
  ],
  questoes: [
    { id: 'md-rec2-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`A equação característica de $x_{n+2} = 3x_{n+1} - 2x_n$ é:`, opcoes: ['$r^2 - 3r + 2 = 0$', '$r^2 + 3r - 2 = 0$', '$r^2 - 3r - 2 = 0$', '$r^2 + 3r + 2 = 0$', '$3r - 2 = 0$'], correta: 0, solucao: String.raw`Substituindo $x_n = r^n$: $r^2 = 3r - 2$, isto é, $r^2 - 3r + 2 = 0$ (raízes 1 e 2).` },
    { id: 'md-rec2-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Com $F_1 = F_2 = 1$ e $F_{n+2} = F_{n+1} + F_n$, calcule $F_{12}$.`, resposta: 144, solucao: String.raw`$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144$. Logo $F_{12} = 144$.` },
    { id: 'md-rec2-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`A solução de $x_{n+2} = 5x_{n+1} - 6x_n$ com $x_0 = 2$ e $x_1 = 5$ é:`, opcoes: ['$x_n = 2^n + 3^n$', '$x_n = 2\\cdot 3^n - 2^n$', '$x_n = 2\\cdot 2^n + 3^n$', '$x_n = 3^n - 2^n + 2$', '$x_n = 5^n - 3$'], correta: 0, solucao: String.raw`Raízes 2 e 3: $x_n = C_12^n + C_23^n$, com $C_1 + C_2 = 2$ e $2C_1 + 3C_2 = 5$, donde $C_1 = C_2 = 1$.` },
    { id: 'md-rec2-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Seja $x_0 = 1$, $x_1 = 4$ e $x_{n+2} = 4x_{n+1} - 4x_n$. Calcule $x_{10}$.`, resposta: 11264, solucao: String.raw`Raiz dupla 2: $x_n = (C_1 + C_2n)2^n$, com $C_1 = 1$, $C_2 = 1$. Logo $x_n = (n+1)2^n$ e $x_{10} = 11\cdot 1024 = 11264$.` },
    { id: 'md-rec2-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Se $x_0 = 1$, $x_1 = 2$ e $x_{n+2} = x_{n+1} - x_n$ para $n \ge 0$, então $x_{2026}$ vale:`, opcoes: ['$-2$', '$2$', '$1$', '$-1$', '$0$'], correta: 0, solucao: String.raw`Termos: $x_0 = 1, x_1 = 2, x_2 = 1, x_3 = -1, x_4 = -2, x_5 = -1, x_6 = 1, x_7 = 2, \dots$ — período 6. Como $2026 = 6\cdot 337 + 4$, $x_{2026} = x_4 = -2$.` },
    { id: 'md-rec2-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`De quantas maneiras é possível cobrir um retângulo $2\times 10$ com dominós $1\times 2$?`, resposta: 89, solucao: String.raw`$T_n = T_{n-1} + T_{n-2}$, $T_1 = 1$, $T_2 = 2$, logo $T_n = F_{n+1}$ e $T_{10} = F_{11} = 89$.` },
    { id: 'md-rec2-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Quantas sequências de 8 algarismos, cada um 0 ou 1, não têm dois algarismos 1 consecutivos?`, resposta: 55, solucao: String.raw`$b_n = b_{n-1} + b_{n-2}$, $b_1 = 2$, $b_2 = 3$: $2, 3, 5, 8, 13, 21, 34, 55$. Logo $b_8 = 55$.` },
    { id: 'md-rec2-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Uma solução particular constante de $x_{n+2} = 5x_{n+1} - 6x_n + 4$ é:`, opcoes: ['$2$', '$4$', '$-2$', '$1$', '$\\frac{4}{3}$'], correta: 0, solucao: String.raw`$A = 5A - 6A + 4 \Rightarrow 2A = 4 \Rightarrow A = 2$.` },
    { id: 'md-rec2-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 3, enunciado: String.raw`Para a recorrência $x_{n+2} - 5x_{n+1} + 6x_n = 3^n$, a forma adequada de solução particular é:`, opcoes: ['$A\\,n\\,3^n$', '$A\\cdot 3^n$', '$A\\,n^2\\,3^n$', '$An + B$', '$A\\cdot 2^n + B\\cdot 3^n$'], correta: 0, solucao: String.raw`As raízes características são 2 e 3; como 3 é raiz **simples**, $A\cdot 3^n$ resolve a homogênea e não serve. Multiplicamos por $n$: $A\,n\,3^n$. (Substituindo e dividindo por $3^n$: $9A(n+2) - 15A(n+1) + 6An = 1$, isto é, $3A = 1$ e $A = \frac13$.)` },
    { id: 'md-rec2-q10', tipo: 'num', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`De quantas maneiras se cobre um retângulo $2\times 6$ usando dominós $1\times 2$ e quadrados $2\times 2$?`, resposta: 43, solucao: String.raw`$T_n = T_{n-1} + 2T_{n-2}$, $T_1 = 1$, $T_2 = 3$: $1, 3, 5, 11, 21, 43$. (Fórmula: $T_n = \frac{2^{n+1} + (-1)^n}{3}$, $T_6 = \frac{129}{3} = 43$.)` },
    { id: 'md-rec2-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`Sendo $F_n$ os números de Fibonacci, o limite de $\dfrac{F_{n+1}}{F_n}$ quando $n \to \infty$ é:`, opcoes: ['$\\frac{1+\\sqrt5}{2}$', '$\\frac{1-\\sqrt5}{2}$', '$\\sqrt5$', '$2$', '$\\frac{\\sqrt5}{2}$'], correta: 0, solucao: String.raw`Pela fórmula de Binet, $\frac{F_{n+1}}{F_n} = \frac{\varphi^{n+1} - \psi^{n+1}}{\varphi^n - \psi^n} \to \varphi = \frac{1+\sqrt5}{2}$, pois $|\psi/\varphi| < 1$.` },
    { id: 'md-rec2-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Sendo $F_1 = F_2 = 1$ e $F_{n+2} = F_{n+1} + F_n$, prove que $F_1 + F_2 + \cdots + F_n = F_{n+2} - 1$ para todo $n \ge 1$.`,
      solucao: String.raw`**Indução.** Base $n = 1$: $F_1 = 1$ e $F_3 - 1 = 2 - 1 = 1$. Passo: supondo $\sum_{k=1}^{n}F_k = F_{n+2} - 1$, temos $\sum_{k=1}^{n+1}F_k = F_{n+2} - 1 + F_{n+1} = F_{n+3} - 1$, pela recorrência.

**Alternativa (telescópica):** $F_k = F_{k+2} - F_{k+1}$, logo $\sum_{k=1}^n F_k = \sum_{k=1}^n (F_{k+2} - F_{k+1}) = F_{n+2} - F_2 = F_{n+2} - 1$.`,
      rubrica: ['0,25: base', '0,25: enunciar a hipótese de indução', '0,5: passo usando a recorrência'] },
    { id: 'md-rec2-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove a identidade de Cassini: $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$ para todo $n \ge 2$ (com $F_1 = F_2 = 1$). Conclua que $\text{mdc}(F_n, F_{n+1}) = 1$.`,
      solucao: String.raw`**Base** $n = 2$: $F_3F_1 - F_2^2 = 2 - 1 = 1 = (-1)^2$.

**Passo:** suponha $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$. Então
$$F_{n+2}F_n - F_{n+1}^2 = (F_{n+1} + F_n)F_n - F_{n+1}^2 = F_n^2 - F_{n+1}(F_{n+1} - F_n) = F_n^2 - F_{n+1}F_{n-1} = -(-1)^n = (-1)^{n+1}.$$

**Consequência:** se $d \mid F_n$ e $d \mid F_{n+1}$, então $d$ divide $F_{n+1}F_{n-1} - F_n^2 = \pm 1$, logo $d = 1$.`,
      rubrica: ['0,25: base', '0,5: manipulação correta no passo indutivo (uso de F_{n+1} − F_n = F_{n−1})', '0,25: conclusão do passo', '0,25: dedução do mdc'] },
    { id: 'md-rec2-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Sejam $p, q$ reais, $q \neq 0$, e suponha que $r^2 - pr - q = 0$ tem raízes reais distintas $r_1, r_2$. (a) Mostre que $x_n = C_1r_1^n + C_2r_2^n$ satisfaz $x_{n+2} = px_{n+1} + qx_n$ para quaisquer constantes $C_1, C_2$. (b) Mostre que toda solução da recorrência é dessa forma.`,
      solucao: String.raw`**(a)** Como $r_i^2 = pr_i + q$, multiplicando por $r_i^n$: $r_i^{n+2} = p\,r_i^{n+1} + q\,r_i^n$. Multiplicando por $C_i$ e somando para $i = 1, 2$: $x_{n+2} = px_{n+1} + qx_n$.

**(b)** Seja $(x_n)$ solução. O sistema $C_1 + C_2 = x_0$, $C_1r_1 + C_2r_2 = x_1$ tem determinante $r_2 - r_1 \neq 0$, logo admite solução. Com ela, $y_n = C_1r_1^n + C_2r_2^n$ satisfaz a recorrência (item a) e $y_0 = x_0$, $y_1 = x_1$. Por indução forte: se $y_k = x_k$ para $k \le n+1$, então $y_{n+2} = py_{n+1} + qy_n = px_{n+1} + qx_n = x_{n+2}$. Logo $x_n = y_n$ para todo $n$.`,
      rubrica: ['0,5: item (a) usando que r_i é raiz', '0,25: sistema e determinante não nulo', '0,5: indução forte para a unicidade'] },
    { id: 'md-rec2-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $T_n$ o número de maneiras de cobrir um retângulo $2\times n$ com dominós $1\times 2$ e quadrados $2\times 2$. (a) Mostre que $T_n = T_{n-1} + 2T_{n-2}$ para $n \ge 3$. (b) Encontre uma fórmula fechada para $T_n$.`,
      solucao: String.raw`**(a)** Olhe a coluna da direita. Ou ela é coberta por um dominó em pé — e o restante é qualquer cobertura do $2\times(n-1)$: $T_{n-1}$ maneiras — ou por peças que ocupam as duas últimas colunas: dois dominós deitados ou um quadrado $2\times 2$, restando qualquer cobertura do $2\times(n-2)$: $2T_{n-2}$ maneiras. Os casos são disjuntos e exaustivos.

**(b)** $T_1 = 1$, $T_2 = 3$. Equação $r^2 - r - 2 = 0$, raízes $2$ e $-1$: $T_n = C_12^n + C_2(-1)^n$. De $2C_1 - C_2 = 1$ e $4C_1 + C_2 = 3$: $C_1 = \frac23$, $C_2 = \frac13$. Logo $T_n = \frac{2^{n+1} + (-1)^n}{3}$.`,
      rubrica: ['0,25: análise da última coluna', '0,25: contagem 2T_{n−2} (duas configurações)', '0,25: condições iniciais T_1 = 1, T_2 = 3', '0,5: resolução da recorrência'] },
    { id: 'md-rec2-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Resolva a recorrência $x_{n+2} = 2x_{n+1} + 3x_n + 4n$, com $x_0 = 0$ e $x_1 = 1$.`,
      solucao: String.raw`Homogênea: $r^2 - 2r - 3 = 0$, raízes 3 e $-1$. Particular $An + B$: coeficiente de $n$ dá $A = 5A + 4$, $A = -1$; constante dá $2A + B = 2A + 5B$, $B = 0$. Geral: $x_n = C_13^n + C_2(-1)^n - n$. Condições: $C_1 + C_2 = 0$, $3C_1 - C_2 - 1 = 1$, logo $C_1 = \frac12$, $C_2 = -\frac12$:
$$x_n = \frac{3^n - (-1)^n}{2} - n.$$
Conferência: $x_2 = 2$, $x_3 = 11$, ambos batem com a fórmula.`,
      rubrica: ['0,25: raízes da homogênea', '0,25: forma da particular', '0,25: coeficientes A = −1, B = 0', '0,5: constantes pelas condições iniciais e resposta final'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Recorrência linear de 2ª ordem', md: String.raw`$x_{n+2} = p\,x_{n+1} + q\,x_n + f(n)$, $q \neq 0$; homogênea se $f \equiv 0$. Precisa de duas condições iniciais.` },
      { nome: 'Equação característica', md: String.raw`$r^2 - pr - q = 0$ (vem de testar $x_n = r^n$).` },
      { nome: 'Fibonacci', md: String.raw`$F_0 = 0$, $F_1 = F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$.` },
      { nome: 'Razão áurea', md: String.raw`$\varphi = \frac{1+\sqrt5}{2}$, $\psi = \frac{1-\sqrt5}{2}$: raízes de $r^2 = r + 1$.` },
      { nome: 'Ressonância', md: String.raw`O chute da particular já resolve a homogênea (1 ou $s$ é raiz característica).` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Raízes distintas', md: String.raw`$x_n = C_1r_1^n + C_2r_2^n$.` },
      { tipo: 'Teorema', nome: 'Raiz dupla', md: String.raw`$x_n = (C_1 + C_2n)\,r^n$.` },
      { tipo: 'Teorema', nome: 'Raízes complexas', md: String.raw`$r = \rho(\cos\theta \pm i\,\text{sen}\,\theta)$: $x_n = \rho^n(C_1\cos n\theta + C_2\,\text{sen}\,n\theta)$.` },
      { tipo: 'Fórmula', nome: 'Binet', md: String.raw`$F_n = \frac{\varphi^n - \psi^n}{\sqrt5}$; $F_n$ é o inteiro mais próximo de $\frac{\varphi^n}{\sqrt5}$ e $\frac{F_{n+1}}{F_n}\to\varphi$.` },
      { tipo: 'Propriedade', nome: 'Identidades de Fibonacci', md: String.raw`$\sum_{k=1}^n F_k = F_{n+2} - 1$; $\sum_{k=1}^n F_k^2 = F_nF_{n+1}$; Cassini $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$; $\text{mdc}(F_n, F_{n+1}) = 1$.` },
      { tipo: 'Proposição', nome: 'Não homogênea', md: String.raw`Solução geral = particular + solução geral da homogênea; as constantes vêm das condições iniciais **depois**.` },
      { tipo: 'Critério', nome: 'Chute da particular', md: String.raw`$f$ constante → $A$; polinômio grau $d$ → grau $d$; $c\,s^n$ → $A\,s^n$. Multiplique por $n$ (raiz simples) ou $n^2$ (raiz dupla) em caso de ressonância.` },
      { tipo: 'Fórmula', nome: 'Modelagens de Fibonacci', md: String.raw`Dominós em $2\times n$: $F_{n+1}$; escada de $n$ degraus (passos 1 ou 2): $F_{n+1}$; binárias de comprimento $n$ sem 11: $F_{n+2}$.` },
      { tipo: 'Propriedade', nome: 'Periodicidade', md: String.raw`$x_{n+2} = x_{n+1} - x_n$: período 6; $x_{n+2} = -x_n$: período 4; $x_{n+2} = -x_{n+1} - x_n$: período 3.` },
    ],
    dicas: [
      String.raw`Sinais: $x_{n+2} = 5x_{n+1} - 6x_n$ tem equação $r^2 - 5r + 6 = 0$ (passe tudo para um lado).`,
      String.raw`Confira a fórmula em $x_2$, calculado direto pela recorrência.`,
      String.raw`Em modelagem, analise o "final" (último passo, última peça, último algarismo) e separe em casos disjuntos.`,
      String.raw`Recorrência com raízes complexas de módulo 1: liste os termos e ache o período.`,
    ],
    erros: [
      String.raw`Aplicar as condições iniciais antes de somar a solução particular.`,
      String.raw`Usar $C_1r^n + C_2r^n$ para raiz dupla (é uma família só!): o correto é $(C_1 + C_2n)r^n$.`,
      String.raw`Esquecer a ressonância: se $s$ é raiz característica, $A\,s^n$ não é particular.`,
      String.raw`Confundir o índice: $T_n = F_{n+1}$ (dominós) mas $b_n = F_{n+2}$ (binárias).`,
    ],
  },
};
