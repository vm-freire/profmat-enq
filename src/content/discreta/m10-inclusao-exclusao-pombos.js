// Módulo 10 — Princípio da inclusão-exclusão e Princípio da Casa dos Pombos
import { binom, lcm } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

const B = (n, k) => '\\binom{' + n + '}{' + k + '}';

// Diagrama de Venn com as 7 regiões rotuladas
const VENN_SVG = `<svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg">
  <circle cx="160" cy="120" r="85" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="260" cy="120" r="85" fill="var(--accent-2)" fill-opacity="0.12" stroke="var(--accent-2)" stroke-width="2"/>
  <circle cx="210" cy="200" r="85" fill="var(--ink-2)" fill-opacity="0.10" stroke="currentColor" stroke-width="2"/>
  <text x="80" y="45" font-size="18" fill="var(--accent)">A</text>
  <text x="330" y="45" font-size="18" fill="var(--accent-2)">B</text>
  <text x="300" y="290" font-size="18" fill="currentColor">C</text>
  <text x="125" y="105" font-size="13" text-anchor="middle" fill="currentColor">só A</text>
  <text x="295" y="105" font-size="13" text-anchor="middle" fill="currentColor">só B</text>
  <text x="210" y="255" font-size="13" text-anchor="middle" fill="currentColor">só C</text>
  <text x="210" y="95" font-size="12" text-anchor="middle" fill="currentColor">A∩B</text>
  <text x="155" y="185" font-size="12" text-anchor="middle" fill="currentColor">A∩C</text>
  <text x="265" y="185" font-size="12" text-anchor="middle" fill="currentColor">B∩C</text>
  <text x="210" y="152" font-size="12" text-anchor="middle" fill="var(--accent)">A∩B∩C</text>
</svg>`;

// ---------- geradores ----------
export const geradores = {
  'md-gen-pie-divis': {
    modulo: 'inclusao-exclusao-pombos',
    titulo: 'Múltiplos de a ou de b',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const [a, b] = rng.sample([2, 3, 4, 5, 6, 7, 9, 10, 11], 2).sort((x, y) => x - y);
      const N = rng.int(10, 100) * 10;
      const m = lcm(a, b);
      const na = Math.floor(N / a), nb = Math.floor(N / b), nab = Math.floor(N / m);
      const resp = na + nb - nab;
      return {
        tipo: 'num',
        enunciado: 'Quantos inteiros de $1$ a $' + N + '$ são múltiplos de $' + a + '$ ou de $' + b + '$?',
        resposta: resp,
        solucao: 'Seja $A$ o conjunto dos múltiplos de $' + a + '$ e $B$ o dos múltiplos de $' + b + '$ em $\\{1,\\dots,' + N + '\\}$. ' +
          'Então $|A| = \\lfloor ' + N + '/' + a + '\\rfloor = ' + na + '$, $|B| = \\lfloor ' + N + '/' + b + '\\rfloor = ' + nb + '$ e $A\\cap B$ são os múltiplos de $\\operatorname{mmc}(' + a + ',' + b + ') = ' + m + '$: $|A\\cap B| = ' + nab + '$. ' +
          'Pela inclusão-exclusão, $|A\\cup B| = ' + na + ' + ' + nb + ' - ' + nab + ' = ' + resp + '$.',
      };
    },
  },
  'md-gen-pie-naodiv': {
    modulo: 'inclusao-exclusao-pombos',
    titulo: 'Inteiros não divisíveis por três primos',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const [p, q, r] = rng.sample([2, 3, 5, 7, 11], 3).sort((x, y) => x - y);
      const N = rng.int(20, 120) * 10;
      const f = (d) => Math.floor(N / d);
      let resp = 0;
      for (let i = 1; i <= N; i++) if (i % p && i % q && i % r) resp++;
      const s1 = f(p) + f(q) + f(r), s2 = f(p * q) + f(p * r) + f(q * r), s3 = f(p * q * r);
      return {
        tipo: 'num',
        enunciado: 'Quantos inteiros de $1$ a $' + N + '$ não são divisíveis por nenhum dos números $' + p + '$, $' + q + '$ e $' + r + '$?',
        resposta: resp,
        solucao: 'Sejam $A_d$ os múltiplos de $d$ em $\\{1,\\dots,' + N + '\\}$; $|A_d| = \\lfloor ' + N + '/d\\rfloor$. Como os números são primos, $A_p\\cap A_q = A_{pq}$ etc. ' +
          'Pela inclusão-exclusão, o número de divisíveis por pelo menos um é $(' + f(p) + ' + ' + f(q) + ' + ' + f(r) + ') - (' + f(p * q) + ' + ' + f(p * r) + ' + ' + f(q * r) + ') + ' + s3 + ' = ' + (s1 - s2 + s3) + '$. ' +
          'Logo os que não são divisíveis por nenhum são $' + N + ' - ' + (s1 - s2 + s3) + ' = ' + resp + '$.',
      };
    },
  },
  'md-gen-pie-venn3': {
    modulo: 'inclusao-exclusao-pombos',
    titulo: 'União de três conjuntos',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const r = Array.from({ length: 7 }, () => rng.int(1, 15)); // a, b, c, ab, ac, bc, abc (regiões exclusivas)
      const [a, b, c, ab, ac, bc, abc] = r;
      const A = a + ab + ac + abc, Bn = b + ab + bc + abc, C = c + ac + bc + abc;
      const AB = ab + abc, AC = ac + abc, BC = bc + abc;
      const U = r.reduce((x, y) => x + y, 0);
      const tema = rng.pick([
        ['alunos', 'Português', 'Matemática', 'Inglês', 'gostam de', 'gostam de pelo menos uma das três disciplinas'],
        ['clientes', 'café', 'chá', 'suco', 'compraram', 'compraram pelo menos um dos três produtos'],
        ['leitores', 'o jornal A', 'o jornal B', 'o jornal C', 'leem', 'leem pelo menos um dos três jornais'],
      ]);
      return {
        tipo: 'num',
        enunciado: 'Numa pesquisa com ' + tema[0] + ', $' + A + '$ ' + tema[4] + ' ' + tema[1] + ', $' + Bn + '$ ' + tema[4] + ' ' + tema[2] + ' e $' + C + '$ ' + tema[4] + ' ' + tema[3] + '. ' +
          'Além disso, $' + AB + '$ ' + tema[4] + ' ' + tema[1] + ' e ' + tema[2] + ', $' + AC + '$ ' + tema[4] + ' ' + tema[1] + ' e ' + tema[3] + ', $' + BC + '$ ' + tema[4] + ' ' + tema[2] + ' e ' + tema[3] + ', e $' + abc + '$ ' + tema[4] + ' os três. ' +
          'Quantos ' + tema[0] + ' ' + tema[5] + '?',
        resposta: U,
        solucao: 'Pela inclusão-exclusão para três conjuntos: $|A\\cup B\\cup C| = |A| + |B| + |C| - |A\\cap B| - |A\\cap C| - |B\\cap C| + |A\\cap B\\cap C|$ ' +
          '$= ' + A + ' + ' + Bn + ' + ' + C + ' - ' + AB + ' - ' + AC + ' - ' + BC + ' + ' + abc + ' = ' + U + '$.',
      };
    },
  },
  'md-gen-pie-sobre': {
    modulo: 'inclusao-exclusao-pombos',
    titulo: 'Funções sobrejetoras',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const n = rng.int(2, 4), m = rng.int(n + 1, n === 4 ? 6 : 7);
      let resp = 0;
      const termos = [];
      for (let j = 0; j <= n; j++) {
        resp += (-1) ** j * binom(n, j) * (n - j) ** m;
        if (j < n) termos.push((j === 0 ? '' : j % 2 ? ' - ' : ' + ') + B(n, j) + '\\cdot ' + (n - j) + '^{' + m + '}');
      }
      const errs = [n ** m, n ** m - n * (n - 1) ** m, binom(m, n), resp + n, resp - binom(n, 2)];
      const { opcoes, correta } = mcOptions(rng, resp, errs, { fill: () => resp + rng.intExcept(-15, 15, [0]) });
      return {
        tipo: 'mc',
        enunciado: 'Quantas funções sobrejetoras existem de um conjunto com $' + m + '$ elementos em um conjunto com $' + n + '$ elementos?',
        opcoes: opcoes.map((o) => '$' + o + '$'), correta,
        solucao: 'Total de funções: $' + n + '^{' + m + '}$. Seja $A_i$ o conjunto das funções que não atingem o $i$-ésimo elemento do contradomínio; queremos as funções fora de $A_1\\cup\\cdots\\cup A_{' + n + '}$. ' +
          'Uma interseção de $j$ desses conjuntos tem $(' + n + '-j)^{' + m + '}$ funções. Pela inclusão-exclusão: $' + termos.join('') + ' = ' + resp + '$.',
      };
    },
  },
  'md-gen-pie-pombos': {
    modulo: 'inclusao-exclusao-pombos',
    titulo: 'Casa dos pombos: quantos garantem?',
    categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const v = rng.int(0, 2);
      if (v === 0) {
        const k = rng.int(3, 8), m = rng.int(2, 6);
        const resp = k * (m - 1) + 1;
        const { opcoes, correta } = mcOptions(rng, resp, [k * (m - 1), k * m, k * m + 1, k + m, resp + 1], { fill: () => resp + rng.intExcept(-6, 6, [0]) });
        return {
          tipo: 'mc',
          enunciado: 'Uma gaveta escura contém muitas meias de $' + k + '$ cores diferentes. Qual é o menor número de meias que devemos retirar, sem olhar, para garantir que haja pelo menos $' + m + '$ meias da mesma cor?',
          opcoes: opcoes.map(String), correta,
          solucao: 'As cores são as casas ($' + k + '$) e as meias, os pombos. Com $' + k + '\\cdot(' + m + '-1) = ' + (k * (m - 1)) + '$ meias é possível ter exatamente $' + (m - 1) + '$ de cada cor (pior caso), sem garantia. ' +
            'Com uma meia a mais, pelo princípio da casa dos pombos generalizado alguma cor recebe pelo menos $' + m + '$ meias. Resposta: $' + resp + '$.',
        };
      }
      if (v === 1) {
        const k = rng.pick([7, 12, 10, 6, 9]);
        const N = rng.int(2 * k + 1, 12 * k);
        const resp = Math.ceil(N / k);
        const nome = { 7: ['dias da semana', 'nasceram no mesmo dia da semana'], 12: ['meses', 'fazem aniversário no mesmo mês'], 10: ['algarismos finais', 'têm telefone terminado no mesmo algarismo'], 6: ['faces de um dado', 'tiraram o mesmo número ao lançar um dado'], 9: ['salas', 'estão na mesma sala (há 9 salas)'] }[k];
        const { opcoes, correta } = mcOptions(rng, resp, [Math.floor(N / k), resp + 1, resp - 1, k], { fill: () => resp + rng.intExcept(-4, 4, [0]) });
        return {
          tipo: 'mc',
          enunciado: 'Num grupo de $' + N + '$ pessoas, qual é o maior número $t$ para o qual se pode garantir que pelo menos $t$ pessoas ' + nome[1] + '?',
          opcoes: opcoes.map(String), correta,
          solucao: 'Há $' + k + '$ casas (' + nome[0] + ') e $' + N + '$ pombos. Pelo princípio generalizado, alguma casa tem pelo menos $\\lceil ' + N + '/' + k + '\\rceil = ' + resp + '$ pessoas. ' +
            'E não dá para garantir mais: distribuindo as pessoas o mais equilibradamente possível, nenhuma casa passa de $' + resp + '$.',
        };
      }
      const n = rng.int(5, 25);
      const resp = n + 1;
      const { opcoes, correta } = mcOptions(rng, resp, [n, n + 2, 2 * n, 2 * n + 1], { fill: () => resp + rng.intExcept(-5, 5, [0, -1]) });
      return {
        tipo: 'mc',
        enunciado: 'Qual é a menor quantidade de números que devemos escolher do conjunto $\\{1, 2, \\dots, ' + 2 * n + '\\}$ para garantir que dois deles tenham soma $' + (2 * n + 1) + '$?',
        opcoes: opcoes.map(String), correta,
        solucao: 'Forme as $' + n + '$ caixas $\\{1,' + 2 * n + '\\}, \\{2,' + (2 * n - 1) + '\\}, \\dots, \\{' + n + ',' + (n + 1) + '\\}$, cada uma com soma $' + (2 * n + 1) + '$. ' +
          'Com $' + (n + 1) + '$ números, dois caem na mesma caixa e somam $' + (2 * n + 1) + '$. Com apenas $' + n + '$ não há garantia: por exemplo $1, 2, \\dots, ' + n + '$. Resposta: $' + resp + '$.',
      };
    },
  },
};

// ---------- banco estilo ENQ (questões inéditas) ----------
export const enq = [
  {
    id: 'md-enq-pie-01', modulo: 'inclusao-exclusao-pombos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Quantos inteiros de $1$ a $500$ não são divisíveis por $2$, nem por $3$, nem por $7$?`,
    opcoes: ['$129$', '$143$', '$157$', '$167$', '$357$'], correta: 1,
    solucao: String.raw`Divisíveis por pelo menos um: $(250 + 166 + 71) - (83 + 35 + 23) + 11 = 487 - 141 + 11 = 357$. Logo os não divisíveis são $500 - 357 = 143$.`,
  },
  {
    id: 'md-enq-pie-02', modulo: 'inclusao-exclusao-pombos', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`O número de funções sobrejetoras $f: \{1,2,3,4,5,6\} \to \{a,b,c\}$ é:`,
    opcoes: ['$90$', '$120$', '$537$', '$540$', '$729$'], correta: 3,
    solucao: String.raw`Seja $A_x$ o conjunto das funções que não atingem $x$. O total é $3^6 = 729$; $|A_x| = 2^6 = 64$; $|A_x\cap A_y| = 1$; a interseção tripla é vazia. Sobrejetoras: $729 - 3\cdot 64 + 3\cdot 1 - 0 = 540$.`,
  },
  {
    id: 'md-enq-pie-03', modulo: 'inclusao-exclusao-pombos', tipo: 'mc', categoria: 'conceito', dificuldade: 1, valor: 1,
    enunciado: String.raw`Qual é o menor número de pessoas que um grupo deve ter para que se possa garantir que pelo menos três delas nasceram no mesmo dia da semana?`,
    opcoes: ['$8$', '$14$', '$15$', '$21$', '$22$'], correta: 2,
    solucao: String.raw`Com $14 = 7\cdot 2$ pessoas é possível ter exatamente duas por dia. Com $15$, pelo princípio da casa dos pombos generalizado, algum dia recebe pelo menos $\lceil 15/7\rceil = 3$ pessoas.`,
  },
  {
    id: 'md-enq-pie-04', modulo: 'inclusao-exclusao-pombos', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Quantas são as permutações $(a_1, a_2, \dots, a_6)$ de $\{1, 2, \dots, 6\}$ tais que $a_1 \neq 1$, $a_2 \neq 2$ e $a_3 \neq 3$?`,
    opcoes: ['$265$', '$294$', '$360$', '$426$', '$444$'], correta: 3,
    solucao: String.raw`Seja $A_i$ o conjunto das permutações com $a_i = i$ ($i = 1,2,3$). $|A_i| = 5!$, $|A_i\cap A_j| = 4!$, $|A_1\cap A_2\cap A_3| = 3!$. Logo $|A_1\cup A_2\cup A_3| = 3\cdot120 - 3\cdot 24 + 6 = 294$ e a resposta é $720 - 294 = 426$. (265 seria o número de desarranjos de 6 elementos, que exige $a_i\ne i$ para todo $i$.)`,
  },
  {
    id: 'md-enq-pie-05', modulo: 'inclusao-exclusao-pombos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Princípio da casa dos pombos.`,
    itens: [
      { enunciado: String.raw`(a) Prove que, se $n$ objetos são distribuídos em $k$ caixas, alguma caixa contém pelo menos $\lceil n/k\rceil$ objetos.`, valor: 0.5,
        solucao: String.raw`Suponha, por absurdo, que toda caixa tenha no máximo $\lceil n/k\rceil - 1$ objetos. Como $\lceil n/k\rceil < n/k + 1$, temos $\lceil n/k\rceil - 1 < n/k$. Então o total de objetos seria no máximo $k(\lceil n/k\rceil - 1) < k\cdot\frac nk = n$, contradição.` },
      { enunciado: String.raw`(b) Em um grupo de $6$ pessoas, quaisquer duas são amigas ou inimigas. Prove que existem $3$ pessoas mutuamente amigas ou $3$ mutuamente inimigas.`, valor: 0.75,
        solucao: String.raw`Fixe uma pessoa $P$. As outras $5$ se distribuem em duas "caixas": amigas de $P$ e inimigas de $P$. Por (a), uma caixa tem pelo menos $\lceil 5/2\rceil = 3$ pessoas; digamos (por simetria) que $Q, R, S$ sejam amigas de $P$. Se duas delas forem amigas entre si, essas duas com $P$ formam um trio de amigos. Caso contrário, $Q, R, S$ são mutuamente inimigas. Em qualquer caso, o trio existe. (O caso "inimigas de $P$" é análogo, trocando os papéis.)` },
    ],
    rubrica: ['0,5: (a) argumento por absurdo com a desigualdade correta envolvendo $\\lceil n/k\\rceil$', '0,25: (b) fixa uma pessoa e aplica o princípio para obter 3 na mesma relação', '0,5: (b) analisa os dois casos entre essas três pessoas e conclui'],
    solucao: String.raw`O item (b) mostra que o número de Ramsey $R(3,3)$ é no máximo 6.`,
  },
  {
    id: 'md-enq-pie-06', modulo: 'inclusao-exclusao-pombos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Um desarranjo de $\{1, \dots, n\}$ é uma permutação em que nenhum elemento fica em sua posição original. Seja $D_n$ o número de desarranjos.`,
    itens: [
      { enunciado: String.raw`(a) Usando o princípio da inclusão-exclusão, prove que $D_n = n!\displaystyle\sum_{j=0}^{n}\frac{(-1)^j}{j!}$.`, valor: 0.75,
        solucao: String.raw`Seja $A_i$ o conjunto das permutações que fixam $i$. Uma interseção de $j$ desses conjuntos fixa $j$ elementos e permuta livremente os outros: tem $(n-j)!$ elementos; há $\binom nj$ tais interseções. Pela inclusão-exclusão, $|A_1\cup\cdots\cup A_n| = \sum_{j=1}^{n}(-1)^{j+1}\binom nj(n-j)!$. Logo $D_n = n! - |A_1\cup\cdots\cup A_n| = \sum_{j=0}^{n}(-1)^j\binom nj(n-j)! = \sum_{j=0}^n(-1)^j\frac{n!}{j!}$.` },
      { enunciado: String.raw`(b) Cinco pessoas deixam seus guarda-chuvas na entrada e, na saída, cada uma pega um ao acaso. Qual a probabilidade de nenhuma pegar o próprio?`, valor: 0.5,
        solucao: String.raw`$D_5 = 120\left(1 - 1 + \frac12 - \frac16 + \frac1{24} - \frac1{120}\right) = 60 - 20 + 5 - 1 = 44$. Probabilidade: $\frac{44}{120} = \frac{11}{30} \approx 0{,}367$ (próximo de $1/e$).` },
    ],
    rubrica: ['0,25: (a) define os conjuntos $A_i$ e calcula $|A_{i_1}\\cap\\cdots\\cap A_{i_j}| = (n-j)!$', '0,5: (a) aplica a inclusão-exclusão e simplifica para a fórmula', '0,25: (b) calcula $D_5 = 44$', '0,25: (b) probabilidade $11/30$'],
    solucao: String.raw`A fórmula mostra que $D_n/n! \to 1/e$.`,
  },
];

// ---------- módulo ----------
export default {
  id: 'inclusao-exclusao-pombos',
  titulo: 'Inclusão-exclusão e casa dos pombos',
  nivel: 4,
  duracao: 55,
  resumo: 'Como contar uniões sem contar nada duas vezes (inclusão-exclusão) e como garantir que algo acontece sem saber onde (casa dos pombos).',
  objetivos: [
    'Aplicar a inclusão-exclusão para 2, 3 e n conjuntos',
    'Contar inteiros não divisíveis por certos números, calcular a função φ de Euler, sobrejeções e desarranjos',
    'Demonstrar a fórmula geral da inclusão-exclusão',
    'Enunciar e provar o princípio da casa dos pombos (simples e generalizado)',
    'Escolher bem "pombos" e "casas" em problemas clássicos de existência',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'O perigo de contar duas vezes',
      md: String.raw`Numa turma, $20$ alunos gostam de futebol e $15$ gostam de vôlei. Quantos gostam de pelo menos um dos dois esportes? A resposta "$35$" está **errada** se houver alunos que gostam dos dois — esses foram contados duas vezes, uma em cada grupo.

Se $8$ alunos gostam dos dois, basta descontar: $20 + 15 - 8 = 27$.

Essa correção simples é a semente de uma das ferramentas mais úteis da contagem: o **princípio da inclusão-exclusão**. Incluímos tudo, excluímos o que foi contado a mais, incluímos de volta o que foi excluído demais... e assim por diante.

Na segunda parte do módulo veremos um princípio de natureza totalmente diferente — o da **casa dos pombos** —, que não conta nada, mas garante que certas coisas **têm de acontecer**.`,
    },
    {
      tipo: 'teorema', titulo: 'Inclusão-exclusão para dois conjuntos',
      md: String.raw`Para conjuntos finitos $A$ e $B$:
$$|A \cup B| = |A| + |B| - |A\cap B|.$$`,
      prova: String.raw`Divida $A\cup B$ em três partes **disjuntas**: $A\setminus B$ (só $A$), $A\cap B$ (ambos) e $B\setminus A$ (só $B$). Então
$$|A\cup B| = |A\setminus B| + |A\cap B| + |B\setminus A|.$$
Mas $|A| = |A\setminus B| + |A\cap B|$ e $|B| = |B\setminus A| + |A\cap B|$. Somando, $|A| + |B| = |A\setminus B| + |B\setminus A| + 2|A\cap B| = |A\cup B| + |A\cap B|$. Isolando $|A\cup B|$, obtemos a fórmula.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — múltiplos de 2 ou de 3',
      md: String.raw`Quantos inteiros de $1$ a $100$ são múltiplos de $2$ ou de $3$?`,
      solucao: String.raw`**Passo 1 — nomear os conjuntos.** $A$ = múltiplos de 2, $B$ = múltiplos de 3, dentro de $\{1,\dots,100\}$.

**Passo 2 — contar cada um.** Há $\lfloor 100/d\rfloor$ múltiplos de $d$ entre $1$ e $100$: $|A| = 50$, $|B| = 33$.

**Passo 3 — a interseção.** Ser múltiplo de 2 **e** de 3 é ser múltiplo de $\operatorname{mmc}(2,3) = 6$: $|A\cap B| = \lfloor 100/6\rfloor = 16$.

**Passo 4.** $|A\cup B| = 50 + 33 - 16 = 67$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $|A| = 30$, $|B| = 25$ e $|A\cup B| = 40$, quanto vale $|A\cap B|$?`,
      opcoes: ['$5$', '$10$', '$15$', '$55$'], correta: 2,
      explicacao: String.raw`$40 = 30 + 25 - |A\cap B| \Rightarrow |A\cap B| = 15$.`,
    },
    {
      tipo: 'teorema', titulo: 'Inclusão-exclusão para três conjuntos',
      md: String.raw`$$|A\cup B\cup C| = |A| + |B| + |C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|.$$`,
      prova: String.raw`**Contando regiões.** Veja quantas vezes cada elemento de $A\cup B\cup C$ é contado no lado direito:
- **Está em só um conjunto** (ex.: só $A$): conta $1$ vez em $|A|$ e em nenhuma interseção. Total: $1$.
- **Está em exatamente dois** (ex.: $A$ e $B$, fora de $C$): $+1+1$ em $|A|$ e $|B|$, $-1$ em $|A\cap B|$. Total: $1$.
- **Está nos três:** $+3$ (nos três conjuntos), $-3$ (nas três interseções duplas), $+1$ (na tripla). Total: $1$.

Todo elemento da união é contado exatamente uma vez, e elementos fora da união não são contados. ∎

**Outra prova:** aplique a fórmula de dois conjuntos a $A\cup B$ e $C$, e use $(A\cup B)\cap C = (A\cap C)\cup(B\cap C)$.`,
    },
    {
      tipo: 'figura', svg: VENN_SVG,
      legenda: 'As 7 regiões de três conjuntos. A fórmula da inclusão-exclusão conta cada região exatamente uma vez.',
    },
    { tipo: 'widget', widget: 'VennTres', props: {} },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — nem 2, nem 3, nem 5',
      md: String.raw`Quantos inteiros de $1$ a $1000$ **não** são divisíveis por $2$, nem por $3$, nem por $5$?`,
      solucao: String.raw`**Estratégia:** contar o complementar ("divisível por pelo menos um") e subtrair de $1000$.

Sejam $A_2, A_3, A_5$ os conjuntos de múltiplos. Como 2, 3, 5 são primos entre si, as interseções são múltiplos dos produtos:
- $|A_2| = 500$, $|A_3| = 333$, $|A_5| = 200$ → soma $1033$;
- $|A_2\cap A_3| = \lfloor 1000/6\rfloor = 166$, $|A_2\cap A_5| = 100$, $|A_3\cap A_5| = 66$ → soma $332$;
- $|A_2\cap A_3\cap A_5| = \lfloor 1000/30\rfloor = 33$.

União: $1033 - 332 + 33 = 734$. Resposta: $1000 - 734 = 266$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quantos inteiros de $1$ a $60$ são divisíveis por $2$, por $3$ ou por $5$?`,
      opcoes: ['$44$', '$62$', '$16$', '$46$'], correta: 0,
      explicacao: String.raw`$(30 + 20 + 12) - (10 + 6 + 4) + 2 = 62 - 20 + 2 = 44$.`,
    },
    {
      tipo: 'teorema', titulo: 'Inclusão-exclusão geral',
      md: String.raw`Para conjuntos finitos $A_1, \dots, A_n$:
$$\Big|\bigcup_{i=1}^n A_i\Big| = \sum_i |A_i| - \sum_{i<j}|A_i\cap A_j| + \sum_{i<j<k}|A_i\cap A_j\cap A_k| - \cdots + (-1)^{n+1}|A_1\cap\cdots\cap A_n|.$$
Em palavras: some os tamanhos das interseções de $1$ conjunto, subtraia os de $2$, some os de $3$, e assim por diante, alternando sinais.`,
      prova: String.raw`Tome um elemento $x$ que pertence a exatamente $m \ge 1$ dos conjuntos. Nas interseções de $j$ conjuntos, $x$ aparece em $\binom mj$ delas (escolhemos $j$ entre os $m$ conjuntos que contêm $x$). Logo $x$ é contado no lado direito
$$\binom m1 - \binom m2 + \binom m3 - \cdots + (-1)^{m+1}\binom mm$$
vezes. Pelo binômio, $0 = (1-1)^m = \binom m0 - \binom m1 + \binom m2 - \cdots$, ou seja, $\binom m1 - \binom m2 + \cdots = \binom m0 = 1$.

Assim, todo elemento da união é contado **exatamente uma vez**, e quem está fora da união ($m = 0$) não é contado. ∎

Veja como o binômio de Newton (módulo anterior) faz o trabalho pesado!`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — a função φ de Euler',
      md: String.raw`Quantos inteiros de $1$ a $360$ são primos com $360$? (Esse número é $\varphi(360)$.)`,
      solucao: String.raw`**Passo 1.** $360 = 2^3\cdot 3^2\cdot 5$. Um número é primo com $360$ exatamente quando **não** é divisível por $2$, $3$ nem $5$.

**Passo 2 — inclusão-exclusão.** Divisíveis por pelo menos um: $(180 + 120 + 72) - (60 + 36 + 24) + 12 = 372 - 120 + 12 = 264$.

**Passo 3.** $\varphi(360) = 360 - 264 = 96$.

**Fórmula geral:** se $n = p_1^{a_1}\cdots p_r^{a_r}$, a mesma conta dá
$$\varphi(n) = n\left(1 - \frac1{p_1}\right)\cdots\left(1 - \frac1{p_r}\right).$$
Conferindo: $360\cdot\frac12\cdot\frac23\cdot\frac45 = 96$. Confere.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — funções sobrejetoras',
      md: String.raw`Quantas funções sobrejetoras existem de $\{1,2,3,4,5\}$ em $\{a,b,c\}$?`,
      solucao: String.raw`**Passo 1 — total.** Cada um dos 5 elementos tem 3 imagens possíveis: $3^5 = 243$ funções.

**Passo 2 — as "ruins".** Seja $A_a$ o conjunto das funções que **não atingem** $a$ (idem $A_b$, $A_c$). Uma função não é sobrejetora se está em $A_a\cup A_b\cup A_c$.
- $|A_a| = 2^5 = 32$ (só usamos $b$ e $c$); três desses: $96$.
- $|A_a\cap A_b| = 1^5 = 1$ (tudo vai para $c$); três desses: $3$.
- $|A_a\cap A_b\cap A_c| = 0$.

$|A_a\cup A_b\cup A_c| = 96 - 3 + 0 = 93$.

**Passo 3.** Sobrejetoras: $243 - 93 = 150$.

**Fórmula geral** ($m$ elementos sobre $n$): $\displaystyle\sum_{j=0}^{n}(-1)^j\binom nj(n-j)^m$.`,
    },
    {
      tipo: 'teorema', titulo: 'Desarranjos (permutações caóticas)',
      md: String.raw`O número de permutações de $\{1,\dots,n\}$ em que **nenhum** elemento fica na sua posição original é
$$D_n = n!\left(1 - \frac1{1!} + \frac1{2!} - \frac1{3!} + \cdots + \frac{(-1)^n}{n!}\right).$$
Valores: $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, $D_6 = 265$.`,
      prova: String.raw`Seja $A_i$ o conjunto das permutações que deixam $i$ fixo. Fixar $j$ elementos específicos deixa $(n-j)!$ permutações para o resto, e há $\binom nj$ modos de escolher quais $j$ fixar. Pela inclusão-exclusão,
$$|A_1\cup\cdots\cup A_n| = \sum_{j=1}^n(-1)^{j+1}\binom nj(n-j)! = \sum_{j=1}^n(-1)^{j+1}\frac{n!}{j!}.$$
Os desarranjos são as permutações fora dessa união: $D_n = n! - \sum_{j=1}^n(-1)^{j+1}\frac{n!}{j!} = n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}$. ∎

Curiosidade: a soma entre parênteses tende a $e^{-1}$, então $D_n \approx n!/e$ — cerca de $36{,}8\%$ das permutações são desarranjos, seja $n$ = 10 ou 1000.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Erros frequentes na inclusão-exclusão:**
- Esquecer de **somar de volta** a interseção tripla (em 3 conjuntos, o sinal dela é $+$).
- Usar $\lfloor N/(ab)\rfloor$ para os múltiplos comuns de $a$ e $b$ quando eles **não são primos entre si**: o certo é $\lfloor N/\operatorname{mmc}(a,b)\rfloor$ (múltiplos de 4 e 6 são os múltiplos de 12, não de 24).
- Confundir "**pelo menos um**" (a união) com "**nenhum**" (o complementar da união) ou com "**exatamente um**" ($|A|+|B|+|C| - 2\sum|A\cap B| + 3|A\cap B\cap C|$).`,
    },
    {
      tipo: 'texto', titulo: 'Mudando de assunto: a casa dos pombos',
      md: String.raw`Se $10$ pombos entram em $9$ casinhas, alguma casinha fica com pelo menos $2$ pombos. Parece óbvio demais para ser útil — e é justamente por isso que é tão poderoso! Esse princípio (também chamado **princípio de Dirichlet** ou das gavetas) resolve problemas de **existência**: ele garante que algo acontece, sem dizer onde.

O segredo de toda questão de casa dos pombos é responder a duas perguntas:
1. **Quem são os pombos?** (os objetos que vamos distribuir)
2. **Quem são as casas?** (as categorias — e a propriedade desejada deve aparecer quando dois pombos caem na mesma casa)`,
    },
    {
      tipo: 'teorema', titulo: 'Princípio da Casa dos Pombos',
      md: String.raw`Se $n+1$ (ou mais) objetos são colocados em $n$ caixas, então alguma caixa contém pelo menos $2$ objetos.`,
      prova: String.raw`**Por absurdo.** Se cada caixa tivesse no máximo $1$ objeto, o total de objetos seria no máximo $n\cdot 1 = n < n+1$. Contradição. ∎`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — restos e diferenças',
      md: String.raw`Prove que, entre quaisquer $5$ inteiros, existem dois cuja diferença é múltipla de $4$.`,
      solucao: String.raw`**Pombos:** os 5 inteiros. **Casas:** os restos possíveis na divisão por 4: $0, 1, 2, 3$ (4 casas).

Como $5 > 4$, dois inteiros $a$ e $b$ têm o mesmo resto $r$: $a = 4q_1 + r$ e $b = 4q_2 + r$. Então $a - b = 4(q_1 - q_2)$ é múltiplo de $4$. ∎

Generalizando: entre $n+1$ inteiros quaisquer, dois têm diferença múltipla de $n$.`,
    },
    { tipo: 'widget', widget: 'CasaDosPombos', props: {} },
    {
      tipo: 'teorema', titulo: 'Casa dos pombos generalizada',
      md: String.raw`Se $n$ objetos são colocados em $k$ caixas, então alguma caixa contém pelo menos $\left\lceil \dfrac nk\right\rceil$ objetos.

Equivalentemente: para garantir que alguma caixa tenha pelo menos $m$ objetos, bastam (e são necessários) $k(m-1) + 1$ objetos.`,
      prova: String.raw`Se toda caixa tivesse no máximo $\lceil n/k\rceil - 1$ objetos, como $\lceil n/k\rceil - 1 < n/k$, o total seria menor que $k\cdot\frac nk = n$. Absurdo.

Para a forma equivalente: com $k(m-1)$ objetos podemos pôr exatamente $m-1$ em cada caixa (então não basta); com $k(m-1)+1$, temos $\lceil (k(m-1)+1)/k\rceil = m$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma gaveta tem meias de 3 cores. Quantas meias, no mínimo, devemos tirar no escuro para garantir 4 da mesma cor?`,
      opcoes: ['$4$', '$9$', '$10$', '$12$'], correta: 2,
      explicacao: String.raw`Com $9 = 3\cdot 3$ meias pode haver exatamente 3 de cada cor. Com $3\cdot(4-1) + 1 = 10$, alguma cor tem pelo menos 4.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — pontos num quadrado',
      md: String.raw`Cinco pontos são marcados num quadrado de lado $2$. Prove que dois deles estão a uma distância de no máximo $\sqrt2$.`,
      solucao: String.raw`**Casas:** divida o quadrado em 4 quadradinhos de lado $1$ (traçando as duas medianas).

**Pombos:** os 5 pontos. Como $5 > 4$, dois pontos estão no mesmo quadradinho (pontos na fronteira podem ser atribuídos a qualquer um dos quadradinhos vizinhos).

A maior distância entre dois pontos de um quadrado de lado $1$ é a diagonal, $\sqrt{1^2+1^2} = \sqrt2$. Logo esses dois pontos distam no máximo $\sqrt 2$. ∎`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 7 — um divide o outro',
      md: String.raw`Prove que, escolhendo $n+1$ números de $\{1, 2, \dots, 2n\}$, há sempre dois em que um divide o outro.`,
      solucao: String.raw`**Ideia:** todo inteiro positivo se escreve como $2^a\cdot m$ com $m$ **ímpar** (a "parte ímpar").

**Casas:** as partes ímpares possíveis em $\{1,\dots,2n\}$ são $1, 3, 5, \dots, 2n-1$: exatamente $n$ casas.

**Pombos:** os $n+1$ números escolhidos. Dois deles têm a mesma parte ímpar: $x = 2^a m$ e $y = 2^b m$ com, digamos, $a < b$. Então $y = 2^{b-a}x$, ou seja, $x \mid y$. ∎

E $n+1$ é o mínimo: os $n$ números $n+1, n+2, \dots, 2n$ não têm essa propriedade (o dobro do menor já passa de $2n$).`,
    },
    {
      tipo: 'teorema', titulo: 'Soma divisível por n',
      md: String.raw`Dados $n$ inteiros $a_1, a_2, \dots, a_n$ (não necessariamente distintos), existe um bloco de termos consecutivos $a_{i+1} + \cdots + a_j$ (com $0 \le i < j \le n$) cuja soma é divisível por $n$.`,
      prova: String.raw`Considere as **somas parciais** $S_1 = a_1$, $S_2 = a_1 + a_2$, ..., $S_n = a_1 + \cdots + a_n$.

- Se algum $S_j$ é divisível por $n$, acabou (bloco $a_1 + \cdots + a_j$).
- Caso contrário, os $n$ números $S_1,\dots,S_n$ têm restos na divisão por $n$ em $\{1, 2, \dots, n-1\}$: $n$ pombos em $n-1$ casas. Logo dois têm o mesmo resto: $S_i \equiv S_j \pmod n$ com $i < j$. Então $S_j - S_i = a_{i+1} + \cdots + a_j$ é divisível por $n$. ∎

Esse truque das somas parciais aparece muito: **diferença de somas parciais = soma de um bloco**.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 8 — apertos de mão',
      md: String.raw`Numa festa com $n \ge 2$ pessoas, algumas se cumprimentam (cada par no máximo uma vez). Prove que duas pessoas cumprimentaram o mesmo número de pessoas.`,
      solucao: String.raw`Cada pessoa cumprimentou entre $0$ e $n-1$ pessoas: são $n$ valores possíveis para $n$ pessoas — à primeira vista, sem garantia!

**O detalhe-chave:** os valores $0$ e $n-1$ **não podem ocorrer juntos**. Se alguém cumprimentou todos os outros ($n-1$), ninguém ficou com $0$.

Logo, os números de cumprimentos estão em $\{0, \dots, n-2\}$ ou em $\{1, \dots, n-1\}$: em qualquer caso, só $n - 1$ casas para $n$ pessoas. Pela casa dos pombos, duas pessoas têm o mesmo número. ∎`,
    },
    {
      tipo: 'texto', titulo: 'Um gostinho de Erdős–Szekeres',
      md: String.raw`Um resultado elegante mostra a força do princípio: **toda sequência de $n^2 + 1$ números reais distintos tem uma subsequência crescente ou uma decrescente com $n + 1$ termos.**

Ideia da prova: a cada termo $x_i$ associe $c_i$ = comprimento da maior subsequência crescente que **começa** em $x_i$. Se algum $c_i \ge n+1$, acabou. Senão, os $n^2 + 1$ valores $c_i$ estão em $\{1,\dots,n\}$; pela versão generalizada, algum valor se repete pelo menos $\lceil (n^2+1)/n\rceil = n+1$ vezes: $c_{i_1} = c_{i_2} = \cdots = c_{i_{n+1}}$ com $i_1 < i_2 < \cdots$. Se fosse $x_{i_1} < x_{i_2}$, poderíamos pôr $x_{i_1}$ na frente da melhor crescente que começa em $x_{i_2}$, e $c_{i_1}$ seria maior. Logo $x_{i_1} > x_{i_2} > \cdots > x_{i_{n+1}}$: uma decrescente com $n+1$ termos!

Exemplo: qualquer ordem de $1, \dots, 10$ tem uma subsequência monótona de comprimento $4$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro para questões de casa dos pombos no ENQ:**
1. Identifique o que deve "colidir" (mesmo resto, mesma parte ímpar, mesmo quadradinho, mesmo par complementar...).
2. Conte as casas e confira que há **mais pombos do que casas** (ou use $\lceil n/k\rceil$).
3. Mostre que dois pombos na mesma casa dão a propriedade pedida.
4. Para "qual o menor número que garante...", exiba também um **contraexemplo** com um a menos — isso mostra que o número é mínimo.`,
    },
  ],
  pontosChave: [
    { ideia: 'Inclusão-exclusão para dois conjuntos: |A∪B| = |A| + |B| − |A∩B|', termos: ['inclusao', 'exclusao', 'uniao', 'intersecao', 'contado duas vezes'] },
    { ideia: 'Fórmula para três conjuntos, com a interseção tripla somada de volta', termos: ['tres conjuntos', 'tripla', 'a∩b∩c', 'soma de volta'] },
    { ideia: 'Prova geral: cada elemento é contado exatamente uma vez, usando o binômio (1−1)^m = 0', termos: ['uma vez', '(1-1)', 'binomio', 'alternando'] },
    { ideia: 'Aplicações: não divisíveis, φ de Euler, sobrejeções e desarranjos', termos: ['phi', 'euler', 'sobrejet', 'desarranjo', 'caotica'] },
    { ideia: 'Casa dos pombos: n+1 objetos em n caixas forçam uma caixa com 2', termos: ['pombos', 'gavetas', 'dirichlet', 'n+1', 'caixas'] },
    { ideia: 'Versão generalizada: alguma caixa tem pelo menos ⌈n/k⌉; k(m−1)+1 garantem m', termos: ['teto', 'generalizad', 'n/k', 'k(m-1)+1'] },
    { ideia: 'Escolher bem pombos e casas (restos, parte ímpar, regiões, somas parciais)', termos: ['restos', 'parte impar', 'somas parciais', 'quadradinhos', 'escolher as casas'] },
  ],
  questoes: [
    {
      id: 'md-pie-q01', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quantos inteiros de $1$ a $200$ são múltiplos de $3$ ou de $5$?`,
      resposta: 93,
      solucao: String.raw`$\lfloor 200/3\rfloor + \lfloor 200/5\rfloor - \lfloor 200/15\rfloor = 66 + 40 - 13 = 93$.`,
    },
    {
      id: 'md-pie-q02', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos inteiros de $1$ a $1000$ não são divisíveis por $2$, nem por $3$, nem por $5$?`,
      opcoes: ['$233$', '$266$', '$267$', '$300$', '$734$'], correta: 1,
      solucao: String.raw`Divisíveis por algum: $(500 + 333 + 200) - (166 + 100 + 66) + 33 = 734$. Não divisíveis: $1000 - 734 = 266$.`,
    },
    {
      id: 'md-pie-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Sabe-se que $|A| = 20$, $|B| = 18$, $|C| = 15$, $|A\cap B| = 7$, $|A\cap C| = 5$, $|B\cap C| = 6$ e $|A\cap B\cap C| = 3$. Calcule $|A\cup B\cup C|$.`,
      resposta: 38,
      solucao: String.raw`$20 + 18 + 15 - 7 - 5 - 6 + 3 = 38$.`,
    },
    {
      id: 'md-pie-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Usando inclusão-exclusão, calcule quantos inteiros de $1$ a $360$ são primos com $360$.`,
      resposta: 96,
      solucao: String.raw`$360 = 2^3\cdot3^2\cdot5$. Divisíveis por 2, 3 ou 5: $(180+120+72) - (60+36+24) + 12 = 264$. Primos com 360: $360 - 264 = 96 = \varphi(360)$.`,
    },
    {
      id: 'md-pie-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O número de funções sobrejetoras de um conjunto com 5 elementos em um conjunto com 3 elementos é:`,
      opcoes: ['$60$', '$90$', '$147$', '$150$', '$243$'], correta: 3,
      solucao: String.raw`$3^5 - \binom31 2^5 + \binom32 1^5 = 243 - 96 + 3 = 150$.`,
    },
    {
      id: 'md-pie-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Cinco cartas, numeradas de 1 a 5, estão em envelopes numerados de 1 a 5. De quantos modos podemos redistribuí-las (uma por envelope) de forma que nenhuma carta fique no envelope de mesmo número?`,
      resposta: 44,
      solucao: String.raw`É o número de desarranjos $D_5 = 120\left(1 - 1 + \frac12 - \frac16 + \frac1{24} - \frac1{120}\right) = 60 - 20 + 5 - 1 = 44$.`,
    },
    {
      id: 'md-pie-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantas permutações de $(1, 2, 3, 4)$ deixam **pelo menos um** número na sua posição original?`,
      opcoes: ['$8$', '$9$', '$15$', '$16$', '$24$'], correta: 2,
      solucao: String.raw`Total $4! = 24$; desarranjos $D_4 = 9$. Pelo menos um ponto fixo: $24 - 9 = 15$. (Ou diretamente: $4\cdot 6 - 6\cdot 2 + 4\cdot 1 - 1 = 15$.)`,
    },
    {
      id: 'md-pie-q08', tipo: 'num', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Numa gaveta há meias de 5 cores. Qual o menor número de meias que se deve retirar, no escuro, para garantir 3 meias da mesma cor?`,
      resposta: 11,
      solucao: String.raw`Com $5\cdot 2 = 10$ meias pode haver 2 de cada cor. Com $5\cdot(3-1)+1 = 11$, alguma cor tem 3.`,
    },
    {
      id: 'md-pie-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Num grupo de 100 pessoas, qual o maior número $t$ para o qual se garante que pelo menos $t$ delas fazem aniversário no mesmo mês?`,
      opcoes: ['$7$', '$8$', '$9$', '$10$', '$12$'], correta: 2,
      solucao: String.raw`$\lceil 100/12\rceil = 9$. E não se garante 10: é possível ter 4 meses com 9 pessoas e 8 meses com 8 ($36 + 64 = 100$).`,
    },
    {
      id: 'md-pie-q10', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Qual a menor quantidade de números que devem ser escolhidos em $\{1, 2, \dots, 20\}$ para garantir que dois deles somem $21$?`,
      opcoes: ['$10$', '$11$', '$12$', '$20$', '$21$'], correta: 1,
      solucao: String.raw`Casas: os 10 pares $\{1,20\}, \{2,19\}, \dots, \{10,11\}$. Com 11 números, dois estão no mesmo par. Com 10 não basta: $\{1,\dots,10\}$.`,
    },
    {
      id: 'md-pie-q11', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos inteiros de $1$ a $100$ são quadrados perfeitos ou cubos perfeitos?`,
      resposta: 12,
      solucao: String.raw`Quadrados: $1^2,\dots,10^2$ (10). Cubos: $1, 8, 27, 64$ (4). Ambos (sextas potências): $1, 64$ (2). Total: $10 + 4 - 2 = 12$.`,
    },
    {
      id: 'md-pie-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Com os dados $|A| = 20$, $|B| = 18$, $|C| = 15$, $|A\cap B| = 7$, $|A\cap C| = 5$, $|B\cap C| = 6$, $|A\cap B\cap C| = 3$, quantos elementos pertencem a **exatamente um** dos três conjuntos?`,
      opcoes: ['$17$', '$23$', '$26$', '$29$', '$38$'], correta: 2,
      solucao: String.raw`Regiões: só $A\cap B$: $7-3 = 4$; só $A\cap C$: $2$; só $B\cap C$: $3$. Só $A$: $20 - 4 - 2 - 3 = 11$; só $B$: $18 - 4 - 3 - 3 = 8$; só $C$: $15 - 2 - 3 - 3 = 7$. Exatamente um: $11 + 8 + 7 = 26$. (Fórmula: $53 - 2\cdot 18 + 3\cdot 3 = 26$.)`,
    },
    {
      id: 'md-pie-q13', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos inteiros de $1$ a $120$ são primos com $120$?`,
      resposta: 32,
      solucao: String.raw`$120 = 2^3\cdot 3\cdot 5$: $\varphi(120) = 120\cdot\frac12\cdot\frac23\cdot\frac45 = 32$. (Por inclusão-exclusão: $120 - (60+40+24) + (20+12+8) - 4 = 32$.)`,
    },
    {
      id: 'md-pie-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Usando a fórmula $|X\cup Y| = |X| + |Y| - |X\cap Y|$, demonstre a fórmula da inclusão-exclusão para três conjuntos finitos $A$, $B$, $C$.`,
      solucao: String.raw`Aplicando a fórmula com $X = A\cup B$ e $Y = C$: $|A\cup B\cup C| = |A\cup B| + |C| - |(A\cup B)\cap C|$.

Pela distributividade, $(A\cup B)\cap C = (A\cap C)\cup(B\cap C)$, e a fórmula de dois conjuntos dá $|(A\cap C)\cup(B\cap C)| = |A\cap C| + |B\cap C| - |A\cap B\cap C|$.

Também $|A\cup B| = |A| + |B| - |A\cap B|$. Substituindo:
$$|A\cup B\cup C| = |A| + |B| + |C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|.$$`,
      rubrica: ['0,25: aplica a fórmula a $A\\cup B$ e $C$', '0,25: usa a distributividade $(A\\cup B)\\cap C = (A\\cap C)\\cup(B\\cap C)$', '0,25: expande as duas uniões de dois conjuntos', '0,25: chega à fórmula final com sinais corretos'],
    },
    {
      id: 'md-pie-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove que, escolhendo $n+1$ números distintos de $\{1, 2, \dots, 2n\}$, há sempre dois deles que são primos entre si.`,
      solucao: String.raw`Divida $\{1,\dots,2n\}$ nas $n$ casas $\{1,2\}, \{3,4\}, \dots, \{2n-1, 2n\}$. Com $n+1$ números, pela casa dos pombos dois estão na mesma casa, ou seja, são consecutivos: $k$ e $k+1$. Se $d$ divide ambos, divide $(k+1) - k = 1$; logo $\operatorname{mdc}(k, k+1) = 1$. ∎`,
      rubrica: ['0,5: define as $n$ casas de consecutivos e aplica o princípio', '0,5: prova que consecutivos são primos entre si'],
    },
    {
      id: 'md-pie-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que, escolhendo $n+1$ números de $\{1, 2, \dots, 2n\}$, há dois deles tais que um divide o outro.`,
      solucao: String.raw`Todo inteiro positivo se escreve de modo único como $2^a m$ com $m$ ímpar. Em $\{1,\dots,2n\}$ as partes ímpares possíveis são $1, 3, \dots, 2n-1$: $n$ valores (casas). Com $n+1$ números (pombos), dois têm a mesma parte ímpar: $x = 2^a m$, $y = 2^b m$, com $a \ne b$ (são distintos); digamos $a < b$. Então $y = 2^{b-a}x$ e $x \mid y$. ∎`,
      rubrica: ['0,25: escreve cada número como $2^a m$, $m$ ímpar', '0,5: identifica as $n$ casas (partes ímpares) e aplica o princípio', '0,5: conclui que um divide o outro'],
    },
    {
      id: 'md-pie-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Sejam $a_1, a_2, \dots, a_n$ inteiros quaisquer. Prove que existe um subconjunto não vazio deles cuja soma é divisível por $n$.`,
      solucao: String.raw`Considere $S_j = a_1 + \cdots + a_j$, $j = 1,\dots,n$. Se algum $S_j$ é múltiplo de $n$, tome $\{a_1,\dots,a_j\}$. Senão, os restos de $S_1,\dots,S_n$ módulo $n$ estão em $\{1,\dots,n-1\}$ ($n-1$ casas, $n$ pombos); logo existem $i < j$ com $S_i \equiv S_j \pmod n$, e $S_j - S_i = a_{i+1} + \cdots + a_j$ é múltiplo de $n$ — um subconjunto não vazio. ∎`,
      rubrica: ['0,25: define as somas parciais', '0,25: trata o caso em que alguma soma parcial é múltipla de $n$', '0,5: aplica a casa dos pombos aos restos (n pombos, n−1 casas)', '0,25: conclui com a diferença de somas parciais'],
    },
    {
      id: 'md-pie-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Dez pontos são marcados no interior de um triângulo equilátero de lado $3$. Prove que existem dois deles a uma distância menor ou igual a $1$.`,
      solucao: String.raw`Divida cada lado em 3 partes iguais e trace pelos pontos de divisão paralelas aos lados: o triângulo fica dividido em $9$ triângulos equiláteros de lado $1$ (a área fica dividida por $3^2 = 9$). Com $10$ pontos e $9$ triângulos, dois pontos estão no mesmo triângulo pequeno (pontos de fronteira atribuídos a qualquer vizinho). Num triângulo equilátero de lado 1, a maior distância entre dois pontos é o lado, $1$. Logo esses dois pontos distam no máximo $1$. ∎`,
      rubrica: ['0,5: divide em 9 triângulos de lado 1 (justificando)', '0,25: aplica a casa dos pombos', '0,25: justifica que o diâmetro de cada triângulo é 1'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Cardinalidade', md: String.raw`$|A|$ = número de elementos do conjunto finito $A$.` },
      { nome: 'Múltiplos até N', md: String.raw`Há $\lfloor N/d\rfloor$ múltiplos de $d$ em $\{1,\dots,N\}$; múltiplos comuns de $a$ e $b$ são os de $\operatorname{mmc}(a,b)$.` },
      { nome: 'Função φ de Euler', md: String.raw`$\varphi(n)$ = nº de inteiros em $\{1,\dots,n\}$ primos com $n$.` },
      { nome: 'Desarranjo', md: String.raw`Permutação de $\{1,\dots,n\}$ sem pontos fixos; $D_n$ = número delas.` },
      { nome: 'Função sobrejetora', md: String.raw`$f: A\to B$ que atinge todo elemento de $B$.` },
      { nome: 'Teto', md: String.raw`$\lceil x\rceil$ = menor inteiro $\ge x$.` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'PIE para 2 conjuntos', md: String.raw`$|A\cup B| = |A| + |B| - |A\cap B|$.` },
      { tipo: 'Fórmula', nome: 'PIE para 3 conjuntos', md: String.raw`$|A\cup B\cup C| = \sum|A| - \sum|A\cap B| + |A\cap B\cap C|$.` },
      { tipo: 'Teorema', nome: 'PIE geral', md: String.raw`$|\bigcup A_i| = \sum_{j=1}^n(-1)^{j+1}\sum_{i_1<\cdots<i_j}|A_{i_1}\cap\cdots\cap A_{i_j}|$.` },
      { tipo: 'Fórmula', nome: 'Exatamente um (3 conjuntos)', md: String.raw`$\sum|A| - 2\sum|A\cap B| + 3|A\cap B\cap C|$.` },
      { tipo: 'Fórmula', nome: 'φ de Euler', md: String.raw`$\varphi(n) = n\prod_{p\mid n}\left(1 - \frac1p\right)$.` },
      { tipo: 'Fórmula', nome: 'Sobrejeções', md: String.raw`Nº de sobrejeções de $m$ em $n$ elementos: $\sum_{j=0}^n(-1)^j\binom nj(n-j)^m$.` },
      { tipo: 'Fórmula', nome: 'Desarranjos', md: String.raw`$D_n = n!\sum_{j=0}^n\frac{(-1)^j}{j!}$; $D_1..D_6 = 0, 1, 2, 9, 44, 265$; $D_n \approx n!/e$.` },
      { tipo: 'Teorema', nome: 'Casa dos pombos', md: String.raw`$n+1$ objetos em $n$ caixas $\Rightarrow$ alguma caixa com $\ge 2$.` },
      { tipo: 'Teorema', nome: 'Casa dos pombos generalizada', md: String.raw`$n$ objetos em $k$ caixas $\Rightarrow$ alguma caixa com $\ge\lceil n/k\rceil$; $k(m-1)+1$ objetos garantem $m$ numa caixa.` },
      { tipo: 'Proposição', nome: 'Soma divisível', md: String.raw`Entre $n$ inteiros há um bloco consecutivo de soma divisível por $n$ (somas parciais).` },
      { tipo: 'Teorema', nome: 'Erdős–Szekeres', md: String.raw`Sequência de $n^2+1$ reais distintos tem subsequência monótona de comprimento $n+1$.` },
    ],
    dicas: [
      String.raw`"Nenhum" = total $-$ união. Quase sempre é mais fácil contar o complementar.`,
      String.raw`Em sobrejeções e desarranjos, defina $A_i$ = "o $i$-ésimo dá errado" e conte interseções.`,
      String.raw`Casa dos pombos: restos módulo $n$, partes ímpares, pares de soma fixa, subdivisão de figuras e somas parciais são as casas clássicas.`,
      String.raw`Para mostrar que um número é o **mínimo** que garante algo, exiba uma configuração com um a menos que falha.`,
    ],
    erros: [
      String.raw`Esquecer o $+|A\cap B\cap C|$ no final da fórmula para três conjuntos.`,
      String.raw`Usar $\lfloor N/(ab)\rfloor$ em vez de $\lfloor N/\operatorname{mmc}(a,b)\rfloor$ quando $a$ e $b$ não são coprimos.`,
      String.raw`Na casa dos pombos, concluir que **cada** caixa tem 2 objetos — o princípio só garante que **alguma** tem.`,
      String.raw`Apertos de mão: esquecer que 0 e $n-1$ não ocorrem simultaneamente.`,
    ],
  },
};
