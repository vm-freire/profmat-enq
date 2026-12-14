// Módulo 4 — MDC, MMC e algoritmo de Euclides
const FIG_EUCLIDES = `<svg viewBox="0 0 440 210" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2">
    <rect x="20" y="20" width="120" height="120" fill="color-mix(in srgb, var(--accent) 30%, transparent)"/>
    <rect x="140" y="20" width="120" height="120" fill="color-mix(in srgb, var(--accent) 30%, transparent)"/>
    <rect x="260" y="20" width="80" height="80" fill="color-mix(in srgb, var(--accent-2) 35%, transparent)"/>
    <rect x="260" y="100" width="40" height="40" fill="color-mix(in srgb, var(--accent) 12%, transparent)"/>
    <rect x="300" y="100" width="40" height="40" fill="color-mix(in srgb, var(--accent) 12%, transparent)"/>
  </g>
  <g fill="currentColor" font-size="16" text-anchor="middle">
    <text x="80" y="86">3 × 3</text><text x="200" y="86">3 × 3</text><text x="300" y="66">2 × 2</text>
    <text x="280" y="125" font-size="12">1×1</text><text x="320" y="125" font-size="12">1×1</text>
    <text x="180" y="162" fill="var(--ink-2)">8</text>
    <text x="8" y="85" fill="var(--ink-2)">3</text>
  </g>
  <g fill="currentColor" font-size="13">
    <text x="355" y="40">8 = 2·3 + 2</text>
    <text x="355" y="62">3 = 1·2 + 1</text>
    <text x="355" y="84">2 = 2·1 + 0</text>
    <text x="355" y="112" fill="var(--accent)">mdc = 1</text>
  </g>
  <g fill="var(--ink-2)" font-size="13">
    <text x="20" y="190">O menor quadrado que aparece (1 × 1) ladrilha tudo: seu lado é o mdc(8, 3).</text>
  </g>
</svg>`;

export default {
  id: 'mdc-mmc',
  titulo: 'MDC, MMC e algoritmo de Euclides',
  nivel: 2,
  duracao: 50,
  resumo: 'Máximo divisor comum e mínimo múltiplo comum, o algoritmo de Euclides, o Teorema de Bézout, o Lema de Gauss e a relação mdc · mmc = ab.',
  objetivos: [
    'Definir mdc e mmc e calculá-los por listas de divisores/múltiplos.',
    'Entender e demonstrar o lema mdc(a, b) = mdc(b, r) e executar o algoritmo de Euclides.',
    'Obter coeficientes de Bézout pelo algoritmo estendido (substituição de trás para frente).',
    'Demonstrar o Teorema de Bézout usando o Princípio da Boa Ordenação.',
    'Demonstrar e aplicar o Lema de Gauss: a | bc e mdc(a, b) = 1 ⟹ a | c.',
    'Demonstrar mdc(a, b) · mmc(a, b) = ab e resolver problemas típicos do ENQ.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Ladrilhos, engrenagens e ônibus',
      md: String.raw`Imagine uma sala de $360\text{ cm} \times 84\text{ cm}$ que você quer cobrir com ladrilhos quadrados, todos iguais, **sem cortar nenhum**, e com o **maior** ladrilho possível. O lado do ladrilho precisa dividir $360$ e também $84$: é um **divisor comum**. E queremos o maior deles: o **máximo divisor comum**.

Agora imagine dois ônibus que saem juntos do terminal, um a cada $18$ minutos e outro a cada $24$. Quando eles voltam a sair juntos? Precisamos de um tempo que seja múltiplo de $18$ e de $24$ ao mesmo tempo — e o menor deles: o **mínimo múltiplo comum**.

Essas duas ideias, mdc e mmc, são o coração da aritmética. Neste módulo vamos aprender a calculá-las rapidamente (algoritmo de Euclides, um dos algoritmos mais antigos da humanidade, com mais de 2300 anos) e, principalmente, a **demonstrar** suas propriedades — que é o que o ENQ cobra.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Máximo divisor comum',
      md: String.raw`Sejam $a$ e $b$ inteiros, **não ambos nulos**. Um inteiro $d$ é **divisor comum** de $a$ e $b$ se $d \mid a$ e $d \mid b$. O **máximo divisor comum** de $a$ e $b$, denotado $\text{mdc}(a, b)$ ou $(a, b)$, é o maior dos divisores comuns.

- Ele existe: o conjunto de divisores comuns é não vazio ($1$ está lá) e limitado (todo divisor de um número não nulo $a$ satisfaz $|d| \le |a|$).
- Ele é sempre positivo: $\text{mdc}(a, b) \ge 1$.
- $\text{mdc}(a, b) = \text{mdc}(|a|, |b|)$ e $\text{mdc}(a, 0) = |a|$.

Quando $\text{mdc}(a, b) = 1$, dizemos que $a$ e $b$ são **primos entre si** (ou **coprimos**).`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — O jeito "força bruta"',
      md: String.raw`Calcule $\text{mdc}(12, 18)$ e $\text{mdc}(84, 126)$ listando divisores.`,
      solucao: String.raw`**$\text{mdc}(12, 18)$.** Divisores positivos de $12$: $1, 2, 3, 4, 6, 12$. Divisores positivos de $18$: $1, 2, 3, 6, 9, 18$. Comuns: $1, 2, 3, 6$. O maior é $6$.

**$\text{mdc}(84, 126)$.** Divisores de $84$: $1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84$. Divisores de $126$: $1, 2, 3, 6, 7, 9, 14, 18, 21, 42, 63, 126$. Comuns: $1, 2, 3, 6, 7, 14, 21, 42$. O maior é $42$.

**Observe** algo curioso: os divisores comuns ($1, 2, 3, 6, 7, 14, 21, 42$) são exatamente os divisores do mdc! Isso não é coincidência — vamos provar mais adiante.

O problema da força bruta: para números grandes (como $\text{mdc}(1071, 462)$), listar divisores é lento. Precisamos de um método melhor.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Lema de Euclides (o motor do algoritmo)',
      md: String.raw`Sejam $a, b, q$ inteiros com $b \neq 0$. Então
$$\text{mdc}(a, b) = \text{mdc}(b, a - qb).$$
Em particular, se $a = bq + r$ é a divisão euclidiana de $a$ por $b$, então $\text{mdc}(a, b) = \text{mdc}(b, r)$.`,
      prova: String.raw`A ideia é mostrar que os pares $(a, b)$ e $(b, a - qb)$ têm **exatamente os mesmos divisores comuns**. Se os conjuntos de divisores comuns são iguais, os maiores elementos também são.

- Seja $d$ divisor comum de $a$ e $b$. Então $d \mid a$ e $d \mid qb$, logo $d \mid a - qb$. Assim $d$ é divisor comum de $b$ e $a - qb$.
- Seja $d$ divisor comum de $b$ e $a - qb$. Então $d \mid qb$ e $d \mid a - qb$, logo $d$ divide a soma $(a - qb) + qb = a$. Assim $d$ é divisor comum de $a$ e $b$.

Os dois conjuntos coincidem, e portanto $\text{mdc}(a, b) = \text{mdc}(b, a - qb)$. (Repare que usamos só a propriedade: se $d \mid x$ e $d \mid y$, então $d \mid x \pm y$.)`,
    },
    {
      tipo: 'teorema',
      titulo: 'Algoritmo de Euclides',
      md: String.raw`Sejam $a \ge b > 0$. Faça divisões sucessivas, sempre dividindo o **divisor anterior** pelo **resto anterior**:
$$\begin{aligned} a &= b\,q_1 + r_1, & 0 < r_1 < b \\ b &= r_1 q_2 + r_2, & 0 < r_2 < r_1 \\ r_1 &= r_2 q_3 + r_3, & 0 < r_3 < r_2 \\ &\ \ \vdots \\ r_{n-2} &= r_{n-1} q_n + r_n, & 0 < r_n < r_{n-1}\\ r_{n-1} &= r_n q_{n+1} + 0. \end{aligned}$$
O processo **termina** e o **último resto não nulo** é o mdc: $\text{mdc}(a, b) = r_n$.`,
      prova: String.raw`**Termina:** os restos formam uma sequência estritamente decrescente de naturais, $b > r_1 > r_2 > \dots \ge 0$. Uma sequência assim não pode ser infinita (Princípio da Boa Ordenação), então em algum momento o resto é $0$.

**Dá o mdc:** pelo Lema de Euclides, aplicado a cada linha,
$$\text{mdc}(a, b) = \text{mdc}(b, r_1) = \text{mdc}(r_1, r_2) = \dots = \text{mdc}(r_{n-1}, r_n) = \text{mdc}(r_n, 0) = r_n.$$`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — mdc(252, 198) por Euclides',
      md: String.raw`Calcule $\text{mdc}(252, 198)$ pelo algoritmo de Euclides.`,
      solucao: String.raw`Dividimos sempre o divisor anterior pelo resto anterior:

| divisão | quociente | resto |
|---|---|---|
| $252 = 198 \cdot 1 + 54$ | $1$ | $54$ |
| $198 = 54 \cdot 3 + 36$ | $3$ | $36$ |
| $54 = 36 \cdot 1 + 18$ | $1$ | $18$ |
| $36 = 18 \cdot 2 + 0$ | $2$ | $0$ |

O último resto não nulo é $18$. Logo $\text{mdc}(252, 198) = 18$.

**Dispositivo prático** (o "jogo da velha" da escola): coloque os quocientes em cima e os restos embaixo:

| | $1$ | $3$ | $1$ | $2$ |
|---|---|---|---|---|
| $252$ | $198$ | $54$ | $36$ | $\mathbf{18}$ |
| $54$ | $36$ | $18$ | $0$ | |`,
    },
    {
      tipo: 'widget',
      widget: 'EuclidesPassos',
      props: { a: 252, b: 198 },
    },
    {
      tipo: 'figura',
      svg: FIG_EUCLIDES,
      legenda: 'Interpretação geométrica de Euclides: retire do retângulo 8 × 3 o maior quadrado possível, repetidamente. Cada "tipo" de quadrado é uma linha do algoritmo; o último quadrado tem lado igual ao mdc.',
    },
    {
      tipo: 'widget',
      widget: 'MdcRetangulo',
      props: { a: 21, b: 8 },
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Usando o algoritmo de Euclides, quanto vale $\text{mdc}(391, 299)$?`,
      opcoes: ['$1$', '$13$', '$17$', '$23$'],
      correta: 3,
      explicacao: String.raw`$391 = 299 \cdot 1 + 92$; $299 = 92 \cdot 3 + 23$; $92 = 23 \cdot 4 + 0$. Último resto não nulo: $23$. (De fato, $391 = 17 \cdot 23$ e $299 = 13 \cdot 23$.)`,
    },
    {
      tipo: 'texto',
      titulo: 'Rodando Euclides de trás para frente',
      md: String.raw`Euclides faz mais do que calcular o mdc. Olhe de novo para o Exemplo 2 e **isole os restos**:
$$54 = 252 - 198 \cdot 1, \qquad 36 = 198 - 54 \cdot 3, \qquad 18 = 54 - 36 \cdot 1.$$
Agora comece pela última e vá substituindo:
$$\begin{aligned} 18 &= 54 - 36 \\ &= 54 - (198 - 3 \cdot 54) = 4 \cdot 54 - 198 \\ &= 4\,(252 - 198) - 198 = 4 \cdot 252 - 5 \cdot 198. \end{aligned}$$
Conferindo: $4 \cdot 252 - 5 \cdot 198 = 1008 - 990 = 18$. (confere)

Ou seja, conseguimos escrever o mdc como **combinação inteira** de $252$ e $198$: $18 = 252 \cdot 4 + 198 \cdot (-5)$. Isso sempre é possível — é o famoso Teorema de Bézout. O processo acima chama-se **algoritmo de Euclides estendido** (o widget acima mostra essa volta passo a passo).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema de Bézout',
      md: String.raw`Sejam $a, b$ inteiros, não ambos nulos, e $d = \text{mdc}(a, b)$. Então existem inteiros $x, y$ tais que
$$ax + by = d.$$
Mais ainda: $d$ é o **menor inteiro positivo** da forma $ax + by$ (com $x, y \in \mathbb{Z}$), e **todo divisor comum de $a$ e $b$ divide $d$**.`,
      prova: String.raw`Considere o conjunto
$$S = \{ ax + by : x, y \in \mathbb{Z} \ \text{e} \ ax + by > 0 \}.$$

**$S$ é não vazio:** tomando $x = a, y = b$, obtemos $a^2 + b^2 > 0$ (pois $a, b$ não são ambos nulos). Pelo **Princípio da Boa Ordenação**, $S$ tem um menor elemento; chame-o $c = ax_0 + by_0$.

**$c$ divide $a$:** faça a divisão euclidiana $a = cq + r$, com $0 \le r < c$. Então
$$r = a - cq = a - (ax_0 + by_0)q = a(1 - qx_0) + b(-qy_0),$$
ou seja, $r$ também é uma combinação de $a$ e $b$. Se fosse $r > 0$, teríamos $r \in S$ e $r < c$, contrariando a minimalidade de $c$. Logo $r = 0$ e $c \mid a$. Do mesmo modo, $c \mid b$.

**$c$ é o máximo:** $c$ é divisor comum, então $c \le d$. Por outro lado, $d \mid a$ e $d \mid b$ implicam $d \mid ax_0 + by_0 = c$, e como $c > 0$, $d \le c$. Portanto $c = d$, isto é, $d = ax_0 + by_0$.

**Todo divisor comum divide $d$:** se $e \mid a$ e $e \mid b$, então $e \mid ax_0 + by_0 = d$. ∎

**Comentário:** a prova não constrói $x, y$ — só garante que existem. Quem os constrói é o Euclides estendido.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual das combinações abaixo comprova que $\text{mdc}(1071, 462) = 21$ é combinação de $1071$ e $462$?`,
      opcoes: [
        String.raw`$1071 \cdot 3 - 462 \cdot 7$`,
        String.raw`$1071 \cdot (-3) + 462 \cdot 7$`,
        String.raw`$1071 \cdot 7 - 462 \cdot 3$`,
        String.raw`$1071 \cdot 2 - 462 \cdot 5$`,
      ],
      correta: 1,
      explicacao: String.raw`$-3 \cdot 1071 + 7 \cdot 462 = -3213 + 3234 = 21$. (confere) (A primeira dá $-21$.) Euclides: $1071 = 462 \cdot 2 + 147$; $462 = 147 \cdot 3 + 21$; $147 = 21 \cdot 7$. Voltando: $21 = 462 - 3 \cdot 147 = 462 - 3(1071 - 2 \cdot 462) = 7 \cdot 462 - 3 \cdot 1071$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Corolário — caracterização dos coprimos',
      md: String.raw`$\text{mdc}(a, b) = 1$ se, e somente se, existem inteiros $x, y$ com $ax + by = 1$.`,
      prova: String.raw`($\Rightarrow$) É o Teorema de Bézout com $d = 1$.

($\Leftarrow$) Se $ax + by = 1$ e $d = \text{mdc}(a, b)$, então $d \mid a$ e $d \mid b$, logo $d \mid ax + by = 1$. Como $d \ge 1$, $d = 1$.

**Atenção:** para $d > 1$ só vale uma direção. De $ax + by = d$ **não** se conclui $\text{mdc}(a, b) = d$; só que $\text{mdc}(a, b) \mid d$. Exemplo: $2 \cdot 2 + 4 \cdot 1 = 8$, mas $\text{mdc}(2, 4) = 2$. O caso $d = 1$ é especial porque $1$ é o menor positivo possível.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — Frações irredutíveis (clássico de olimpíada)',
      md: String.raw`Prove que, para todo inteiro $n$, a fração $\dfrac{21n + 4}{14n + 3}$ é irredutível.`,
      solucao: String.raw`Uma fração é irredutível quando numerador e denominador são primos entre si. Pelo corolário, basta encontrar uma combinação inteira de $21n + 4$ e $14n + 3$ que dê $1$.

**Ideia:** eliminar o $n$. Como $\text{mmc}(21, 14) = 42$, multiplicamos o denominador por $3$ e o numerador por $2$:
$$3(14n + 3) - 2(21n + 4) = 42n + 9 - 42n - 8 = 1.$$
Logo qualquer divisor comum de $21n + 4$ e $14n + 3$ divide $1$, e portanto $\text{mdc}(21n + 4, 14n + 3) = 1$. ∎

**Variação:** em $\text{mdc}(n + 3, 2n + 1)$, a mesma técnica dá $2(n + 3) - (2n + 1) = 5$. Aqui só podemos concluir que o mdc **divide** $5$: vale $1$ ou $5$ (vale $5$, por exemplo, para $n = 2$: $\text{mdc}(5, 5) = 5$).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Lema de Gauss',
      md: String.raw`Sejam $a, b, c$ inteiros. Se $a \mid bc$ e $\text{mdc}(a, b) = 1$, então $a \mid c$.

**Corolários importantes:**
1. Se $p$ é primo e $p \mid bc$, então $p \mid b$ ou $p \mid c$.
2. Se $a \mid c$, $b \mid c$ e $\text{mdc}(a, b) = 1$, então $ab \mid c$.`,
      prova: String.raw`**Lema de Gauss.** Como $\text{mdc}(a, b) = 1$, por Bézout existem $x, y$ com $ax + by = 1$. Multiplicando por $c$:
$$acx + bcy = c.$$
Agora: $a \mid acx$ (óbvio, tem fator $a$) e $a \mid bcy$ (pois $a \mid bc$ por hipótese). Logo $a$ divide a soma, que é $c$. ∎

**Corolário 1.** Se $p \nmid b$, então $\text{mdc}(p, b) = 1$ (os únicos divisores positivos de $p$ são $1$ e $p$, e $p$ não divide $b$). Pelo Lema de Gauss, $p \mid c$.

**Corolário 2.** Como $a \mid c$, escreva $c = ak$. Então $b \mid ak$ com $\text{mdc}(b, a) = 1$; pelo Lema de Gauss, $b \mid k$, isto é, $k = bt$. Assim $c = abt$ e $ab \mid c$. ∎`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**A hipótese "primos entre si" não é enfeite!**
- $6 \mid 4 \cdot 3$, mas $6 \nmid 4$ e $6 \nmid 3$. O Lema de Gauss não se aplica porque $\text{mdc}(6, 4) = 2 \neq 1$.
- $4 \mid 12$ e $6 \mid 12$, mas $24 \nmid 12$: o Corolário 2 exige $\text{mdc}(a, b) = 1$.
- "Se $p \mid bc$ então $p \mid b$ ou $p \mid c$" vale para $p$ **primo**; para $p$ composto, falha (ex.: $4 \mid 2 \cdot 6$).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Sabe-se que $7 \mid 15n$ para um certo inteiro $n$. O que se pode concluir?`,
      opcoes: [
        String.raw`Nada, pois $7 \nmid 15$.`,
        String.raw`$7 \mid n$, pelo Lema de Gauss, pois $\text{mdc}(7, 15) = 1$.`,
        String.raw`$15 \mid n$.`,
        String.raw`$105 \mid n$.`,
      ],
      correta: 1,
      explicacao: String.raw`Como $\text{mdc}(7, 15) = 1$ e $7 \mid 15 \cdot n$, o Lema de Gauss garante $7 \mid n$. (Ou: $7$ é primo e $7 \nmid 15$, então $7 \mid n$.)`,
    },
    {
      tipo: 'definicao',
      titulo: 'Mínimo múltiplo comum',
      md: String.raw`Sejam $a, b$ inteiros não nulos. O **mínimo múltiplo comum** de $a$ e $b$, denotado $\text{mmc}(a, b)$ ou $[a, b]$, é o menor inteiro **positivo** que é múltiplo de $a$ e de $b$.

Ele existe pela Boa Ordenação: o conjunto dos múltiplos comuns positivos é não vazio (contém $|ab|$).

Exemplo: múltiplos positivos de $18$: $18, 36, 54, \mathbf{72}, \dots$; de $24$: $24, 48, \mathbf{72}, \dots$. Logo $\text{mmc}(18, 24) = 72$: os ônibus da introdução voltam a sair juntos depois de $72$ minutos.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Relação fundamental: mdc · mmc = ab',
      md: String.raw`Sejam $a, b$ inteiros positivos. Então
$$\text{mdc}(a, b) \cdot \text{mmc}(a, b) = a\,b.$$
Além disso, **todo múltiplo comum de $a$ e $b$ é múltiplo do mmc**.`,
      prova: String.raw`Seja $d = \text{mdc}(a, b)$ e escreva $a = d a'$, $b = d b'$.

**Passo 1: $\text{mdc}(a', b') = 1$.** Por Bézout, $d = ax + by = d a' x + d b' y$; dividindo por $d$, $a'x + b'y = 1$, logo $a', b'$ são coprimos.

**Passo 2: $m = d a' b'$ é múltiplo comum.** $m = a \cdot b' = b \cdot a'$. Note que $m = \dfrac{ab}{d}$.

**Passo 3: todo múltiplo comum $c$ é múltiplo de $m$.** Se $a \mid c$ e $b \mid c$, escreva $c = a k = d a' k$. Como $b \mid c$: $d b' \mid d a' k$, logo $b' \mid a' k$. Pelo Lema de Gauss (pois $\text{mdc}(b', a') = 1$), $b' \mid k$, isto é, $k = b' t$. Então $c = d a' b' t = m t$.

**Conclusão:** $m$ é múltiplo comum positivo e divide todo múltiplo comum positivo, logo é o menor deles: $\text{mmc}(a, b) = m = ab/d$. ∎`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — Usando mdc · mmc = ab',
      md: String.raw`(a) Calcule $\text{mmc}(120, 84)$. (b) O produto de dois inteiros positivos é $2160$ e o mdc deles é $6$. Qual é o mmc? (c) Quantos pares $(a, b)$ com $a < b$ têm $\text{mdc}(a, b) = 12$ e $\text{mmc}(a, b) = 360$?`,
      solucao: String.raw`**(a)** Euclides: $120 = 84 \cdot 1 + 36$; $84 = 36 \cdot 2 + 12$; $36 = 12 \cdot 3$. Logo $\text{mdc} = 12$ e
$$\text{mmc}(120, 84) = \frac{120 \cdot 84}{12} = \frac{10080}{12} = 840.$$

**(b)** $\text{mmc} = \dfrac{ab}{\text{mdc}} = \dfrac{2160}{6} = 360$. (Exemplo de tais números: $30$ e $72$.)

**(c)** Escreva $a = 12x$, $b = 12y$ com $\text{mdc}(x, y) = 1$. Então $\text{mmc}(a, b) = 12xy = 360$, ou seja, $xy = 30$, com $x < y$ coprimos. As fatorações $30 = 1 \cdot 30 = 2 \cdot 15 = 3 \cdot 10 = 5 \cdot 6$ têm todas fatores coprimos. São $4$ pares: $(12, 360), (24, 180), (36, 120), (60, 72)$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Propriedades úteis do mdc',
      md: String.raw`Para inteiros $a, b$ (não ambos nulos) e $k \ge 1$:
1. $\text{mdc}(ka, kb) = k \cdot \text{mdc}(a, b)$.
2. Se $d = \text{mdc}(a, b)$, então $\text{mdc}\!\left(\dfrac{a}{d}, \dfrac{b}{d}\right) = 1$.
3. $\text{mdc}(a, b) = \text{mdc}(a, b + ka)$ para todo inteiro $k$.
4. $\text{mdc}(n, n + 1) = 1$ para todo inteiro $n$.
5. Se $\text{mdc}(a, b) = 1$ e $\text{mdc}(a, c) = 1$, então $\text{mdc}(a, bc) = 1$.`,
      prova: String.raw`**1.** Por Bézout, $d = ax + by$ para algum $x, y$; então $kd = (ka)x + (kb)y$ é combinação de $ka, kb$, logo $\text{mdc}(ka, kb) \mid kd$. Por outro lado, $kd \mid ka$ e $kd \mid kb$, logo $kd \le \text{mdc}(ka, kb)$; e como $\text{mdc}(ka,kb) \mid kd$, temos $\text{mdc}(ka,kb) \le kd$. Igualdade.

**2.** Foi o Passo 1 da prova anterior: dividir $d = ax + by$ por $d$.

**3.** É o Lema de Euclides com $q = -k$.

**4.** $(n + 1) \cdot 1 + n \cdot (-1) = 1$.

**5.** $ax_1 + by_1 = 1$ e $ax_2 + cy_2 = 1$. Multiplicando: $1 = (ax_1 + by_1)(ax_2 + cy_2) = a(\dots) + bc\,(y_1 y_2)$, uma combinação de $a$ e $bc$ igual a $1$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Estratégia ENQ para "calcule/prove algo sobre $\text{mdc}(f(n), g(n))$":** chame $d = \text{mdc}(f(n), g(n))$ e combine as expressões para **eliminar o $n$**. Tudo que $d$ divide, divide qualquer combinação. Exemplos:
- $d = \text{mdc}(5n + 2, 3n + 1)$: $5(3n + 1) - 3(5n + 2) = -1$, logo $d = 1$.
- $d = \text{mdc}(n^2 + 1, n + 1)$: $n^2 + 1 = (n + 1)(n - 1) + 2$, logo $d = \text{mdc}(n + 1, 2) \in \{1, 2\}$ ($d = 2$ quando $n$ é ímpar).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Para $n$ inteiro positivo, quais valores pode assumir $\text{mdc}(n + 3, 2n + 1)$?`,
      opcoes: [String.raw`Apenas $1$`, String.raw`$1$ ou $5$`, String.raw`$1$ ou $3$`, String.raw`$1$, $2$ ou $5$`],
      correta: 1,
      explicacao: String.raw`$d$ divide $2(n + 3) - (2n + 1) = 5$, logo $d \in \{1, 5\}$. Ambos ocorrem: $n = 1$ dá $\text{mdc}(4, 3) = 1$; $n = 2$ dá $\text{mdc}(5, 5) = 5$.`,
    },
  ],
  pontosChave: [
    { ideia: 'mdc é o maior divisor comum; os divisores comuns são exatamente os divisores do mdc', termos: ['maior divisor comum', 'divisores comuns', 'divide o mdc', 'mdc'] },
    { ideia: 'Lema de Euclides: mdc(a, b) = mdc(b, r), pois os pares têm os mesmos divisores comuns', termos: ['mdc(b, r)', 'mesmos divisores', 'a - qb', 'lema de euclides'] },
    { ideia: 'Algoritmo de Euclides: divisões sucessivas; o último resto não nulo é o mdc', termos: ['divisoes sucessivas', 'ultimo resto', 'algoritmo de euclides', 'resto nao nulo'] },
    { ideia: 'Bézout: existem x, y com ax + by = mdc(a, b); o mdc é a menor combinação positiva (prova por boa ordenação)', termos: ['bezout', 'ax + by', 'combinacao', 'boa ordenacao', 'menor elemento'] },
    { ideia: 'mdc(a, b) = 1 se e só se existem x, y com ax + by = 1', termos: ['coprimos', 'primos entre si', 'ax + by = 1'] },
    { ideia: 'Lema de Gauss: a | bc e mdc(a, b) = 1 implicam a | c; p primo, p | bc implica p | b ou p | c', termos: ['gauss', 'a | bc', 'p | b ou p | c', 'primo divide produto'] },
    { ideia: 'mdc(a, b) · mmc(a, b) = ab e todo múltiplo comum é múltiplo do mmc', termos: ['mmc', 'mdc · mmc', 'ab', 'produto', 'multiplo comum'] },
    { ideia: 'Para mdc de expressões em n, combine para eliminar n', termos: ['eliminar n', 'combinacao', 'divide 1', 'irredutivel'] },
  ],
  questoes: [
    {
      id: 'ar-mdc-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O valor de $\text{mdc}(84, 126)$ é:`,
      opcoes: ['$14$', '$21$', '$28$', '$42$', '$252$'], correta: 3,
      solucao: String.raw`Euclides: $126 = 84 \cdot 1 + 42$; $84 = 42 \cdot 2 + 0$. Logo $\text{mdc} = 42$. ($252$ é o mmc.)`,
    },
    {
      id: 'ar-mdc-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\text{mmc}(6, 8, 10)$.`,
      resposta: 120,
      solucao: String.raw`$\text{mmc}(6, 8) = \dfrac{48}{2} = 24$; $\text{mmc}(24, 10) = \dfrac{240}{2} = 120$. (Pela fatoração: $2^3 \cdot 3 \cdot 5 = 120$.)`,
    },
    {
      id: 'ar-mdc-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Pelo algoritmo de Euclides, $\text{mdc}(252, 198)$ é igual a:`,
      opcoes: ['$6$', '$9$', '$18$', '$36$', '$54$'], correta: 2,
      solucao: String.raw`$252 = 198 \cdot 1 + 54$; $198 = 54 \cdot 3 + 36$; $54 = 36 \cdot 1 + 18$; $36 = 18 \cdot 2$. Último resto não nulo: $18$.`,
    },
    {
      id: 'ar-mdc-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Para todo inteiro $n$, o valor de $\text{mdc}(n, n + 1)$ é:`,
      opcoes: [String.raw`$1$`, String.raw`$n$`, String.raw`$2$`, String.raw`$1$ ou $2$, dependendo da paridade de $n$`, String.raw`$n + 1$`], correta: 0,
      solucao: String.raw`Todo divisor comum de $n$ e $n+1$ divide $(n + 1) - n = 1$. Logo o mdc é $1$: inteiros consecutivos são sempre primos entre si.`,
    },
    {
      id: 'ar-mdc-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule $\text{mmc}(120, 84)$.`,
      resposta: 840,
      solucao: String.raw`$\text{mdc}(120, 84) = 12$ (Euclides: $120 = 84 + 36$, $84 = 2 \cdot 36 + 12$, $36 = 3 \cdot 12$). Então $\text{mmc} = \dfrac{120 \cdot 84}{12} = 840$.`,
    },
    {
      id: 'ar-mdc-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual par $(x, y)$ satisfaz $1071x + 462y = 21$?`,
      opcoes: ['$(-3, 7)$', '$(3, -7)$', '$(7, -3)$', '$(-7, 3)$', '$(2, -5)$'], correta: 0,
      solucao: String.raw`Euclides: $1071 = 462 \cdot 2 + 147$; $462 = 147 \cdot 3 + 21$; $147 = 21 \cdot 7$. Voltando: $21 = 462 - 3 \cdot 147 = 462 - 3(1071 - 2 \cdot 462) = 7 \cdot 462 - 3 \cdot 1071$. Logo $(x, y) = (-3, 7)$. Conferindo: $-3213 + 3234 = 21$.`,
    },
    {
      id: 'ar-mdc-q07', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sejam $a, b$ inteiros positivos e $d = \text{mdc}(a, b)$. Qual afirmação é **sempre** verdadeira?`,
      opcoes: [
        String.raw`$\text{mdc}\!\left(\frac{a}{d}, \frac{b}{d}\right) = 1$`,
        String.raw`Se $ax + by = 6$ para certos inteiros $x, y$, então $d = 6$.`,
        String.raw`$\text{mdc}(a, b) = \text{mdc}(a, a + 2b)$`,
        String.raw`Se $a \mid bc$, então $a \mid c$.`,
        String.raw`$\text{mmc}(a, b) = ab$`,
      ], correta: 0,
      solucao: String.raw`De $d = ax + by$ (Bézout), dividindo por $d$: $\frac{a}{d}x + \frac{b}{d}y = 1$, logo são coprimos. As outras falham: $ax + by = 6$ só garante $d \mid 6$ (ex.: $a = b = 2$, $x = 1$, $y = 2$ dá $6$, mas $d = 2$); $\text{mdc}(a, a + 2b) = \text{mdc}(a, 2b)$, que difere de $\text{mdc}(a,b)$ para $a = 2, b = 1$ ($\text{mdc}(2, 4) = 2 \neq 1$); $a \mid bc \Rightarrow a \mid c$ exige $\text{mdc}(a,b) = 1$; $\text{mmc} = ab$ só se $d = 1$.`,
    },
    {
      id: 'ar-mdc-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O produto de dois inteiros positivos é $2160$ e o máximo divisor comum deles é $6$. O mínimo múltiplo comum desses números é:`,
      opcoes: ['$180$', '$216$', '$360$', '$720$', '$12960$'], correta: 2,
      solucao: String.raw`$\text{mdc} \cdot \text{mmc} = ab$, logo $\text{mmc} = 2160 / 6 = 360$. (Ex.: $30$ e $72$.)`,
    },
    {
      id: 'ar-mdc-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Dois ônibus saem juntos de um terminal às 8h. Um deles parte a cada $18$ minutos e o outro a cada $24$ minutos. Depois de quantos minutos eles voltarão a sair juntos pela primeira vez?`,
      resposta: 72,
      solucao: String.raw`Procuramos o menor tempo positivo múltiplo de $18$ e de $24$: $\text{mmc}(18, 24) = \dfrac{18 \cdot 24}{\text{mdc}(18,24)} = \dfrac{432}{6} = 72$ minutos (às 9h12).`,
    },
    {
      id: 'ar-mdc-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um terreno retangular de $360\text{ m}$ por $84\text{ m}$ será dividido em lotes quadrados iguais, com o maior lado possível e sem sobras. Quantos lotes serão obtidos?`,
      resposta: 210,
      solucao: String.raw`O lado do lote deve dividir $360$ e $84$ e ser máximo: $\text{mdc}(360, 84)$. Euclides: $360 = 84 \cdot 4 + 24$; $84 = 24 \cdot 3 + 12$; $24 = 12 \cdot 2$. Lado $12\text{ m}$. Número de lotes: $\dfrac{360}{12} \cdot \dfrac{84}{12} = 30 \cdot 7 = 210$.`,
    },
    {
      id: 'ar-mdc-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Para $n$ inteiro positivo, o conjunto de todos os valores possíveis de $\text{mdc}(n + 3, 2n + 1)$ é:`,
      opcoes: [String.raw`$\{1\}$`, String.raw`$\{1, 5\}$`, String.raw`$\{1, 3\}$`, String.raw`$\{1, 2, 5\}$`, String.raw`$\{1, 7\}$`], correta: 1,
      solucao: String.raw`$d \mid 2(n + 3) - (2n + 1) = 5$, logo $d \in \{1, 5\}$. Ambos ocorrem: $n = 1 \Rightarrow \text{mdc}(4, 3) = 1$; $n = 2 \Rightarrow \text{mdc}(5, 5) = 5$.`,
    },
    {
      id: 'ar-mdc-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Quantos pares de inteiros positivos $(a, b)$, com $a < b$, satisfazem $\text{mdc}(a, b) = 12$ e $\text{mmc}(a, b) = 360$?`,
      opcoes: ['$2$', '$3$', '$4$', '$6$', '$8$'], correta: 2,
      solucao: String.raw`$a = 12x$, $b = 12y$, $\text{mdc}(x, y) = 1$, $x < y$, e $12xy = 360 \Rightarrow xy = 30$. Pares coprimos: $(1, 30), (2, 15), (3, 10), (5, 6)$. Total: $4$.`,
    },
    {
      id: 'ar-mdc-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Os números $987$ e $610$ são termos consecutivos da sequência de Fibonacci. O valor de $\text{mdc}(987, 610)$ e o número de divisões (com resto, incluindo a última de resto zero) feitas pelo algoritmo de Euclides são, respectivamente:`,
      opcoes: ['$1$ e $14$', '$1$ e $8$', '$7$ e $14$', '$1$ e $10$', '$13$ e $8$'], correta: 0,
      solucao: String.raw`Para Fibonacci consecutivos, cada divisão tem quociente $1$ e resto igual ao termo anterior: $987 = 610 + 377$, $610 = 377 + 233$, $377 = 233 + 144$, $233 = 144 + 89$, $144 = 89 + 55$, $89 = 55 + 34$, $55 = 34 + 21$, $34 = 21 + 13$, $21 = 13 + 8$, $13 = 8 + 5$, $8 = 5 + 3$, $5 = 3 + 2$, $3 = 2 + 1$, $2 = 2 \cdot 1 + 0$. São $14$ divisões e o mdc é $1$. (Fibonacci consecutivos são o "pior caso" do algoritmo de Euclides.)`,
    },
    {
      id: 'ar-mdc-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $a, b$ inteiros com $b > 0$, e $a = bq + r$ a divisão euclidiana de $a$ por $b$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\text{mdc}(a, b) = \text{mdc}(b, r)$.`, valor: 0.75, solucao: String.raw`Mostremos que os divisores comuns de $(a, b)$ e de $(b, r)$ são os mesmos. Se $d \mid a$ e $d \mid b$, então $d \mid a - qb = r$. Se $d \mid b$ e $d \mid r$, então $d \mid qb + r = a$. Os conjuntos de divisores comuns coincidem, logo seus maiores elementos também: $\text{mdc}(a, b) = \text{mdc}(b, r)$. (Se $r = 0$, $\text{mdc}(b, 0) = b$, e a igualdade continua válida.)` },
        { enunciado: String.raw`(b) Use (a) para calcular $\text{mdc}(1234, 567)$, justificando cada passo.`, valor: 0.5, solucao: String.raw`$1234 = 567 \cdot 2 + 100$; $567 = 100 \cdot 5 + 67$; $100 = 67 \cdot 1 + 33$; $67 = 33 \cdot 2 + 1$; $33 = 1 \cdot 33 + 0$. Por (a): $\text{mdc}(1234, 567) = \text{mdc}(567, 100) = \text{mdc}(100, 67) = \text{mdc}(67, 33) = \text{mdc}(33, 1) = 1$.` },
      ],
      valor: 1.25,
      solucao: String.raw`O item (a) é o lema que justifica o algoritmo de Euclides; o item (b) é sua aplicação direta.`,
      rubrica: [
        '0,25: mostra que divisor comum de a e b divide r.',
        '0,25: mostra que divisor comum de b e r divide a.',
        '0,25: conclui a igualdade dos mdc pela igualdade dos conjuntos.',
        '0,25: executa corretamente as divisões em (b).',
        '0,25: conclui mdc = 1 citando (a).',
      ],
    },
    {
      id: 'ar-mdc-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Sejam $a, b$ inteiros não ambos nulos. Prove o **Teorema de Bézout**: o menor elemento positivo do conjunto $\{ax + by : x, y \in \mathbb{Z}\}$ é igual a $\text{mdc}(a, b)$. Em particular, existem inteiros $x_0, y_0$ com $ax_0 + by_0 = \text{mdc}(a, b)$.`,
      valor: 1.25,
      solucao: String.raw`Seja $S = \{ax + by > 0 : x, y \in \mathbb{Z}\}$. $S \neq \emptyset$, pois $a^2 + b^2 \in S$. Pela Boa Ordenação, $S$ tem menor elemento $c = ax_0 + by_0$.

**$c \mid a$:** $a = cq + r$, $0 \le r < c$. Então $r = a(1 - qx_0) + b(-qy_0)$. Se $r > 0$, $r \in S$ e $r < c$, absurdo. Logo $r = 0$. Analogamente $c \mid b$.

**$c = \text{mdc}(a, b) =: d$:** $c$ é divisor comum, logo $c \le d$. E $d \mid a$, $d \mid b$ implicam $d \mid ax_0 + by_0 = c$, logo $d \le c$. Portanto $c = d$.`,
      rubrica: [
        '0,25: define o conjunto S e mostra que é não vazio.',
        '0,25: invoca a Boa Ordenação para obter o menor elemento c.',
        '0,25: usa a divisão euclidiana para mostrar que o resto é combinação e conclui c | a (e c | b).',
        '0,25: mostra c ≤ d (c é divisor comum).',
        '0,25: mostra d | c, logo d ≤ c, concluindo c = d.',
      ],
    },
    {
      id: 'ar-mdc-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $a, b, c$ inteiros.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, se $a \mid bc$ e $\text{mdc}(a, b) = 1$, então $a \mid c$ (Lema de Gauss).`, valor: 0.5, solucao: String.raw`Por Bézout, $ax + by = 1$ para certos inteiros $x, y$. Multiplicando por $c$: $acx + bcy = c$. Como $a \mid acx$ e $a \mid bcy$ (pois $a \mid bc$), segue $a \mid c$.` },
        { enunciado: String.raw`(b) Prove que, se $p$ é primo e $p \mid bc$, então $p \mid b$ ou $p \mid c$.`, valor: 0.25, solucao: String.raw`Se $p \mid b$, acabou. Se $p \nmid b$, como os divisores positivos de $p$ são $1$ e $p$, $\text{mdc}(p, b) = 1$; por (a), $p \mid c$.` },
        { enunciado: String.raw`(c) Prove que, se $a \mid c$, $b \mid c$ e $\text{mdc}(a, b) = 1$, então $ab \mid c$. Dê um contraexemplo mostrando que a hipótese $\text{mdc}(a, b) = 1$ é necessária.`, valor: 0.5, solucao: String.raw`$c = ak$. Como $b \mid ak$ e $\text{mdc}(b, a) = 1$, por (a) $b \mid k$: $k = bt$, logo $c = abt$. Contraexemplo: $4 \mid 12$ e $6 \mid 12$, mas $24 \nmid 12$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Todo o item gira em torno de Bézout: a hipótese de coprimalidade fornece uma combinação igual a $1$, que multiplicada por $c$ "transporta" a divisibilidade.`,
      rubrica: [
        '0,25: usa Bézout ax + by = 1.',
        '0,25: multiplica por c e conclui a | c.',
        '0,25: item (b) com justificativa de mdc(p, b) = 1.',
        '0,25: prova do item (c) via Lema de Gauss.',
        '0,25: contraexemplo correto.',
      ],
    },
    {
      id: 'ar-mdc-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Sejam $a, b$ inteiros positivos, $d = \text{mdc}(a, b)$, $a = da'$ e $b = db'$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\text{mdc}(a', b') = 1$.`, valor: 0.25, solucao: String.raw`Bézout: $d = ax + by = da'x + db'y$. Dividindo por $d > 0$: $a'x + b'y = 1$, logo $\text{mdc}(a', b') = 1$.` },
        { enunciado: String.raw`(b) Prove que todo múltiplo comum de $a$ e $b$ é múltiplo de $m = da'b'$.`, valor: 0.5, solucao: String.raw`Se $a \mid c$ e $b \mid c$: $c = ak = da'k$. De $db' \mid da'k$ vem $b' \mid a'k$; como $\text{mdc}(b', a') = 1$, pelo Lema de Gauss $b' \mid k$, $k = b't$. Logo $c = da'b't = mt$.` },
        { enunciado: String.raw`(c) Conclua que $\text{mdc}(a, b) \cdot \text{mmc}(a, b) = ab$.`, valor: 0.5, solucao: String.raw`$m = ab' = ba'$ é múltiplo comum positivo de $a$ e $b$, e por (b) divide todo múltiplo comum positivo, sendo portanto o menor deles: $\text{mmc}(a, b) = m = \dfrac{ab}{d}$. Logo $d \cdot \text{mmc}(a,b) = ab$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Estratégia padrão: "dividir pelo mdc" para obter um par coprimo e então usar o Lema de Gauss.`,
      rubrica: [
        '0,25: item (a) via Bézout.',
        '0,25: no item (b), reduz a b′ | a′k.',
        '0,25: aplica corretamente o Lema de Gauss para obter b′ | k.',
        '0,25: verifica que m é múltiplo comum.',
        '0,25: conclui que m é o mínimo e a relação mdc · mmc = ab.',
      ],
    },
    {
      id: 'ar-mdc-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $n$ um inteiro positivo.`,
      itens: [
        { enunciado: String.raw`(a) Prove que a fração $\dfrac{21n + 4}{14n + 3}$ é irredutível.`, valor: 0.5, solucao: String.raw`$3(14n + 3) - 2(21n + 4) = 1$. Todo divisor comum de $21n+4$ e $14n+3$ divide $1$, logo o mdc é $1$ e a fração é irredutível.` },
        { enunciado: String.raw`(b) Prove que $\text{mdc}(n^2 + 1, n + 1) \in \{1, 2\}$ e determine para quais $n$ ele vale $2$.`, valor: 0.75, solucao: String.raw`$n^2 + 1 = (n + 1)(n - 1) + 2$. Pelo Lema de Euclides, $\text{mdc}(n^2 + 1, n + 1) = \text{mdc}(n + 1, 2)$, que é $2$ se $n + 1$ é par (isto é, $n$ ímpar) e $1$ se $n$ é par. Ex.: $n = 3$: $\text{mdc}(10, 4) = 2$; $n = 2$: $\text{mdc}(5, 3) = 1$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Técnica central: combinar as expressões para eliminar $n$ (ou usar $\text{mdc}(a, b) = \text{mdc}(b, a - qb)$ com $q$ polinomial).`,
      rubrica: [
        '0,25: encontra a combinação 3(14n + 3) − 2(21n + 4) = 1.',
        '0,25: conclui a irredutibilidade.',
        '0,25: escreve n² + 1 = (n + 1)(n − 1) + 2.',
        '0,25: reduz a mdc(n + 1, 2).',
        '0,25: identifica corretamente o caso n ímpar.',
      ],
    },
    {
      id: 'ar-mdc-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove que, para inteiros $a, b$ não ambos nulos e $k$ inteiro positivo, $\text{mdc}(ka, kb) = k \cdot \text{mdc}(a, b)$. Use o resultado para calcular $\text{mdc}(4200, 3150)$ a partir de $\text{mdc}(4, 3)$.`,
      valor: 1.0,
      solucao: String.raw`Seja $d = \text{mdc}(a, b)$ e $D = \text{mdc}(ka, kb)$. Como $d \mid a$ e $d \mid b$, $kd \mid ka$ e $kd \mid kb$; logo $kd$ é divisor comum e $kd \le D$. Por Bézout, $d = ax + by$, então $kd = (ka)x + (kb)y$; como $D \mid ka$ e $D \mid kb$, $D \mid kd$, logo $D \le kd$. Portanto $D = kd$.

Aplicação: $4200 = 1050 \cdot 4$ e $3150 = 1050 \cdot 3$, então $\text{mdc}(4200, 3150) = 1050 \cdot \text{mdc}(4, 3) = 1050$.`,
      rubrica: [
        '0,25: mostra que kd é divisor comum de ka e kb.',
        '0,25: usa Bézout para escrever kd como combinação de ka e kb.',
        '0,25: conclui D = kd.',
        '0,25: aplicação numérica correta (1050).',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Divisor comum', md: String.raw`$d$ é divisor comum de $a, b$ se $d \mid a$ e $d \mid b$.` },
      { nome: 'MDC', md: String.raw`$\text{mdc}(a, b)$: maior divisor comum de $a, b$ (não ambos nulos); $\text{mdc}(a, 0) = |a|$.` },
      { nome: 'Primos entre si', md: String.raw`$a, b$ são coprimos se $\text{mdc}(a, b) = 1$.` },
      { nome: 'MMC', md: String.raw`$\text{mmc}(a, b)$: menor inteiro positivo múltiplo de $a$ e de $b$ ($a, b \neq 0$).` },
      { nome: 'Combinação linear inteira', md: String.raw`Número da forma $ax + by$ com $x, y \in \mathbb{Z}$.` },
    ],
    resultados: [
      { tipo: 'Lema', nome: 'Lema de Euclides', md: String.raw`$\text{mdc}(a, b) = \text{mdc}(b, a - qb)$; em particular, $\text{mdc}(a, b) = \text{mdc}(b, r)$.` },
      { tipo: 'Teorema', nome: 'Algoritmo de Euclides', md: String.raw`Divisões sucessivas $r_{i-1} = r_i q_{i+1} + r_{i+1}$; o último resto não nulo é o mdc.` },
      { tipo: 'Teorema', nome: 'Bézout', md: String.raw`Existem $x, y \in \mathbb{Z}$ com $ax + by = \text{mdc}(a, b)$; o mdc é a menor combinação positiva.` },
      { tipo: 'Corolário', nome: 'Divisores comuns', md: String.raw`$c \mid a$ e $c \mid b \iff c \mid \text{mdc}(a, b)$.` },
      { tipo: 'Corolário', nome: 'Coprimos', md: String.raw`$\text{mdc}(a, b) = 1 \iff \exists\, x, y \in \mathbb{Z}: ax + by = 1$.` },
      { tipo: 'Lema', nome: 'Lema de Gauss', md: String.raw`$a \mid bc$ e $\text{mdc}(a, b) = 1 \Rightarrow a \mid c$.` },
      { tipo: 'Corolário', nome: 'Primo divide produto', md: String.raw`$p$ primo, $p \mid bc \Rightarrow p \mid b$ ou $p \mid c$.` },
      { tipo: 'Corolário', nome: 'Produto de coprimos', md: String.raw`$a \mid c$, $b \mid c$, $\text{mdc}(a, b) = 1 \Rightarrow ab \mid c$.` },
      { tipo: 'Teorema', nome: 'Relação mdc–mmc', md: String.raw`$\text{mdc}(a, b) \cdot \text{mmc}(a, b) = ab$ ($a, b > 0$); todo múltiplo comum é múltiplo do mmc.` },
      { tipo: 'Propriedade', nome: 'Homogeneidade', md: String.raw`$\text{mdc}(ka, kb) = k\,\text{mdc}(a, b)$ ($k > 0$) e $\text{mdc}(a/d, b/d) = 1$ para $d = \text{mdc}(a,b)$.` },
      { tipo: 'Propriedade', nome: 'Consecutivos', md: String.raw`$\text{mdc}(n, n+1) = 1$; $\text{mdc}(a, b) = 1$ e $\text{mdc}(a, c) = 1 \Rightarrow \text{mdc}(a, bc) = 1$.` },
    ],
    dicas: [
      String.raw`Para achar $x, y$ de Bézout, isole os restos no algoritmo de Euclides e substitua de trás para frente; confira o resultado no final.`,
      String.raw`$\text{mdc}(f(n), g(n))$: combine as expressões para eliminar $n$; o mdc divide o número que sobrar.`,
      String.raw`Problemas de "maior ladrilho / maior pedaço" pedem mdc; "quando coincidem de novo" pedem mmc.`,
      String.raw`Para provar $\text{mdc} = 1$, basta exibir uma combinação inteira igual a $1$.`,
      String.raw`Com mdc e mmc dados, escreva $a = dx$, $b = dy$ com $\text{mdc}(x,y) = 1$ e $\text{mmc} = dxy$.`,
    ],
    erros: [
      String.raw`$ax + by = d$ com $d > 1$ **não** implica $\text{mdc}(a, b) = d$ — só que $\text{mdc}(a,b) \mid d$.`,
      String.raw`Lema de Gauss sem a hipótese de coprimalidade é falso: $6 \mid 4 \cdot 3$, mas $6 \nmid 4$ e $6 \nmid 3$.`,
      String.raw`$a \mid c$ e $b \mid c$ não implicam $ab \mid c$ sem $\text{mdc}(a,b) = 1$.`,
      String.raw`$\text{mmc}(a, b) = ab$ só quando $a, b$ são coprimos; e $\text{mdc} \cdot \text{mmc} = \text{produto}$ não vale para três números.`,
    ],
  },
};
