export default {
  id: 'divisibilidade',
  titulo: 'Divisibilidade e divisão euclidiana',
  nivel: 1,
  duracao: 45,
  resumo: 'O que significa "a divide b", as propriedades que usamos o tempo todo e a divisão com resto (divisão euclidiana), com prova de existência e unicidade.',
  objetivos: [
    'Definir divisibilidade em Z e provar suas propriedades básicas.',
    'Usar combinações lineares para provar divisibilidades.',
    'Enunciar e demonstrar a divisão euclidiana (existência e unicidade), inclusive para dividendos negativos.',
    'Classificar inteiros pelo resto (pares/ímpares, formas 3k, 3k+1, 3k+2 etc.) e usar isso em demonstrações.',
    'Resolver problemas de divisibilidade no estilo do ENQ.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Dividir sem sobrar',
      md: String.raw`Na escola, "$12$ dividido por $3$ dá $4$" é uma conta. Em Aritmética, vamos olhar para uma pergunta mais simples e mais poderosa: **a divisão é exata ou não?**

$12$ dividido por $3$ é exato, porque $12 = 3 \cdot 4$. Já $13$ dividido por $3$ não é exato: sobra $1$.

Por que isso importa? Porque quase todas as perguntas da Aritmética — primos, MDC, congruências, equações diofantinas — são, no fundo, perguntas sobre **quem divide quem**. E há um detalhe importante: vamos trabalhar com **inteiros** (inclusive negativos e o zero), não só com naturais. Isso deixa a teoria mais limpa.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Divisibilidade',
      md: String.raw`Sejam $a, b \in \mathbb{Z}$. Dizemos que **$a$ divide $b$**, e escrevemos $a \mid b$, se existe $c \in \mathbb{Z}$ tal que
$$b = a \cdot c.$$
Também dizemos que $a$ é um **divisor** (ou fator) de $b$, ou que $b$ é **múltiplo** de $a$. Se $a$ não divide $b$, escrevemos $a \nmid b$.

**Exemplos:** $3 \mid 12$ (pois $12 = 3 \cdot 4$); $-3 \mid 12$ (pois $12 = (-3)(-4)$); $5 \mid 0$ (pois $0 = 5 \cdot 0$); $4 \nmid 10$ (não existe inteiro $c$ com $4c = 10$).

**Cuidado com a notação:** $a \mid b$ é uma **afirmação** (verdadeira ou falsa), enquanto $a / b$ é um **número**. "$3 \mid 12$" é verdade; "$12 / 3$" vale $4$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Casos com zero, que caem em prova: **todo inteiro divide $0$** (pois $0 = a \cdot 0$), inclusive o próprio $0$. Já **$0$ só divide $0$**: se $0 \mid b$, então $b = 0 \cdot c = 0$. E $\pm 1$ dividem todo inteiro.`,
    },
    {
      tipo: 'widget',
      widget: 'Divisores',
      props: { inicial: 36 },
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual das afirmações é **falsa**?`,
      opcoes: [String.raw`$-7 \mid 21$`, String.raw`$6 \mid 0$`, String.raw`$0 \mid 6$`, String.raw`$1 \mid -13$`],
      correta: 2,
      explicacao: String.raw`$0 \mid 6$ exigiria $6 = 0 \cdot c$ para algum inteiro $c$, impossível. As demais: $21 = (-7)(-3)$, $0 = 6 \cdot 0$, $-13 = 1 \cdot (-13)$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Propriedades básicas da divisibilidade',
      md: String.raw`Para $a, b, c, m, n \in \mathbb{Z}$:

1. **Reflexiva:** $a \mid a$.
2. **Transitiva:** se $a \mid b$ e $b \mid c$, então $a \mid c$.
3. **Combinação linear:** se $a \mid b$ e $a \mid c$, então $a \mid (bm + cn)$ para quaisquer $m, n$. Em particular, $a \mid b + c$ e $a \mid b - c$.
4. **Produto:** se $a \mid b$, então $a \mid bc$; e se $a \mid b$ e $c \mid d$, então $ac \mid bd$.
5. **Tamanho:** se $a \mid b$ e $b \neq 0$, então $|a| \le |b|$.
6. **Antissimetria (a menos de sinal):** se $a \mid b$ e $b \mid a$, então $a = \pm b$.`,
      prova: String.raw`A estratégia é sempre a mesma: **traduzir "$\mid$" em igualdade**, fazer a conta e **exibir** o fator inteiro.

**(2)** $b = ak$ e $c = b\ell$. Então $c = (ak)\ell = a(k\ell)$, e $k\ell \in \mathbb{Z}$. Logo $a \mid c$.

**(3)** $b = ak$ e $c = a\ell$. Então $bm + cn = akm + a\ell n = a(km + \ell n)$, com $km + \ell n \in \mathbb{Z}$.

**(4)** Se $b = ak$, então $bc = a(kc)$. Se também $d = c\ell$, então $bd = (ac)(k\ell)$.

**(5)** $b = ak$ com $b \neq 0$, logo $k \neq 0$, isto é, $|k| \ge 1$. Então $|b| = |a||k| \ge |a|$.

**(6)** Se $a = 0$, então $b = 0$ (pois $0 \mid b$ só se $b = 0$), e vale. Se $a \neq 0$: $b \neq 0$ também (pois $b \mid a$). Por (5), $|a| \le |b|$ e $|b| \le |a|$, logo $|a| = |b|$, isto é, $a = \pm b$. $\blacksquare$`,
    },
    {
      tipo: 'dica',
      md: String.raw`A propriedade **(3)** é a mais usada em provas. Ela permite "eliminar" termos: se você sabe que $d \mid 5n + 3$ e $d \mid 2n + 1$, então $d$ divide qualquer combinação, por exemplo $2(5n + 3) - 5(2n + 1) = 1$. Logo $d \mid 1$, ou seja, $d = \pm 1$. Escolha os coeficientes para **sumir com o $n$**.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — eliminando a variável',
      md: String.raw`Determine todos os inteiros $n$ tais que $n + 2 \mid n^2 + 7$.`,
      solucao: String.raw`**Ideia:** se $n + 2$ divide $n^2 + 7$, ele também divide qualquer combinação. Vamos "baixar o grau".

1. $n + 2 \mid (n+2)(n-2) = n^2 - 4$ (pois divide qualquer múltiplo de si mesmo).
2. Pela propriedade (3), $n + 2 \mid (n^2 + 7) - (n^2 - 4) = 11$.
3. Logo $n + 2 \in \{\pm 1, \pm 11\}$, ou seja, $n \in \{-1, -3, 9, -13\}$.
4. **Volta (verificação):** como os passos foram "se e somente se" (se $n + 2 \mid 11$, então $n + 2 \mid 11 + (n^2 - 4)$), todos servem. Conferindo: $n = 9$: $11 \mid 88$ (confere); $n = -1$: $1 \mid 8$ (confere); $n = -3$: $-1 \mid 16$ (confere); $n = -13$: $-11 \mid 176 = 11 \cdot 16$ (confere).

**Resposta:** $n \in \{-13, -3, -1, 9\}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $d \mid 3n + 4$ e $d \mid 2n + 3$ para algum inteiro $n$, então necessariamente:`,
      opcoes: [String.raw`$d \mid 2$`, String.raw`$d = \pm 1$`, String.raw`$d \mid 7$`, String.raw`$d \mid n$`],
      correta: 1,
      explicacao: String.raw`Combinação: $3(2n + 3) - 2(3n + 4) = 9 - 8 = 1$. Logo $d \mid 1$, isto é, $d = \pm 1$. (Em particular, $3n + 4$ e $2n + 3$ são sempre primos entre si.)`,
    },
    {
      tipo: 'texto',
      titulo: 'Quando a divisão não é exata: o resto',
      md: String.raw`Dividir $47$ por $6$ dá $7$ e sobra $5$: $47 = 6 \cdot 7 + 5$. O resto $5$ é "o que falta para a divisão ser exata". Mas por que $5$, e não, digamos, $47 = 6 \cdot 6 + 11$? Porque convencionamos que o resto deve ser **menor que o divisor** (e não negativo). Assim ele fica **único**.

Pense em "andar de $6$ em $6$" na reta numérica: os múltiplos de $6$ são marcos $\dots, -12, -6, 0, 6, 12, \dots$. Todo inteiro $a$ cai **entre dois marcos consecutivos** $6q \le a < 6(q+1)$, e o resto é a distância de $a$ ao marco da esquerda.`,
    },
    {
      tipo: 'widget',
      widget: 'DivisaoEuclidiana',
      props: { a: 47, b: 6 },
    },
    {
      tipo: 'teorema',
      titulo: 'Divisão euclidiana',
      md: String.raw`Sejam $a, b \in \mathbb{Z}$ com $b > 0$. Existem **únicos** inteiros $q$ (quociente) e $r$ (resto) tais que
$$a = bq + r, \qquad 0 \le r < b.$$
(Para $b < 0$ vale o mesmo com $0 \le r < |b|$.)`,
      prova: String.raw`**Existência (via Boa Ordenação).** Considere o conjunto dos "candidatos a resto" não negativos:
$$S = \{a - bk : k \in \mathbb{Z}\} \cap \{0, 1, 2, \dots\}.$$

1. $S$ é não vazio: tomando $k = -|a|$, temos $a - bk = a + b|a| \ge a + |a| \ge 0$ (usamos $b \ge 1$).
2. Pelo PBO (aplicado a $S$, ou a $S \setminus \{0\}$ se $0 \in S$ — nesse caso $r = 0$ e acabou), $S$ tem um menor elemento $r = a - bq$, com $r \ge 0$.
3. Falta ver que $r < b$. Se fosse $r \ge b$, então $r - b = a - b(q+1) \ge 0$ estaria em $S$ e seria **menor** que $r$, contradição. Logo $0 \le r < b$.

**Unicidade.** Suponha $a = bq + r = bq' + r'$ com $0 \le r, r' < b$.

1. Subtraindo: $b(q - q') = r' - r$, logo $b \mid r' - r$.
2. Mas $-b < r' - r < b$, isto é, $|r' - r| < b$.
3. O único múltiplo de $b$ com valor absoluto menor que $b$ é o $0$ (propriedade 5). Logo $r' = r$, e então $b(q - q') = 0$ dá $q = q'$. $\blacksquare$

**Comentário:** a existência é o PBO em ação ("o resto é o **menor** candidato não negativo"), e a unicidade é o argumento "um múltiplo de $b$ menor que $b$ em módulo só pode ser $0$" — que reaparece em muitas provas.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — dividendo negativo',
      md: String.raw`Encontre o quociente e o resto da divisão euclidiana de $-47$ por $6$.`,
      solucao: String.raw`A tentação é escrever $-47 = 6 \cdot (-7) - 5$, mas o resto $-5$ é **negativo**, não serve.

1. Procure o múltiplo de $6$ **imediatamente abaixo ou igual** a $-47$: os múltiplos próximos são $-42$ e $-48$. Como $-48 \le -47 < -42$, o marco é $-48 = 6 \cdot (-8)$.
2. Então $-47 = 6 \cdot (-8) + 1$, com $0 \le 1 < 6$. (confere)

**Resposta:** $q = -8$, $r = 1$.

**Regra prática:** se $a = bq_0 + r_0$ com $r_0 > 0$ (divisão de $|a|$), então $-a = b(-q_0 - 1) + (b - r_0)$. Aqui: $47 = 6 \cdot 7 + 5$, logo $-47 = 6 \cdot (-8) + 1$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`O resto da divisão euclidiana de $-100$ por $7$ é:`,
      opcoes: [String.raw`$-2$`, String.raw`$2$`, String.raw`$5$`, String.raw`$6$`],
      correta: 2,
      explicacao: String.raw`O múltiplo de $7$ imediatamente abaixo de $-100$ é $-105 = 7 \cdot (-15)$. Logo $-100 = 7 \cdot (-15) + 5$, com $0 \le 5 < 7$. (Atalho: $100 = 7 \cdot 14 + 2$, então o resto de $-100$ é $7 - 2 = 5$.) A resposta $-2$ é a armadilha: resto negativo não vale.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Classificação pelos restos',
      md: String.raw`A divisão euclidiana por $b$ separa **todos** os inteiros em exatamente $b$ "famílias", conforme o resto:
$$\mathbb{Z} = \{bk\} \cup \{bk + 1\} \cup \cdots \cup \{bk + (b-1)\}.$$

- Por $2$: todo inteiro é **par** ($2k$) ou **ímpar** ($2k + 1$), e nunca os dois.
- Por $3$: todo inteiro é da forma $3k$, $3k + 1$ ou $3k + 2$.
- Por $4$: $4k$, $4k+1$, $4k+2$ ou $4k+3$.

Isso dá uma técnica de prova importantíssima: **análise de casos pelos restos**. Para provar algo sobre todo inteiro $n$, basta testar cada família.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — quadrados e o resto por 4',
      md: String.raw`Prove que o quadrado de qualquer inteiro deixa resto $0$ ou $1$ na divisão por $4$. Conclua que nenhum número da forma $4k + 3$ (como $2023$ ou $2027$) é soma de dois quadrados.`,
      solucao: String.raw`**Casos pela paridade de $n$:**

- $n = 2k$: $n^2 = 4k^2$, resto $0$.
- $n = 2k + 1$: $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$, resto $1$.

**Consequência:** $x^2 + y^2$ tem resto $0 + 0 = 0$, $0 + 1 = 1$ ou $1 + 1 = 2$ na divisão por $4$. Nunca $3$. Como $2023 = 4 \cdot 505 + 3$, ele não é soma de dois quadrados. $\blacksquare$

(Note que bastou dividir em **dois** casos — paridade — embora a pergunta fosse sobre o resto por $4$. Escolher bem os casos economiza trabalho.)`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — produto de consecutivos',
      md: String.raw`Prove que o produto de três inteiros consecutivos é sempre divisível por $6$.`,
      solucao: String.raw`Seja $P = n(n+1)(n+2)$.

**Divisível por 2:** entre $n$ e $n+1$, um é par. Logo $2 \mid P$.

**Divisível por 3:** pela divisão euclidiana, $n = 3k$, $3k + 1$ ou $3k + 2$.
- Se $n = 3k$, então $3 \mid n$.
- Se $n = 3k + 1$, então $n + 2 = 3k + 3 = 3(k+1)$.
- Se $n = 3k + 2$, então $n + 1 = 3k + 3 = 3(k+1)$.
Em todos os casos, algum fator é múltiplo de $3$, logo $3 \mid P$.

**Conclusão:** $P = 2s$ e $3 \mid 2s$. Como $3 \mid 2s$ e $3 \mid 3s$, temos $3 \mid 3s - 2s = s$. Assim $s = 3t$ e $P = 6t$. $\blacksquare$

(O último passo evita usar "$2$ e $3$ são primos entre si, logo $6 \mid P$", que veremos no módulo de MDC. Em geral, **$a \mid n$ e $b \mid n$ não implicam $ab \mid n$**: $4 \mid 12$ e $6 \mid 12$, mas $24 \nmid 12$.)`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 540 150" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="80" x2="520" y2="80" stroke="currentColor" stroke-width="2" />
  <g stroke="currentColor" stroke-width="2">
    <line x1="40" y1="68" x2="40" y2="92" /><line x1="140" y1="68" x2="140" y2="92" />
    <line x1="240" y1="68" x2="240" y2="92" /><line x1="340" y1="68" x2="340" y2="92" />
    <line x1="440" y1="68" x2="440" y2="92" />
  </g>
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="40" y="112">6·5 = 30</text><text x="140" y="112">36</text>
    <text x="240" y="112">42</text><text x="340" y="112">6·8 = 48</text><text x="440" y="112">54</text>
  </g>
  <rect x="240" y="72" width="83.3" height="16" fill="var(--accent)" opacity="0.35" />
  <circle cx="323.3" cy="80" r="6" fill="var(--accent)" stroke="var(--card)" stroke-width="2" />
  <text x="323" y="58" fill="currentColor" font-size="14" text-anchor="middle">a = 47</text>
  <text x="282" y="140" fill="var(--ink-2)" font-size="13" text-anchor="middle">resto r = 47 − 42 = 5  (0 ≤ r &lt; 6)</text>
  <text x="140" y="30" fill="var(--ink-2)" font-size="13" text-anchor="middle">marcos: múltiplos de b = 6</text>
</svg>`,
      legenda: 'Divisão euclidiana na reta: a = 47 cai entre os múltiplos consecutivos 42 = 6·7 e 48; o quociente é 7 e o resto é a distância até o marco da esquerda.',
    },
    {
      tipo: 'teorema',
      titulo: 'Divisibilidade de diferenças de potências',
      md: String.raw`Para inteiros $a, b$ e $n \in \mathbb{N}$:

- $a - b \mid a^n - b^n$;
- se $n$ é **ímpar**, $a + b \mid a^n + b^n$;
- se $n$ é **par**, $a + b \mid a^n - b^n$.`,
      prova: String.raw`Para o primeiro item, use a fatoração (verifique distribuindo):
$$a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \cdots + ab^{n-2} + b^{n-1}).$$
O segundo fator é inteiro, logo $a - b \mid a^n - b^n$.

Para $n$ ímpar, troque $b$ por $-b$: $a - (-b) \mid a^n - (-b)^n = a^n + b^n$.

Para $n$ par, troque $b$ por $-b$: $a + b \mid a^n - (-b)^n = a^n - b^n$. $\blacksquare$

**Uso típico:** $7 \mid 8^{100} - 1$ (pois $8 - 1 = 7$); $13 \mid 5^{2025} + 8^{2025}$ (pois $5 + 8 = 13$ e $2025$ é ímpar).`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — nível ENQ',
      md: String.raw`Mostre que $2^{70} + 3^{70}$ é divisível por $13$.`,
      solucao: String.raw`Repare que $70 = 2 \cdot 35$. Escreva $2^{70} + 3^{70} = 4^{35} + 9^{35}$.

Como $35$ é **ímpar**, pela propriedade acima, $4 + 9 \mid 4^{35} + 9^{35}$, ou seja, $13 \mid 2^{70} + 3^{70}$. $\blacksquare$

**Moral:** reescrever a potência para que apareça uma soma conveniente ($4 + 9 = 13$) é um truque recorrente.`,
    },
    {
      tipo: 'dica',
      md: String.raw`Roteiro para questões "prove que $d \mid E(n)$ para todo $n$": (1) tente **fatorar** $E(n)$ (produto de consecutivos aparece muito); (2) tente **casos pelos restos** de $n$ na divisão por $d$ (ou pelos fatores de $d$); (3) tente **indução**; (4) tente $a - b \mid a^n - b^n$. Mais adiante, **congruências** tornarão tudo isso mais rápido.`,
    },
  ],
  pontosChave: [
    { ideia: 'a divide b quando existe inteiro c com b = ac', termos: ['divide', 'b = ac', 'existe c', 'multiplo'] },
    { ideia: 'Se a divide b e a divide c, então a divide qualquer combinação bm + cn', termos: ['combinacao', 'bm + cn', 'soma', 'diferenca'] },
    { ideia: 'Se a divide b com b não nulo, então |a| ≤ |b|; se a|b e b|a, então a = ±b', termos: ['|a| <= |b|', 'menor ou igual', 'a = ±b', 'antissimetria'] },
    { ideia: 'Divisão euclidiana: a = bq + r com 0 ≤ r < |b|, q e r únicos', termos: ['divisao euclidiana', 'quociente', 'resto', 'unicos', '0 <= r'] },
    { ideia: 'A existência do resto vem da Boa Ordenação: o resto é o menor elemento não negativo de a − bk', termos: ['boa ordenacao', 'menor elemento', 'a - bk'] },
    { ideia: 'Análise de casos pelos restos (2k, 2k+1; 3k, 3k+1, 3k+2) prova propriedades para todo inteiro', termos: ['casos', 'restos', '3k+1', 'par', 'impar'] },
    { ideia: 'a − b divide a^n − b^n; a + b divide a^n + b^n se n ímpar', termos: ['a - b', 'a^n - b^n', 'a + b', 'impar'] },
  ],
  questoes: [
    {
      id: 'ar-div-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Quantos divisores **positivos** tem o número $36$?`,
      opcoes: [String.raw`$6$`, String.raw`$8$`, String.raw`$9$`, String.raw`$10$`, String.raw`$12$`],
      correta: 2,
      solucao: String.raw`Os divisores positivos de $36$ são $1, 2, 3, 4, 6, 9, 12, 18, 36$: são $9$.`,
    },
    {
      id: 'ar-div-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual o resto da divisão euclidiana de $-23$ por $5$?`,
      resposta: 2,
      solucao: String.raw`$-23 = 5 \cdot (-5) + 2$, com $0 \le 2 < 5$. Resto $2$.`,
    },
    {
      id: 'ar-div-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Na divisão euclidiana de $-23$ por $5$, qual é o quociente?`,
      resposta: -5,
      solucao: String.raw`$-23 = 5 \cdot (-5) + 2$. Quociente $-5$ (e não $-4$, que daria resto $-3$).`,
    },
    {
      id: 'ar-div-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Sejam $a, b, c$ inteiros. Qual implicação é **sempre** verdadeira?`,
      opcoes: [
        String.raw`Se $a \mid bc$, então $a \mid b$ ou $a \mid c$.`,
        String.raw`Se $a \mid b + c$, então $a \mid b$.`,
        String.raw`Se $a \mid b$ e $a \mid c$, então $a \mid 3b - 5c$.`,
        String.raw`Se $a \mid c$ e $b \mid c$, então $ab \mid c$.`,
        String.raw`Se $a \mid b$, então $b \mid a$.`,
      ],
      correta: 2,
      solucao: String.raw`É a propriedade da combinação linear. Contraexemplos para as outras: $6 \mid 4 \cdot 9$ mas $6 \nmid 4$ e $6 \nmid 9$; $3 \mid 1 + 2$ mas $3 \nmid 1$; $4 \mid 12$ e $6 \mid 12$ mas $24 \nmid 12$; $2 \mid 4$ mas $4 \nmid 2$.`,
    },
    {
      id: 'ar-div-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos inteiros **positivos** $n$ satisfazem $n + 3 \mid n^2 + 20$?`,
      resposta: 1,
      solucao: String.raw`$n + 3 \mid (n+3)(n-3) = n^2 - 9$, logo $n + 3 \mid (n^2 + 20) - (n^2 - 9) = 29$. Os divisores positivos de $29$ são $1$ e $29$; como $n \ge 1$, temos $n + 3 \ge 4$, então $n + 3 = 29$, isto é, $n = 26$. Verificação: $26^2 + 20 = 696 = 29 \cdot 24$ (confere). Há exatamente **1** valor.`,
    },
    {
      id: 'ar-div-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Na divisão euclidiana de um inteiro $a$ por $7$, o resto é $5$. Qual o resto da divisão de $3a + 4$ por $7$?`,
      opcoes: [String.raw`$0$`, String.raw`$2$`, String.raw`$5$`, String.raw`$6$`, String.raw`$19$`],
      correta: 2,
      solucao: String.raw`$a = 7q + 5$, logo $3a + 4 = 21q + 19 = 21q + 14 + 5 = 7(3q + 2) + 5$, com $0 \le 5 < 7$. O resto é $5$. (A alternativa $19$ é a armadilha: $19$ não é menor que $7$.)`,
    },
    {
      id: 'ar-div-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O maior inteiro $d$ que divide $n^5 - n$ para **todo** inteiro $n$ é:`,
      opcoes: [String.raw`$5$`, String.raw`$10$`, String.raw`$15$`, String.raw`$30$`, String.raw`$60$`],
      correta: 3,
      solucao: String.raw`$n^5 - n = (n-1)n(n+1)(n^2+1)$ é divisível por $2$, $3$ (produto de três consecutivos) e por $5$ (casos pelos restos por $5$: se $n \equiv 0, \pm 1$ um dos três primeiros fatores é múltiplo de $5$; se $n = 5k \pm 2$, então $n^2 + 1 = 25k^2 \pm 20k + 5$). Logo $30 \mid n^5 - n$. Com $n = 2$: $2^5 - 2 = 30$, então nenhum $d > 30$ serve.`,
    },
    {
      id: 'ar-div-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos números entre $1$ e $1000$ (inclusive) são múltiplos de $7$ mas **não** de $11$?`,
      resposta: 130,
      solucao: String.raw`Múltiplos de $7$: $\lfloor 1000/7 \rfloor = 142$. Múltiplos de $7$ e de $11$ são os múltiplos de $77$: $\lfloor 1000/77 \rfloor = 12$. Resposta: $142 - 12 = 130$.`,
    },
    {
      id: 'ar-div-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual dos números abaixo **certamente** divide $5^{40} - 1$?`,
      opcoes: [String.raw`$7$`, String.raw`$11$`, String.raw`$24$`, String.raw`$9$`, String.raw`$10$`],
      correta: 2,
      solucao: String.raw`$5^{40} - 1 = 25^{20} - 1^{20}$, e $25 - 1 = 24 \mid 25^{20} - 1$. (Note que $5^{40} - 1$ é par, mas termina em $4$, então $10$ não divide. Também é fácil ver que $9 \nmid$: $25 \equiv 7 \pmod 9$ e as potências de $7$ módulo $9$ têm período $3$: $7, 4, 1$; $20 = 3 \cdot 6 + 2$, logo $25^{20} \equiv 4$, e $5^{40} - 1 \equiv 3 \pmod 9$.)`,
    },
    {
      id: 'ar-div-q10', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Sejam $a$ e $b$ inteiros tais que $a$ deixa resto $3$ e $b$ deixa resto $4$ na divisão por $6$. O resto da divisão de $a^2 + b^2$ por $6$ é:`,
      opcoes: [String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$5$`],
      correta: 0,
      solucao: String.raw`$a = 6s + 3 \Rightarrow a^2 = 36s^2 + 36s + 9 = 6(6s^2 + 6s + 1) + 3$. $b = 6t + 4 \Rightarrow b^2 = 36t^2 + 48t + 16 = 6(6t^2 + 8t + 2) + 4$. Somando os restos: $3 + 4 = 7 = 6 + 1$. Resto $1$.`,
    },
    {
      id: 'ar-div-q11', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`Prove que se $a \mid b$ e $b \mid c$, então $a \mid c$. Em seguida, prove que se $a \mid b$ e $a \mid c$, então $a \mid 2b + 7c$.`,
      solucao: String.raw`**Transitividade:** $b = ak$ e $c = b\ell$ com $k, \ell \in \mathbb{Z}$. Então $c = a(k\ell)$ e $k\ell \in \mathbb{Z}$, logo $a \mid c$.

**Combinação:** $b = am$ e $c = an$. Então $2b + 7c = a(2m + 7n)$, com $2m + 7n \in \mathbb{Z}$. Logo $a \mid 2b + 7c$. $\blacksquare$`,
      rubrica: [
        '0,25: traduz as hipóteses em igualdades com inteiros k e l.',
        '0,25: exibe o fator inteiro kl e conclui a transitividade.',
        '0,5: prova a combinação linear exibindo 2m + 7n.',
      ],
    },
    {
      id: 'ar-div-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Demonstre a **unicidade** na divisão euclidiana: se $a = bq + r = bq' + r'$ com $b > 0$, $0 \le r < b$ e $0 \le r' < b$, então $q = q'$ e $r = r'$.`,
      solucao: String.raw`Subtraindo as igualdades: $b(q - q') = r' - r$. Logo $b \mid r' - r$.

Das desigualdades $0 \le r, r' < b$ obtemos $-b < r' - r < b$, isto é, $|r' - r| < b$.

Se $r' - r \neq 0$, pela propriedade "$b \mid x$, $x \neq 0 \Rightarrow |b| \le |x|$" teríamos $b \le |r' - r| < b$, absurdo. Logo $r' = r$.

Então $b(q - q') = 0$ e, como $b \neq 0$, $q = q'$. $\blacksquare$`,
      rubrica: [
        '0,25: subtrai e obtém b(q − q\') = r\' − r.',
        '0,25: obtém |r\' − r| < b a partir das desigualdades.',
        '0,5: conclui r = r\' usando que um múltiplo não nulo de b tem módulo ≥ b.',
        '0,25: conclui q = q\'.',
      ],
    },
    {
      id: 'ar-div-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $n$ um inteiro ímpar.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $8 \mid n^2 - 1$.`, valor: 0.75, solucao: String.raw`$n = 2k + 1$, então $n^2 - 1 = 4k^2 + 4k = 4k(k+1)$. Como $k(k+1)$ é produto de consecutivos, é par: $k(k+1) = 2m$. Logo $n^2 - 1 = 8m$.` },
        { enunciado: String.raw`(b) Conclua que, se $n$ é ímpar, então $16 \mid n^4 - 1$.`, valor: 0.5, solucao: String.raw`$n^4 - 1 = (n^2 - 1)(n^2 + 1)$. Por (a), $8 \mid n^2 - 1$; e $n^2 + 1$ é par (soma de ímpar com $1$). Logo $n^4 - 1 = 8m \cdot 2t = 16mt$.` },
      ],
      solucao: String.raw`O ponto-chave é escrever o ímpar como $2k+1$ e perceber o produto de consecutivos $k(k+1)$, sempre par.`,
      rubrica: [
        '0,25: escreve n = 2k + 1 e expande n² − 1 = 4k(k + 1).',
        '0,5: justifica que k(k + 1) é par e conclui 8 | n² − 1.',
        '0,5: fatora n⁴ − 1 e usa que n² + 1 é par.',
      ],
    },
    {
      id: 'ar-div-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que, para todo inteiro $n$, a fração $\dfrac{21n + 4}{14n + 3}$ é irredutível.`,
      solucao: String.raw`Seja $d > 0$ um divisor comum de $21n + 4$ e $14n + 3$. Pela propriedade da combinação linear,
$$d \mid 3(14n + 3) - 2(21n + 4) = 42n + 9 - 42n - 8 = 1.$$
Logo $d = 1$. Assim, numerador e denominador não têm divisor comum maior que $1$, e a fração é irredutível. $\blacksquare$`,
      rubrica: [
        '0,25: considera um divisor comum d.',
        '0,75: escolhe a combinação 3(14n + 3) − 2(21n + 4) e calcula que vale 1.',
        '0,25: conclui d = 1 e a irredutibilidade.',
      ],
    },
    {
      id: 'ar-div-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`Prove que o quadrado de qualquer inteiro é da forma $3k$ ou $3k + 1$ (nunca $3k + 2$). Conclua que a equação $m^2 = 3n + 2$ não tem solução com $m, n$ inteiros.`,
      solucao: String.raw`Pela divisão euclidiana, $a = 3t$, $3t + 1$ ou $3t + 2$.
- $a = 3t$: $a^2 = 3(3t^2)$.
- $a = 3t + 1$: $a^2 = 9t^2 + 6t + 1 = 3(3t^2 + 2t) + 1$.
- $a = 3t + 2$: $a^2 = 9t^2 + 12t + 4 = 3(3t^2 + 4t + 1) + 1$.

Logo $a^2$ deixa resto $0$ ou $1$ por $3$. Se $m^2 = 3n + 2$, então $m^2$ deixaria resto $2$ por $3$ (pela unicidade do resto), contradição. $\blacksquare$`,
      rubrica: [
        '0,25: separa os três casos pela divisão euclidiana por 3.',
        '0,5: calcula corretamente os restos dos quadrados em cada caso.',
        '0,25: usa a unicidade do resto para concluir a impossibilidade.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Divisibilidade', md: String.raw`$a \mid b \iff \exists\, c \in \mathbb{Z}: b = ac$.` },
      { nome: 'Divisor e múltiplo', md: String.raw`Se $a \mid b$: $a$ é divisor (fator) de $b$ e $b$ é múltiplo de $a$.` },
      { nome: 'Quociente e resto', md: String.raw`Em $a = bq + r$ com $0 \le r < |b|$: $q$ é o quociente e $r$ o resto da divisão euclidiana.` },
      { nome: 'Par e ímpar', md: String.raw`Par: $n = 2k$; ímpar: $n = 2k + 1$ ($k \in \mathbb{Z}$).` },
      { nome: 'Formas pelo resto', md: String.raw`Por $b$: todo inteiro é exatamente de uma das formas $bk, bk+1, \dots, bk+(b-1)$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Zero e um', md: String.raw`$a \mid 0$ para todo $a$; $0 \mid b \iff b = 0$; $\pm 1 \mid b$ para todo $b$.` },
      { tipo: 'Propriedade', nome: 'Transitividade', md: String.raw`$a \mid b$ e $b \mid c \Rightarrow a \mid c$.` },
      { tipo: 'Propriedade', nome: 'Combinação linear', md: String.raw`$a \mid b$ e $a \mid c \Rightarrow a \mid bm + cn$ para quaisquer $m, n \in \mathbb{Z}$.` },
      { tipo: 'Propriedade', nome: 'Tamanho', md: String.raw`$a \mid b$, $b \neq 0 \Rightarrow |a| \le |b|$.` },
      { tipo: 'Propriedade', nome: 'Antissimetria', md: String.raw`$a \mid b$ e $b \mid a \Rightarrow a = \pm b$.` },
      { tipo: 'Teorema', nome: 'Divisão euclidiana', md: String.raw`Dados $a, b \in \mathbb{Z}$, $b \neq 0$, existem únicos $q, r$ com $a = bq + r$ e $0 \le r < |b|$.` },
      { tipo: 'Proposição', nome: 'Diferença de potências', md: String.raw`$a - b \mid a^n - b^n$; $\;a + b \mid a^n + b^n$ ($n$ ímpar); $\;a + b \mid a^n - b^n$ ($n$ par).` },
      { tipo: 'Proposição', nome: 'Quadrados', md: String.raw`$n^2$ deixa resto $0$ ou $1$ por $3$ e por $4$; se $n$ é ímpar, $8 \mid n^2 - 1$.` },
      { tipo: 'Proposição', nome: 'Consecutivos', md: String.raw`O produto de $k$ inteiros consecutivos é divisível por $k$; em particular $2 \mid n(n+1)$ e $6 \mid n(n+1)(n+2)$.` },
    ],
    dicas: [
      String.raw`Para provar $a \mid b$, exiba explicitamente o inteiro $c$ com $b = ac$.`,
      String.raw`Para eliminar $n$ de $d \mid f(n)$ e $d \mid g(n)$, faça a combinação que zera o $n$ (ex.: $3(14n+3) - 2(21n+4) = 1$).`,
      String.raw`Para "$n + a \mid p(n)$", subtraia um múltiplo de $n + a$ até sobrar uma constante.`,
      String.raw`Resto de dividendo negativo: use o múltiplo de $b$ **imediatamente abaixo** ($-47 = 6 \cdot (-8) + 1$).`,
      String.raw`"Para todo $n$": separe em casos pelos restos de $n$ (por $2$, $3$, $4$...).`,
    ],
    erros: [
      String.raw`$a \mid bc$ não implica $a \mid b$ ou $a \mid c$ (ex.: $6 \mid 4 \cdot 9$).`,
      String.raw`$a \mid n$ e $b \mid n$ não implicam $ab \mid n$ (ex.: $4, 6 \mid 12$ mas $24 \nmid 12$).`,
      String.raw`Resto nunca é negativo: $-23 = 5 \cdot (-4) - 3$ **não** é divisão euclidiana.`,
      String.raw`Confundir $a \mid b$ (afirmação) com $a/b$ (número).`,
    ],
  },
};
