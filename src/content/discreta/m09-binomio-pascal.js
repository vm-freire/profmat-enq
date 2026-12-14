// Módulo 9 — Binômio de Newton e triângulo de Pascal
import { binom, fact } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- utilitários locais ----------
const B = (n, k) => '\\binom{' + n + '}{' + k + '}';
const par = (v) => (v < 0 ? '(' + v + ')' : String(v));

// Triângulo de Pascal (linhas 0 a 5) em SVG, com a relação de Stifel destacada na linha 4 → 5.
function pascalSvg() {
  const rows = 6;
  let s = '<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">';
  for (let r = 0; r < rows; r++) {
    const y = 28 + r * 40;
    s += '<text x="18" y="' + (y + 5) + '" fill="var(--ink-2)" font-size="12">n = ' + r + '</text>';
    for (let k = 0; k <= r; k++) {
      const x = 230 + (k - r / 2) * 56;
      const destaque = (r === 4 && (k === 1 || k === 2)) || (r === 5 && k === 2);
      s += '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (destaque ? 'var(--accent)' : 'var(--card)') +
        '" stroke="currentColor" stroke-width="1.5"/>';
      s += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="14" fill="' +
        (destaque ? 'var(--card)' : 'currentColor') + '">' + binom(r, k) + '</text>';
    }
  }
  // setas da relação de Stifel: 4 + 6 = 10
  const xa = 230 + (1 - 2) * 56, xb = 230 + (2 - 2) * 56, xc = 230 + (2 - 2.5) * 56;
  s += '<line x1="' + (xa + 8) + '" y1="' + (28 + 160 + 14) + '" x2="' + (xc - 6) + '" y2="' + (28 + 200 - 15) + '" stroke="var(--accent-2)" stroke-width="2.5"/>';
  s += '<line x1="' + (xb - 8) + '" y1="' + (28 + 160 + 14) + '" x2="' + (xc + 6) + '" y2="' + (28 + 200 - 15) + '" stroke="var(--accent-2)" stroke-width="2.5"/>';
  s += '<text x="300" y="242" font-size="13" fill="var(--accent)">4 + 6 = 10 (Stifel)</text>';
  s += '</svg>';
  return s;
}

// ---------- geradores ----------
export const geradores = {
  'md-gen-bin-coef': {
    modulo: 'binomio-pascal',
    titulo: 'Coeficiente de uma potência no binômio',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(4, 7), a = rng.pick([1, 2, 3]), b = rng.pick([-2, -1, 1, 2, 3]);
      const j = rng.int(1, n - 1);
      const correta = binom(n, j) * a ** j * b ** (n - j);
      const ax = a === 1 ? 'x' : a + 'x';
      const bb = b < 0 ? ' - ' + (-b) : ' + ' + b;
      const errs = [
        -correta,
        binom(n, j),
        binom(n, j) * a ** j,
        binom(n, j) * a ** (n - j) * b ** j,
        binom(n, j + 1) * a ** j * b ** (n - j),
      ];
      const { opcoes, correta: c } = mcOptions(rng, correta, errs, { fill: () => correta + rng.intExcept(-20, 20, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Qual é o coeficiente de $x^{' + j + '}$ no desenvolvimento de $(' + ax + bb + ')^{' + n + '}$?',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta: c,
        solucao: 'O termo geral é $T_{k+1} = ' + B(n, 'k') + '(' + ax + ')^{k}\\,(' + b + ')^{' + n + '-k}$. ' +
          'Para obter $x^{' + j + '}$ tomamos $k = ' + j + '$: o coeficiente é $' + B(n, j) + '\\cdot ' + a + '^{' + j + '}\\cdot ' + par(b) + '^{' + (n - j) + '} = ' +
          binom(n, j) + '\\cdot ' + a ** j + '\\cdot ' + par(b ** (n - j)) + ' = ' + correta + '$.',
      };
    },
  },
  'md-gen-bin-indep': {
    modulo: 'binomio-pascal',
    titulo: 'Termo independente de x',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let p, q, m, n;
      do { p = rng.int(1, 3); q = rng.int(1, 3); m = rng.int(1, 3); n = m * (p + q); } while (n > 12 || n < 3);
      const c = rng.pick([1, 2, 3, -1, -2]);
      const k = p * m;
      const resp = binom(n, k) * c ** k;
      const xp = p === 1 ? 'x' : 'x^{' + p + '}';
      const xq = q === 1 ? 'x' : 'x^{' + q + '}';
      const frac = c < 0 ? ' - \\dfrac{' + (-c) + '}{' + xq + '}' : ' + \\dfrac{' + c + '}{' + xq + '}';
      return {
        tipo: 'num',
        enunciado: 'Calcule o termo independente de $x$ no desenvolvimento de $\\left(' + xp + frac + '\\right)^{' + n + '}$.',
        resposta: resp,
        solucao: 'Termo geral: $T_{k+1} = ' + B(n, 'k') + '(' + xp + ')^{' + n + '-k}\\left(\\dfrac{' + c + '}{' + xq + '}\\right)^{k} = ' + B(n, 'k') + '\\,' + par(c) + '^{k}\\,x^{' + p + '(' + n + '-k) - ' + q + 'k}$. ' +
          'Queremos expoente zero: $' + p + '(' + n + '-k) = ' + q + 'k \\Rightarrow k = ' + k + '$. ' +
          'Logo o termo independente é $' + B(n, k) + '\\cdot ' + par(c) + '^{' + k + '} = ' + binom(n, k) + '\\cdot ' + par(c ** k) + ' = ' + resp + '$.',
      };
    },
  },
  'md-gen-bin-hockey': {
    modulo: 'binomio-pascal',
    titulo: 'Teorema das colunas (taco de hóquei)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const k = rng.int(1, 4), n = rng.int(k + 3, k + 10);
      const resp = binom(n + 1, k + 1);
      return {
        tipo: 'num',
        enunciado: 'Calcule $S = ' + B(k, k) + ' + ' + B(k + 1, k) + ' + ' + B(k + 2, k) + ' + \\cdots + ' + B(n, k) + '$.',
        resposta: resp,
        solucao: 'Pelo teorema das colunas, $\\sum_{i=' + k + '}^{' + n + '} ' + B('i', k) + ' = ' + B(n + 1, k + 1) + '$. ' +
          'Logo $S = ' + B(n + 1, k + 1) + ' = ' + resp + '$.',
      };
    },
  },
  'md-gen-bin-somacoef': {
    modulo: 'binomio-pascal',
    titulo: 'Soma dos coeficientes',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const n = rng.int(3, 8);
      let a, b;
      do { a = rng.pick([1, 2, 3, -1, -2]); b = rng.pick([1, 2, 3, -1, -2, -3]); } while (a + b === 0 || a + b === 1);
      const resp = (a + b) ** n;
      const t = (v, s) => (v === 1 ? s : v === -1 ? '-' + s : v + s);
      const expr = t(a, 'x') + (b < 0 ? ' - ' + t(-b, 'y') : ' + ' + t(b, 'y'));
      const errs = [(Math.abs(a) + Math.abs(b)) ** n, 2 ** n, a ** n + b ** n, (a + b) ** (n - 1), -resp];
      const { opcoes, correta } = mcOptions(rng, resp, errs, { fill: () => resp + rng.intExcept(-30, 30, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'A soma dos coeficientes do desenvolvimento de $(' + expr + ')^{' + n + '}$ é:',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'A soma dos coeficientes de um polinômio $P(x,y)$ é $P(1,1)$. Fazendo $x = y = 1$: $(' + a + ' + ' + par(b) + ')^{' + n + '} = ' + par(a + b) + '^{' + n + '} = ' + resp + '$.',
      };
    },
  },
  'md-gen-bin-multinomial': {
    modulo: 'binomio-pascal',
    titulo: 'Coeficiente multinomial',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const i = rng.int(1, 3), j = rng.int(1, 3), k = rng.int(0, 3);
      const n = i + j + k;
      const resp = fact(n) / (fact(i) * fact(j) * fact(k));
      const mon = (v, e) => (e === 0 ? '' : e === 1 ? v : v + '^{' + e + '}');
      return {
        tipo: 'num',
        enunciado: 'Qual é o coeficiente de $' + mon('a', i) + mon('b', j) + mon('c', k) + '$ no desenvolvimento de $(a+b+c)^{' + n + '}$?',
        resposta: resp,
        solucao: 'Pelo teorema multinomial, o coeficiente de $a^{i}b^{j}c^{k}$ em $(a+b+c)^{n}$ (com $i+j+k=n$) é $\\dfrac{n!}{i!\\,j!\\,k!}$: ' +
          'escolhemos em quais dos $n$ fatores pegamos $a$, $b$ ou $c$ (anagramas de ' + 'a'.repeat(i) + 'b'.repeat(j) + 'c'.repeat(k) + '). ' +
          'Aqui: $\\dfrac{' + n + '!}{' + i + '!\\,' + j + '!\\,' + k + '!} = ' + resp + '$.',
      };
    },
  },
};

// ---------- banco estilo ENQ (questões inéditas) ----------
export const enq = [
  {
    id: 'md-enq-bin-01', modulo: 'binomio-pascal', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`O coeficiente de $x^4$ no desenvolvimento de $\left(x^2 - \dfrac{2}{x}\right)^8$ é:`,
    opcoes: ['$1120$', '$-1120$', '$70$', '$-448$', '$560$'], correta: 0,
    solucao: String.raw`Termo geral: $T_{k+1} = \binom{8}{k}(x^2)^{8-k}\left(-\dfrac{2}{x}\right)^k = \binom{8}{k}(-2)^k x^{16-3k}$. Para $16 - 3k = 4$ temos $k = 4$, e o coeficiente é $\binom{8}{4}(-2)^4 = 70 \cdot 16 = 1120$.`,
  },
  {
    id: 'md-enq-bin-02', modulo: 'binomio-pascal', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: String.raw`O valor de $S = \binom{20}{0} + \binom{20}{2} + \binom{20}{4} + \cdots + \binom{20}{20}$ é:`,
    opcoes: ['$2^{18}$', '$2^{19}$', '$2^{20}$', '$2^{10}$', '$\\binom{20}{10}$'], correta: 1,
    solucao: String.raw`Sabemos que $\sum_{k=0}^{20}\binom{20}{k} = (1+1)^{20} = 2^{20}$ e $\sum_{k=0}^{20}(-1)^k\binom{20}{k} = (1-1)^{20} = 0$. Somando as duas igualdades, os termos de índice ímpar se cancelam e os de índice par aparecem duas vezes: $2S = 2^{20}$, logo $S = 2^{19}$.`,
  },
  {
    id: 'md-enq-bin-03', modulo: 'binomio-pascal', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`O valor da soma $\binom{5}{2} + \binom{6}{2} + \binom{7}{2} + \cdots + \binom{20}{2}$ é:`,
    opcoes: ['$1330$', '$1140$', '$1320$', '$1310$', '$1540$'], correta: 2,
    solucao: String.raw`Pelo teorema das colunas, $\sum_{i=2}^{20}\binom{i}{2} = \binom{21}{3} = 1330$. Faltam, na soma pedida, os termos $\binom{2}{2} + \binom{3}{2} + \binom{4}{2} = 1 + 3 + 6 = 10$. Portanto a soma é $1330 - 10 = 1320$.`,
  },
  {
    id: 'md-enq-bin-04', modulo: 'binomio-pascal', tipo: 'mc', categoria: 'conceito', dificuldade: 1, valor: 1,
    enunciado: String.raw`Depois de desenvolvido e reduzidos os termos semelhantes, quantos termos tem o polinômio $(x + y + z)^{10}$?`,
    opcoes: ['$11$', '$30$', '$55$', '$66$', '$121$'], correta: 3,
    solucao: String.raw`Cada termo é da forma $x^iy^jz^k$ com $i + j + k = 10$, $i, j, k \ge 0$. O número de soluções inteiras não negativas dessa equação é $\binom{10+2}{2} = \binom{12}{2} = 66$.`,
  },
  {
    id: 'md-enq-bin-05', modulo: 'binomio-pascal', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $n \ge 1$ um inteiro.`,
    itens: [
      { enunciado: String.raw`(a) Prove que $k\binom{n}{k} = n\binom{n-1}{k-1}$ para $1 \le k \le n$.`, valor: 0.5,
        solucao: String.raw`$k\binom{n}{k} = k\cdot\dfrac{n!}{k!(n-k)!} = \dfrac{n!}{(k-1)!(n-k)!} = n\cdot\dfrac{(n-1)!}{(k-1)!\,((n-1)-(k-1))!} = n\binom{n-1}{k-1}$. (Interpretação: escolher uma comissão de $k$ pessoas e um presidente nela equivale a escolher primeiro o presidente, de $n$ modos, e depois os outros $k-1$ membros entre $n-1$.)` },
      { enunciado: String.raw`(b) Use (a) para calcular $\displaystyle\sum_{k=1}^{n} k\binom{n}{k}$.`, valor: 0.75,
        solucao: String.raw`$\sum_{k=1}^{n} k\binom{n}{k} = \sum_{k=1}^{n} n\binom{n-1}{k-1} = n\sum_{j=0}^{n-1}\binom{n-1}{j} = n\cdot 2^{n-1}$, usando o teorema das linhas ($j = k-1$).` },
    ],
    rubrica: ['0,5: manipulação correta dos fatoriais em (a) (ou argumento combinatório completo)', '0,25: em (b), substitui usando (a) e reindexa a soma', '0,5: em (b), aplica o teorema das linhas e conclui $n2^{n-1}$'],
    solucao: String.raw`A identidade de (a) é a "regra do presidente"; combinada com a soma de uma linha do triângulo de Pascal dá $\sum k\binom{n}{k} = n2^{n-1}$.`,
  },
  {
    id: 'md-enq-bin-06', modulo: 'binomio-pascal', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Use o binômio de Newton para responder aos itens.`,
    itens: [
      { enunciado: String.raw`(a) Mostre que $11^{10} - 1$ é divisível por $100$.`, valor: 0.5,
        solucao: String.raw`$11^{10} = (1 + 10)^{10} = 1 + \binom{10}{1}10 + \sum_{k=2}^{10}\binom{10}{k}10^k = 1 + 100 + 100\cdot M$, pois cada parcela com $k \ge 2$ contém o fator $10^k$, múltiplo de $100$. Logo $11^{10} - 1 = 100(1 + M)$ é múltiplo de $100$.` },
      { enunciado: String.raw`(b) Mostre que $\left(1 + \frac{1}{n}\right)^n \ge 2$ para todo inteiro $n \ge 1$.`, valor: 0.25,
        solucao: String.raw`$\left(1+\frac1n\right)^n = \sum_{k=0}^{n}\binom{n}{k}\frac{1}{n^k} \ge \binom{n}{0} + \binom{n}{1}\frac1n = 1 + 1 = 2$, pois todas as parcelas são positivas.` },
      { enunciado: String.raw`(c) Mostre que $\left(1 + \frac{1}{n}\right)^n < 3$ para todo inteiro $n \ge 1$.`, valor: 0.5,
        solucao: String.raw`Para $k \ge 1$: $\binom{n}{k}\frac{1}{n^k} = \frac{1}{k!}\cdot\frac{n}{n}\cdot\frac{n-1}{n}\cdots\frac{n-k+1}{n} \le \frac{1}{k!} \le \frac{1}{2^{k-1}}$. Logo $\left(1+\frac1n\right)^n \le 1 + \sum_{k=1}^{n}\frac{1}{2^{k-1}} = 1 + 2\left(1 - \frac{1}{2^n}\right) < 3$.` },
    ],
    rubrica: ['0,5: (a) desenvolve $(1+10)^{10}$ e justifica que as parcelas com $k\\ge2$ são múltiplas de 100', '0,25: (b) usa positividade das parcelas', '0,25: (c) majora cada parcela por $1/k!$', '0,25: (c) compara com a PG de razão 1/2 e conclui'],
    solucao: String.raw`Ideia central: escrever a base como $1 + (\text{algo})$ e controlar as parcelas do desenvolvimento.`,
  },
];

// ---------- módulo ----------
export default {
  id: 'binomio-pascal',
  titulo: 'Binômio de Newton e triângulo de Pascal',
  nivel: 3,
  duracao: 55,
  resumo: 'Números binomiais, o triângulo de Pascal e suas identidades, e o desenvolvimento de (a+b)^n com termo geral, somas de coeficientes e aplicações.',
  objetivos: [
    'Calcular e manipular números binomiais',
    'Reconhecer e provar as relações de Stifel, simetria, linhas, colunas e diagonais do triângulo de Pascal',
    'Enunciar e demonstrar o Binômio de Newton (por contagem e por indução)',
    'Usar o termo geral para achar coeficientes, termos independentes e o maior coeficiente',
    'Aplicar o binômio em somas, divisibilidade e aproximações',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'De onde vem tudo isso',
      md: String.raw`Você já sabe de cor que $(a+b)^2 = a^2 + 2ab + b^2$. Talvez também saiba $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. Mas e $(a+b)^{10}$? Ninguém quer multiplicar dez parênteses na mão.

Olhe os números que aparecem na frente de cada termo:

- $(a+b)^1$: $1 \;\; 1$
- $(a+b)^2$: $1 \;\; 2 \;\; 1$
- $(a+b)^3$: $1 \;\; 3 \;\; 3 \;\; 1$
- $(a+b)^4$: $1 \;\; 4 \;\; 6 \;\; 4 \;\; 1$

Existe um padrão — e ele tem nome: **triângulo de Pascal**. Os números dele são os **números binomiais**, que você já conheceu no módulo de combinações: $\binom{n}{k}$ conta de quantos modos escolhemos $k$ objetos entre $n$. Neste módulo vamos juntar as duas coisas — contagem e álgebra — e ver que elas são, no fundo, a mesma história.`,
    },
    {
      tipo: 'definicao', titulo: 'Número binomial',
      md: String.raw`Para inteiros $n \ge 0$ e $0 \le k \le n$, o **número binomial** (lê-se "$n$ escolhe $k$") é
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$
Ele é igual a $C_{n,k}$, o número de subconjuntos com $k$ elementos de um conjunto com $n$ elementos. Por convenção, $\binom{n}{k} = 0$ se $k < 0$ ou $k > n$.

Valores que aparecem o tempo todo: $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$, $\binom{n}{2} = \dfrac{n(n-1)}{2}$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — calculando sem sofrer',
      md: String.raw`Calcule $\binom{7}{3}$ e $\binom{10}{8}$.`,
      solucao: String.raw`**Truque:** não calcule os fatoriais inteiros; simplifique antes.

$$\binom{7}{3} = \dfrac{7!}{3!\,4!} = \dfrac{7\cdot 6\cdot 5\cdot 4!}{3!\cdot 4!} = \dfrac{210}{6} = 35.$$

Para $\binom{10}{8}$, é mais fácil usar $\binom{10}{8} = \binom{10}{2}$ (veremos já por quê): $\dfrac{10\cdot 9}{2} = 45$.

Regra prática: $\binom{n}{k}$ = (produto de $k$ fatores decrescentes a partir de $n$) dividido por $k!$.`,
    },
    {
      tipo: 'teorema', titulo: 'Binomiais complementares (simetria)',
      md: String.raw`Para $0 \le k \le n$: $$\binom{n}{k} = \binom{n}{n-k}.$$`,
      prova: String.raw`**Prova algébrica.** $\binom{n}{n-k} = \dfrac{n!}{(n-k)!\,(n-(n-k))!} = \dfrac{n!}{(n-k)!\,k!} = \binom{n}{k}$. Só trocamos a ordem dos fatores no denominador.

**Prova combinatória (mais bonita).** Escolher os $k$ elementos que **entram** num grupo é o mesmo que escolher os $n-k$ que **ficam de fora**. Cada escolha de um tipo corresponde a exatamente uma do outro tipo, então as duas contagens são iguais.

**Consequência útil:** se $\binom{n}{a} = \binom{n}{b}$, então $a = b$ ou $a + b = n$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $\binom{n}{3} = \binom{n}{7}$ e $n \ge 7$, quanto vale $n$?`,
      opcoes: ['$7$', '$10$', '$21$', '$4$'], correta: 1,
      explicacao: String.raw`Como $3 \neq 7$, a única possibilidade é que sejam complementares: $3 + 7 = n$, ou seja, $n = 10$.`,
    },
    {
      tipo: 'teorema', titulo: 'Relação de Stifel',
      md: String.raw`Para $0 \le k < n$:
$$\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}.$$
No triângulo de Pascal: **somando dois vizinhos de uma linha, obtemos o número logo abaixo deles.**`,
      prova: String.raw`**Prova combinatória.** Tome uma turma com $n+1$ alunos, um deles chamado Ana. Quantas comissões de $k+1$ alunos existem? Resposta direta: $\binom{n+1}{k+1}$.

Agora conte separando em dois casos:
- **Ana está na comissão:** falta escolher $k$ alunos entre os outros $n$: $\binom{n}{k}$ modos.
- **Ana não está:** escolhemos os $k+1$ entre os outros $n$: $\binom{n}{k+1}$ modos.

Os casos não se sobrepõem e cobrem tudo, então $\binom{n+1}{k+1} = \binom{n}{k} + \binom{n}{k+1}$.

**Prova algébrica.** Põe-se o denominador comum $(k+1)!\,(n-k)!$:
$$\frac{n!}{k!(n-k)!} + \frac{n!}{(k+1)!(n-k-1)!} = \frac{n!\,(k+1) + n!\,(n-k)}{(k+1)!\,(n-k)!} = \frac{n!\,(n+1)}{(k+1)!\,(n-k)!} = \binom{n+1}{k+1}.$$`,
    },
    {
      tipo: 'figura', svg: pascalSvg(),
      legenda: 'Triângulo de Pascal até a linha 5. Cada número é a soma dos dois acima dele (relação de Stifel): em destaque, 4 + 6 = 10.',
    },
    {
      tipo: 'texto', titulo: 'O triângulo de Pascal',
      md: String.raw`Organize os binomiais em linhas: a linha $n$ contém $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$. As bordas são sempre $1$ e cada número interno é a soma dos dois acima (Stifel). Isso permite construir o triângulo **sem calcular nenhum fatorial**.

Duas observações imediatas:
1. Cada linha é **simétrica** (binomiais complementares).
2. Os números **crescem até o meio e depois decrescem**: na linha $n$, o maior é $\binom{n}{\lfloor n/2\rfloor}$.

Brinque com o triângulo abaixo: clique nas casas e observe as somas de linhas, os "tacos de hóquei" nas colunas e o desenho que surge ao pintar os ímpares.`,
    },
    { tipo: 'widget', widget: 'TrianguloPascal', props: { linhas: 10 } },
    {
      tipo: 'teorema', titulo: 'Teorema das linhas',
      md: String.raw`A soma dos números da linha $n$ é $2^n$:
$$\binom{n}{0} + \binom{n}{1} + \cdots + \binom{n}{n} = 2^n.$$`,
      prova: String.raw`**Contagem dupla.** Quantos subconjuntos tem um conjunto $A$ com $n$ elementos?

- Por um lado, para cada elemento decidimos "entra" ou "não entra": $2 \cdot 2 \cdots 2 = 2^n$ subconjuntos (princípio multiplicativo).
- Por outro lado, separando pelo tamanho: há $\binom{n}{0}$ subconjuntos com 0 elementos, $\binom{n}{1}$ com 1, ..., $\binom{n}{n}$ com $n$.

As duas contagens descrevem o mesmo conjunto de objetos, logo são iguais. (Mais adiante veremos que também sai do binômio fazendo $a = b = 1$.)`,
    },
    {
      tipo: 'teorema', titulo: 'Teorema das colunas (taco de hóquei)',
      md: String.raw`Para $0 \le k \le n$:
$$\binom{k}{k} + \binom{k+1}{k} + \binom{k+2}{k} + \cdots + \binom{n}{k} = \binom{n+1}{k+1}.$$
Somando uma coluna do triângulo de cima até a linha $n$, o resultado fica na linha seguinte, uma coluna à direita — o desenho lembra um taco de hóquei.`,
      prova: String.raw`**Por Stifel, em efeito dominó.** Comece com $\binom{k}{k} = 1 = \binom{k+1}{k+1}$. Então
$$\binom{k+1}{k+1} + \binom{k+1}{k} = \binom{k+2}{k+1} \quad\text{(Stifel)}.$$
Somando agora $\binom{k+2}{k}$: $\binom{k+2}{k+1} + \binom{k+2}{k} = \binom{k+3}{k+1}$. Cada nova parcela da coluna "se funde" com o resultado acumulado, descendo uma linha. Depois de somar $\binom{n}{k}$ chegamos a $\binom{n+1}{k+1}$.

**Formalmente, por indução em $n$:** para $n = k$, $\binom{k}{k} = 1 = \binom{k+1}{k+1}$. Se vale para $n$, então
$$\sum_{i=k}^{n+1}\binom{i}{k} = \binom{n+1}{k+1} + \binom{n+1}{k} = \binom{n+2}{k+1},$$
pela hipótese de indução e por Stifel.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quanto vale $\binom{3}{3} + \binom{4}{3} + \binom{5}{3} + \cdots + \binom{8}{3}$?`,
      opcoes: ['$84$', '$120$', '$126$', '$210$'], correta: 2,
      explicacao: String.raw`Teorema das colunas com $k = 3$ e $n = 8$: a soma é $\binom{9}{4} = 126$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — somas que viram binomiais',
      md: String.raw`Calcule $S = 1\cdot 2 + 2\cdot 3 + 3\cdot 4 + \cdots + n(n+1)$.`,
      solucao: String.raw`**Passo 1 — reconhecer binomiais.** Note que $k(k+1) = 2\cdot\dfrac{(k+1)k}{2} = 2\binom{k+1}{2}$.

**Passo 2 — reescrever a soma.** $S = 2\left[\binom{2}{2} + \binom{3}{2} + \cdots + \binom{n+1}{2}\right]$.

**Passo 3 — teorema das colunas** (com $k = 2$, até a linha $n+1$): a soma entre colchetes é $\binom{n+2}{3}$.

**Passo 4 — concluir.** $S = 2\binom{n+2}{3} = 2\cdot\dfrac{(n+2)(n+1)n}{6} = \dfrac{n(n+1)(n+2)}{3}$.

Conferindo com $n = 2$: $1\cdot2 + 2\cdot 3 = 8$ e $\frac{2\cdot3\cdot4}{3} = 8$. Confere.

Essa é uma técnica poderosa: **qualquer soma de polinômios em $k$** pode ser escrita como combinação de colunas do triângulo.`,
    },
    {
      tipo: 'teorema', titulo: 'Teorema das diagonais',
      md: String.raw`$$\binom{n}{0} + \binom{n+1}{1} + \binom{n+2}{2} + \cdots + \binom{n+p}{p} = \binom{n+p+1}{p}.$$`,
      prova: String.raw`Use a simetria para transformar cada parcela: $\binom{n+i}{i} = \binom{n+i}{n}$. A soma vira $\binom{n}{n} + \binom{n+1}{n} + \cdots + \binom{n+p}{n}$, que é uma **coluna**! Pelo teorema das colunas, ela vale $\binom{n+p+1}{n+1} = \binom{n+p+1}{p}$ (simetria de novo).

Moral: linhas, colunas e diagonais estão todas amarradas por simetria e Stifel.`,
    },
    {
      tipo: 'teorema', titulo: 'Binômio de Newton',
      md: String.raw`Para quaisquer números $a, b$ e todo inteiro $n \ge 0$:
$$(a+b)^n = \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^{k} = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \cdots + \binom{n}{n}b^n.$$`,
      prova: String.raw`**Prova combinatória.** Escreva $(a+b)^n = (a+b)(a+b)\cdots(a+b)$ ($n$ fatores). Ao aplicar a distributiva, cada parcela é obtida escolhendo, **em cada fator**, ou o $a$ ou o $b$, e multiplicando as escolhas. Uma parcela vale $a^{n-k}b^k$ exatamente quando escolhemos $b$ em $k$ dos $n$ fatores (e $a$ nos demais). O número de modos de escolher esses $k$ fatores é $\binom{n}{k}$. Logo $a^{n-k}b^k$ aparece $\binom{n}{k}$ vezes. ∎

**Prova por indução em $n$.** Para $n = 0$: $(a+b)^0 = 1 = \binom00$. Suponha válido para $n$. Então
$$(a+b)^{n+1} = (a+b)\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k = \sum_{k=0}^{n}\binom{n}{k}a^{n+1-k}b^k + \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^{k+1}.$$
Na segunda soma, troque $k$ por $k-1$: ela vira $\sum_{k=1}^{n+1}\binom{n}{k-1}a^{n+1-k}b^k$. Juntando os termos de mesmo $a^{n+1-k}b^k$, o coeficiente é $\binom{n}{k} + \binom{n}{k-1} = \binom{n+1}{k}$ (Stifel), e os extremos dão $a^{n+1}$ e $b^{n+1}$. Assim $(a+b)^{n+1} = \sum_{k=0}^{n+1}\binom{n+1}{k}a^{n+1-k}b^k$. ∎

Repare: **a indução usa exatamente a relação de Stifel** — por isso o triângulo de Pascal dá os coeficientes.`,
    },
    {
      tipo: 'definicao', titulo: 'Termo geral',
      md: String.raw`No desenvolvimento de $(a+b)^n$ (em potências **decrescentes** de $a$), o termo de ordem $k+1$ é
$$T_{k+1} = \binom{n}{k}a^{n-k}b^{k}, \qquad k = 0, 1, \dots, n.$$
O desenvolvimento tem $n+1$ termos. Atenção ao índice: o **1º termo** corresponde a $k=0$, o **5º termo** a $k = 4$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — termo independente',
      md: String.raw`Ache o termo independente de $x$ em $\left(x + \dfrac{1}{x^2}\right)^9$.`,
      solucao: String.raw`**Passo 1 — termo geral.** $T_{k+1} = \binom{9}{k}x^{9-k}\left(\dfrac{1}{x^2}\right)^k = \binom{9}{k}x^{9-k}x^{-2k} = \binom{9}{k}x^{9-3k}$.

**Passo 2 — expoente zero.** "Independente de $x$" significa $x^0$: $9 - 3k = 0 \Rightarrow k = 3$.

**Passo 3 — valor.** $T_4 = \binom{9}{3} = 84$.

Se a equação do expoente não tivesse solução inteira com $0 \le k \le n$, o termo independente seria $0$ (não existiria).`,
    },
    { tipo: 'widget', widget: 'BinomioExpansao', props: {} },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — soma dos coeficientes',
      md: String.raw`Qual é a soma dos coeficientes do desenvolvimento de $(2x - 3y)^5$?`,
      solucao: String.raw`Se $P(x,y) = \sum c_{ij}x^iy^j$, então $P(1,1) = \sum c_{ij}$: **substituir todas as variáveis por 1 soma os coeficientes**.

Logo a soma é $(2\cdot 1 - 3\cdot 1)^5 = (-1)^5 = -1$.

Note que não foi preciso desenvolver nada!`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`A soma dos coeficientes de $(3x - 1)^4$ é:`,
      opcoes: ['$81$', '$16$', '$256$', '$-16$'], correta: 1,
      explicacao: String.raw`Fazendo $x = 1$: $(3 - 1)^4 = 2^4 = 16$.`,
    },
    {
      tipo: 'teorema', titulo: 'Somas alternadas e pares/ímpares',
      md: String.raw`Para $n \ge 1$:
$$\sum_{k=0}^{n}(-1)^k\binom{n}{k} = 0 \qquad\text{e}\qquad \binom{n}{0} + \binom{n}{2} + \binom{n}{4} + \cdots = \binom{n}{1} + \binom{n}{3} + \cdots = 2^{n-1}.$$`,
      prova: String.raw`No binômio, faça $a = 1$, $b = -1$: $0 = (1-1)^n = \sum(-1)^k\binom{n}{k}$. Isso diz que (soma dos pares) $-$ (soma dos ímpares) $= 0$.

Fazendo $a = b = 1$: (soma dos pares) $+$ (soma dos ímpares) $= 2^n$.

Resolvendo o sistema, cada soma vale $2^{n-1}$. Combinatoriamente: um conjunto não vazio tem tantos subconjuntos de tamanho par quanto de tamanho ímpar.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — o termo de maior coeficiente',
      md: String.raw`No desenvolvimento de $(1 + 2x)^{10}$, qual termo tem o maior coeficiente?`,
      solucao: String.raw`**Passo 1.** O coeficiente de $x^k$ é $c_k = \binom{10}{k}2^k$.

**Passo 2 — compare vizinhos pela razão.**
$$\frac{c_{k+1}}{c_k} = \frac{\binom{10}{k+1}2^{k+1}}{\binom{10}{k}2^k} = \frac{10-k}{k+1}\cdot 2.$$

**Passo 3.** $c_{k+1} > c_k \iff 2(10-k) > k+1 \iff 19 > 3k \iff k \le 6$.

Logo os coeficientes **crescem** até $c_7$ e depois **decrescem**. O maior é $c_7 = \binom{10}{7}2^7 = 120\cdot 128 = 15360$ (termo em $x^7$, que é o 8º termo).

Conferindo: $c_6 = 210 \cdot 64 = 13440$ e $c_8 = 45\cdot 256 = 11520$, ambos menores. Confere.`,
    },
    {
      tipo: 'teorema', titulo: 'Identidade de Vandermonde',
      md: String.raw`$$\sum_{k=0}^{r}\binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}.$$
Caso particular famoso ($m = n = r$): $\displaystyle\sum_{k=0}^{n}\binom{n}{k}^2 = \binom{2n}{n}$.`,
      prova: String.raw`**Contagem dupla.** Um grupo tem $m$ homens e $n$ mulheres; queremos comissões de $r$ pessoas. Diretamente: $\binom{m+n}{r}$.

Separando pelo número $k$ de homens: escolhemos $k$ homens ($\binom{m}{k}$) e $r-k$ mulheres ($\binom{n}{r-k}$). Somando sobre $k$ obtemos o lado esquerdo.

Para o caso particular, use $\binom{n}{n-k} = \binom{n}{k}$: $\sum\binom{n}{k}\binom{n}{n-k} = \sum\binom{n}{k}^2 = \binom{2n}{n}$.

(Alternativa algébrica: compare o coeficiente de $x^r$ em $(1+x)^m(1+x)^n = (1+x)^{m+n}$.)`,
    },
    {
      tipo: 'texto', titulo: 'Para três ou mais parcelas: o multinomial',
      md: String.raw`E $(a+b+c)^n$? A mesma ideia da prova combinatória funciona: em cada um dos $n$ fatores escolhemos $a$, $b$ ou $c$. O termo $a^ib^jc^k$ (com $i+j+k = n$) aparece tantas vezes quantos são os anagramas de uma "palavra" com $i$ letras $a$, $j$ letras $b$ e $k$ letras $c$:
$$(a+b+c)^n = \sum_{i+j+k=n}\frac{n!}{i!\,j!\,k!}\,a^ib^jc^k.$$
**Exemplo:** o coeficiente de $a^2b^3c$ em $(a+b+c)^6$ é $\dfrac{6!}{2!\,3!\,1!} = 60$.

Quantos termos tem $(a+b+c)^n$? Tantos quantas as soluções de $i + j + k = n$ em inteiros não negativos: $\binom{n+2}{2}$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — divisibilidade e aproximação',
      md: String.raw`(a) Qual é o resto da divisão de $11^{10}$ por $100$? (b) Estime $1{,}01^{10}$ sem calculadora.`,
      solucao: String.raw`**(a)** Escreva $11 = 1 + 10$:
$$11^{10} = 1 + \binom{10}{1}10 + \binom{10}{2}10^2 + \cdots = 1 + 100 + (\text{múltiplos de }100).$$
Logo $11^{10} \equiv 1 \pmod{100}$: o resto é $1$.

**(b)** $1{,}01^{10} = (1 + 0{,}01)^{10} = 1 + 10(0{,}01) + 45(0{,}0001) + 120(0{,}000001) + \cdots \approx 1 + 0{,}1 + 0{,}0045 + 0{,}00012 = 1{,}10462$. O valor real é $1{,}104622\ldots$ — quatro termos já bastam!

**Ideia-chave:** escrever a base como "$1 +$ algo pequeno" (ou "múltiplo de $m$ $\pm 1$") faz quase todos os termos desaparecerem.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Se $p$ é primo, então $p \mid \binom{p}{k}$ para $0 < k < p$**, pois $\binom{p}{k} = \dfrac{p!}{k!(p-k)!}$ tem o fator $p$ no numerador e nenhum fator $p$ no denominador. Consequência: $(a+b)^p \equiv a^p + b^p \pmod p$ — o caminho para uma prova do Pequeno Teorema de Fermat por indução.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas clássicas do binômio:**
- O $k$-ésimo termo é $T_k = \binom{n}{k-1}a^{n-k+1}b^{k-1}$ — não confunda a **ordem do termo** com o índice $k$ do binomial.
- Em $(a - b)^n$, o sinal está dentro de $b$: $T_{k+1} = \binom{n}{k}a^{n-k}(-b)^k$, os sinais alternam.
- "Coeficiente binomial" ($\binom{n}{k}$) $\neq$ "coeficiente do termo" (que inclui potências de constantes, como em $(2x+3)^n$).
- "Maior coeficiente" não é necessariamente o termo central quando há constantes multiplicando $a$ ou $b$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Definição de número binomial como n!/(k!(n-k)!) e contagem de subconjuntos', termos: ['n!', 'fatorial', 'subconjunto', 'escolhe', 'combinacao'] },
    { ideia: 'Relação de Stifel: dois vizinhos somam o de baixo', termos: ['stifel', 'soma dos dois', 'vizinhos', 'n+1'] },
    { ideia: 'Simetria (binomiais complementares)', termos: ['complementar', 'simetria', 'n-k', 'simetrico'] },
    { ideia: 'Teorema das linhas: soma da linha n é 2^n', termos: ['2^n', 'linha', 'linhas', 'soma da linha'] },
    { ideia: 'Teorema das colunas (taco de hóquei) e das diagonais', termos: ['coluna', 'colunas', 'hoquei', 'diagonal'] },
    { ideia: 'Binômio de Newton: (a+b)^n = soma de C(n,k) a^(n-k) b^k', termos: ['binomio', 'newton', '(a+b)^n', 'desenvolvimento'] },
    { ideia: 'Termo geral T_{k+1} e seu uso para coeficientes e termo independente', termos: ['termo geral', 't_{k+1}', 'independente', 'expoente zero'] },
    { ideia: 'Soma dos coeficientes: substituir as variáveis por 1', termos: ['soma dos coeficientes', 'x = 1', 'substituir', 'igual a 1'] },
  ],
  questoes: [
    {
      id: 'md-bin-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O valor de $\binom{8}{3}$ é:`,
      opcoes: ['$24$', '$28$', '$56$', '$70$', '$336$'], correta: 2,
      solucao: String.raw`$\binom{8}{3} = \dfrac{8\cdot7\cdot6}{3!} = \dfrac{336}{6} = 56$. (336 é o arranjo $A_{8,3}$, que esquece de dividir por $3!$.)`,
    },
    {
      id: 'md-bin-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Determine o inteiro positivo $n$ tal que $\binom{n}{2} = 45$.`,
      resposta: 10,
      solucao: String.raw`$\dfrac{n(n-1)}{2} = 45 \Rightarrow n^2 - n - 90 = 0 \Rightarrow (n-10)(n+9) = 0$. Como $n > 0$, $n = 10$.`,
    },
    {
      id: 'md-bin-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O termo independente de $x$ no desenvolvimento de $\left(x^2 + \dfrac{1}{x}\right)^6$ é:`,
      opcoes: ['$1$', '$6$', '$15$', '$20$', '$30$'], correta: 2,
      solucao: String.raw`$T_{k+1} = \binom{6}{k}(x^2)^{6-k}x^{-k} = \binom6k x^{12-3k}$. Expoente zero: $k = 4$. Termo: $\binom{6}{4} = 15$.`,
    },
    {
      id: 'md-bin-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é a soma dos coeficientes do desenvolvimento de $(x + 2y)^5$?`,
      resposta: 243,
      solucao: String.raw`Substituindo $x = y = 1$: $(1+2)^5 = 3^5 = 243$.`,
    },
    {
      id: 'md-bin-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O coeficiente de $x^3$ no desenvolvimento de $(2x - 1)^5$ é:`,
      opcoes: ['$80$', '$-80$', '$40$', '$-40$', '$10$'], correta: 0,
      solucao: String.raw`$T_{k+1} = \binom5k(2x)^{5-k}(-1)^k$. Para $x^3$: $5 - k = 3$, $k = 2$. Coeficiente: $\binom52\cdot 2^3\cdot(-1)^2 = 10\cdot 8 = 80$.`,
    },
    {
      id: 'md-bin-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule $\binom44 + \binom54 + \binom64 + \cdots + \binom{10}{4}$.`,
      resposta: 462,
      solucao: String.raw`Teorema das colunas: a soma é $\binom{11}{5} = 462$.`,
    },
    {
      id: 'md-bin-q07', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Para $0 \le k < n$, a soma $\binom{n}{k} + \binom{n}{k+1}$ é igual a:`,
      opcoes: ['$\\binom{n}{2k+1}$', '$\\binom{2n}{k+1}$', '$\\binom{n+1}{k}$', '$\\binom{n+1}{k+1}$', '$2\\binom{n}{k}$'], correta: 3,
      solucao: String.raw`É a relação de Stifel: $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$.`,
    },
    {
      id: 'md-bin-q08', tipo: 'num', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Após desenvolver e reduzir termos semelhantes, quantos termos tem $(a + b + c)^4$?`,
      resposta: 15,
      solucao: String.raw`Os termos são $a^ib^jc^k$ com $i+j+k = 4$, $i,j,k\ge 0$: $\binom{4+2}{2} = \binom62 = 15$.`,
    },
    {
      id: 'md-bin-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o coeficiente de $a^2b^3c$ no desenvolvimento de $(a+b+c)^6$?`,
      resposta: 60,
      solucao: String.raw`Multinomial: $\dfrac{6!}{2!\,3!\,1!} = \dfrac{720}{12} = 60$.`,
    },
    {
      id: 'md-bin-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`O maior coeficiente do desenvolvimento de $(1 + 2x)^{10}$ é:`,
      opcoes: ['$8064$', '$11520$', '$13440$', '$15360$', '$1024$'], correta: 3,
      solucao: String.raw`$c_k = \binom{10}{k}2^k$ e $\dfrac{c_{k+1}}{c_k} = \dfrac{2(10-k)}{k+1} > 1 \iff k \le 6$. O máximo é $c_7 = 120\cdot128 = 15360$. ($8064 = c_5$, o termo central, é a armadilha.)`,
    },
    {
      id: 'md-bin-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Para todo $n \ge 1$, $\displaystyle\sum_{k=0}^{n}\binom{n}{k}2^k$ é igual a:`,
      opcoes: ['$2^n$', '$3^n$', '$4^n$', '$2^{n+1}$', '$n\\,2^{n-1}$'], correta: 1,
      solucao: String.raw`É o binômio com $a = 1$, $b = 2$: $\sum\binom nk 1^{n-k}2^k = (1+2)^n = 3^n$.`,
    },
    {
      id: 'md-bin-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o resto da divisão de $11^{10}$ por $100$?`,
      resposta: 1,
      solucao: String.raw`$11^{10} = (1+10)^{10} = 1 + 100 + \sum_{k\ge2}\binom{10}{k}10^k$, e as parcelas com $k \ge 2$ são múltiplas de $100$. Logo o resto é $1$.`,
    },
    {
      id: 'md-bin-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove algebricamente a relação de Stifel: $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$, para $0 \le k < n$.`,
      solucao: String.raw`Com denominador comum $(k+1)!(n-k)!$:
$$\frac{n!}{k!(n-k)!} + \frac{n!}{(k+1)!(n-k-1)!} = \frac{n!(k+1)}{(k+1)!(n-k)!} + \frac{n!(n-k)}{(k+1)!(n-k)!} = \frac{n!(n+1)}{(k+1)!(n-k)!} = \frac{(n+1)!}{(k+1)!((n+1)-(k+1))!} = \binom{n+1}{k+1}.$$`,
      rubrica: ['0,25: escreve os binomiais em fatoriais', '0,5: obtém o denominador comum corretamente (multiplicando por $k+1$ e $n-k$)', '0,25: simplifica para $\\binom{n+1}{k+1}$'],
    },
    {
      id: 'md-bin-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Seja $n \ge 1$. Prove que a soma dos binomiais de índice inferior par da linha $n$, $\binom n0 + \binom n2 + \binom n4 + \cdots$, é igual a $2^{n-1}$.`,
      solucao: String.raw`Seja $P$ a soma dos de índice par e $I$ a dos de índice ímpar. Pelo binômio com $a = b = 1$: $P + I = 2^n$. Com $a = 1$, $b = -1$ (e $n \ge 1$): $P - I = (1-1)^n = 0$. Somando: $2P = 2^n$, logo $P = 2^{n-1}$.`,
      rubrica: ['0,25: obtém $P + I = 2^n$', '0,5: obtém $P - I = 0$ usando $(1-1)^n$ e $n\\ge1$', '0,25: conclui $P = 2^{n-1}$'],
    },
    {
      id: 'md-bin-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove, por indução em $n$, o teorema das colunas: para $k \ge 0$ fixo e todo $n \ge k$, $\displaystyle\sum_{i=k}^{n}\binom{i}{k} = \binom{n+1}{k+1}$.`,
      solucao: String.raw`**Base ($n = k$):** $\binom kk = 1 = \binom{k+1}{k+1}$.

**Passo:** suponha $\sum_{i=k}^{n}\binom ik = \binom{n+1}{k+1}$ para algum $n \ge k$. Então
$$\sum_{i=k}^{n+1}\binom ik = \binom{n+1}{k+1} + \binom{n+1}{k} = \binom{n+2}{k+1},$$
pela hipótese de indução e pela relação de Stifel. Logo a fórmula vale para $n+1$ e, pelo princípio de indução, para todo $n \ge k$.`,
      rubrica: ['0,25: verifica a base $n = k$', '0,25: enuncia corretamente a hipótese de indução', '0,5: separa a última parcela e usa a hipótese', '0,25: aplica Stifel e conclui'],
    },
    {
      id: 'md-bin-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que $\displaystyle\sum_{k=0}^{n}\binom{n}{k}^2 = \binom{2n}{n}$.`,
      solucao: String.raw`**Contagem dupla.** Considere $n$ homens e $n$ mulheres e conte as comissões de $n$ pessoas. Diretamente: $\binom{2n}{n}$. Separando pelo número $k$ de homens ($0 \le k \le n$): $\binom nk$ escolhas de homens e $\binom{n}{n-k}$ de mulheres. Logo $\binom{2n}{n} = \sum_k\binom nk\binom{n}{n-k} = \sum_k\binom nk^2$, usando $\binom{n}{n-k} = \binom nk$.

**Alternativa algébrica:** o coeficiente de $x^n$ em $(1+x)^{2n}$ é $\binom{2n}{n}$; em $(1+x)^n(1+x)^n$ é $\sum_k\binom nk\binom n{n-k}$.`,
      rubrica: ['0,25: define o conjunto a ser contado de duas formas (ou o polinômio a comparar)', '0,5: contagem por casos (número de homens) corretamente justificada', '0,25: usa a simetria $\\binom{n}{n-k} = \\binom nk$', '0,25: conclui a igualdade'],
    },
    {
      id: 'md-bin-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $n \ge 1$ inteiro. Responda aos itens.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $k\binom nk = n\binom{n-1}{k-1}$ para $1 \le k \le n$.`, valor: 0.5,
          solucao: String.raw`$k\binom nk = \dfrac{k\cdot n!}{k!(n-k)!} = \dfrac{n\cdot(n-1)!}{(k-1)!(n-k)!} = n\binom{n-1}{k-1}$.` },
        { enunciado: String.raw`(b) Deduza que $\sum_{k=1}^n k\binom nk = n\,2^{n-1}$.`, valor: 0.75,
          solucao: String.raw`$\sum_{k=1}^n k\binom nk = n\sum_{k=1}^{n}\binom{n-1}{k-1} = n\sum_{j=0}^{n-1}\binom{n-1}{j} = n2^{n-1}$.` },
      ],
      solucao: String.raw`Ver itens. Alternativa para (b): derivar $(1+x)^n = \sum\binom nk x^k$ e fazer $x = 1$.`,
      rubrica: ['0,5: (a) manipulação correta dos fatoriais', '0,25: (b) substitui usando (a)', '0,5: (b) reindexa e aplica o teorema das linhas'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Número binomial', md: String.raw`$\binom nk = \dfrac{n!}{k!(n-k)!}$, $0\le k\le n$ (= nº de subconjuntos com $k$ elementos); $\binom nk = 0$ se $k<0$ ou $k>n$.` },
      { nome: 'Triângulo de Pascal', md: String.raw`Linha $n$: $\binom n0, \binom n1, \dots, \binom nn$; bordas iguais a 1, interior por Stifel.` },
      { nome: 'Termo geral', md: String.raw`$T_{k+1} = \binom nk a^{n-k}b^k$ no desenvolvimento de $(a+b)^n$ ($n+1$ termos).` },
      { nome: 'Termo independente', md: String.raw`Termo com expoente de $x$ igual a $0$; se não houver $k$ inteiro em $[0,n]$ que zere o expoente, ele é $0$.` },
      { nome: 'Coeficiente multinomial', md: String.raw`$\dfrac{n!}{i!\,j!\,k!}$ = coeficiente de $a^ib^jc^k$ em $(a+b+c)^n$, $i+j+k=n$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Complementares', md: String.raw`$\binom nk = \binom n{n-k}$; logo $\binom na = \binom nb \Rightarrow a = b$ ou $a+b = n$.` },
      { tipo: 'Teorema', nome: 'Stifel', md: String.raw`$\binom nk + \binom n{k+1} = \binom{n+1}{k+1}$.` },
      { tipo: 'Teorema', nome: 'Linhas', md: String.raw`$\sum_{k=0}^n\binom nk = 2^n$.` },
      { tipo: 'Teorema', nome: 'Colunas (hóquei)', md: String.raw`$\sum_{i=k}^n\binom ik = \binom{n+1}{k+1}$.` },
      { tipo: 'Teorema', nome: 'Diagonais', md: String.raw`$\sum_{i=0}^{p}\binom{n+i}{i} = \binom{n+p+1}{p}$.` },
      { tipo: 'Teorema', nome: 'Binômio de Newton', md: String.raw`$(a+b)^n = \sum_{k=0}^n\binom nk a^{n-k}b^k$.` },
      { tipo: 'Corolário', nome: 'Pares e ímpares', md: String.raw`$\sum(-1)^k\binom nk = 0$ ($n\ge1$); soma dos de índice par = soma dos de índice ímpar = $2^{n-1}$.` },
      { tipo: 'Fórmula', nome: 'Soma dos coeficientes', md: String.raw`Soma dos coeficientes de $P(x,y,\dots)$ = $P(1,1,\dots)$.` },
      { tipo: 'Teorema', nome: 'Vandermonde', md: String.raw`$\sum_k\binom mk\binom n{r-k} = \binom{m+n}r$; em particular $\sum_k\binom nk^2 = \binom{2n}n$.` },
      { tipo: 'Propriedade', nome: 'Regra do presidente', md: String.raw`$k\binom nk = n\binom{n-1}{k-1}$, logo $\sum k\binom nk = n2^{n-1}$.` },
      { tipo: 'Teorema', nome: 'Multinomial', md: String.raw`$(a+b+c)^n = \sum_{i+j+k=n}\frac{n!}{i!j!k!}a^ib^jc^k$; tem $\binom{n+2}{2}$ termos.` },
      { tipo: 'Proposição', nome: 'Primo divide binomial', md: String.raw`$p$ primo, $0<k<p \Rightarrow p \mid \binom pk$; logo $(a+b)^p \equiv a^p + b^p \pmod p$.` },
    ],
    dicas: [
      String.raw`Coeficiente de $x^m$: escreva o termo geral, junte as potências de $x$ e resolva "expoente $= m$" para $k$.`,
      String.raw`Maior coeficiente: estude a razão $c_{k+1}/c_k$ e veja quando ela é $>1$.`,
      String.raw`Somas com $\binom nk$: tente $x = 1$, $x = -1$ ou $x = 2$ em $(1+x)^n$, ou derive.`,
      String.raw`Somas de polinômios em $k$: reescreva com binomiais ($k(k+1) = 2\binom{k+1}2$) e use o teorema das colunas.`,
      String.raw`Restos de potências: escreva a base como $1 + m$ ou $m - 1$ e expanda.`,
    ],
    erros: [
      String.raw`O $k$-ésimo termo usa $\binom n{k-1}$, não $\binom nk$.`,
      String.raw`Esquecer o sinal em $(a-b)^n$: o fator é $(-b)^k$.`,
      String.raw`Confundir coeficiente binomial com coeficiente numérico do termo (em $(2x+3)^n$ entram potências de 2 e 3).`,
      String.raw`Achar que o maior coeficiente é sempre o termo central (só vale para $(a+b)^n$ com $a,b$ "puros").`,
    ],
  },
};
