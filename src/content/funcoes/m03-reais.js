export default {
  id: 'reais',
  titulo: 'Números reais',
  nivel: 2,
  duracao: 60,
  resumo: 'Irracionalidade de raízes, a reta real, intervalos, desigualdades e valor absoluto — com as demonstrações que o ENQ cobra.',
  objetivos: [
    'Demonstrar a irracionalidade de $\\sqrt 2$, $\\sqrt p$ ($p$ primo) e de somas como $\\sqrt 2 + \\sqrt 3$.',
    'Entender os reais como os pontos da reta e as decimais infinitas.',
    'Operar com intervalos (união, interseção) e representá-los na reta.',
    'Manipular desigualdades corretamente, inclusive a das médias.',
    'Resolver equações e inequações com valor absoluto, usando a ideia de distância.',
    'Provar a desigualdade triangular e suas consequências.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Os racionais têm buracos',
      md: String.raw`No Módulo 2 vimos que os racionais são **densos**: entre dois deles sempre há outro. Parece que eles "enchem" a reta. Mas não enchem!

Desenhe um quadrado de lado $1$. Pelo Teorema de Pitágoras, a diagonal $d$ satisfaz $d^2 = 1^2 + 1^2 = 2$. Os gregos descobriram, com espanto, que **nenhuma fração** $\frac{p}{q}$ tem quadrado igual a $2$. Ou seja: o ponto da reta que corresponde à diagonal não é racional. Há um "buraco" em $\mathbb{Q}$ exatamente ali.

Os números que preenchem esses buracos são os **irracionais**, e racionais mais irracionais formam os **reais**, $\mathbb{R}$.`,
    },
    {
      tipo: 'teorema',
      titulo: '√2 é irracional',
      md: String.raw`Não existe número racional $r$ com $r^2 = 2$.`,
      prova: String.raw`Por **absurdo**. Suponha que $\sqrt 2 = \frac{p}{q}$, com $p, q$ inteiros positivos e a fração **irredutível** (sempre podemos simplificar até ficar assim).

1. Elevando ao quadrado: $2 = \frac{p^2}{q^2}$, ou seja, $p^2 = 2q^2$.
2. Então $p^2$ é par. Pelo Módulo 1 (Exemplo 3), se $p^2$ é par, então $p$ é par: $p = 2k$.
3. Substituindo: $4k^2 = 2q^2$, logo $q^2 = 2k^2$. Então $q^2$ é par, e portanto $q$ é par.
4. Mas aí $p$ e $q$ são ambos pares — a fração não era irredutível. **Contradição!**

Logo $\sqrt 2$ não é racional. ∎

Repare na estrutura: supomos o contrário, usamos a hipótese "irredutível" e chegamos a algo que a contradiz.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Generalização: raízes de inteiros',
      md: String.raw`Se $n$ é um inteiro positivo que **não** é quadrado perfeito, então $\sqrt n$ é irracional. Em particular, $\sqrt p$ é irracional para todo primo $p$.`,
      prova: String.raw`Suponha $\sqrt n = \frac{a}{b}$ com $\text{mdc}(a,b) = 1$, $b \ge 1$. Então $a^2 = n b^2$.

Se $b > 1$, tome um primo $p$ que divide $b$. Então $p \mid n b^2 = a^2$, e como $p$ é primo, $p \mid a$. Assim $p$ divide $a$ e $b$, contrariando $\text{mdc}(a, b) = 1$.

Logo $b = 1$ e $n = a^2$ é quadrado perfeito — contra a hipótese. ∎

**Comentário:** a mesma ideia mostra que $\sqrt[k]{n}$ é irracional sempre que $n$ não é uma $k$-ésima potência perfeita. E, mais geralmente, que uma raiz racional $\frac{a}{b}$ (irredutível) de um polinômio com coeficientes inteiros tem $a$ dividindo o termo independente e $b$ dividindo o coeficiente líder (veremos no Módulo 7).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual dos números abaixo é irracional?`,
      opcoes: [String.raw`$\sqrt{49}$`, String.raw`$\sqrt{\frac{9}{16}}$`, String.raw`$\sqrt{12}$`, String.raw`$\sqrt{0{,}25}$`],
      correta: 2,
      explicacao: String.raw`$\sqrt{12} = 2\sqrt 3$, e $\sqrt 3$ é irracional ($3$ não é quadrado perfeito). Os outros valem $7$, $\frac{3}{4}$ e $\frac{1}{2}$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Operações entre racionais e irracionais',
      md: String.raw`Seja $r \in \mathbb{Q}$ e $\alpha$ irracional. Então:
1. $r + \alpha$ é irracional;
2. se $r \neq 0$, $r \alpha$ é irracional.

Já a soma ou o produto de **dois irracionais** pode ser racional ou irracional.`,
      prova: String.raw`1. Se $r + \alpha = s$ fosse racional, então $\alpha = s - r$ seria racional (diferença de racionais) — absurdo.
2. Se $r\alpha = s$ fosse racional, então $\alpha = \frac{s}{r}$ seria racional (quociente de racionais, $r \neq 0$) — absurdo.

Para dois irracionais: $\sqrt 2 + (-\sqrt 2) = 0$ e $\sqrt 2 \cdot \sqrt 2 = 2$ são racionais; mas $\sqrt 2 + \sqrt 2 = 2\sqrt 2$ e $\sqrt 2 \cdot \sqrt 3 = \sqrt 6$ são irracionais. Não há regra geral: cada caso exige prova.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — √2 + √3 é irracional',
      md: String.raw`Prove que $\sqrt 2 + \sqrt 3$ é irracional.`,
      solucao: String.raw`Por absurdo, suponha $\sqrt 2 + \sqrt 3 = r \in \mathbb{Q}$.

1. Elevando ao quadrado: $2 + 2\sqrt 6 + 3 = r^2$, isto é, $\sqrt 6 = \frac{r^2 - 5}{2}$.
2. O lado direito é racional (operações com o racional $r$). Então $\sqrt 6$ seria racional.
3. Mas $6$ não é quadrado perfeito, então $\sqrt 6$ é irracional pelo teorema anterior. **Contradição.** ∎

**Truque geral:** elevar ao quadrado para "isolar" uma raiz mais simples cuja irracionalidade já conhecemos.`,
    },
    {
      tipo: 'texto',
      titulo: 'A reta real e as decimais infinitas',
      md: String.raw`Cada número real corresponde a **um ponto** da reta, e cada ponto a um número real. Em termos decimais:

- racionais ⟷ decimais **finitas ou periódicas** (Módulo 2);
- irracionais ⟷ decimais **infinitas e não periódicas**, como $\sqrt 2 = 1{,}41421356\ldots$ ou $\pi = 3{,}14159265\ldots$

Por exemplo, $0{,}101001000100001\ldots$ (cada vez um zero a mais) não é periódico, logo é irracional.

O que garante que a reta real não tem buracos é a **completude**: *todo conjunto não vazio e limitado superiormente de números reais tem um supremo (menor cota superior) em $\mathbb{R}$*. Em $\mathbb{Q}$ isso falha: $\{x \in \mathbb{Q} : x^2 < 2\}$ é limitado, mas não tem supremo racional.`,
    },
    {
      tipo: 'texto',
      md: String.raw`Como "achar" $\sqrt 2$ na reta se ele não é fração? Por **aproximações**: $1^2 < 2 < 2^2$, então $1 < \sqrt 2 < 2$. Depois $1{,}4^2 = 1{,}96 < 2 < 2{,}25 = 1{,}5^2$... No widget, use o método da bisseção: a cada clique o intervalo que contém a raiz cai pela metade. Observe os intervalos **encaixados** se fechando sobre um único ponto.`,
    },
    { tipo: 'widget', widget: 'AproximaRaiz', props: { n: 2 } },
    {
      tipo: 'teorema',
      titulo: 'Os irracionais também são densos',
      md: String.raw`Entre dois números reais distintos $a < b$ existem um racional e um irracional (e, portanto, infinitos de cada tipo).`,
      prova: String.raw`*Racional:* escolha um natural $n$ com $\frac{1}{n} < b - a$ (existe, pois os naturais não são limitados — propriedade arquimediana). Os múltiplos $\frac{k}{n}$ formam uma "grade" de espaçamento menor que o tamanho do intervalo $(a,b)$, então algum deles cai lá dentro: tome $k$ o menor inteiro com $\frac{k}{n} > a$; então $\frac{k-1}{n} \le a$ e $\frac{k}{n} \le a + \frac{1}{n} < b$.

*Irracional:* aplique o anterior ao intervalo $\left(\frac{a}{\sqrt 2}, \frac{b}{\sqrt 2}\right)$, obtendo um racional $r \neq 0$ lá dentro (dá para evitar o zero, pois há infinitos). Então $a < r\sqrt 2 < b$, e $r\sqrt 2$ é irracional pelo teorema das operações.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Ordem e intervalos',
      md: String.raw`Em $\mathbb{R}$ valem as regras de ordem:
- se $a < b$, então $a + c < b + c$ para todo $c$;
- se $a < b$ e $c > 0$, então $ac < bc$;
- se $a < b$ e $c < 0$, então $ac > bc$ (**multiplicar por negativo inverte**);
- se $0 < a < b$, então $\frac{1}{a} > \frac{1}{b}$.

Os **intervalos** são os "pedaços" da reta, com $a < b$:
$$[a, b] = \{x : a \le x \le b\}, \quad (a, b) = \{x : a < x < b\}, \quad [a, b) , \ (a, b],$$
$$[a, +\infty) = \{x : x \ge a\}, \quad (-\infty, b) = \{x : x < b\}, \ \text{etc.}$$
Colchete fechado: o extremo **entra**; parêntese: **não entra**. O símbolo $\infty$ nunca leva colchete fechado — não é um número.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — operando com intervalos',
      md: String.raw`Sejam $A = (-3, 5]$ e $B = [2, 8)$. Determine $A \cap B$, $A \cup B$ e $A \setminus B$.`,
      solucao: String.raw`Desenhe os dois na reta, um acima do outro.
1. $A \cap B$: a parte em comum começa em $2$ (entra, pois $2 \in A$ e $2 \in B$) e termina em $5$ (entra): $[2, 5]$.
2. $A \cup B$: de $-3$ (não entra) até $8$ (não entra): $(-3, 8)$.
3. $A \setminus B$: o que é de $A$ e não de $B$: de $-3$ até $2$, com $2$ fora (pois $2 \in B$): $(-3, 2)$.`,
    },
    {
      tipo: 'texto',
      md: String.raw`Treine no widget: arraste os extremos dos dois intervalos, alterne entre aberto e fechado, e veja a interseção e a união atualizadas na reta e em notação.`,
    },
    { tipo: 'widget', widget: 'RetaIntervalos' },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $A = [1, 6)$ e $B = (4, 9]$, então $A \cap B$ é:`,
      opcoes: [String.raw`$[4, 6]$`, String.raw`$(4, 6)$`, String.raw`$[1, 9]$`, String.raw`$(4, 6]$`],
      correta: 1,
      explicacao: String.raw`O $4$ não está em $B$ e o $6$ não está em $A$. Logo nenhum dos dois entra: $(4, 6)$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Valor absoluto (módulo)',
      md: String.raw`$$|x| = \begin{cases} x, & \text{se } x \ge 0, \\ -x, & \text{se } x < 0. \end{cases}$$
Geometricamente, $|x|$ é a **distância** de $x$ até $0$ na reta, e $|x - a|$ é a **distância entre $x$ e $a$**. Por isso $|x| \ge 0$ sempre, e $|x| = 0 \iff x = 0$.

Propriedades básicas: $|xy| = |x|\,|y|$, $\ |x|^2 = x^2$, $\ \sqrt{x^2} = |x|$ (e **não** $x$!).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Desigualdades com módulo',
      md: String.raw`Para $r > 0$:
$$|x - a| < r \iff a - r < x < a + r, \qquad |x - a| > r \iff x < a - r \ \text{ ou } \ x > a + r.$$`,
      prova: String.raw`Pela definição, $|y| < r$ significa: se $y \ge 0$, $y < r$; se $y < 0$, $-y < r$, isto é, $y > -r$. Juntando os dois casos: $-r < y < r$. Trocando $y$ por $x - a$ e somando $a$: $a - r < x < a + r$.

A segunda é a negação da versão "$\le$" da primeira. Em palavras: "a distância de $x$ até $a$ é menor que $r$" significa "$x$ está no intervalo de centro $a$ e raio $r$".`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 440 120" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="60" x2="420" y2="60" stroke="currentColor" stroke-width="2"/><polygon points="420,60 410,55 410,65" fill="currentColor"/><line x1="120" y1="60" x2="320" y2="60" stroke="var(--accent)" stroke-width="6"/><circle cx="120" cy="60" r="7" fill="var(--card)" stroke="var(--accent)" stroke-width="2.5"/><circle cx="320" cy="60" r="7" fill="var(--card)" stroke="var(--accent)" stroke-width="2.5"/><circle cx="220" cy="60" r="4" fill="currentColor"/><text x="112" y="90" fill="currentColor" font-size="14">1</text><text x="214" y="90" fill="currentColor" font-size="14">3</text><text x="314" y="90" fill="currentColor" font-size="14">5</text><path d="M220 42 L320 42" stroke="var(--ink-2)" stroke-width="1.5"/><path d="M220 42 L120 42" stroke="var(--ink-2)" stroke-width="1.5"/><text x="258" y="34" fill="currentColor" font-size="13">r = 2</text><text x="140" y="34" fill="currentColor" font-size="13">r = 2</text><text x="150" y="112" fill="currentColor" font-size="14">|x − 3| &lt; 2 ⟺ 1 &lt; x &lt; 5</text></svg>`,
      legenda: 'A inequação |x − 3| < 2 descreve os pontos cuja distância a 3 é menor que 2: o intervalo aberto (1, 5).',
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — equação com dois módulos',
      md: String.raw`Resolva $|x - 1| + |x + 2| = 5$.`,
      solucao: String.raw`Os "pontos críticos" são onde cada módulo troca de sinal: $x = 1$ e $x = -2$. Eles dividem a reta em três regiões.

1. **$x \ge 1$:** ambos não negativos: $(x - 1) + (x + 2) = 5 \Rightarrow 2x + 1 = 5 \Rightarrow x = 2$. Como $2 \ge 1$, serve.
2. **$-2 \le x < 1$:** $-(x - 1) + (x + 2) = 3 = 5$? Impossível. Nenhuma solução.
3. **$x < -2$:** $-(x-1) - (x+2) = 5 \Rightarrow -2x - 1 = 5 \Rightarrow x = -3$. Como $-3 < -2$, serve.

**Solução:** $\{-3, 2\}$.

**Leitura geométrica:** $|x - 1| + |x + 2|$ é a soma das distâncias de $x$ a $1$ e a $-2$. Entre eles essa soma vale sempre $3$ (o tamanho do segmento); para chegar a $5$ é preciso sair $1$ unidade para fora de cada lado: $x = 2$ ou $x = -3$.`,
    },
    {
      tipo: 'texto',
      md: String.raw`No widget abaixo, escolha o centro $a$ e o raio $r$ e alterne entre $|x - a| < r$, $|x - a| \le r$ e $|x - a| > r$. Mova o ponto $x$ e acompanhe a distância $|x - a|$ sendo comparada com $r$.`,
    },
    { tipo: 'widget', widget: 'ValorAbsoluto' },
    {
      tipo: 'quiz',
      pergunta: String.raw`O conjunto solução de $|2x - 3| \le 5$ é:`,
      opcoes: [String.raw`$[-1, 4]$`, String.raw`$(-1, 4)$`, String.raw`$(-\infty, -1] \cup [4, +\infty)$`, String.raw`$[-4, 1]$`],
      correta: 0,
      explicacao: String.raw`$-5 \le 2x - 3 \le 5 \Rightarrow -2 \le 2x \le 8 \Rightarrow -1 \le x \le 4$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Desigualdade triangular',
      md: String.raw`Para quaisquer $x, y \in \mathbb{R}$:
$$|x + y| \le |x| + |y|, \qquad \text{e também} \qquad \big|\,|x| - |y|\,\big| \le |x - y|.$$
A igualdade $|x + y| = |x| + |y|$ ocorre exatamente quando $xy \ge 0$.`,
      prova: String.raw`Como ambos os lados são não negativos, basta comparar os quadrados:
$$|x + y|^2 = (x + y)^2 = x^2 + 2xy + y^2 \le x^2 + 2|xy| + y^2 = (|x| + |y|)^2,$$
pois $xy \le |xy|$. A igualdade vale sse $xy = |xy|$, isto é, $xy \ge 0$.

Para a segunda: $|x| = |(x - y) + y| \le |x - y| + |y|$, logo $|x| - |y| \le |x - y|$. Trocando os papéis, $|y| - |x| \le |y - x| = |x - y|$. As duas juntas dizem $\big||x| - |y|\big| \le |x - y|$. ∎

O nome vem da geometria: num triângulo, um lado nunca é maior que a soma dos outros dois.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Desigualdade das médias (MA ≥ MG) para dois números',
      md: String.raw`Para $a, b \ge 0$:
$$\frac{a + b}{2} \ge \sqrt{ab},$$
com igualdade se, e somente se, $a = b$.`,
      prova: String.raw`Todo quadrado de número real é $\ge 0$: $\left(\sqrt a - \sqrt b\right)^2 \ge 0$. Expandindo: $a - 2\sqrt{ab} + b \ge 0$, ou seja, $a + b \ge 2\sqrt{ab}$. A igualdade ocorre sse $\sqrt a - \sqrt b = 0$, isto é, $a = b$. ∎

**Aplicação clássica:** entre os retângulos de perímetro $20$, os lados $a, b$ somam $10$, e a área $ab \le \left(\frac{a+b}{2}\right)^2 = 25$, com máximo no quadrado $5 \times 5$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Erros que custam pontos:
- $\sqrt{x^2} = |x|$, não $x$. Por exemplo, $\sqrt{(-3)^2} = 3$.
- Ao multiplicar ou dividir uma inequação por um número **negativo** (ou por uma expressão de sinal desconhecido!), o sentido se inverte. Em $\frac{1}{x} < 2$ não se pode simplesmente "passar o $x$ multiplicando".
- $|x + y| = |x| + |y|$ é **falso** em geral ($|1 + (-1)| = 0 \ne 2$).
- Ao resolver equação com módulo por casos, confira se cada solução pertence à região do caso.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Estratégias para módulo:**
- Um módulo só, do tipo $|E| < r$ ou $|E| > r$: use o teorema direto.
- Vários módulos: marque os pontos críticos e resolva por regiões.
- $|A| = |B|$: equivale a $A = B$ ou $A = -B$ (ou a $A^2 = B^2$).
- $|E| = c$ com $c$ dependendo de $x$: exija $c \ge 0$ e resolva $E = \pm c$.
- Pense em **distância**: muitas questões ficam imediatas na reta.`,
    },
  ],
  pontosChave: [
    { ideia: 'Raiz de 2 é irracional (prova por absurdo com fração irredutível e paridade)', termos: ['raiz de 2', 'irracional', 'irredutivel', 'absurdo', 'par'] },
    { ideia: 'Raiz de n é irracional se n não é quadrado perfeito', termos: ['quadrado perfeito', 'raiz de n', 'primo divide'] },
    { ideia: 'Racional mais irracional é irracional; racional não nulo vezes irracional é irracional', termos: ['soma', 'produto', 'racional mais irracional', 'irracional'] },
    { ideia: 'Reais como pontos da reta; irracionais são decimais infinitas não periódicas; completude', termos: ['reta real', 'nao periodica', 'completude', 'supremo', 'decimal infinita'] },
    { ideia: 'Intervalos abertos/fechados, união e interseção', termos: ['intervalo', 'aberto', 'fechado', 'colchete'] },
    { ideia: 'Multiplicar desigualdade por negativo inverte o sentido', termos: ['inverte', 'negativo', 'desigualdade'] },
    { ideia: 'Módulo como distância: |x - a| < r equivale a a - r < x < a + r', termos: ['modulo', 'valor absoluto', 'distancia', '|x - a|'] },
    { ideia: 'Desigualdade triangular e desigualdade das médias', termos: ['triangular', '|x + y|', 'media aritmetica', 'media geometrica', 'ma mg'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Irracional', md: String.raw`Real que não é da forma $p/q$; decimal infinita não periódica. $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$.` },
      { nome: 'Intervalos', md: String.raw`$[a,b]$, $(a,b)$, $[a,b)$, $(a,b]$, $[a, +\infty)$, $(-\infty, b)$...; colchete: extremo incluído.` },
      { nome: 'Valor absoluto', md: String.raw`$|x| = x$ se $x \ge 0$; $|x| = -x$ se $x < 0$. $|x - a|$ = distância entre $x$ e $a$.` },
      { nome: 'Supremo / completude', md: String.raw`Todo subconjunto não vazio e limitado superiormente de $\mathbb{R}$ tem supremo em $\mathbb{R}$.` },
      { nome: 'Densidade', md: String.raw`Entre dois reais distintos há racionais e irracionais (infinitos de cada).` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Irracionalidade', md: String.raw`$\sqrt 2 \notin \mathbb{Q}$; mais geralmente, $\sqrt n \notin \mathbb{Q}$ se $n \in \mathbb{N}$ não é quadrado perfeito.` },
      { tipo: 'Proposição', nome: 'Operações', md: String.raw`$r \in \mathbb{Q}$, $\alpha \notin \mathbb{Q}$: $r + \alpha \notin \mathbb{Q}$; $r\alpha \notin \mathbb{Q}$ se $r \ne 0$.` },
      { tipo: 'Propriedade', nome: 'Ordem', md: String.raw`$a < b,\ c > 0 \Rightarrow ac < bc$; $\ a < b,\ c < 0 \Rightarrow ac > bc$; $\ 0 < a < b \Rightarrow \frac{1}{a} > \frac{1}{b}$.` },
      { tipo: 'Propriedade', nome: 'Módulo', md: String.raw`$|xy| = |x||y|$, $|x|^2 = x^2$, $\sqrt{x^2} = |x|$, $-|x| \le x \le |x|$.` },
      { tipo: 'Teorema', nome: 'Inequações modulares', md: String.raw`$r > 0$: $|x - a| < r \iff a - r < x < a + r$; $|x - a| > r \iff x < a - r$ ou $x > a + r$.` },
      { tipo: 'Teorema', nome: 'Desigualdade triangular', md: String.raw`$|x + y| \le |x| + |y|$ (igualdade sse $xy \ge 0$); $\big||x| - |y|\big| \le |x - y|$.` },
      { tipo: 'Teorema', nome: 'MA ≥ MG', md: String.raw`$a, b \ge 0 \Rightarrow \frac{a+b}{2} \ge \sqrt{ab}$, igualdade sse $a = b$.` },
      { tipo: 'Fórmula', nome: 'Radical duplo', md: String.raw`$\sqrt{a + 2\sqrt b} = \sqrt x + \sqrt y$ quando $x + y = a$ e $xy = b$ (ex.: $\sqrt{7 + 4\sqrt 3} = 2 + \sqrt 3$).` },
    ],
    dicas: [
      String.raw`Irracionalidade: suponha $p/q$ **irredutível** e ache um fator comum (absurdo).`,
      String.raw`Para somas de raízes, eleve ao quadrado e isole uma raiz já conhecida como irracional.`,
      String.raw`Vários módulos: pontos críticos e análise por regiões; confira cada solução na sua região.`,
      String.raw`Leia $|x - a|$ como distância na reta; somas de distâncias são mínimas entre os pontos (na mediana).`,
      String.raw`Máximo de produto com soma fixa (ou mínimo de soma com produto fixo): MA ≥ MG.`,
    ],
    erros: [
      String.raw`Escrever $\sqrt{x^2} = x$ (o certo é $|x|$).`,
      String.raw`Não inverter a desigualdade ao multiplicar por negativo ou por expressão de sinal desconhecido.`,
      String.raw`Supor que soma ou produto de irracionais é irracional ($\sqrt 2 \cdot \sqrt 2 = 2$).`,
      String.raw`Usar colchete fechado em $\pm\infty$.`,
      String.raw`Esquecer de testar se a solução de cada caso pertence à região considerada.`,
    ],
  },
  questoes: [
    {
      id: 'fn-re-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual dos números abaixo é irracional?`,
      opcoes: [String.raw`$\frac{\sqrt{50}}{\sqrt 2}$`, String.raw`$0{,}\overline{12}$`, String.raw`$\sqrt{\frac{9}{4}}$`, String.raw`$\sqrt 2 + \sqrt 3$`, String.raw`$\frac{22}{7}$`],
      correta: 3,
      solucao: String.raw`$\frac{\sqrt{50}}{\sqrt 2} = \sqrt{25} = 5$; $0{,}\overline{12} = \frac{12}{99}$; $\sqrt{9/4} = \frac{3}{2}$; $\frac{22}{7}$ é racional. Já $\sqrt 2 + \sqrt 3$ é irracional (se fosse $r$, teríamos $\sqrt 6 = \frac{r^2 - 5}{2}$ racional).`,
    },
    {
      id: 'fn-re-q02', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O conjunto solução da inequação $|2x - 3| < 5$ é:`,
      opcoes: [String.raw`$(-1, 4)$`, String.raw`$[-1, 4]$`, String.raw`$(-4, 1)$`, String.raw`$(-\infty, -1) \cup (4, +\infty)$`, String.raw`$(1, 4)$`],
      correta: 0,
      solucao: String.raw`$-5 < 2x - 3 < 5 \iff -2 < 2x < 8 \iff -1 < x < 4$.`,
    },
    {
      id: 'fn-re-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quantos números inteiros satisfazem $|x - 2| \le 5$?`,
      resposta: 11,
      solucao: String.raw`$-5 \le x - 2 \le 5 \iff -3 \le x \le 7$: os inteiros de $-3$ a $7$, que são $7 - (-3) + 1 = 11$.`,
    },
    {
      id: 'fn-re-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é a soma de todas as soluções reais da equação $|x - 1| + |x + 2| = 5$?`,
      resposta: -1,
      solucao: String.raw`Para $x \ge 1$: $2x + 1 = 5$, $x = 2$. Para $-2 \le x < 1$: $3 = 5$, impossível. Para $x < -2$: $-2x - 1 = 5$, $x = -3$. Soma: $2 + (-3) = -1$.`,
    },
    {
      id: 'fn-re-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Sendo $A = (-3, 5]$ e $B = [2, 8)$, o conjunto $A \cap B$ é:`,
      opcoes: [String.raw`$(2, 5)$`, String.raw`$[2, 5]$`, String.raw`$(-3, 8)$`, String.raw`$[2, 5)$`, String.raw`$(-3, 2)$`],
      correta: 1,
      solucao: String.raw`A parte comum vai de $2$ (pertence a ambos) a $5$ (pertence a ambos): $[2, 5]$.`,
    },
    {
      id: 'fn-re-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Assinale a afirmação **verdadeira**.`,
      opcoes: [
        'A soma de dois números irracionais é sempre irracional.',
        'O produto de dois números irracionais é sempre irracional.',
        'A soma de um racional com um irracional pode ser racional.',
        'Existem dois irracionais cuja soma é racional.',
        String.raw`$\sqrt{a + b} = \sqrt a + \sqrt b$ para todos $a, b \ge 0$.`,
      ],
      correta: 3,
      solucao: String.raw`$\sqrt 2 + (2 - \sqrt 2) = 2$: ambos irracionais, soma racional. As duas primeiras são falsas ($\sqrt 2 \cdot \sqrt 2 = 2$), a terceira contradiz o teorema das operações e a última falha para $a = b = 1$.`,
    },
    {
      id: 'fn-re-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o valor mínimo de $f(x) = |x - 1| + |x - 4| + |x - 6|$, para $x \in \mathbb{R}$?`,
      resposta: 5,
      solucao: String.raw`$f(x)$ é a soma das distâncias de $x$ aos pontos $1, 4, 6$. A soma das distâncias a $1$ e $6$ é pelo menos $5$ (com igualdade para $x \in [1, 6]$), e a distância a $4$ é pelo menos $0$ (igualdade em $x = 4$). Logo $f(x) \ge 5$, com $f(4) = 3 + 0 + 2 = 5$. O mínimo ocorre na mediana dos pontos.`,
    },
    {
      id: 'fn-re-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O conjunto solução de $|x - 3| > 2$ é:`,
      opcoes: [String.raw`$(1, 5)$`, String.raw`$(-\infty, 1) \cup (5, +\infty)$`, String.raw`$(5, +\infty)$`, String.raw`$(-\infty, 1] \cup [5, +\infty)$`, String.raw`$(-\infty, -5) \cup (-1, +\infty)$`],
      correta: 1,
      solucao: String.raw`Distância de $x$ a $3$ maior que $2$: $x < 1$ ou $x > 5$. Os extremos não entram (desigualdade estrita).`,
    },
    {
      id: 'fn-re-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Sabendo que $\sqrt{7 + 4\sqrt 3} = a + \sqrt b$ com $a, b$ inteiros positivos, calcule $a + b$.`,
      resposta: 5,
      solucao: String.raw`$(a + \sqrt b)^2 = a^2 + b + 2a\sqrt b = 7 + 4\sqrt 3$. Tente $a = 2$, $b = 3$: $4 + 3 + 4\sqrt 3$. ✓ Logo $a + b = 5$.`,
    },
    {
      id: 'fn-re-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Se $a$ e $b$ são reais positivos com $a + b = 10$, o maior valor possível de $ab$ é:`,
      opcoes: ['20', '24', '25', '50', '100'],
      correta: 2,
      solucao: String.raw`Por MA ≥ MG, $\sqrt{ab} \le \frac{a+b}{2} = 5$, logo $ab \le 25$, atingido em $a = b = 5$.`,
    },
    {
      id: 'fn-re-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual afirmação é verdadeira para **todo** número real $x$?`,
      opcoes: [String.raw`$\sqrt{x^2} = x$`, String.raw`$x^2 > x$`, String.raw`$|x| \ge x$`, String.raw`$|x - 1| = |x| - 1$`, String.raw`$-x < 0$`],
      correta: 2,
      solucao: String.raw`Se $x \ge 0$, $|x| = x$; se $x < 0$, $|x| > 0 > x$. As outras falham: $x = -1$ na primeira e na última, $x = \frac{1}{2}$ na segunda, $x = 0$ na quarta.`,
    },
    {
      id: 'fn-re-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é a soma das soluções reais de $|2x - 1| = x + 4$?`,
      resposta: 4,
      solucao: String.raw`É preciso $x + 4 \ge 0$. Caso $2x - 1 = x + 4$: $x = 5$ (ok). Caso $2x - 1 = -(x + 4)$: $3x = -3$, $x = -1$ (ok, $x + 4 = 3 \ge 0$). Soma: $5 + (-1) = 4$.`,
    },
    {
      id: 'fn-re-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove que $\sqrt 2$ é irracional.`,
      valor: 1.0,
      solucao: String.raw`Suponha $\sqrt 2 = \frac{p}{q}$ irredutível, $p, q \in \mathbb{N}$. Então $p^2 = 2q^2$, logo $p^2$ é par e $p$ é par (se $p$ fosse ímpar, $p^2$ seria ímpar). Escrevendo $p = 2k$: $4k^2 = 2q^2$, $q^2 = 2k^2$, logo $q$ é par. Então $2$ divide $p$ e $q$, contradizendo a irredutibilidade. Portanto $\sqrt 2 \notin \mathbb{Q}$. ∎`,
      rubrica: ['0,25: supõe $\\sqrt 2 = p/q$ irredutível.', '0,25: deduz $p^2 = 2q^2$ e que $p$ é par, justificando.', '0,25: deduz que $q$ é par.', '0,25: conclui a contradição.'],
    },
    {
      id: 'fn-re-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`(a) Prove que $\sqrt 6$ é irracional. (b) Use (a) para provar que $\sqrt 2 + \sqrt 3$ é irracional.`,
      itens: [
        { enunciado: '(a)', valor: 0.75, solucao: String.raw`Suponha $\sqrt 6 = \frac{p}{q}$ irredutível. Então $p^2 = 6q^2$, logo $p^2$ é par e $p$ é par: $p = 2k$. Daí $4k^2 = 6q^2$, $2k^2 = 3q^2$, logo $3q^2$ é par e, como $3$ é ímpar, $q^2$ é par e $q$ é par. Contradição com a irredutibilidade. (Alternativa: $6$ não é quadrado perfeito e o teorema geral se aplica, desde que provado.)` },
        { enunciado: '(b)', valor: 0.5, solucao: String.raw`Se $\sqrt 2 + \sqrt 3 = r \in \mathbb{Q}$, então $r^2 = 5 + 2\sqrt 6$, ou seja, $\sqrt 6 = \frac{r^2 - 5}{2} \in \mathbb{Q}$, contradizendo (a).` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,75: prova completa de (a), com justificativa de paridade.', '0,25: em (b), eleva ao quadrado e isola $\\sqrt 6$.', '0,25: conclui usando (a) e o fechamento de $\\mathbb{Q}$.'],
    },
    {
      id: 'fn-re-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`(a) Prove que $|x + y| \le |x| + |y|$ para todos $x, y \in \mathbb{R}$. (b) Deduza que $\big||x| - |y|\big| \le |x - y|$.`,
      itens: [
        { enunciado: '(a)', valor: 0.75, solucao: String.raw`Ambos os lados são $\ge 0$; comparamos quadrados: $(x+y)^2 = x^2 + 2xy + y^2 \le x^2 + 2|x||y| + y^2 = (|x| + |y|)^2$, pois $xy \le |xy| = |x||y|$. Como $t \mapsto t^2$ é crescente em $[0, \infty)$, segue $|x+y| \le |x| + |y|$.` },
        { enunciado: '(b)', valor: 0.5, solucao: String.raw`Por (a): $|x| = |(x - y) + y| \le |x - y| + |y|$, logo $|x| - |y| \le |x - y|$. Trocando $x$ e $y$: $|y| - |x| \le |x - y|$. Assim $-|x - y| \le |x| - |y| \le |x - y|$, isto é, $\big||x| - |y|\big| \le |x - y|$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,25: justifica a comparação dos quadrados (lados não negativos).', '0,5: usa $xy \\le |x||y|$ e conclui (a).', '0,25: aplica (a) a $(x - y) + y$.', '0,25: obtém as duas desigualdades e conclui.'],
    },
    {
      id: 'fn-re-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $r$ um número racional não nulo e $\alpha$ um número irracional. Prove que $r + \alpha$ e $r\alpha$ são irracionais. Mostre, com exemplos, que a soma de dois irracionais pode ser racional.`,
      valor: 1.25,
      solucao: String.raw`Se $r + \alpha = s \in \mathbb{Q}$, então $\alpha = s - r \in \mathbb{Q}$ (diferença de racionais), absurdo. Se $r\alpha = s \in \mathbb{Q}$, então $\alpha = s/r \in \mathbb{Q}$ (quociente de racionais com $r \ne 0$), absurdo. Exemplo: $\sqrt 2$ e $-\sqrt 2$ são irracionais (o segundo pelo que acabamos de provar, com $r = -1$) e somam $0 \in \mathbb{Q}$.`,
      rubrica: ['0,5: prova de que $r + \\alpha$ é irracional.', '0,5: prova de que $r\\alpha$ é irracional, citando $r \\ne 0$.', '0,25: exemplo correto de dois irracionais com soma racional.'],
    },
    {
      id: 'fn-re-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`(a) Prove que, para $a, b \ge 0$, vale $\frac{a + b}{2} \ge \sqrt{ab}$, com igualdade se e somente se $a = b$. (b) Use (a) para mostrar que, para todo $x > 0$, $x + \frac{1}{x} \ge 2$, e determine quando vale a igualdade.`,
      itens: [
        { enunciado: '(a)', valor: 0.75, solucao: String.raw`$(\sqrt a - \sqrt b)^2 \ge 0 \Rightarrow a + b - 2\sqrt{ab} \ge 0$. Igualdade sse $\sqrt a = \sqrt b$, isto é, $a = b$.` },
        { enunciado: '(b)', valor: 0.5, solucao: String.raw`Com $a = x$ e $b = \frac{1}{x}$ (ambos positivos): $\frac{x + 1/x}{2} \ge \sqrt{x \cdot \frac{1}{x}} = 1$, logo $x + \frac{1}{x} \ge 2$. Igualdade sse $x = \frac{1}{x}$, isto é, $x = 1$ (pois $x > 0$).` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,5: prova da desigualdade em (a).', '0,25: caso de igualdade em (a).', '0,25: aplicação correta em (b).', '0,25: caso de igualdade $x = 1$.'],
    },
  ],
};
