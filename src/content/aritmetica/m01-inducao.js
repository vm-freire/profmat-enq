export default {
  id: 'inducao',
  titulo: 'Números naturais, boa ordenação e indução',
  nivel: 1,
  duracao: 45,
  resumo: 'O ponto de partida da Aritmética: os naturais, o Princípio da Boa Ordenação e a indução matemática — a ferramenta que prova infinitas afirmações de uma vez.',
  objetivos: [
    'Entender o que torna o conjunto dos naturais especial: começar em algum lugar e andar de um em um.',
    'Enunciar e usar o Princípio da Boa Ordenação.',
    'Escrever demonstrações por indução (simples e forte) com base, hipótese e passo bem identificados.',
    'Reconhecer os erros clássicos em "provas" por indução.',
    'Resolver questões de indução no formato do ENQ (somas, desigualdades, divisibilidade).',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Por onde tudo começa',
      md: String.raw`Toda a Aritmética deste curso mora em dois conjuntos:

$$\mathbb{N} = \{1, 2, 3, 4, \dots\} \qquad \text{e} \qquad \mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}.$$

(Alguns livros incluem o $0$ em $\mathbb{N}$. No PROFMAT, o livro-texto de Aritmética usa $\mathbb{N} = \{1, 2, 3, \dots\}$; quando o zero importar, vamos dizer explicitamente.)

Parece simples demais para estudar, não é? Mas pense em uma pergunta como: *"a soma dos $n$ primeiros ímpares é sempre um quadrado perfeito?"*. Você testa: $1 = 1^2$, $1+3 = 4 = 2^2$, $1+3+5 = 9 = 3^2$... Funciona para $n = 1, 2, 3$, e para $100$ valores que você testar. Mas **testar não é provar**: existem infinitos naturais, e você nunca terminaria de testar.

A boa notícia é que os naturais têm uma estrutura muito particular — **começam em 1 e andam de um em um** — e essa estrutura nos dá ferramentas para provar coisas sobre *todos* eles de uma vez. Este módulo é sobre essas ferramentas: a **Boa Ordenação** e a **Indução**.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Um padrão que vale para muitos casos pode falhar depois. Exemplo famoso: $n^2 + n + 41$ é primo para $n = 0, 1, 2, \dots, 39$. Mas para $n = 40$ obtemos $40^2 + 40 + 41 = 1681 = 41^2$, que não é primo. **Quarenta acertos seguidos não provam nada.**`,
    },
    {
      tipo: 'definicao',
      titulo: 'Princípio da Boa Ordenação (PBO)',
      md: String.raw`**Todo subconjunto não vazio de $\mathbb{N}$ possui um menor elemento.**

Em símbolos: se $S \subseteq \mathbb{N}$ e $S \neq \emptyset$, então existe $m \in S$ tal que $m \le s$ para todo $s \in S$.

Intuição: se você tem um saco com naturais (mesmo infinitos!), dá para achar o menor: olhe se o $1$ está lá; se não, o $2$; se não, o $3$... Em algum momento você esbarra num elemento — e esse é o menor.

Repare que isso **falha** em outros conjuntos: $\mathbb{Z}$ não tem menor elemento (sempre dá para descer mais), e o conjunto $\{x \in \mathbb{Q} : x > 0\}$ também não (dado $x$, o número $x/2$ é menor e ainda positivo).`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — usando o PBO: não existe natural entre 0 e 1',
      md: String.raw`Prove, usando o PBO, que não existe número natural $n$ com $0 < n < 1$. (Pensamos nos naturais dentro dos reais, com as propriedades usuais de ordem.)`,
      solucao: String.raw`**Ideia:** supor que existe e chegar a um absurdo (prova por contradição).

1. Suponha que o conjunto $S = \{n \in \mathbb{N} : 0 < n < 1\}$ seja não vazio.
2. Pelo PBO, $S$ tem um menor elemento; chame-o de $m$. Então $0 < m < 1$.
3. Multiplicando $0 < m < 1$ por $m > 0$: $0 < m^2 < m < 1$.
4. Mas $m^2$ é natural (produto de naturais) e está entre $0$ e $1$, logo $m^2 \in S$.
5. Só que $m^2 < m$, contrariando o fato de $m$ ser o **menor** elemento de $S$.
6. Absurdo! Logo $S = \emptyset$. $\blacksquare$

Esse é o **roteiro típico** do PBO: "suponha que existe um contraexemplo; pegue o menor; construa um contraexemplo ainda menor; contradição".`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual dos conjuntos abaixo **não** possui menor elemento?`,
      opcoes: [
        String.raw`$\{n \in \mathbb{N} : n \text{ é primo e } n > 1000\}$`,
        String.raw`$\{n \in \mathbb{Z} : n^2 < 50\}$`,
        String.raw`$\{x \in \mathbb{Q} : x > 3\}$`,
        String.raw`$\{n \in \mathbb{N} : 7 \mid n\}$`,
      ],
      correta: 2,
      explicacao: String.raw`O conjunto dos racionais maiores que $3$ não tem mínimo: dado qualquer $x > 3$, o número $\frac{x+3}{2}$ é racional, maior que $3$ e menor que $x$. Os itens com naturais têm mínimo pelo PBO, e $\{n \in \mathbb{Z} : n^2 < 50\} = \{-7, \dots, 7\}$ é finito, com mínimo $-7$.`,
    },
    {
      tipo: 'texto',
      titulo: 'A ideia da indução: uma fila de dominós',
      md: String.raw`Imagine infinitos dominós em fila, numerados $1, 2, 3, \dots$ Para ter certeza de que **todos** vão cair, bastam duas coisas:

1. **O primeiro cai** (alguém empurra o dominó $1$).
2. **Cada um derruba o seguinte**: se o dominó $k$ cair, então o $k+1$ cai.

Com isso, o $1$ cai; como o $1$ caiu, o $2$ cai; como o $2$ caiu, o $3$ cai... e nenhum fica de pé.

Matematicamente, cada dominó é uma afirmação $P(n)$ ("a fórmula vale para $n$"). Derrubar o primeiro é verificar $P(1)$; a regra "cada um derruba o seguinte" é provar que $P(k) \Rightarrow P(k+1)$ para **todo** $k$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Princípio da Indução Matemática (PIM)',
      md: String.raw`Seja $P(n)$ uma propriedade dos naturais. Se

- **(base)** $P(1)$ é verdadeira, e
- **(passo indutivo)** para todo $k \in \mathbb{N}$, $P(k)$ verdadeira implica $P(k+1)$ verdadeira,

então $P(n)$ é verdadeira para todo $n \in \mathbb{N}$.

A suposição "$P(k)$ é verdadeira", usada dentro do passo, chama-se **hipótese de indução (HI)**.`,
      prova: String.raw`Vamos provar o PIM a partir do PBO — isso mostra que os dois princípios andam juntos.

1. Seja $S = \{n \in \mathbb{N} : P(n) \text{ é falsa}\}$, o conjunto dos "dominós que ficaram de pé". Queremos mostrar que $S = \emptyset$.
2. Suponha, por absurdo, que $S \neq \emptyset$. Pelo PBO, $S$ tem um menor elemento $m$.
3. $m \neq 1$, porque $P(1)$ é verdadeira (base). Logo $m \ge 2$ e $m - 1 \in \mathbb{N}$.
4. Como $m$ é o **menor** elemento de $S$ e $m - 1 < m$, temos $m - 1 \notin S$, isto é, $P(m-1)$ é verdadeira.
5. Pelo passo indutivo com $k = m - 1$: $P(m-1) \Rightarrow P(m)$. Logo $P(m)$ é verdadeira.
6. Mas $m \in S$ significa que $P(m)$ é falsa. Contradição! Portanto $S = \emptyset$. $\blacksquare$

**Comentário:** o "menor contraexemplo" $m$ não pode ser o $1$ (base), e não pode ser nenhum outro (pois o anterior a ele é verdadeiro e o derrubaria). É exatamente a imagem dos dominós.`,
    },
    {
      tipo: 'widget',
      widget: 'InducaoDomino',
      props: { formula: 'soma' },
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — a soma de Gauss por indução',
      md: String.raw`Prove que, para todo $n \in \mathbb{N}$,
$$1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}.$$`,
      solucao: String.raw`Seja $P(n)$: "$1 + 2 + \cdots + n = \frac{n(n+1)}{2}$".

**Base ($n = 1$):** o lado esquerdo é $1$; o direito é $\frac{1 \cdot 2}{2} = 1$. Iguais, então $P(1)$ vale.

**Hipótese de indução:** suponha que, para um certo $k \ge 1$,
$$1 + 2 + \cdots + k = \frac{k(k+1)}{2}.$$

**Passo:** queremos chegar em $1 + 2 + \cdots + k + (k+1) = \frac{(k+1)(k+2)}{2}$. Começamos pelo lado esquerdo e **usamos a HI** no pedaço que ela conhece:
$$\underbrace{1 + 2 + \cdots + k}_{\text{HI}} + (k+1) = \frac{k(k+1)}{2} + (k+1).$$
Colocando $(k+1)$ em evidência:
$$= (k+1)\left(\frac{k}{2} + 1\right) = (k+1) \cdot \frac{k+2}{2} = \frac{(k+1)(k+2)}{2}.$$
Essa é exatamente $P(k+1)$. Pelo PIM, a fórmula vale para todo $n$. $\blacksquare$

**Roteiro mental do passo:** (1) escreva o que você quer provar para $k+1$; (2) isole dentro dele a expressão de $k$; (3) troque-a pelo que a HI garante; (4) faça a álgebra até chegar ao alvo.`,
    },
    {
      tipo: 'widget',
      widget: 'SomaVisual',
      props: { inicial: 6 },
    },
    {
      tipo: 'dica',
      md: String.raw`Na prova escrita do ENQ, a correção dá pontos separados para **base**, **enunciado claro da hipótese de indução** e **passo indutivo**. Escreva as três partes com títulos, mesmo que a base seja trivial. E deixe explícito **onde** a HI foi usada (por exemplo, com uma chave ou a anotação "pela HI").`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — indução que começa em outro ponto (desigualdade)',
      md: String.raw`Prove que $2^n > n^2$ para todo natural $n \ge 5$.`,
      solucao: String.raw`A indução não precisa começar em $1$: se a base for $n_0$ e o passo valer para todo $k \ge n_0$, a propriedade vale para todo $n \ge n_0$ (os dominós começam no $n_0$).

Note que para $n = 2, 3, 4$ a desigualdade falha ($4 = 4$, $8 < 9$, $16 = 16$), por isso começamos em $5$.

**Base ($n = 5$):** $2^5 = 32 > 25 = 5^2$. (confere)

**HI:** para algum $k \ge 5$, $2^k > k^2$.

**Passo:** queremos $2^{k+1} > (k+1)^2$.
$$2^{k+1} = 2 \cdot 2^k \overset{\text{HI}}{>} 2k^2.$$
Basta então mostrar que $2k^2 \ge (k+1)^2$, ou seja, $2k^2 \ge k^2 + 2k + 1$, isto é, $k^2 - 2k - 1 \ge 0$. Como $k \ge 5$:
$$k^2 - 2k - 1 = k(k-2) - 1 \ge 5 \cdot 3 - 1 = 14 > 0.$$
Logo $2^{k+1} > 2k^2 \ge (k+1)^2$. $\blacksquare$

**Truque útil:** em desigualdades, use a HI e depois prove uma desigualdade auxiliar "com folga".`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Numa prova por indução de que $P(n)$ vale para todo $n \ge 1$, o passo indutivo consiste em provar que:`,
      opcoes: [
        String.raw`$P(k)$ é verdadeira para todo $k$.`,
        String.raw`Se $P(k)$ é verdadeira, então $P(k+1)$ é verdadeira, para todo $k \ge 1$.`,
        String.raw`$P(k+1)$ é verdadeira, e daí segue $P(k)$.`,
        String.raw`$P(1)$ e $P(2)$ são verdadeiras.`,
      ],
      correta: 1,
      explicacao: String.raw`O passo é uma **implicação**: não provamos $P(k)$ (isso seria o que queremos!), mas que $P(k) \Rightarrow P(k+1)$. Junto com a base $P(1)$, a implicação "propaga" a verdade para todos os naturais.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — indução e divisibilidade',
      md: String.raw`Prove que $3 \mid 4^n - 1$ para todo $n \in \mathbb{N}$. (Lembrete: $a \mid b$ significa que existe inteiro $c$ com $b = ac$.)`,
      solucao: String.raw`**Base ($n = 1$):** $4^1 - 1 = 3 = 3 \cdot 1$. (confere)

**HI:** para algum $k \ge 1$, $4^k - 1 = 3c$, com $c \in \mathbb{Z}$. Equivalentemente, $4^k = 3c + 1$.

**Passo:**
$$4^{k+1} - 1 = 4 \cdot 4^k - 1 \overset{\text{HI}}{=} 4(3c + 1) - 1 = 12c + 3 = 3(4c + 1).$$
Como $4c + 1$ é inteiro, $3 \mid 4^{k+1} - 1$. $\blacksquare$

**Truque:** em divisibilidade, escreva a HI como uma **igualdade** ($4^k = 3c + 1$) e substitua. Isso evita confusão.

(Mais adiante veremos uma prova sem indução: $4 \equiv 1 \pmod 3$, logo $4^n \equiv 1$.)`,
    },
    {
      tipo: 'teorema',
      titulo: 'Indução forte (ou completa)',
      md: String.raw`Seja $P(n)$ uma propriedade dos naturais. Se

- $P(1)$ é verdadeira, e
- para todo $k \ge 1$: **se $P(1), P(2), \dots, P(k)$ são todas verdadeiras, então $P(k+1)$ é verdadeira**,

então $P(n)$ vale para todo $n \in \mathbb{N}$.

A diferença: na hipótese, podemos usar **todos** os casos anteriores, não só o imediatamente anterior. Isso é essencial quando o caso $k+1$ depende de casos "lá atrás" — como na fatoração em primos ou em sequências do tipo Fibonacci.`,
      prova: String.raw`Defina $Q(n)$: "$P(1), P(2), \dots, P(n)$ são todas verdadeiras". Provamos $Q$ pela indução simples:

- $Q(1)$ é $P(1)$, verdadeira.
- Se $Q(k)$ vale, então $P(1), \dots, P(k)$ valem; pela hipótese da indução forte, $P(k+1)$ vale; logo $Q(k+1)$ vale.

Pelo PIM, $Q(n)$ vale para todo $n$, e em particular $P(n)$ vale. $\blacksquare$

**Comentário:** a indução forte não é "mais poderosa" logicamente — ela é a indução simples aplicada à afirmação acumulada $Q$. Mas, na prática, escrever com ela é muito mais confortável.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — indução forte com Fibonacci',
      md: String.raw`A sequência de Fibonacci é $F_1 = F_2 = 1$ e $F_{n+2} = F_{n+1} + F_n$. Prove que $F_n < 2^n$ para todo $n \ge 1$.`,
      solucao: String.raw`Como cada termo depende dos **dois** anteriores, usamos indução forte com **duas bases**.

**Bases:** $F_1 = 1 < 2$ e $F_2 = 1 < 4$. (confere)

**HI (forte):** para algum $k \ge 2$, $F_j < 2^j$ para todo $j \le k$.

**Passo:** queremos $F_{k+1} < 2^{k+1}$. Como $k + 1 \ge 3$, vale a recorrência:
$$F_{k+1} = F_k + F_{k-1} \overset{\text{HI}}{<} 2^k + 2^{k-1} < 2^k + 2^k = 2^{k+1}. \;\blacksquare$$

**Por que duas bases?** O passo usa $F_k$ e $F_{k-1}$, então só funciona a partir de $k + 1 = 3$. Se verificássemos apenas $F_1$, não conseguiríamos "derrubar" o $F_2$ com a recorrência (que não se aplica a ele).`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="var(--card)">
    <rect x="20" y="60" width="26" height="70" rx="3" transform="rotate(-50 46 130)" fill="var(--accent)" />
    <rect x="80" y="60" width="26" height="70" rx="3" transform="rotate(-38 106 130)" fill="var(--accent)" />
    <rect x="140" y="60" width="26" height="70" rx="3" transform="rotate(-24 166 130)" fill="var(--accent)" />
    <rect x="200" y="60" width="26" height="70" rx="3" transform="rotate(-10 226 130)" />
    <rect x="260" y="60" width="26" height="70" rx="3" />
    <rect x="320" y="60" width="26" height="70" rx="3" />
    <rect x="380" y="60" width="26" height="70" rx="3" />
    <rect x="440" y="60" width="26" height="70" rx="3" />
  </g>
  <line x1="10" y1="131" x2="510" y2="131" stroke="currentColor" stroke-width="2" />
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="33" y="152">P(1)</text>
    <text x="93" y="152">P(2)</text>
    <text x="153" y="152">P(3)</text>
    <text x="213" y="152">P(k)</text>
    <text x="273" y="152">P(k+1)</text>
    <text x="453" y="152">…</text>
  </g>
  <g fill="var(--ink-2)" font-size="13">
    <text x="18" y="30">base: P(1) cai</text>
    <text x="210" y="30">passo: se P(k) cai, P(k+1) cai</text>
  </g>
  <path d="M 232 48 Q 255 35 272 52" fill="none" stroke="var(--accent-2)" stroke-width="2.5" />
  <path d="M 266 46 L 272 52 L 263 54" fill="none" stroke="var(--accent-2)" stroke-width="2.5" />
</svg>`,
      legenda: 'Indução como uma fila de dominós: a base derruba o primeiro, e o passo garante que cada um derruba o seguinte.',
    },
    {
      tipo: 'atencao',
      md: String.raw`**A "prova" de que todos os cavalos têm a mesma cor.** $P(n)$: "em qualquer grupo de $n$ cavalos, todos têm a mesma cor". Base $n=1$: óbvio. Passo: dado um grupo de $k+1$ cavalos, tire o primeiro: sobram $k$, todos da mesma cor (HI). Tire o último: sobram $k$, todos da mesma cor. Como os dois grupos se sobrepõem, todos têm a mesma cor.

**Onde está o erro?** O passo $k \to k+1$ **falha para $k = 1$**: com $2$ cavalos, os dois grupos de $1$ cavalo **não se sobrepõem**. O passo precisa valer para **todo** $k$ a partir da base — inclusive o primeiro! Sempre confira o passo nos menores valores.`,
    },
    {
      tipo: 'widget',
      widget: 'Hanoi',
      props: { inicial: 3 },
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 6 — Torre de Hanói: recorrência e indução',
      md: String.raw`Na Torre de Hanói com $n$ discos, seja $T_n$ o número mínimo de movimentos para transferir a torre. Mostre que $T_n = 2T_{n-1} + 1$ e prove por indução que $T_n = 2^n - 1$.`,
      solucao: String.raw`**Recorrência.** Para mover o maior disco, os $n-1$ menores precisam estar todos em outra haste: isso custa $T_{n-1}$ movimentos. Movemos o maior ($1$ movimento) e depois trazemos os $n-1$ menores por cima dele ($T_{n-1}$ movimentos). Logo $T_n = 2T_{n-1} + 1$, com $T_1 = 1$. (Que não dá para fazer com menos também se justifica: o maior disco precisa se mover pelo menos uma vez, e antes disso os outros $n-1$ precisam ter saído da haste de origem e formado uma torre em uma única haste.)

**Fórmula por indução.** Base: $T_1 = 1 = 2^1 - 1$. HI: $T_k = 2^k - 1$. Passo:
$$T_{k+1} = 2T_k + 1 \overset{\text{HI}}{=} 2(2^k - 1) + 1 = 2^{k+1} - 1. \;\blacksquare$$

Com $64$ discos (a lenda), seriam $2^{64} - 1 \approx 1{,}8 \cdot 10^{19}$ movimentos.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Para provar que $a_n = 3 \cdot 2^n - 1$ satisfaz $a_{n+2} = 3a_{n+1} - 2a_n$ com $a_1 = 5$, $a_2 = 11$, usando indução forte, quantos casos-base são necessários?`,
      opcoes: [String.raw`Nenhum`, String.raw`Um ($n = 1$)`, String.raw`Dois ($n = 1$ e $n = 2$)`, String.raw`Infinitos`],
      correta: 2,
      explicacao: String.raw`A recorrência usa os **dois** termos anteriores, então o passo só se aplica a partir do terceiro termo. Precisamos verificar $a_1$ e $a_2$ diretamente: $3 \cdot 2 - 1 = 5$ e $3 \cdot 4 - 1 = 11$. (confere)`,
    },
    {
      tipo: 'texto',
      titulo: 'Boa Ordenação × Indução: quando usar cada um',
      md: String.raw`Os dois princípios são **equivalentes** (provamos acima que o PBO implica o PIM; a volta também vale). Na prática:

- Use **indução** quando houver uma fórmula ou afirmação $P(n)$ e o caso $n+1$ se construir naturalmente a partir do caso $n$ (somas, desigualdades, recorrências, divisibilidade de expressões com $n$).
- Use **boa ordenação** quando quiser **escolher o menor** objeto com certa propriedade — por exemplo, o menor contraexemplo, ou o menor elemento positivo de um conjunto. É assim que, nos próximos módulos, provaremos a **divisão euclidiana** (o resto é o menor elemento de um conjunto) e o **Teorema de Bézout** (o MDC é a menor combinação positiva).

Guarde esta frase: *"pegue o menor"* é a assinatura do PBO.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 7 — nível ENQ: indução com produto',
      md: String.raw`Prove que, para todo $n \ge 1$,
$$\left(1 - \frac{1}{2^2}\right)\left(1 - \frac{1}{3^2}\right)\cdots\left(1 - \frac{1}{(n+1)^2}\right) = \frac{n+2}{2(n+1)}.$$`,
      solucao: String.raw`**Base ($n = 1$):** lado esquerdo $1 - \frac14 = \frac34$; lado direito $\frac{3}{2 \cdot 2} = \frac34$. (confere)

**HI:** o produto até o fator $1 - \frac{1}{(k+1)^2}$ vale $\frac{k+2}{2(k+1)}$.

**Passo:** o produto para $k+1$ tem um fator a mais, $1 - \frac{1}{(k+2)^2}$:
$$\frac{k+2}{2(k+1)} \cdot \left(1 - \frac{1}{(k+2)^2}\right) = \frac{k+2}{2(k+1)} \cdot \frac{(k+2)^2 - 1}{(k+2)^2}.$$
Fatorando a diferença de quadrados, $(k+2)^2 - 1 = (k+1)(k+3)$:
$$= \frac{k+2}{2(k+1)} \cdot \frac{(k+1)(k+3)}{(k+2)^2} = \frac{k+3}{2(k+2)},$$
que é a fórmula com $n = k+1$. $\blacksquare$`,
    },
  ],
  pontosChave: [
    { ideia: 'Princípio da Boa Ordenação: todo subconjunto não vazio de N tem menor elemento', termos: ['boa ordenacao', 'menor elemento', 'nao vazio', 'minimo'] },
    { ideia: 'Indução: base P(1) e passo P(k) implica P(k+1) garantem P(n) para todo n', termos: ['inducao', 'base', 'passo', 'p(k+1)', 'k+1'] },
    { ideia: 'A hipótese de indução é a suposição de P(k), usada para provar P(k+1)', termos: ['hipotese de inducao', 'hipotese', 'supor'] },
    { ideia: 'A base pode começar em n0 diferente de 1; o passo deve valer para todo k a partir dela', termos: ['n0', 'comecar', 'a partir de', 'base em'] },
    { ideia: 'Indução forte: supõe P(1),...,P(k) para provar P(k+1); pode exigir várias bases', termos: ['inducao forte', 'completa', 'todos os anteriores', 'duas bases'] },
    { ideia: 'PBO e indução são equivalentes; o PBO é usado como "pegue o menor contraexemplo"', termos: ['equivalentes', 'menor contraexemplo', 'contradicao', 'absurdo'] },
    { ideia: 'Testar casos não prova; o passo precisa valer para todos os k (erro dos cavalos)', termos: ['testar', 'cavalos', 'contraexemplo', 'n^2+n+41'] },
  ],
  questoes: [
    {
      id: 'ar-ind-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O Princípio da Boa Ordenação afirma que:`,
      opcoes: [
        String.raw`Todo subconjunto de $\mathbb{Z}$ tem menor elemento.`,
        String.raw`Todo subconjunto não vazio de $\mathbb{N}$ tem menor elemento.`,
        String.raw`Todo subconjunto não vazio de $\mathbb{N}$ tem maior elemento.`,
        String.raw`Todo subconjunto finito de $\mathbb{Q}$ é não vazio.`,
        String.raw`Todo subconjunto infinito de $\mathbb{N}$ é igual a $\mathbb{N}$.`,
      ],
      correta: 1,
      solucao: String.raw`É exatamente o enunciado do PBO. Note que "não vazio" é essencial (o vazio não tem elementos) e que subconjuntos infinitos de $\mathbb{N}$, como os pares, não têm maior elemento.`,
    },
    {
      id: 'ar-ind-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Usando a fórmula $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$, calcule $1 + 2 + 3 + \cdots + 200$.`,
      resposta: 20100,
      solucao: String.raw`$\frac{200 \cdot 201}{2} = 100 \cdot 201 = 20100$.`,
    },
    {
      id: 'ar-ind-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A soma dos $n$ primeiros números ímpares é $n^2$. Quanto vale $1 + 3 + 5 + \cdots + 99$?`,
      resposta: 2500,
      solucao: String.raw`Os ímpares de $1$ a $99$ são $2k - 1$ com $k = 1, \dots, 50$, ou seja, são $50$ números. A soma é $50^2 = 2500$.`,
    },
    {
      id: 'ar-ind-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Um aluno quer provar que $n! > 2^n$ para todo $n \ge n_0$. Qual o **menor** $n_0$ natural para o qual a afirmação é verdadeira para todo $n \ge n_0$?`,
      opcoes: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$5$`, String.raw`$6$`],
      correta: 2,
      solucao: String.raw`$3! = 6 < 8 = 2^3$, mas $4! = 24 > 16 = 2^4$. Para o passo: se $k! > 2^k$ com $k \ge 4$, então $(k+1)! = (k+1)k! > (k+1)2^k > 2 \cdot 2^k = 2^{k+1}$. Logo $n_0 = 4$.`,
    },
    {
      id: 'ar-ind-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quantos movimentos, no mínimo, são necessários para resolver a Torre de Hanói com $8$ discos?`,
      resposta: 255,
      solucao: String.raw`$T_n = 2^n - 1$, logo $T_8 = 256 - 1 = 255$.`,
    },
    {
      id: 'ar-ind-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Considere a "prova": *"Seja $P(n)$: $n = n + 1$. Suponha $P(k)$, isto é, $k = k + 1$. Somando $1$ aos dois lados, $k + 1 = k + 2$, que é $P(k+1)$. Logo $P(n)$ vale para todo $n$."* O erro está em:`,
      opcoes: [
        String.raw`O passo indutivo, que está algebricamente errado.`,
        String.raw`Não foi verificada nenhuma base (e $P(1)$ é falsa).`,
        String.raw`A indução só vale para desigualdades.`,
        String.raw`A hipótese deveria ser $P(k+1)$.`,
        String.raw`Não há erro: a afirmação é verdadeira.`,
      ],
      correta: 1,
      solucao: String.raw`O passo $P(k) \Rightarrow P(k+1)$ está correto, mas a base falha: $1 = 2$ é falso. Sem o "primeiro dominó", nada cai. Moral: a base **não** é uma formalidade.`,
    },
    {
      id: 'ar-ind-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Sabendo que $1^2 + 2^2 + \cdots + n^2 = \frac{n(n+1)(2n+1)}{6}$, calcule $11^2 + 12^2 + \cdots + 20^2$.`,
      resposta: 2485,
      solucao: String.raw`$\sum_{k=1}^{20} k^2 = \frac{20 \cdot 21 \cdot 41}{6} = 2870$ e $\sum_{k=1}^{10} k^2 = \frac{10 \cdot 11 \cdot 21}{6} = 385$. A diferença é $2870 - 385 = 2485$.`,
    },
    {
      id: 'ar-ind-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A sequência $a_1 = 1$, $a_{n+1} = 2a_n + 3$ tem termo geral:`,
      opcoes: [String.raw`$a_n = 2^n - 1$`, String.raw`$a_n = 2^{n+1} - 3$`, String.raw`$a_n = 3 \cdot 2^n - 5$`, String.raw`$a_n = 2^n + 3n - 4$`, String.raw`$a_n = 4n - 3$`],
      correta: 1,
      solucao: String.raw`Teste: $a_1 = 1$, $a_2 = 5$, $a_3 = 13$, $a_4 = 29$. A fórmula $2^{n+1} - 3$ dá $1, 5, 13, 29$ (confere) (as outras falham já em $n = 3$ ou antes). Prova por indução: base $2^2 - 3 = 1$; passo: $a_{k+1} = 2(2^{k+1} - 3) + 3 = 2^{k+2} - 3$.`,
    },
    {
      id: 'ar-ind-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Para todo $n \in \mathbb{N}$, o número $7^n - 1$ é sempre divisível por:`,
      opcoes: [String.raw`$4$`, String.raw`$5$`, String.raw`$6$`, String.raw`$8$`, String.raw`$7$`],
      correta: 2,
      solucao: String.raw`Para $n = 1$: $7 - 1 = 6$, então o único candidato possível entre as opções é $6$ (nem $4$, $5$, $8$ ou $7$ dividem $6$). Indução: se $7^k - 1 = 6c$, então $7^{k+1} - 1 = 7(6c + 1) - 1 = 6(7c + 1)$.`,
    },
    {
      id: 'ar-ind-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule o valor de $\dfrac{1}{1\cdot 2} + \dfrac{1}{2 \cdot 3} + \cdots + \dfrac{1}{99 \cdot 100}$. (Dica: prove por indução que a soma até $\frac{1}{n(n+1)}$ é $\frac{n}{n+1}$.)`,
      resposta: '99/100',
      solucao: String.raw`Por indução (ou telescópica, já que $\frac{1}{k(k+1)} = \frac1k - \frac{1}{k+1}$), a soma até $n$ vale $\frac{n}{n+1}$. Com $n = 99$: $\frac{99}{100}$.`,
    },
    {
      id: 'ar-ind-q11', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`Prove por indução que, para todo $n \in \mathbb{N}$, $1 + 3 + 5 + \cdots + (2n - 1) = n^2$.`,
      solucao: String.raw`**Base:** $n = 1$: $1 = 1^2$. (confere)

**HI:** para algum $k \ge 1$, $1 + 3 + \cdots + (2k - 1) = k^2$.

**Passo:** $1 + 3 + \cdots + (2k-1) + (2k+1) \overset{\text{HI}}{=} k^2 + 2k + 1 = (k+1)^2$. Como o $(k+1)$-ésimo ímpar é $2(k+1) - 1 = 2k + 1$, isso é $P(k+1)$. Pelo PIM, vale para todo $n$. $\blacksquare$`,
      rubrica: [
        '0,25: verifica corretamente a base n = 1.',
        '0,25: enuncia com clareza a hipótese de indução.',
        '0,5: realiza o passo indutivo usando explicitamente a HI e conclui (k+1)^2.',
      ],
    },
    {
      id: 'ar-ind-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`Prove que $6 \mid n^3 - n$ para todo $n \in \mathbb{N}$, usando indução.`,
      solucao: String.raw`**Base:** $n = 1$: $1 - 1 = 0 = 6 \cdot 0$. (confere)

**HI:** $k^3 - k = 6c$ para algum inteiro $c$.

**Passo:**
$$(k+1)^3 - (k+1) = k^3 + 3k^2 + 3k + 1 - k - 1 = (k^3 - k) + 3k^2 + 3k = 6c + 3k(k+1).$$
O produto $k(k+1)$ de dois naturais consecutivos é par (um deles é par), digamos $k(k+1) = 2d$. Então $(k+1)^3 - (k+1) = 6c + 6d = 6(c + d)$. $\blacksquare$

(Alternativa sem indução: $n^3 - n = (n-1)n(n+1)$ é produto de três consecutivos, logo divisível por $2$ e por $3$.)`,
      rubrica: [
        '0,25: base correta.',
        '0,25: expande (k+1)^3 - (k+1) e isola k^3 - k para usar a HI.',
        '0,25: justifica que 3k(k+1) é múltiplo de 6 (k(k+1) é par).',
        '0,25: conclui corretamente a divisibilidade.',
      ],
    },
    {
      id: 'ar-ind-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que todo natural $n \ge 8$ pode ser escrito como $n = 3a + 5b$ com $a, b$ inteiros **não negativos** (isto é, com selos de $3$ e $5$ centavos paga-se qualquer valor a partir de $8$ centavos).`,
      itens: [
        { enunciado: String.raw`(a) Verifique os casos $n = 8, 9, 10$.`, valor: 0.25, solucao: String.raw`$8 = 3 + 5$, $9 = 3 \cdot 3$, $10 = 5 \cdot 2$.` },
        { enunciado: String.raw`(b) Usando indução forte, conclua o resultado para todo $n \ge 8$.`, valor: 1.0, solucao: String.raw`Seja $n \ge 11$ e suponha (HI forte) que todo $m$ com $8 \le m < n$ é representável. Então $n - 3 \ge 8$ é representável: $n - 3 = 3a + 5b$ com $a, b \ge 0$. Logo $n = 3(a+1) + 5b$, também representável. Os casos $8, 9, 10$ servem de base, pois o passo "volta 3" e precisa cair em algum caso já verificado. $\blacksquare$` },
      ],
      solucao: String.raw`A ideia é "somar um selo de $3$": basta conhecer três valores consecutivos para obter todos os seguintes. Por isso são necessárias três bases.`,
      rubrica: [
        '0,25: verifica as três bases 8, 9 e 10.',
        '0,25: enuncia a hipótese de indução forte.',
        '0,5: usa n − 3 ≥ 8 e acrescenta um selo de 3.',
        '0,25: explica por que três bases são necessárias.',
      ],
    },
    {
      id: 'ar-ind-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Use o Princípio da Boa Ordenação para provar que **não existem** naturais $n, m$ com $n^2 = 2m^2$ (isto é, $\sqrt{2}$ é irracional).`,
      solucao: String.raw`Suponha que existam. Então o conjunto $S = \{n \in \mathbb{N} : n^2 = 2m^2 \text{ para algum } m \in \mathbb{N}\}$ é não vazio e, pelo PBO, tem menor elemento $n_0$, com $n_0^2 = 2m_0^2$.

Então $n_0^2$ é par, logo $n_0$ é par (o quadrado de um ímpar é ímpar): $n_0 = 2t$. Daí $4t^2 = 2m_0^2$, ou seja, $m_0^2 = 2t^2$. Logo $m_0 \in S$.

Mas $m_0 < n_0$ (pois $n_0^2 = 2m_0^2 > m_0^2$). Isso contradiz a minimalidade de $n_0$. Portanto $S = \emptyset$. $\blacksquare$`,
      rubrica: [
        '0,25: define o conjunto S e aplica o PBO para obter o menor elemento.',
        '0,25: conclui que n0 é par, justificando.',
        '0,25: obtém m0^2 = 2t^2, isto é, m0 ∈ S.',
        '0,5: mostra m0 < n0 e conclui a contradição.',
      ],
    },
    {
      id: 'ar-ind-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.0,
      enunciado: String.raw`Prove a **desigualdade de Bernoulli**: se $x > -1$, então $(1 + x)^n \ge 1 + nx$ para todo $n \in \mathbb{N}$.`,
      solucao: String.raw`**Base:** $n = 1$: $1 + x \ge 1 + x$. (confere)

**HI:** $(1+x)^k \ge 1 + kx$.

**Passo:** como $x > -1$, temos $1 + x > 0$, então podemos multiplicar a HI por $1 + x$ **sem inverter** a desigualdade:
$$(1+x)^{k+1} \ge (1 + kx)(1 + x) = 1 + (k+1)x + kx^2 \ge 1 + (k+1)x,$$
pois $kx^2 \ge 0$. $\blacksquare$`,
      rubrica: [
        '0,25: base correta.',
        '0,25: multiplica a HI por (1 + x), justificando que 1 + x > 0.',
        '0,5: expande e descarta kx^2 ≥ 0, concluindo.',
      ],
    },
    {
      id: 'ar-ind-q16', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Sobre a sequência de Fibonacci ($F_1 = F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$), considere as afirmações: (I) $F_1 + F_2 + \cdots + F_n = F_{n+2} - 1$; (II) $F_n$ é par se, e somente se, $3 \mid n$; (III) $F_n \ge n$ para todo $n \ge 1$. São verdadeiras:`,
      opcoes: [String.raw`Apenas I`, String.raw`Apenas I e II`, String.raw`Apenas II e III`, String.raw`I, II e III`, String.raw`Apenas III`],
      correta: 1,
      solucao: String.raw`(I) Verdadeira: base $F_1 = 1 = F_3 - 1$; passo: $F_{k+2} - 1 + F_{k+1} = F_{k+3} - 1$. (II) Verdadeira: as paridades seguem o ciclo ímpar, ímpar, par, ímpar, ímpar, par, ... (prova por indução de 3 em 3). (III) Falsa: $F_2 = 1 < 2$.`,
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Números naturais e inteiros', md: String.raw`$\mathbb{N} = \{1, 2, 3, \dots\}$ e $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$.` },
      { nome: 'Menor elemento', md: String.raw`$m$ é menor elemento de $S$ se $m \in S$ e $m \le s$ para todo $s \in S$.` },
      { nome: 'Hipótese de indução (HI)', md: String.raw`A suposição de que $P(k)$ (ou $P(1), \dots, P(k)$, na forma forte) é verdadeira, usada para provar $P(k+1)$.` },
      { nome: 'Sequência definida por recorrência', md: String.raw`Termos iniciais dados e uma regra que define $a_{n+1}$ (ou $a_{n+2}$) a partir dos anteriores; ex.: Fibonacci $F_{n+2} = F_{n+1} + F_n$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Princípio da Boa Ordenação', md: String.raw`Todo $S \subseteq \mathbb{N}$, $S \neq \emptyset$, possui menor elemento.` },
      { tipo: 'Teorema', nome: 'Princípio da Indução', md: String.raw`Se $P(1)$ vale e $P(k) \Rightarrow P(k+1)$ para todo $k \ge 1$, então $P(n)$ vale para todo $n \in \mathbb{N}$.` },
      { tipo: 'Corolário', nome: 'Indução a partir de n0', md: String.raw`Se $P(n_0)$ vale e $P(k) \Rightarrow P(k+1)$ para todo $k \ge n_0$, então $P(n)$ vale para todo $n \ge n_0$.` },
      { tipo: 'Teorema', nome: 'Indução forte', md: String.raw`Se $P(1)$ vale e $[P(1) \wedge \cdots \wedge P(k)] \Rightarrow P(k+1)$ para todo $k$, então $P(n)$ vale para todo $n$.` },
      { tipo: 'Proposição', nome: 'Equivalência', md: String.raw`PBO $\iff$ PIM $\iff$ indução forte (sobre os naturais).` },
      { tipo: 'Fórmula', nome: 'Somas clássicas', md: String.raw`$\sum_{k=1}^n k = \frac{n(n+1)}{2}$, $\;\sum_{k=1}^n (2k-1) = n^2$, $\;\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$, $\;\sum_{k=1}^n k^3 = \left(\frac{n(n+1)}{2}\right)^2$.` },
      { tipo: 'Fórmula', nome: 'Progressão geométrica', md: String.raw`$1 + q + q^2 + \cdots + q^{n-1} = \frac{q^n - 1}{q - 1}$ para $q \neq 1$.` },
      { tipo: 'Fórmula', nome: 'Torre de Hanói', md: String.raw`$T_n = 2T_{n-1} + 1$, $T_1 = 1$, logo $T_n = 2^n - 1$.` },
      { tipo: 'Proposição', nome: 'Desigualdade de Bernoulli', md: String.raw`Se $x > -1$, então $(1+x)^n \ge 1 + nx$ para todo $n \in \mathbb{N}$.` },
    ],
    dicas: [
      String.raw`Escreva sempre três blocos: **Base**, **Hipótese de indução**, **Passo** — e marque onde a HI foi usada.`,
      String.raw`No passo, comece pelo lado de $P(k+1)$, isole a parte que é $P(k)$ e substitua pela HI.`,
      String.raw`Divisibilidade: escreva a HI como igualdade ($a^k = mc + 1$) e substitua.`,
      String.raw`Se a recorrência usa os dois termos anteriores, use indução forte com **duas bases**.`,
      String.raw`"Pegue o menor contraexemplo" = PBO; construa um contraexemplo menor e chegue ao absurdo.`,
    ],
    erros: [
      String.raw`Esquecer a base (a "prova" de $n = n+1$ tem passo correto e base falsa).`,
      String.raw`Passo que não vale para o primeiro $k$ (paradoxo dos cavalos: falha em $k = 1 \to 2$).`,
      String.raw`Assumir $P(k+1)$ na hipótese ou "provar" $P(k)$ para todo $k$ — isso é circular.`,
      String.raw`Concluir a partir de casos testados: $n^2 + n + 41$ é primo até $n = 39$, mas não em $n = 40$.`,
    ],
  },
};
