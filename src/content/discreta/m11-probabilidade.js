// Módulo 11 — Probabilidade
import { binom, gcd } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- ajudantes (frações exatas) ----------
const red = (p, q) => { const g = gcd(p, q) || 1; return [p / g, q / g]; };
const fr = (p, q) => { const [a, b] = red(p, q); return b === 1 ? String(a) : '\\frac{' + a + '}{' + b + '}'; };
const frs = (p, q) => { const [a, b] = red(p, q); return b === 1 ? String(a) : a + '/' + b; };
const m$ = (s) => '$' + s + '$';

// =====================================================================
// GERADORES
// =====================================================================
export const geradores = {
  'md-gen-prob-dados': {
    modulo: 'probabilidade',
    titulo: 'Soma de dois dados',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const modo = rng.pick(['igual', 'maior', 'menor']);
      const cont = (f) => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (f(a + b)) c++; return c; };
      let s, fav, txt;
      if (modo === 'igual') { s = rng.int(2, 12); fav = cont((x) => x === s); txt = 'igual a ' + s; }
      else if (modo === 'maior') { s = rng.int(4, 11); fav = cont((x) => x >= s); txt = 'maior ou igual a ' + s; }
      else { s = rng.int(3, 10); fav = cont((x) => x <= s); txt = 'menor ou igual a ' + s; }
      const certo = m$(fr(fav, 36));
      const errados = [m$(fr(fav + 1, 36)), m$(fr(Math.max(1, fav - 1), 36)), m$(fr(1, 11)), m$(fr(fav, 21)), m$(fr(fav, 12))];
      const { opcoes, correta } = mcOptions(rng, certo, errados, { fill: () => m$(fr(rng.int(1, 35), 36)) });
      return {
        tipo: 'mc',
        enunciado: 'Dois dados honestos (um azul e um vermelho) são lançados. Qual a probabilidade de a soma dos resultados ser ' + txt + '?',
        opcoes, correta,
        solucao: 'O espaço amostral tem $6 \\cdot 6 = 36$ pares ordenados equiprováveis $(a, b)$. Contando os pares cuja soma é ' + txt + ', encontramos ' + fav + ' casos favoráveis. Logo a probabilidade é ' + m$('\\dfrac{' + fav + '}{36} = ' + fr(fav, 36)) + '. Cuidado: as 11 somas possíveis (2 a 12) NÃO são equiprováveis.',
      };
    },
  },

  'md-gen-prob-urna': {
    modulo: 'probabilidade',
    titulo: 'Urna sem reposição',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const r = rng.int(2, 9), b = rng.int(2, 9), n = r + b;
      const modo = rng.pick(['vermelhas', 'mesma', 'diferentes']);
      const tot = binom(n, 2);
      let fav, txt, expl;
      if (modo === 'vermelhas') { fav = binom(r, 2); txt = 'ambas sejam vermelhas'; expl = '\\binom{' + r + '}{2} = ' + fav; }
      else if (modo === 'mesma') { fav = binom(r, 2) + binom(b, 2); txt = 'ambas tenham a mesma cor'; expl = '\\binom{' + r + '}{2} + \\binom{' + b + '}{2} = ' + fav; }
      else { fav = r * b; txt = 'as duas tenham cores diferentes'; expl = r + ' \\cdot ' + b + ' = ' + fav; }
      return {
        tipo: 'num',
        enunciado: 'Uma urna contém ' + r + ' bolas vermelhas e ' + b + ' bolas azuis. Retiram-se, ao acaso e sem reposição, duas bolas. Qual a probabilidade de que ' + txt + '? (Responda como fração irredutível, por exemplo 3/7.)',
        resposta: frs(fav, tot),
        solucao: 'Como a ordem não importa, o espaço amostral é formado pelos ' + m$('\\binom{' + n + '}{2} = ' + tot) + ' pares de bolas, todos equiprováveis. Casos favoráveis: ' + m$(expl) + '. Probabilidade: ' + m$('\\dfrac{' + fav + '}{' + tot + '} = ' + fr(fav, tot)) + '.',
      };
    },
  },

  'md-gen-prob-bayes': {
    modulo: 'probabilidade',
    titulo: 'Teste diagnóstico (Bayes)',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const p = rng.pick([1, 2, 4, 5, 10, 20]);
      const s = rng.pick([80, 90, 95, 98, 99]);
      const e = rng.pick([80, 90, 95, 98, 99]);
      const num = p * s, den = p * s + (100 - p) * (100 - e);
      const certo = m$(fr(num, den));
      const errados = [m$(fr(s, 100)), m$(fr(p * s, 10000)), m$(fr(e, 100)), m$(fr(den, 10000)), m$(fr(p, 100))];
      const { opcoes, correta } = mcOptions(rng, certo, errados, { fill: () => m$(fr(rng.int(1, 99), 100)) });
      return {
        tipo: 'mc',
        enunciado: 'Uma doença atinge ' + p + '% de uma população. Um exame detecta a doença em ' + s + '% dos doentes (sensibilidade) e dá resultado negativo em ' + e + '% dos sadios (especificidade). Uma pessoa escolhida ao acaso fez o exame e o resultado foi positivo. Qual a probabilidade de que ela esteja doente?',
        opcoes, correta,
        solucao: 'Seja $D$ = "doente" e $+$ = "exame positivo". Pela probabilidade total, ' +
          m$('P(+) = P(D)P(+\\mid D) + P(D^c)P(+\\mid D^c) = \\tfrac{' + p + '}{100}\\cdot\\tfrac{' + s + '}{100} + \\tfrac{' + (100 - p) + '}{100}\\cdot\\tfrac{' + (100 - e) + '}{100} = \\tfrac{' + den + '}{10000}') +
          '. Por Bayes, ' + m$('P(D\\mid +) = \\dfrac{P(D)P(+\\mid D)}{P(+)} = \\dfrac{' + num + '}{' + den + '} = ' + fr(num, den)) +
          '. Pense em 10 000 pessoas: ' + num + ' doentes com positivo contra ' + ((100 - p) * (100 - e)) + ' sadios com falso positivo.',
      };
    },
  },

  'md-gen-prob-binomial': {
    modulo: 'probabilidade',
    titulo: 'Distribuição binomial',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const [a, b, ctx] = rng.pick([[1, 2, 'sair cara em uma moeda honesta'], [1, 6, 'sair 6 em um dado honesto'], [1, 3, 'acertar o alvo'], [1, 4, 'acertar uma questão "chutada" com 4 alternativas'], [2, 3, 'um semáforo estar verde'], [1, 5, 'acertar uma questão "chutada" com 5 alternativas']]);
      const n = rng.int(3, 7), k = rng.int(0, n);
      const num = binom(n, k) * a ** k * (b - a) ** (n - k), den = b ** n;
      return {
        tipo: 'num',
        enunciado: 'Em cada tentativa, a probabilidade de ' + ctx + ' é ' + m$(fr(a, b)) + ', de forma independente das demais. Em ' + n + ' tentativas, qual a probabilidade de ocorrerem exatamente ' + k + ' sucessos? (Responda como fração irredutível.)',
        resposta: frs(num, den),
        solucao: 'É um caso de ensaios de Bernoulli independentes: ' + m$('P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}') + '. Com ' + m$('n=' + n + ',\\ k=' + k + ',\\ p=' + fr(a, b)) + ': ' +
          m$('\\binom{' + n + '}{' + k + '}\\left(' + fr(a, b) + '\\right)^{' + k + '}\\left(' + fr(b - a, b) + '\\right)^{' + (n - k) + '} = \\dfrac{' + binom(n, k) + '\\cdot ' + (a ** k) + '\\cdot ' + ((b - a) ** (n - k)) + '}{' + den + '} = ' + fr(num, den)) + '.',
      };
    },
  },

  'md-gen-prob-pelo-menos-um': {
    modulo: 'probabilidade',
    titulo: 'Pelo menos um sucesso (complementar)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const [d, acao, alvo] = rng.pick([
        [2, 'Uma moeda honesta é lançada', 'cara'],
        [6, 'Um dado honesto é lançado', 'o número 6'],
        [4, 'Uma roleta com 4 setores iguais (um deles azul) é girada', 'azul'],
        [3, 'Uma roleta com 3 setores iguais (um deles azul) é girada', 'azul'],
        [5, 'Uma roleta com 5 setores iguais (um deles azul) é girada', 'azul'],
      ]);
      const n = rng.int(d === 2 ? 3 : 2, 5);
      const den = d ** n, num = den - (d - 1) ** n;
      const certo = m$(fr(num, den));
      const errados = [m$(fr(1, d)), m$(fr(1, den)), m$(fr((d - 1) ** n, den)), m$(fr(n * (d - 1) ** (n - 1), den)), m$(fr(num - 1, den))];
      const { opcoes, correta } = mcOptions(rng, certo, errados, { fill: () => m$(fr(rng.int(1, den + 9), den + 10)) });
      return {
        tipo: 'mc',
        enunciado: acao + ' ' + n + ' vezes. Qual a probabilidade de se obter ' + alvo + ' pelo menos uma vez?',
        opcoes, correta,
        solucao: '"Pelo menos uma vez" é o complementar de "nenhuma vez". Em cada tentativa, a chance de NÃO obter ' + alvo + ' é ' + m$(fr(d - 1, d)) + '; por independência, a chance de não obter em nenhuma das ' + n + ' é ' + m$('\\left(' + fr(d - 1, d) + '\\right)^{' + n + '} = ' + fr((d - 1) ** n, den)) + '. Logo a resposta é ' + m$('1 - ' + fr((d - 1) ** n, den) + ' = ' + fr(num, den)) + '.',
      };
    },
  },

  'md-gen-prob-comissao': {
    modulo: 'probabilidade',
    titulo: 'Comissão ao acaso',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const h = rng.int(3, 8), m = rng.int(3, 7), k = rng.int(3, 4), j = rng.int(1, Math.min(k - 1, m));
      const tot = binom(h + m, k), fav = binom(m, j) * binom(h, k - j);
      return {
        tipo: 'num',
        enunciado: 'Um grupo tem ' + h + ' homens e ' + m + ' mulheres. Sorteia-se uma comissão de ' + k + ' pessoas. Qual a probabilidade de a comissão ter exatamente ' + j + (j === 1 ? ' mulher' : ' mulheres') + '? (Responda como fração irredutível.)',
        resposta: frs(fav, tot),
        solucao: 'Total de comissões (equiprováveis): ' + m$('\\binom{' + (h + m) + '}{' + k + '} = ' + tot) + '. Favoráveis: escolher as mulheres e completar com homens, ' + m$('\\binom{' + m + '}{' + j + '}\\binom{' + h + '}{' + (k - j) + '} = ' + binom(m, j) + '\\cdot ' + binom(h, k - j) + ' = ' + fav) + '. Probabilidade: ' + m$('\\dfrac{' + fav + '}{' + tot + '} = ' + fr(fav, tot)) + '.',
      };
    },
  },

  'md-gen-prob-condicional': {
    modulo: 'probabilidade',
    titulo: 'Condicional com dois dados',
    categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const s = rng.int(4, 10);
      const pares = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) pares.push([a, b]);
      const modo = s % 2 === 0 ? rng.pick(['seis', 'iguais', 'menor']) : rng.pick(['seis', 'menor']);
      let fav, txt;
      if (modo === 'seis') { fav = pares.filter(([a, b]) => a === 6 || b === 6).length; txt = 'pelo menos um dos dados mostre 6'; }
      else if (modo === 'iguais') { fav = pares.filter(([a, b]) => a === b).length; txt = 'os dois dados mostrem o mesmo número'; }
      else { fav = pares.filter(([a]) => a <= 2).length; txt = 'o dado azul mostre 1 ou 2'; }
      const certo = m$(fr(fav, pares.length));
      const errados = [m$(fr(fav, 36)), m$(fr(pares.length, 36)), m$(fr(fav + 1, pares.length + 1)), m$(fr(11, 36)), m$(fr(1, 6))];
      const { opcoes, correta } = mcOptions(rng, certo, errados, { fill: () => m$(fr(rng.int(1, 12), 13)) });
      return {
        tipo: 'mc',
        enunciado: 'Dois dados honestos (um azul e um vermelho) são lançados e sabe-se que a soma obtida foi ' + s + '. Qual a probabilidade de que ' + txt + '?',
        opcoes, correta,
        solucao: 'A informação "soma ' + s + '" reduz o espaço amostral aos ' + pares.length + ' pares (azul, vermelho) ' + m$(pares.map(([a, b]) => '(' + a + ',' + b + ')').join(',\\ ')) + ', igualmente prováveis. Destes, ' + fav + ' satisfazem a condição. Logo ' + m$('P = ' + fr(fav, pares.length)) + '. (Equivale a calcular ' + m$('P(A\\cap B)/P(B)') + '.)',
      };
    },
  },
};

// =====================================================================
// BANCO ESTILO ENQ (questões inéditas, no formato da prova)
// =====================================================================
export const enq = [
  {
    id: 'md-enq-prob-01', modulo: 'probabilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um dado honesto é lançado três vezes. A probabilidade de que os três resultados sejam distintos dois a dois é:`,
    opcoes: [String.raw`$\frac{5}{9}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{5}{54}$`, String.raw`$\frac{4}{9}$`, String.raw`$\frac{2}{3}$`],
    correta: 0,
    solucao: String.raw`Há $6^3 = 216$ resultados ordenados equiprováveis. Com resultados distintos: $6 \cdot 5 \cdot 4 = 120$. Probabilidade: $\frac{120}{216} = \frac{5}{9}$.`,
  },
  {
    id: 'md-enq-prob-02', modulo: 'probabilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Escolhem-se ao acaso dois vértices distintos de um hexágono regular. A probabilidade de que o segmento que os une seja uma diagonal (e não um lado) do hexágono é:`,
    opcoes: [String.raw`$\frac{2}{5}$`, String.raw`$\frac{3}{5}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{2}{3}$`, String.raw`$\frac{1}{5}$`],
    correta: 1,
    solucao: String.raw`Pares de vértices: $\binom{6}{2} = 15$. Lados: 6. Diagonais: $15 - 6 = 9$. Probabilidade: $\frac{9}{15} = \frac{3}{5}$.`,
  },
  {
    id: 'md-enq-prob-03', modulo: 'probabilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Uma fábrica tem duas máquinas. A máquina $A$ produz 60% das peças, das quais 2% são defeituosas; a máquina $B$ produz as demais, das quais 5% são defeituosas. Uma peça escolhida ao acaso é defeituosa. A probabilidade de que ela tenha sido produzida pela máquina $B$ é:`,
    opcoes: [String.raw`$\frac{1}{20}$`, String.raw`$\frac{2}{5}$`, String.raw`$\frac{3}{8}$`, String.raw`$\frac{5}{8}$`, String.raw`$\frac{1}{2}$`],
    correta: 3,
    solucao: String.raw`$P(D) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$. Por Bayes, $P(B \mid D) = \frac{0{,}020}{0{,}032} = \frac{5}{8}$. Embora $B$ produza menos, sua taxa de defeitos maior faz com que ela responda pela maioria das peças defeituosas.`,
  },
  {
    id: 'md-enq-prob-04', modulo: 'probabilidade', tipo: 'mc', categoria: 'conceito', dificuldade: 3, valor: 1,
    enunciado: String.raw`Sejam $A$ e $B$ eventos independentes com $P(A) = \frac{1}{3}$ e $P(A \cup B) = \frac{3}{4}$. Então $P(B)$ vale:`,
    opcoes: [String.raw`$\frac{5}{12}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{5}{8}$`, String.raw`$\frac{2}{3}$`, String.raw`$\frac{3}{8}$`],
    correta: 2,
    solucao: String.raw`Seja $p = P(B)$. Por independência, $P(A \cap B) = \frac{p}{3}$. Então $\frac{3}{4} = \frac{1}{3} + p - \frac{p}{3} = \frac{1}{3} + \frac{2p}{3}$, donde $\frac{2p}{3} = \frac{5}{12}$ e $p = \frac{5}{8}$. Alternativamente: $P(A^c \cap B^c) = \frac{2}{3}(1-p) = \frac{1}{4}$, o que dá o mesmo resultado.`,
  },
  {
    id: 'md-enq-prob-05', modulo: 'probabilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`De uma urna com 10 bolas numeradas de 1 a 10 retiram-se, simultaneamente e ao acaso, 3 bolas. A probabilidade de que o maior número sorteado seja 7 é:`,
    opcoes: [String.raw`$\frac{1}{10}$`, String.raw`$\frac{7}{40}$`, String.raw`$\frac{1}{8}$`, String.raw`$\frac{3}{10}$`, String.raw`$\frac{1}{6}$`],
    correta: 2,
    solucao: String.raw`Total: $\binom{10}{3} = 120$. Para o maior ser 7, a bola 7 deve sair e as outras duas devem ser escolhidas entre $\{1, \dots, 6\}$: $\binom{6}{2} = 15$ modos. Probabilidade: $\frac{15}{120} = \frac{1}{8}$.`,
  },
  {
    id: 'md-enq-prob-06', modulo: 'probabilidade', tipo: 'mc', categoria: 'conceito', dificuldade: 3, valor: 1,
    enunciado: String.raw`Lançam-se duas moedas honestas. Considere os eventos $A$: "a primeira dá cara", $B$: "a segunda dá cara" e $C$: "as duas dão o mesmo resultado". É correto afirmar que:`,
    opcoes: [
      String.raw`$A$, $B$ e $C$ são mutuamente independentes.`,
      String.raw`$A$ e $C$ não são independentes.`,
      String.raw`$A$, $B$ e $C$ são independentes dois a dois, mas não mutuamente independentes.`,
      String.raw`$A$ e $B$ são mutuamente exclusivos.`,
      String.raw`$P(A \cap B \cap C) = \frac{1}{8}$.`,
    ],
    correta: 2,
    solucao: String.raw`$\Omega = \{CC, CK, KC, KK\}$ (C = cara, K = coroa). $P(A)=P(B)=P(C)=\frac{1}{2}$; $A\cap B = A \cap C = B \cap C = \{CC\}$, cada um com probabilidade $\frac14 = \frac12 \cdot \frac12$: independência dois a dois. Mas $A \cap B \cap C = \{CC\}$ tem probabilidade $\frac14 \neq \frac18 = P(A)P(B)P(C)$.`,
  },
  {
    id: 'md-enq-prob-07', modulo: 'probabilidade', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Lançam-se $n \geq 1$ moedas honestas, de forma independente.`,
    itens: [
      { enunciado: String.raw`(a) Mostre que a probabilidade de se obterem exatamente $k$ caras é $\binom{n}{k} / 2^n$, para $0 \le k \le n$.`, valor: 0.5,
        solucao: String.raw`Os resultados são as $2^n$ sequências de caras e coroas, todas com probabilidade $(1/2)^n$ por independência. Uma sequência com exatamente $k$ caras fica determinada pela escolha das $k$ posições em que saem caras: $\binom{n}{k}$ sequências. Logo a probabilidade é $\binom{n}{k}/2^n$.` },
      { enunciado: String.raw`(b) Prove que a probabilidade de o número de caras ser par é exatamente $\frac{1}{2}$.`, valor: 0.75,
        solucao: String.raw`Pelo binômio de Newton, $(1+1)^n = \sum_k \binom{n}{k} = 2^n$ e $(1-1)^n = \sum_k (-1)^k\binom{n}{k} = 0$ (pois $n \ge 1$). Somando, $2\sum_{k \text{ par}} \binom{n}{k} = 2^n$, isto é, $\sum_{k \text{ par}} \binom{n}{k} = 2^{n-1}$. Pelo item (a), a probabilidade pedida é $\frac{2^{n-1}}{2^n} = \frac{1}{2}$.` },
    ],
    rubrica: ['0,25: identifica o espaço amostral com $2^n$ sequências equiprováveis.', '0,25: conta as sequências com $k$ caras por $\\binom{n}{k}$.', '0,25: usa $(1+1)^n$ e $(1-1)^n$ (ou bijeção que troca o resultado da 1ª moeda).', '0,25: conclui que a soma dos binomiais de índice par é $2^{n-1}$.', '0,25: conclui a probabilidade $1/2$, observando a necessidade de $n \\ge 1$.'],
    solucao: String.raw`Alternativa elegante para (b): a função que troca o resultado da primeira moeda é uma bijeção entre sequências com número par e com número ímpar de caras; logo há $2^{n-1}$ de cada tipo.`,
  },
  {
    id: 'md-enq-prob-08', modulo: 'probabilidade', tipo: 'aberta', categoria: 'calculo', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Uma doença atinge 2% de uma população. Um exame tem sensibilidade de 95% (dá positivo em 95% dos doentes) e especificidade de 90% (dá negativo em 90% dos sadios).`,
    itens: [
      { enunciado: String.raw`(a) Calcule a probabilidade de uma pessoa escolhida ao acaso ter exame positivo.`, valor: 0.5,
        solucao: String.raw`Probabilidade total: $P(+) = 0{,}02 \cdot 0{,}95 + 0{,}98 \cdot 0{,}10 = 0{,}019 + 0{,}098 = 0{,}117$.` },
      { enunciado: String.raw`(b) Sabendo que o exame de uma pessoa deu positivo, calcule a probabilidade de ela estar doente.`, valor: 0.5,
        solucao: String.raw`Bayes: $P(D \mid +) = \frac{0{,}019}{0{,}117} = \frac{19}{117} \approx 16{,}2\%$. Apesar do exame "bom", a maioria dos positivos é falso positivo, porque há muito mais sadios do que doentes.` },
      { enunciado: String.raw`(c) A pessoa repete o exame (resultado independente do primeiro, dado o estado de saúde) e obtém novo positivo. Qual a nova probabilidade de estar doente?`, valor: 0.25,
        solucao: String.raw`Agora a probabilidade de partida é $\frac{19}{117}$. $P(D \mid ++) = \frac{\frac{19}{117}\cdot 0{,}95}{\frac{19}{117}\cdot 0{,}95 + \frac{98}{117}\cdot 0{,}10} = \frac{18{,}05}{27{,}85} = \frac{361}{557} \approx 64{,}8\%$. (O mesmo valor sai direto: $\frac{0{,}02\cdot 0{,}95^2}{0{,}02 \cdot 0{,}95^2 + 0{,}98 \cdot 0{,}1^2}$.)` },
    ],
    rubrica: ['0,25: define eventos e escreve a probabilidade total.', '0,25: obtém $P(+) = 0{,}117$.', '0,25: aplica Bayes corretamente.', '0,25: obtém $19/117 \\approx 16{,}2\\%$.', '0,25: atualiza a probabilidade com o segundo exame e obtém $\\approx 64{,}8\\%$.'],
    solucao: String.raw`Ver itens. A ideia central é que a probabilidade a posteriori depende fortemente da prevalência (probabilidade a priori).`,
  },
  {
    id: 'md-enq-prob-09', modulo: 'probabilidade', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Sejam $A$ e $B$ eventos de um espaço de probabilidade.`,
    itens: [
      { enunciado: String.raw`(a) Usando os axiomas e a fórmula $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, prove que $P(A \cap B) \geq P(A) + P(B) - 1$.`, valor: 0.5,
        solucao: String.raw`Como $P(A \cup B) \le 1$ (todo evento tem probabilidade no máximo 1), temos $P(A) + P(B) - P(A \cap B) \le 1$, ou seja, $P(A \cap B) \ge P(A) + P(B) - 1$.` },
      { enunciado: String.raw`(b) Se $P(A) = 0{,}8$ e $P(B) = 0{,}9$, mostre que $A$ e $B$ não podem ser mutuamente exclusivos e determine todos os valores possíveis de $P(A \cap B)$.`, valor: 0.75,
        solucao: String.raw`Por (a), $P(A \cap B) \ge 0{,}7 > 0$, logo $A \cap B \ne \emptyset$: não são exclusivos. Além disso, $A \cap B \subset A$ dá $P(A\cap B) \le 0{,}8$. Assim $0{,}7 \le P(A \cap B) \le 0{,}8$. Todos esses valores ocorrem: tome $\Omega = [0,1]$ com a probabilidade dada pelo comprimento, $A = [0;\ 0{,}8]$ e $B = [t;\ t + 0{,}9]$ com $0 \le t \le 0{,}1$; então $P(A \cap B) = 0{,}8 - t$ percorre $[0{,}7;\ 0{,}8]$.` },
    ],
    rubrica: ['0,25: usa $P(A\\cup B) \\le 1$.', '0,25: conclui a desigualdade.', '0,25: conclui que $P(A\\cap B) \\geq 0{,}7 > 0$, logo não exclusivos.', '0,25: obtém a cota superior $0{,}8$ por monotonia.', '0,25: justifica que todos os valores do intervalo são atingidos (exemplo).'],
    solucao: String.raw`Esta é a desigualdade de Bonferroni para dois eventos.`,
  },
  {
    id: 'md-enq-prob-10', modulo: 'probabilidade', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Uma urna contém $n$ bolas numeradas de 1 a $n$. Retiram-se $k$ bolas, uma a uma, COM reposição ($1 \le k \le n$), anotando os números.`,
    itens: [
      { enunciado: String.raw`(a) Mostre que a probabilidade de todos os números anotados serem distintos é $p_k = \dfrac{n!}{(n-k)!\, n^k}$.`, valor: 0.5,
        solucao: String.raw`Há $n^k$ sequências equiprováveis. As de termos distintos são arranjos: $n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$. Daí $p_k = \frac{n!}{(n-k)!\,n^k}$.` },
      { enunciado: String.raw`(b) Para $n = 6$ (um dado), determine o menor $k$ para o qual a probabilidade de haver pelo menos uma repetição supera $\frac{1}{2}$.`, valor: 0.75,
        solucao: String.raw`Repetição $= 1 - p_k$. $p_2 = \frac{30}{36} = \frac56$; $p_3 = \frac{120}{216} = \frac{5}{9} \approx 0{,}556$, logo $1 - p_3 \approx 0{,}444 < \frac12$; $p_4 = \frac{360}{1296} = \frac{5}{18} \approx 0{,}278$, logo $1 - p_4 \approx 0{,}722 > \frac12$. Como $p_k$ é decrescente em $k$ ($p_{k+1} = p_k\cdot\frac{n-k}{n}$), o menor $k$ é $4$.` },
    ],
    rubrica: ['0,25: espaço amostral com $n^k$ sequências equiprováveis.', '0,25: conta os arranjos e obtém $p_k$.', '0,25: usa o complementar.', '0,25: calcula $p_3$ e $p_4$ corretamente.', '0,25: conclui $k = 4$ justificando a monotonia.'],
    solucao: String.raw`Este é o "problema do aniversário" em miniatura: com $n = 365$, o menor $k$ é 23.`,
  },
];

// =====================================================================
// SVG da árvore de probabilidades
// =====================================================================
const arvoreSvg = `<svg viewBox="0 0 480 245" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="1.6" fill="none">
    <line x1="40" y1="120" x2="170" y2="60"/>
    <line x1="40" y1="120" x2="170" y2="180"/>
    <line x1="200" y1="60" x2="320" y2="30"/>
    <line x1="200" y1="60" x2="320" y2="90"/>
    <line x1="200" y1="180" x2="320" y2="150"/>
    <line x1="200" y1="180" x2="320" y2="210"/>
  </g>
  <circle cx="40" cy="120" r="6" fill="var(--accent)"/>
  <g fill="currentColor" font-size="13">
    <text x="88" y="78">0,01</text>
    <text x="88" y="172">0,99</text>
    <text x="176" y="64" font-weight="bold">D</text>
    <text x="172" y="184" font-weight="bold">não D</text>
    <text x="236" y="36">0,99</text>
    <text x="236" y="96">0,01</text>
    <text x="236" y="156">0,05</text>
    <text x="236" y="216">0,95</text>
    <text x="326" y="34" fill="var(--accent)">+ : 0,0099</text>
    <text x="326" y="94">− : 0,0001</text>
    <text x="326" y="154" fill="var(--accent)">+ : 0,0495</text>
    <text x="326" y="214">− : 0,9405</text>
  </g>
  <text x="150" y="240" font-size="11" fill="var(--ink-2)">P(D | +) = 0,0099 / (0,0099 + 0,0495) = 1/6</text>
</svg>`;

// =====================================================================
// MÓDULO
// =====================================================================
export default {
  id: 'probabilidade',
  titulo: 'Probabilidade',
  nivel: 4,
  duracao: 70,
  resumo: 'Do lançamento de uma moeda ao teorema de Bayes: espaço amostral, contagem, probabilidade condicional, independência e distribuição binomial.',
  objetivos: [
    'Modelar um experimento aleatório com espaço amostral e eventos.',
    'Calcular probabilidades em espaços equiprováveis usando as técnicas de contagem.',
    'Demonstrar as propriedades básicas a partir dos axiomas de Kolmogorov.',
    'Usar probabilidade condicional, regra do produto, árvores, probabilidade total e Bayes.',
    'Reconhecer e testar independência de eventos (inclusive de três eventos).',
    'Aplicar a distribuição binomial e o truque do complementar ("pelo menos um").',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Medindo a incerteza',
      md: String.raw`Jogue uma moeda. Antes de ela cair, você não sabe o resultado — mas sabe muito sobre ele: só há dois resultados possíveis, e nenhum tem motivo para ser preferido. A **probabilidade** é a matemática que transforma essa intuição em números.

Um **experimento aleatório** é qualquer processo que, repetido nas mesmas condições, pode dar resultados diferentes: lançar um dado, sortear uma carta, escolher uma pessoa ao acaso para um exame. O que torna o assunto interessante é que, embora cada resultado individual seja imprevisível, o comportamento *em média* é muito regular.

Neste módulo vamos subir os degraus com calma: primeiro aprenderemos a descrever um experimento (espaço amostral e eventos); depois, a medir chances contando casos; em seguida, a raciocinar com informação parcial (probabilidade condicional e Bayes); e, por fim, a lidar com repetições independentes (binomial). Tudo o que você aprendeu de contagem nos módulos anteriores vai ser usado aqui.`,
    },
    {
      tipo: 'definicao', titulo: 'Espaço amostral e evento',
      md: String.raw`O **espaço amostral** $\Omega$ é o conjunto de todos os resultados possíveis do experimento. Um **evento** é qualquer subconjunto de $\Omega$.

- Moeda: $\Omega = \{\text{cara}, \text{coroa}\}$.
- Dado: $\Omega = \{1, 2, 3, 4, 5, 6\}$; o evento "sair par" é $A = \{2, 4, 6\}$.
- Dois dados (um azul, um vermelho): $\Omega = \{(a, b) : 1 \le a, b \le 6\}$, com $36$ pares ordenados.

Dizemos que o evento $A$ **ocorreu** quando o resultado do experimento pertence a $A$. O evento $\emptyset$ é o **impossível**; o evento $\Omega$ é o **certo**.`,
    },
    {
      tipo: 'texto', titulo: 'A linguagem dos conjuntos vira linguagem de eventos',
      md: String.raw`Como eventos são conjuntos, as operações de conjuntos ganham significado probabilístico:

| Conjuntos | Eventos | Nome |
|---|---|---|
| $A \cup B$ | ocorre $A$ **ou** $B$ (ou ambos) | união |
| $A \cap B$ | ocorrem $A$ **e** $B$ | interseção |
| $A^c = \Omega \setminus A$ | **não** ocorre $A$ | complementar |
| $A \cap B = \emptyset$ | $A$ e $B$ não ocorrem juntos | mutuamente exclusivos |
| $A \subset B$ | se ocorre $A$, ocorre $B$ | $A$ implica $B$ |

As leis de De Morgan dizem, por exemplo, que "não ($A$ ou $B$)" é o mesmo que "(não $A$) e (não $B$)": $(A \cup B)^c = A^c \cap B^c$. Isso será a base do truque do complementar.`,
    },
    {
      tipo: 'definicao', titulo: 'Probabilidade clássica (de Laplace)',
      md: String.raw`Se $\Omega$ é finito e todos os seus resultados são **igualmente prováveis** (equiprováveis), a probabilidade de um evento $A$ é
$$P(A) = \frac{|A|}{|\Omega|} = \frac{\text{número de casos favoráveis}}{\text{número de casos possíveis}}.$$
Com isso, *calcular probabilidades vira contar*. Exemplo: no dado, $P(\text{par}) = \frac{3}{6} = \frac12$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — soma 7 com dois dados',
      md: String.raw`Lançam-se dois dados honestos. Qual a probabilidade de a soma ser 7? E de ser 12?`,
      solucao: String.raw`**Passo 1 — espaço amostral.** Distinga os dados (azul e vermelho). Os resultados são os pares $(a, b)$: $6 \cdot 6 = 36$ pares, todos equiprováveis.

**Passo 2 — favoráveis para soma 7.** $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$: são 6 pares.

**Passo 3.** $P(\text{soma } 7) = \frac{6}{36} = \frac{1}{6}$.

**Soma 12:** só $(6,6)$, logo $P = \frac{1}{36}$. Repare: as somas não têm a mesma chance! A soma 7 é seis vezes mais provável que a soma 12.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Lançam-se duas moedas honestas. Qual a probabilidade de sair exatamente uma cara?`,
      opcoes: [String.raw`$\frac{1}{3}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{3}{4}$`],
      correta: 1,
      explicacao: String.raw`$\Omega = \{CC, CK, KC, KK\}$, equiprováveis. Exatamente uma cara: $CK$ e $KC$, logo $\frac{2}{4} = \frac12$. A resposta $\frac13$ vem do erro de tratar "0, 1 ou 2 caras" como equiprováveis.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Equiprovável é hipótese, não fato automático.** O erro clássico (atribuído até a d'Alembert, no século XVIII) é listar resultados *não* equiprováveis e dividir. "Soma 2, 3, ..., 12" são 11 resultados, mas $P(\text{soma } 7) \neq \frac{1}{11}$. Regra prática: **distinga os objetos** (dado azul e dado vermelho, moeda 1 e moeda 2) — assim os resultados elementares ficam equiprováveis.`,
    },
    { tipo: 'widget', widget: 'SimuladorDados', props: {} },
    {
      tipo: 'definicao', titulo: 'Definição axiomática (Kolmogorov)',
      md: String.raw`Nem todo experimento tem resultados equiprováveis (um dado viciado, por exemplo). A definição geral, proposta por Kolmogorov em 1933, diz apenas quais *regras* uma probabilidade deve obedecer. Uma **probabilidade** em $\Omega$ é uma função $P$ que associa a cada evento $A$ um número $P(A)$ tal que:

1. $P(A) \geq 0$ para todo evento $A$;
2. $P(\Omega) = 1$;
3. se $A_1, A_2, \dots$ são dois a dois mutuamente exclusivos, $P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots$ (vale para uniões finitas e enumeráveis).

A probabilidade clássica $|A|/|\Omega|$ satisfaz os três axiomas — é um caso particular.`,
    },
    {
      tipo: 'teorema', titulo: 'Propriedades básicas',
      md: String.raw`Para quaisquer eventos $A, B$:
1. $P(\emptyset) = 0$;
2. $P(A^c) = 1 - P(A)$;
3. se $A \subset B$, então $P(A) \le P(B)$; em particular, $0 \le P(A) \le 1$;
4. $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      prova: String.raw`**(1)** $\Omega = \Omega \cup \emptyset$, e $\Omega$, $\emptyset$ são exclusivos. Pelo axioma 3, $P(\Omega) = P(\Omega) + P(\emptyset)$, logo $P(\emptyset) = 0$.

**(2)** $A$ e $A^c$ são exclusivos e $A \cup A^c = \Omega$. Pelos axiomas 3 e 2: $P(A) + P(A^c) = 1$.

**(3)** Se $A \subset B$, escreva $B = A \cup (B \setminus A)$, união disjunta. Então $P(B) = P(A) + P(B \setminus A) \ge P(A)$, pois $P(B \setminus A) \ge 0$ (axioma 1). Como todo $A \subset \Omega$, $P(A) \le 1$.

**(4)** Decomponha em pedaços disjuntos: $A \cup B = A \cup (B \setminus A)$ e $B = (A \cap B) \cup (B \setminus A)$. Pelo axioma 3:
$P(A \cup B) = P(A) + P(B \setminus A)$ e $P(B) = P(A \cap B) + P(B \setminus A)$.
Subtraindo para eliminar $P(B \setminus A)$: $P(A \cup B) - P(B) = P(A) - P(A \cap B)$, que é a fórmula. A ideia é a mesma do princípio da inclusão-exclusão: ao somar $P(A)$ e $P(B)$, a interseção foi contada duas vezes.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — ás ou copas',
      md: String.raw`De um baralho comum de 52 cartas (4 naipes de 13 cartas) retira-se uma carta ao acaso. Qual a probabilidade de ser um ás ou uma carta de copas?`,
      solucao: String.raw`Sejam $A$ = "ás" e $C$ = "copas". $P(A) = \frac{4}{52}$, $P(C) = \frac{13}{52}$ e $A \cap C$ = "ás de copas", com $P = \frac{1}{52}$.

Pela propriedade (4): $P(A \cup C) = \frac{4 + 13 - 1}{52} = \frac{16}{52} = \frac{4}{13}$.

Quem soma direto $\frac{4}{52} + \frac{13}{52}$ conta o ás de copas duas vezes.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — contagem a serviço da probabilidade',
      md: String.raw`(a) Uma urna tem 5 bolas vermelhas e 3 azuis. Tiram-se 2 bolas sem reposição. Qual a probabilidade de ambas serem vermelhas?

(b) De um grupo com 6 homens e 4 mulheres sorteia-se uma comissão de 3 pessoas. Qual a probabilidade de ela ter exatamente 2 mulheres?`,
      solucao: String.raw`**(a)** Como a ordem não importa, use combinações nos dois lugares (casos possíveis e favoráveis): $|\Omega| = \binom{8}{2} = 28$ e favoráveis $\binom{5}{2} = 10$. Logo $P = \frac{10}{28} = \frac{5}{14}$.

*Conferindo pela ordem:* $\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$. Mesmo resultado — o importante é ser **coerente**: se contar com ordem no denominador, conte com ordem no numerador.

**(b)** $|\Omega| = \binom{10}{3} = 120$. Favoráveis: escolha as 2 mulheres ($\binom{4}{2} = 6$) e o homem ($\binom{6}{1} = 6$): $36$. Logo $P = \frac{36}{120} = \frac{3}{10}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $P(A) = 0{,}5$, $P(B) = 0{,}4$ e $P(A \cup B) = 0{,}7$, quanto vale $P(A \cap B)$?`,
      opcoes: [String.raw`$0{,}1$`, String.raw`$0{,}2$`, String.raw`$0{,}3$`, String.raw`$0{,}9$`],
      correta: 1,
      explicacao: String.raw`$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0{,}5 + 0{,}4 - 0{,}7 = 0{,}2$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**"Pelo menos um" pede o complementar.** O evento "pelo menos um sucesso" tem muitos casos (1 sucesso, 2 sucessos, ...); seu complementar, "nenhum sucesso", tem um só. Exemplo: em 4 lançamentos de um dado, $P(\text{pelo menos um } 6) = 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 51{,}8\%$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — o problema do aniversário',
      md: String.raw`Numa sala com $k$ pessoas (ignore anos bissextos e suponha os 365 dias equiprováveis), qual a probabilidade de pelo menos duas fazerem aniversário no mesmo dia? Quantas pessoas são necessárias para que essa probabilidade passe de 50%?`,
      solucao: String.raw`**Complementar:** todos os aniversários distintos. As listas de aniversários são $365^k$ sequências equiprováveis; as de datas distintas são arranjos $365 \cdot 364 \cdots (365 - k + 1)$. Assim
$$P(\text{repetição}) = 1 - \frac{365 \cdot 364 \cdots (365-k+1)}{365^k}.$$
Calculando: $k = 10$ dá $\approx 11{,}7\%$; $k = 22$ dá $\approx 47{,}6\%$; $k = 23$ dá $\approx 50{,}7\%$. Bastam **23 pessoas**! A intuição falha porque pensamos em "alguém fazer aniversário no *meu* dia", mas o que conta são os $\binom{23}{2} = 253$ *pares* de pessoas.`,
    },
    {
      tipo: 'definicao', titulo: 'Probabilidade condicional e regra do produto',
      md: String.raw`Muitas vezes recebemos uma informação parcial: "o resultado foi par". Isso **encolhe o espaço amostral** para $B$. A probabilidade de $A$ **dado** $B$ (com $P(B) > 0$) é
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
Em espaços equiprováveis, $P(A \mid B) = \frac{|A \cap B|}{|B|}$: contamos só dentro de $B$.

Isolando a interseção obtemos a **regra do produto**:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A),$$
e, para três eventos, $P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)$. É exatamente o que fazemos ao multiplicar ao longo de um caminho numa árvore.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — o paradoxo dos dois filhos',
      md: String.raw`Uma família tem dois filhos. Sabe-se que **pelo menos um** é menino. Qual a probabilidade de os dois serem meninos? (Suponha cada filho menino ou menina com probabilidade $\frac12$, independentemente.)`,
      solucao: String.raw`Espaço amostral, por ordem de nascimento: $\{MM, MF, FM, FF\}$, equiprováveis.

Condição $B$ = "pelo menos um menino" $= \{MM, MF, FM\}$. Evento $A$ = "dois meninos" $= \{MM\}$.

$P(A \mid B) = \frac{|A \cap B|}{|B|} = \frac{1}{3}$.

Muita gente responde $\frac12$ — que seria a resposta para "o **mais velho** é menino" (aí $B = \{MM, MF\}$). Pequenas diferenças no enunciado mudam a condição e, portanto, a resposta.`,
    },
    { tipo: 'figura', svg: arvoreSvg, legenda: 'Árvore de probabilidades para um teste com prevalência 1%, sensibilidade 99% e especificidade 95%. Multiplica-se ao longo dos caminhos (regra do produto) e somam-se os caminhos que terminam em "+" (probabilidade total).' },
    {
      tipo: 'teorema', titulo: 'Probabilidade total e teorema de Bayes',
      md: String.raw`Sejam $B_1, \dots, B_n$ eventos dois a dois exclusivos, com $B_1 \cup \cdots \cup B_n = \Omega$ (uma **partição**) e $P(B_i) > 0$. Então, para todo evento $A$:
$$P(A) = \sum_{i=1}^n P(B_i)\,P(A \mid B_i) \quad \text{(probabilidade total)}$$
e, se $P(A) > 0$,
$$P(B_j \mid A) = \frac{P(B_j)\,P(A \mid B_j)}{\sum_{i=1}^n P(B_i)\,P(A \mid B_i)} \quad \text{(Bayes)}.$$`,
      prova: String.raw`**Probabilidade total.** Como os $B_i$ cobrem $\Omega$, $A = (A \cap B_1) \cup \cdots \cup (A \cap B_n)$, e esses pedaços são dois a dois exclusivos (porque os $B_i$ são). Pelo axioma 3, $P(A) = \sum P(A \cap B_i)$, e pela regra do produto cada parcela é $P(B_i) P(A \mid B_i)$.

**Bayes.** Pela definição de condicional e pela regra do produto,
$P(B_j \mid A) = \frac{P(A \cap B_j)}{P(A)} = \frac{P(B_j) P(A \mid B_j)}{P(A)}$; basta substituir $P(A)$ pela probabilidade total. Na árvore: Bayes é "o peso do caminho que interessa dividido pela soma dos pesos de todos os caminhos que levam a $A$".`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — o falso positivo',
      md: String.raw`Uma doença atinge 1% da população. Um exame acerta 99% dos doentes (dá positivo) e 95% dos sadios (dá negativo). Seu exame deu positivo. Qual a probabilidade de você estar doente?`,
      solucao: String.raw`Seja $D$ = "doente". Dados: $P(D) = 0{,}01$, $P(+ \mid D) = 0{,}99$, $P(+ \mid D^c) = 0{,}05$.

**Probabilidade total:** $P(+) = 0{,}01 \cdot 0{,}99 + 0{,}99 \cdot 0{,}05 = 0{,}0099 + 0{,}0495 = 0{,}0594$.

**Bayes:** $P(D \mid +) = \frac{0{,}0099}{0{,}0594} = \frac{1}{6} \approx 16{,}7\%$.

**Intuição com 10 000 pessoas:** 100 doentes, dos quais 99 dão positivo; 9 900 sadios, dos quais 495 dão falso positivo. Dos $99 + 495 = 594$ positivos, só 99 estão doentes: $\frac{99}{594} = \frac16$. Doença rara + exame imperfeito = muitos falsos positivos.`,
    },
    { tipo: 'widget', widget: 'ArvoreBayes', props: {} },
    {
      tipo: 'quiz',
      pergunta: String.raw`Duas urnas: a I tem 2 bolas brancas e 3 pretas; a II tem 4 brancas e 1 preta. Escolhe-se uma urna com uma moeda honesta e tira-se uma bola, que é branca. Qual a probabilidade de ter vindo da urna II?`,
      opcoes: [String.raw`$\frac{1}{2}$`, String.raw`$\frac{4}{5}$`, String.raw`$\frac{2}{3}$`, String.raw`$\frac{3}{5}$`],
      correta: 2,
      explicacao: String.raw`$P(\text{branca}) = \frac12\cdot\frac25 + \frac12\cdot\frac45 = \frac35$. Bayes: $P(\text{II} \mid \text{branca}) = \frac{\frac12 \cdot \frac45}{\frac35} = \frac{2/5}{3/5} = \frac23$.`,
    },
    {
      tipo: 'definicao', titulo: 'Eventos independentes',
      md: String.raw`Intuitivamente, $A$ e $B$ são independentes quando saber que $B$ ocorreu não muda a chance de $A$: $P(A \mid B) = P(A)$. Para incluir o caso $P(B) = 0$, a definição oficial é:
$$A \text{ e } B \text{ são independentes} \iff P(A \cap B) = P(A)\,P(B).$$
Três eventos $A, B, C$ são **(mutuamente) independentes** quando valem **as quatro** igualdades
$$P(A\cap B) = P(A)P(B),\quad P(A \cap C) = P(A)P(C),\quad P(B \cap C) = P(B)P(C),$$
$$P(A \cap B \cap C) = P(A)P(B)P(C).$$
As três primeiras sozinhas definem independência **dois a dois**, que é mais fraca.`,
    },
    {
      tipo: 'teorema', titulo: 'Independência passa para os complementares',
      md: String.raw`Se $A$ e $B$ são independentes, então também são independentes $A$ e $B^c$, $A^c$ e $B$, e $A^c$ e $B^c$.`,
      prova: String.raw`$A$ é a união disjunta de $A \cap B$ e $A \cap B^c$, logo
$P(A \cap B^c) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)\,(1 - P(B)) = P(A)\,P(B^c)$.
Isso prova a independência de $A$ e $B^c$. Trocando os papéis de $A$ e $B$, obtemos $A^c$ e $B$; aplicando o resultado ao par independente $(A, B^c)$, obtemos $A^c$ e $B^c$. É por isso que, no truque do "pelo menos um", podemos multiplicar as probabilidades de **não** ocorrer.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 7 — dois a dois não basta',
      md: String.raw`Lançam-se duas moedas honestas. $A$ = "1ª é cara", $B$ = "2ª é cara", $C$ = "as duas iguais". Mostre que $A, B, C$ são independentes dois a dois, mas não mutuamente independentes.`,
      solucao: String.raw`$\Omega = \{CC, CK, KC, KK\}$. $A = \{CC, CK\}$, $B = \{CC, KC\}$, $C = \{CC, KK\}$; cada um tem probabilidade $\frac12$.

**Dois a dois:** $A \cap B = A \cap C = B \cap C = \{CC\}$, com probabilidade $\frac14 = \frac12 \cdot \frac12$. Ok.

**Mútua:** $A \cap B \cap C = \{CC\}$, com probabilidade $\frac14$, mas $P(A)P(B)P(C) = \frac18$. Falha.

Interpretação: conhecendo $A$ e $B$ juntos, sabemos com certeza se $C$ ocorreu — ainda que cada um sozinho não dê informação sobre $C$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Independente não é o mesmo que mutuamente exclusivo — é quase o oposto!** Se $A \cap B = \emptyset$ com $P(A) > 0$ e $P(B) > 0$, então $P(A \cap B) = 0 \neq P(A)P(B)$: eles **não** são independentes. Afinal, saber que $A$ ocorreu garante que $B$ não ocorreu — isso é muita informação.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`$A$ e $B$ são eventos com $P(A) = 0{,}3$ e $P(B) = 0{,}5$. Se $A$ e $B$ são independentes, quanto vale $P(A \cup B)$?`,
      opcoes: [String.raw`$0{,}8$`, String.raw`$0{,}15$`, String.raw`$0{,}65$`, String.raw`$0{,}35$`],
      correta: 2,
      explicacao: String.raw`$P(A \cap B) = 0{,}3 \cdot 0{,}5 = 0{,}15$, então $P(A \cup B) = 0{,}3 + 0{,}5 - 0{,}15 = 0{,}65$. Ou: $1 - P(A^c)P(B^c) = 1 - 0{,}7 \cdot 0{,}5 = 0{,}65$.`,
    },
    {
      tipo: 'teorema', titulo: 'Distribuição binomial',
      md: String.raw`Repete-se $n$ vezes, de forma independente, um experimento com dois resultados: **sucesso** (probabilidade $p$) e **fracasso** (probabilidade $1-p$) — são os **ensaios de Bernoulli**. Se $X$ é o número de sucessos, então
$$P(X = k) = \binom{n}{k}\,p^k\,(1-p)^{n-k}, \qquad k = 0, 1, \dots, n.$$`,
      prova: String.raw`Um resultado do experimento é uma sequência de $n$ letras S/F. Por independência (regra do produto), uma sequência específica com $k$ letras S e $n - k$ letras F tem probabilidade $p^k (1-p)^{n-k}$ — não importa a ordem das letras. O evento "$X = k$" é a união disjunta de todas essas sequências, e há $\binom{n}{k}$ delas (escolhem-se as $k$ posições dos sucessos). Somando, obtemos a fórmula.

**Conferência:** pelo binômio de Newton, $\sum_{k=0}^n \binom{n}{k}p^k(1-p)^{n-k} = (p + (1-p))^n = 1^n = 1$, como deve ser.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 8 — chutando a prova',
      md: String.raw`Uma prova tem 6 questões de múltipla escolha com 3 alternativas cada. Um aluno chuta todas. Qual a probabilidade de acertar exatamente 2? E de acertar pelo menos uma?`,
      solucao: String.raw`Cada questão é um ensaio de Bernoulli com $p = \frac13$, independentes; $n = 6$.

**Exatamente 2:** $\binom{6}{2}\left(\frac13\right)^2\left(\frac23\right)^4 = 15 \cdot \frac19 \cdot \frac{16}{81} = \frac{240}{729} = \frac{80}{243} \approx 32{,}9\%$.

**Pelo menos uma:** complementar de "nenhuma": $1 - \left(\frac23\right)^6 = 1 - \frac{64}{729} = \frac{665}{729} \approx 91{,}2\%$.`,
    },
    { tipo: 'widget', widget: 'BinomialGrafico', props: { n: 10, p: 0.5 } },
    {
      tipo: 'exemplo', titulo: 'Exemplo 9 — Monty Hall',
      md: String.raw`Num programa de TV há 3 portas: atrás de uma há um carro, atrás das outras, bodes. Você escolhe uma porta. O apresentador, **que sabe onde está o carro**, abre sempre uma das outras portas com um bode e oferece a troca. Vale a pena trocar?`,
      solucao: String.raw`**Sim: trocando, você ganha com probabilidade $\frac23$.**

Suponha que você escolheu a porta 1. Há três casos equiprováveis para o carro:
- carro na porta 1 (prob. $\frac13$): trocando, você **perde**;
- carro na porta 2 (prob. $\frac13$): o apresentador é *obrigado* a abrir a 3; trocando, você **ganha**;
- carro na porta 3 (prob. $\frac13$): ele abre a 2; trocando, você **ganha**.

Logo $P(\text{ganhar trocando}) = \frac23$ e $P(\text{ganhar mantendo}) = \frac13$. O erro comum ("sobraram duas portas, então $\frac12$") ignora que a escolha do apresentador **não é aleatória**: ela carrega informação. A sua escolha inicial acerta com $\frac13$ — e nada que o apresentador faça muda isso.`,
    },
    {
      tipo: 'texto', titulo: 'Uma espiada no valor esperado',
      md: String.raw`Se uma quantidade aleatória $X$ assume os valores $x_1, \dots, x_m$ com probabilidades $p_1, \dots, p_m$, o seu **valor esperado** (ou média, ou esperança) é
$$E(X) = x_1 p_1 + x_2 p_2 + \cdots + x_m p_m.$$
É a média ponderada dos valores, e representa o que se obtém "em média" após muitas repetições.

- Dado honesto: $E = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{7}{2} = 3{,}5$ (um valor que nunca sai!).
- Aposta: paga-se 1 real para lançar um dado; se sair 6, recebe-se 5 reais. Ganho líquido: $+4$ com prob. $\frac16$ e $-1$ com prob. $\frac56$. $E = \frac46 - \frac56 = -\frac16$: em média, perde-se cerca de 17 centavos por jogada.
- Na binomial, $E(X) = np$: em 6 chutes com $p = \frac13$, espera-se acertar 2 questões.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**A falácia do jogador.** Após cinco caras seguidas numa moeda honesta, a chance de coroa no próximo lançamento continua $\frac12$: lançamentos independentes não têm memória. A "lei dos grandes números" diz que a *frequência* se aproxima de $\frac12$ em muitas repetições — não que a moeda "compense" os resultados passados. Outra armadilha: confundir $P(A \mid B)$ com $P(B \mid A)$. "99% dos doentes têm teste positivo" é muito diferente de "99% dos positivos estão doentes" (vimos que pode ser só 17%).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma moeda honesta é lançada $n$ vezes. Qual o menor $n$ para o qual a probabilidade de sair pelo menos uma cara supera $99\%$?`,
      opcoes: [String.raw`$5$`, String.raw`$6$`, String.raw`$7$`, String.raw`$100$`],
      correta: 2,
      explicacao: String.raw`Queremos $1 - \left(\frac12\right)^n > 0{,}99$, isto é, $2^n > 100$. Como $2^6 = 64$ e $2^7 = 128$, o menor é $n = 7$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro para problemas de probabilidade no ENQ:**
1. Descreva o espaço amostral e confira se é equiprovável (distinga os objetos!).
2. "Pelo menos um" → complementar. "E" com independência → multiplique. "Ou" → inclusão-exclusão.
3. Informação parcial ("sabe-se que", "dado que") → condicional. Etapas sucessivas → árvore.
4. "Qual a probabilidade de ter vindo de..." depois de observar o resultado → Bayes.
5. Repetições independentes com sucesso/fracasso → binomial.
6. Confira: a resposta está entre 0 e 1? Faz sentido com a intuição?`,
    },
  ],

  pontosChave: [
    { ideia: 'Espaço amostral é o conjunto dos resultados possíveis e evento é um subconjunto dele', termos: ['espaco amostral', 'evento', 'subconjunto', 'resultados possiveis'] },
    { ideia: 'Probabilidade clássica: casos favoráveis sobre casos possíveis, só quando os resultados são equiprováveis', termos: ['favoraveis', 'possiveis', 'equiprovav', 'laplace'] },
    { ideia: 'Axiomas de Kolmogorov e propriedades: complementar 1 − P(A) e P(A∪B) = P(A)+P(B)−P(A∩B)', termos: ['axioma', 'kolmogorov', 'complementar', 'uniao', '1 - p'] },
    { ideia: 'Probabilidade condicional P(A|B) = P(A∩B)/P(B) e regra do produto', termos: ['condicional', 'dado que', 'regra do produto', 'p(a|b)'] },
    { ideia: 'Probabilidade total e teorema de Bayes (árvore, falso positivo)', termos: ['probabilidade total', 'bayes', 'arvore', 'falso positivo', 'particao'] },
    { ideia: 'Independência: P(A∩B) = P(A)P(B); para três eventos exige as quatro igualdades; dois a dois não implica mútua', termos: ['independen', 'p(a)p(b)', 'dois a dois', 'mutuamente'] },
    { ideia: 'Distribuição binomial: P(X=k) = C(n,k) p^k (1−p)^(n−k) em ensaios de Bernoulli independentes', termos: ['binomial', 'bernoulli', 'ensaios', 'p^k'] },
    { ideia: '"Pelo menos um" se resolve pelo complementar "nenhum"', termos: ['pelo menos um', 'nenhum', 'complementar'] },
  ],

  questoes: [
    {
      id: 'md-prob-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Lançando-se dois dados honestos, a probabilidade de a soma dos pontos ser 8 é:`,
      opcoes: [String.raw`$\frac{1}{11}$`, String.raw`$\frac{5}{36}$`, String.raw`$\frac{1}{6}$`, String.raw`$\frac{1}{9}$`, String.raw`$\frac{2}{9}$`],
      correta: 1,
      solucao: String.raw`Pares com soma 8: $(2,6),(3,5),(4,4),(5,3),(6,2)$ — 5 de 36. $P = \frac{5}{36}$.`,
    },
    {
      id: 'md-prob-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Uma moeda honesta é lançada 3 vezes. Qual a probabilidade de saírem exatamente 2 caras? (Responda como fração irredutível.)`,
      resposta: '3/8',
      solucao: String.raw`$|\Omega| = 2^3 = 8$. Exatamente 2 caras: $CCK, CKC, KCC$ — 3 casos ($\binom32$). $P = \frac38$.`,
    },
    {
      id: 'md-prob-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Retira-se uma carta de um baralho de 52 cartas. A probabilidade de ser um rei ou uma carta de ouros é:`,
      opcoes: [String.raw`$\frac{17}{52}$`, String.raw`$\frac{1}{52}$`, String.raw`$\frac{4}{13}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{5}{13}$`],
      correta: 2,
      solucao: String.raw`$P = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$ (o rei de ouros não pode ser contado duas vezes).`,
    },
    {
      id: 'md-prob-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma urna contém 5 bolas vermelhas e 3 azuis. Retiram-se duas bolas, sem reposição. Qual a probabilidade de ambas serem vermelhas? (Fração irredutível.)`,
      resposta: '5/14',
      solucao: String.raw`$\frac{\binom52}{\binom82} = \frac{10}{28} = \frac{5}{14}$, ou, pela regra do produto, $\frac58 \cdot \frac47 = \frac{5}{14}$.`,
    },
    {
      id: 'md-prob-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`De um grupo de 6 homens e 4 mulheres, sorteia-se uma comissão de 3 pessoas. A probabilidade de a comissão ter exatamente 2 mulheres é:`,
      opcoes: [String.raw`$\frac{1}{5}$`, String.raw`$\frac{3}{10}$`, String.raw`$\frac{2}{5}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{1}{30}$`],
      correta: 1,
      solucao: String.raw`$\frac{\binom42\binom61}{\binom{10}{3}} = \frac{6 \cdot 6}{120} = \frac{3}{10}$.`,
    },
    {
      id: 'md-prob-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um dado honesto é lançado 4 vezes. Qual a probabilidade de sair o número 6 pelo menos uma vez? (Fração irredutível.)`,
      resposta: '671/1296',
      solucao: String.raw`Complementar: nenhum 6, probabilidade $\left(\frac56\right)^4 = \frac{625}{1296}$. Resposta: $1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}518$.`,
    },
    {
      id: 'md-prob-q07', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Uma família tem dois filhos e sabe-se que pelo menos um deles é menino. Supondo que cada filho seja menino ou menina com probabilidade $\frac12$, independentemente, a probabilidade de os dois serem meninos é:`,
      opcoes: [String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{2}{3}$`, String.raw`$\frac{3}{4}$`],
      correta: 2,
      solucao: String.raw`Condição: $\{MM, MF, FM\}$ (3 casos equiprováveis); favorável: $MM$. $P = \frac13$.`,
    },
    {
      id: 'md-prob-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma doença tem prevalência de 1%. Um exame dá positivo em 99% dos doentes e em 5% dos sadios. Dado que o exame de uma pessoa deu positivo, a probabilidade de ela estar doente é:`,
      opcoes: [String.raw`$99\%$`, String.raw`$95\%$`, String.raw`$\frac{1}{6}$`, String.raw`$\frac{1}{100}$`, String.raw`$\frac{1}{2}$`],
      correta: 2,
      solucao: String.raw`$P(D \mid +) = \frac{0{,}01 \cdot 0{,}99}{0{,}01 \cdot 0{,}99 + 0{,}99 \cdot 0{,}05} = \frac{0{,}0099}{0{,}0594} = \frac16$.`,
    },
    {
      id: 'md-prob-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sejam $A$ e $B$ eventos mutuamente exclusivos com $P(A) > 0$ e $P(B) > 0$. Pode-se afirmar que:`,
      opcoes: [
        String.raw`$A$ e $B$ são independentes.`,
        String.raw`$A$ e $B$ não são independentes.`,
        String.raw`$P(A \cup B) = P(A)P(B)$.`,
        String.raw`$P(A \mid B) = P(A)$.`,
        String.raw`$P(A) + P(B) > 1$.`,
      ],
      correta: 1,
      solucao: String.raw`$P(A \cap B) = P(\emptyset) = 0$, mas $P(A)P(B) > 0$. Logo não são independentes. (Também $P(A \cup B) = P(A) + P(B) \le 1$.)`,
    },
    {
      id: 'md-prob-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um aluno chuta as 6 questões de uma prova, cada uma com 3 alternativas (uma correta). Qual a probabilidade de ele acertar exatamente 2 questões? (Fração irredutível.)`,
      resposta: '80/243',
      solucao: String.raw`Binomial com $n = 6$, $p = \frac13$: $\binom62\left(\frac13\right)^2\left(\frac23\right)^4 = \frac{15 \cdot 16}{729} = \frac{240}{729} = \frac{80}{243}$.`,
    },
    {
      id: 'md-prob-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`No problema de Monty Hall (3 portas, um carro; o apresentador, que sabe onde está o carro, sempre abre uma porta não escolhida com um bode e oferece a troca), a probabilidade de ganhar o carro adotando a estratégia de SEMPRE trocar é:`,
      opcoes: [String.raw`$\frac{1}{3}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{2}{3}$`, String.raw`$\frac{3}{4}$`, String.raw`$1$`],
      correta: 2,
      solucao: String.raw`Trocando, ganha-se exatamente quando a escolha inicial estava errada, o que ocorre com probabilidade $\frac23$.`,
    },
    {
      id: 'md-prob-q12', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Duas urnas: a urna I tem 2 bolas brancas e 3 pretas; a urna II tem 4 brancas e 1 preta. Lança-se uma moeda honesta para escolher a urna e retira-se uma bola, que é branca. Qual a probabilidade de que tenha vindo da urna II? (Fração irredutível.)`,
      resposta: '2/3',
      solucao: String.raw`$P(B) = \frac12 \cdot \frac25 + \frac12\cdot\frac45 = \frac35$. $P(\text{II} \mid B) = \frac{\frac12\cdot\frac45}{\frac35} = \frac23$.`,
    },
    {
      id: 'md-prob-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Quatro pessoas são escolhidas ao acaso. Supondo os 12 meses do ano igualmente prováveis para os aniversários (e independentes), a probabilidade de pelo menos duas delas fazerem aniversário no mesmo mês é:`,
      opcoes: [String.raw`$\frac{55}{96}$`, String.raw`$\frac{41}{96}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{1}{3}$`, String.raw`$\frac{11}{24}$`],
      correta: 1,
      solucao: String.raw`Complementar (meses distintos): $\frac{12\cdot 11\cdot 10\cdot 9}{12^4} = \frac{11880}{20736} = \frac{55}{96}$. Resposta: $1 - \frac{55}{96} = \frac{41}{96}$.`,
    },
    {
      id: 'md-prob-q14', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual o valor esperado do número obtido no lançamento de um dado honesto? (Use ponto ou vírgula decimal.)`,
      resposta: 3.5, tolerancia: 0.001,
      solucao: String.raw`$E = \frac{1+2+3+4+5+6}{6} = \frac{21}{6} = 3{,}5$.`,
    },
    {
      id: 'md-prob-q15', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual o menor número $n$ de lançamentos de uma moeda honesta para que a probabilidade de obter pelo menos uma cara seja maior que $0{,}99$?`,
      resposta: 7,
      solucao: String.raw`$1 - 2^{-n} > 0{,}99 \iff 2^n > 100 \iff n \ge 7$ (pois $2^6 = 64$ e $2^7 = 128$).`,
    },
    {
      id: 'md-prob-q16', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Sejam $A$ e $B$ eventos com $P(A) = 0{,}5$, $P(B) = 0{,}4$ e $P(A \cup B) = 0{,}7$. Assinale a alternativa correta.`,
      opcoes: [
        String.raw`$A$ e $B$ são mutuamente exclusivos.`,
        String.raw`$P(A \mid B) = 0{,}2$.`,
        String.raw`$A$ e $B$ são independentes.`,
        String.raw`$P(A^c \cap B^c) = 0{,}5$.`,
        String.raw`$P(B \mid A) = 0{,}5$.`,
      ],
      correta: 2,
      solucao: String.raw`$P(A \cap B) = 0{,}5 + 0{,}4 - 0{,}7 = 0{,}2 = 0{,}5 \cdot 0{,}4$: independentes. Daí $P(A \mid B) = 0{,}5$, $P(B \mid A) = 0{,}4$ e $P(A^c \cap B^c) = 1 - 0{,}7 = 0{,}3$.`,
    },
    {
      id: 'md-prob-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Usando somente os três axiomas de Kolmogorov, prove que, para quaisquer eventos $A$ e $B$: (a) $P(A^c) = 1 - P(A)$; (b) $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      solucao: String.raw`**(a)** $A \cap A^c = \emptyset$ e $A \cup A^c = \Omega$. Pelo axioma da aditividade e por $P(\Omega) = 1$: $P(A) + P(A^c) = 1$.

**(b)** Escreva as uniões disjuntas $A \cup B = A \cup (B \setminus A)$ e $B = (A \cap B) \cup (B \setminus A)$. Pela aditividade,
$P(A \cup B) = P(A) + P(B \setminus A)$ e $P(B) = P(A \cap B) + P(B \setminus A)$.
Da segunda, $P(B \setminus A) = P(B) - P(A \cap B)$; substituindo na primeira, obtém-se a fórmula.`,
      rubrica: ['0,25: decompõe $\\Omega$ em $A$ e $A^c$ disjuntos.', '0,25: aplica os axiomas e conclui (a).', '0,25: escreve $A \\cup B$ como união disjunta.', '0,25: escreve $B$ como união disjunta envolvendo $A \\cap B$.', '0,25: elimina $P(B \\setminus A)$ e conclui (b).'],
    },
    {
      id: 'md-prob-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove que, se $A$ e $B$ são eventos independentes, então $A^c$ e $B^c$ também são independentes. Use isso para mostrar que $P(A \cup B) = 1 - P(A^c)P(B^c)$.`,
      solucao: String.raw`Primeiro, $A$ e $B^c$: $P(A \cap B^c) = P(A) - P(A \cap B) = P(A) - P(A)P(B) = P(A)P(B^c)$. Aplicando o mesmo argumento ao par independente $(B^c, A)$ — trocando os papéis —, obtemos $P(B^c \cap A^c) = P(B^c)P(A^c)$.

Por De Morgan, $(A \cup B)^c = A^c \cap B^c$, logo $P(A \cup B) = 1 - P(A^c \cap B^c) = 1 - P(A^c)P(B^c)$.`,
      rubrica: ['0,25: prova a independência de $A$ e $B^c$.', '0,25: estende para $A^c$ e $B^c$ com justificativa.', '0,25: usa De Morgan.', '0,25: conclui a fórmula.'],
    },
    {
      id: 'md-prob-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $X$ o número de sucessos em $n$ ensaios de Bernoulli independentes com probabilidade de sucesso $p$. (a) Prove que $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$. (b) Verifique que essas probabilidades somam 1. (c) Mostre que $E(X) = np$, usando $k\binom{n}{k} = n\binom{n-1}{k-1}$.`,
      solucao: String.raw`**(a)** Cada resultado é uma sequência S/F de comprimento $n$; por independência, uma sequência com $k$ sucessos tem probabilidade $p^k(1-p)^{n-k}$. Há $\binom{n}{k}$ tais sequências (posições dos S), e elas são eventos disjuntos; somando, segue a fórmula.

**(b)** $\sum_{k=0}^n \binom{n}{k}p^k(1-p)^{n-k} = (p + 1 - p)^n = 1$, pelo binômio de Newton.

**(c)** $E(X) = \sum_{k=0}^n k\binom{n}{k}p^k(1-p)^{n-k} = \sum_{k=1}^{n} n\binom{n-1}{k-1}p^k(1-p)^{n-k} = np\sum_{j=0}^{n-1}\binom{n-1}{j}p^j(1-p)^{n-1-j} = np \cdot 1 = np$, com $j = k - 1$ e (b) aplicado a $n - 1$.`,
      rubrica: ['0,25: probabilidade de uma sequência específica por independência.', '0,25: contagem $\\binom{n}{k}$ e uso da aditividade.', '0,25: soma igual a 1 via binômio.', '0,25: usa a identidade e reindexa.', '0,25: conclui $E(X) = np$.'],
    },
    {
      id: 'md-prob-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`(a) Enuncie e demonstre o teorema da probabilidade total para uma partição $B_1, B_2, B_3$ de $\Omega$. (b) Numa cidade, 50% dos carros são da marca X, 30% da marca Y e 20% da marca Z; as probabilidades de um carro de cada marca apresentar defeito no primeiro ano são 2%, 4% e 5%. Um carro apresentou defeito; qual a probabilidade de ser da marca Z?`,
      solucao: String.raw`**(a)** Se $B_1, B_2, B_3$ são dois a dois disjuntos, com união $\Omega$ e probabilidades positivas, então $P(A) = \sum_i P(B_i)P(A \mid B_i)$. Prova: $A = (A\cap B_1) \cup (A \cap B_2) \cup (A \cap B_3)$, união disjunta; pela aditividade $P(A) = \sum P(A \cap B_i)$ e pela regra do produto $P(A \cap B_i) = P(B_i)P(A \mid B_i)$.

**(b)** $P(D) = 0{,}5\cdot 0{,}02 + 0{,}3 \cdot 0{,}04 + 0{,}2 \cdot 0{,}05 = 0{,}010 + 0{,}012 + 0{,}010 = 0{,}032$. Bayes: $P(Z \mid D) = \frac{0{,}010}{0{,}032} = \frac{5}{16} = 31{,}25\%$.`,
      rubrica: ['0,25: enunciado correto com hipóteses (partição, probabilidades positivas).', '0,25: decomposição de $A$ em partes disjuntas.', '0,25: uso da regra do produto.', '0,25: cálculo de $P(D) = 0{,}032$.', '0,25: Bayes e resultado $5/16$.'],
    },
    {
      id: 'md-prob-q21', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1,
      enunciado: String.raw`Dê um exemplo de três eventos $A$, $B$, $C$ que sejam independentes dois a dois, mas não mutuamente independentes, verificando todas as igualdades envolvidas.`,
      solucao: String.raw`Duas moedas honestas: $\Omega = \{CC, CK, KC, KK\}$ equiprovável. $A$ = "1ª cara" $= \{CC, CK\}$, $B$ = "2ª cara" $= \{CC, KC\}$, $C$ = "resultados iguais" $= \{CC, KK\}$. Cada um tem probabilidade $\frac12$. As interseções duas a duas valem $\{CC\}$, de probabilidade $\frac14 = \frac12\cdot\frac12$: independência dois a dois. Mas $P(A \cap B \cap C) = P(\{CC\}) = \frac14 \neq \frac18 = P(A)P(B)P(C)$: não são mutuamente independentes.`,
      rubrica: ['0,25: descreve espaço amostral e eventos.', '0,25: calcula as probabilidades individuais.', '0,25: verifica as três igualdades duas a duas.', '0,25: mostra que a igualdade tripla falha.'],
    },
  ],

  ficha: {
    definicoes: [
      { nome: 'Espaço amostral e evento', md: String.raw`$\Omega$ = conjunto dos resultados possíveis; evento = subconjunto $A \subset \Omega$.` },
      { nome: 'Probabilidade clássica', md: String.raw`Se $\Omega$ é finito e equiprovável: $P(A) = \frac{|A|}{|\Omega|}$.` },
      { nome: 'Axiomas de Kolmogorov', md: String.raw`$P(A) \ge 0$; $P(\Omega) = 1$; $P(\bigcup A_i) = \sum P(A_i)$ se os $A_i$ são dois a dois disjuntos.` },
      { nome: 'Probabilidade condicional', md: String.raw`$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, com $P(B) > 0$.` },
      { nome: 'Independência (2 eventos)', md: String.raw`$P(A \cap B) = P(A)P(B)$.` },
      { nome: 'Independência (3 eventos)', md: String.raw`As 3 igualdades dois a dois **e** $P(A\cap B\cap C) = P(A)P(B)P(C)$.` },
      { nome: 'Ensaios de Bernoulli', md: String.raw`Repetições independentes com sucesso (prob. $p$) ou fracasso (prob. $1-p$).` },
      { nome: 'Valor esperado', md: String.raw`$E(X) = \sum x_i\, p_i$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Evento impossível', md: String.raw`$P(\emptyset) = 0$.` },
      { tipo: 'Propriedade', nome: 'Complementar', md: String.raw`$P(A^c) = 1 - P(A)$.` },
      { tipo: 'Propriedade', nome: 'Monotonia', md: String.raw`$A \subset B \Rightarrow P(A) \le P(B)$; $0 \le P(A) \le 1$.` },
      { tipo: 'Fórmula', nome: 'União', md: String.raw`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.` },
      { tipo: 'Fórmula', nome: 'Regra do produto', md: String.raw`$P(A \cap B) = P(A)P(B \mid A)$; $P(A\cap B \cap C) = P(A)P(B\mid A)P(C \mid A \cap B)$.` },
      { tipo: 'Teorema', nome: 'Probabilidade total', md: String.raw`$P(A) = \sum_i P(B_i)P(A \mid B_i)$ para uma partição $\{B_i\}$.` },
      { tipo: 'Teorema', nome: 'Bayes', md: String.raw`$P(B_j \mid A) = \frac{P(B_j)P(A\mid B_j)}{\sum_i P(B_i)P(A \mid B_i)}$.` },
      { tipo: 'Proposição', nome: 'Independência e complementares', md: String.raw`$A, B$ independentes $\Rightarrow$ $A, B^c$; $A^c, B$; $A^c, B^c$ independentes.` },
      { tipo: 'Fórmula', nome: 'Binomial', md: String.raw`$P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$; $E(X) = np$.` },
      { tipo: 'Fórmula', nome: 'Pelo menos um', md: String.raw`$P(\text{pelo menos um sucesso em } n) = 1 - (1-p)^n$.` },
      { tipo: 'Fórmula', nome: 'Aniversário', md: String.raw`$P(\text{repetição}) = 1 - \frac{365\cdot 364 \cdots (365-k+1)}{365^k}$; passa de 50% em $k = 23$.` },
      { tipo: 'Propriedade', nome: 'Bonferroni', md: String.raw`$P(A \cap B) \ge P(A) + P(B) - 1$.` },
    ],
    dicas: [
      String.raw`Distinga objetos iguais (dado azul/vermelho) para obter um espaço equiprovável.`,
      String.raw`"Pelo menos um" → $1 - P(\text{nenhum})$.`,
      String.raw`Seja coerente: contou com ordem no denominador, conte com ordem no numerador.`,
      String.raw`Etapas sucessivas → árvore: multiplique nos ramos, some os caminhos.`,
      String.raw`Bayes com porcentagens: imagine 10 000 pessoas e conte.`,
    ],
    erros: [
      String.raw`Tratar como equiprováveis resultados que não são (somas de dois dados, "0, 1 ou 2 caras").`,
      String.raw`Confundir independentes com mutuamente exclusivos: exclusivos com probabilidades positivas nunca são independentes.`,
      String.raw`Confundir $P(A \mid B)$ com $P(B \mid A)$ (falácia do promotor / falso positivo).`,
      String.raw`Achar que independência dois a dois implica independência mútua.`,
      String.raw`Falácia do jogador: eventos independentes não "compensam" resultados passados.`,
    ],
  },
};
