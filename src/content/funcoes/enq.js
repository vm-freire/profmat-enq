// Banco de questões ESTILO ENQ — Números e Funções Reais (MA11).
// Todas as questões são INÉDITAS, elaboradas no formato e no nível do ENQ.
// Não são questões de provas reais.

const mc = (id, modulo, categoria, dificuldade, enunciado, opcoes, correta, solucao) =>
  ({ id, modulo, tipo: 'mc', categoria, dificuldade, enunciado, opcoes, correta, valor: 1, solucao });

const ab = (id, modulo, categoria, dificuldade, enunciado, itens, rubrica, solucao) =>
  ({ id, modulo, tipo: 'aberta', categoria, dificuldade, enunciado, itens,
    valor: Math.round(itens.reduce((s, i) => s + i.valor, 0) * 100) / 100, rubrica, solucao });

export default [
  // ───────────────────────── 1. Conjuntos e lógica ─────────────────────────
  mc('fn-enq-001', 'conjuntos-logica', 'conceito', 2,
    String.raw`Considere a proposição: "Para todo número real $x$, se $x > 2$, então $x^2 > 4$." A negação dessa proposição é:`,
    [
      String.raw`Para todo real $x$, se $x > 2$, então $x^2 \le 4$.`,
      String.raw`Existe um real $x$ tal que $x > 2$ e $x^2 \le 4$.`,
      String.raw`Existe um real $x$ tal que, se $x \le 2$, então $x^2 \le 4$.`,
      String.raw`Para todo real $x$, se $x \le 2$, então $x^2 \le 4$.`,
      String.raw`Existe um real $x$ tal que $x \le 2$ e $x^2 > 4$.`,
    ], 1,
    String.raw`A negação de "$\forall x,\ P(x)$" é "$\exists x,\ \neg P(x)$". Aqui $P(x)$ é a implicação "$x>2 \Rightarrow x^2>4$", e a negação de $p \Rightarrow q$ é $p \wedge \neg q$ (a implicação só é falsa quando a hipótese vale e a tese falha). Logo a negação é: **existe** $x$ real com $x > 2$ **e** $x^2 \le 4$. (Observe que essa negação é falsa, pois a proposição original é verdadeira.)`),

  mc('fn-enq-002', 'conjuntos-logica', 'conceito', 1,
    String.raw`A contrapositiva da proposição "Se $n^2$ é par, então $n$ é par" (com $n$ inteiro) é:`,
    [
      String.raw`Se $n$ é par, então $n^2$ é par.`,
      String.raw`Se $n^2$ é ímpar, então $n$ é ímpar.`,
      String.raw`Se $n$ é ímpar, então $n^2$ é ímpar.`,
      String.raw`$n^2$ é par e $n$ é ímpar.`,
      String.raw`Se $n$ é ímpar, então $n^2$ é par.`,
    ], 2,
    String.raw`A contrapositiva de $p \Rightarrow q$ é $\neg q \Rightarrow \neg p$, e é logicamente equivalente à original. Com $p$: "$n^2$ é par" e $q$: "$n$ é par", obtemos: "Se $n$ é ímpar, então $n^2$ é ímpar". A alternativa "Se $n$ é par, então $n^2$ é par" é a **recíproca** ($q \Rightarrow p$), e "Se $n^2$ é ímpar, então $n$ é ímpar" é a **inversa** ($\neg p \Rightarrow \neg q$), que não são equivalentes à original em geral.`),

  mc('fn-enq-003', 'conjuntos-logica', 'calculo', 1,
    String.raw`Em uma turma de 60 estudantes, 35 estudam francês, 28 estudam inglês e 10 não estudam nenhuma dessas línguas. Quantos estudantes estudam as duas línguas?`,
    ['13', '3', '23', '10', '18'], 0,
    String.raw`Os que estudam pelo menos uma língua são $n(F \cup I) = 60 - 10 = 50$. Pelo princípio da inclusão–exclusão, $n(F\cup I) = n(F) + n(I) - n(F \cap I)$, logo $50 = 35 + 28 - n(F\cap I)$, isto é, $n(F \cap I) = 63 - 50 = 13$.`),

  mc('fn-enq-004', 'conjuntos-logica', 'conceito', 2,
    String.raw`Para $x$ real, considere as sentenças $p$: "$x = 2$" e $q$: "$x^2 = 4$". É correto afirmar que:`,
    [
      String.raw`$q$ é condição suficiente, mas não necessária, para $p$.`,
      String.raw`$q$ é condição necessária e suficiente para $p$.`,
      String.raw`$q$ é condição necessária, mas não suficiente, para $p$.`,
      String.raw`$q$ não é condição necessária nem suficiente para $p$.`,
      String.raw`$p$ é condição necessária para $q$.`,
    ], 2,
    String.raw`Temos $p \Rightarrow q$ (se $x=2$, então $x^2=4$), ou seja, $q$ é **necessária** para $p$ (e $p$ é suficiente para $q$). Mas $q \not\Rightarrow p$: $x=-2$ satisfaz $x^2=4$ e não satisfaz $x=2$. Logo $q$ é necessária e não suficiente para $p$. Pelo mesmo contraexemplo, $p$ não é necessária para $q$.`),

  ab('fn-enq-005', 'conjuntos-logica', 'demonstracao', 2,
    String.raw`Sejam $A$, $B$ e $C$ subconjuntos de um conjunto universo $U$.`,
    [
      { enunciado: String.raw`(a) Prove que $A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$.`, valor: 0.5,
        solucao: String.raw`Provamos a igualdade mostrando que os dois conjuntos têm os mesmos elementos, por uma cadeia de equivalências. $x \in A \setminus (B\cup C) \iff x \in A$ e $x \notin B \cup C \iff x \in A$ e ($x\notin B$ e $x \notin C$) $\iff$ ($x\in A$ e $x \notin B$) e ($x \in A$ e $x\notin C$) $\iff x \in A\setminus B$ e $x \in A \setminus C \iff x \in (A\setminus B)\cap(A\setminus C)$. Usamos que "$x\notin B\cup C$" é a negação de "$x\in B$ ou $x \in C$", que pela lei de De Morgan é "$x\notin B$ e $x\notin C$". Como cada passo é uma equivalência, valem as duas inclusões.` },
      { enunciado: String.raw`(b) Mostre, com um contraexemplo, que em geral $A \setminus (B \setminus C) \neq (A \setminus B) \setminus C$.`, valor: 0.25,
        solucao: String.raw`Tome $A = B = C = \{1\}$. Então $B \setminus C = \emptyset$ e $A \setminus (B\setminus C) = \{1\}$. Por outro lado, $A\setminus B = \emptyset$ e $(A\setminus B)\setminus C = \emptyset$. Como $\{1\} \neq \emptyset$, a igualdade falha.` },
      { enunciado: String.raw`(c) Usando uma tabela-verdade, mostre que $p \Rightarrow q$ é equivalente a $\neg q \Rightarrow \neg p$, mas não é equivalente a $q \Rightarrow p$.`, valor: 0.5,
        solucao: String.raw`Linhas $(p,q)$: (V,V), (V,F), (F,V), (F,F). Coluna $p\Rightarrow q$: V, F, V, V. Coluna $\neg q \Rightarrow \neg p$: em (V,V), $\neg q$ é F, logo V; em (V,F), $\neg q$ é V e $\neg p$ é F, logo F; em (F,V), $\neg q$ é F, logo V; em (F,F), $\neg q$ e $\neg p$ são V, logo V. Resultado: V, F, V, V — idêntico ao de $p\Rightarrow q$; portanto são equivalentes. Coluna $q \Rightarrow p$: V, V, F, V, que difere na 2ª e na 3ª linhas; logo a recíproca $q\Rightarrow p$ não é equivalente a $p\Rightarrow q$.` },
    ],
    ['0,5 (a): cadeia de equivalências (ou dupla inclusão) completa, com uso correto de De Morgan (0,25 se provar só uma inclusão).',
      '0,25 (b): contraexemplo correto e verificado.',
      '0,5 (c): tabela correta para a contrapositiva (0,25) e para a recíproca, apontando linha que difere (0,25).'],
    String.raw`Questão de manipulação de conjuntos e lógica: a chave é traduzir operações entre conjuntos em conectivos lógicos ("e", "ou", "não") e usar De Morgan.`),

  // ───────────────────────── 2. Naturais, inteiros e racionais ─────────────────────────
  mc('fn-enq-006', 'naturais-racionais', 'calculo', 1,
    String.raw`A fração irredutível que gera a dízima periódica $0{,}2333\ldots$ é:`,
    [String.raw`$\dfrac{233}{990}$`, String.raw`$\dfrac{23}{90}$`, String.raw`$\dfrac{7}{30}$`, String.raw`$\dfrac{77}{300}$`, String.raw`$\dfrac{2}{9}$`], 2,
    String.raw`Seja $x = 0{,}2333\ldots$. Então $10x = 2{,}333\ldots$ e $100x = 23{,}333\ldots$. Subtraindo, $90x = 21$, logo $x = \frac{21}{90} = \frac{7}{30}$. Conferindo: $7 \div 30 = 0{,}2333\ldots$.`),

  mc('fn-enq-007', 'naturais-racionais', 'conceito', 2,
    String.raw`Quantos dos números $\dfrac{7}{40}$, $\dfrac{11}{24}$, $\dfrac{21}{35}$, $\dfrac{13}{125}$ e $\dfrac{5}{18}$ possuem representação decimal finita?`,
    ['1', '2', '3', '4', '5'], 2,
    String.raw`Uma fração **irredutível** $p/q$ tem representação decimal finita se, e somente se, $q$ não tem fatores primos diferentes de $2$ e $5$. Simplificando: $\frac{7}{40}$, com $40 = 2^3\cdot 5$ (finita: $0{,}175$); $\frac{11}{24}$, com $24 = 2^3 \cdot 3$ (infinita); $\frac{21}{35} = \frac{3}{5}$ (finita: $0{,}6$); $\frac{13}{125}$, com $125 = 5^3$ (finita: $0{,}104$); $\frac{5}{18}$, com $18 = 2\cdot 3^2$ (infinita). São 3 números. Atenção: é preciso simplificar antes — $35$ tem o fator $7$, mas $21/35 = 3/5$.`),

  mc('fn-enq-008', 'naturais-racionais', 'calculo', 2,
    String.raw`Na representação decimal de $\dfrac{1}{7}$, qual é o $2025^{\circ}$ algarismo após a vírgula?`,
    ['1', '4', '2', '8', '5'], 2,
    String.raw`$\frac{1}{7} = 0{,}\overline{142857}$, com período de 6 algarismos. Como $2025 = 6 \cdot 337 + 3$, o $2025^{\circ}$ algarismo ocupa a mesma posição que o $3^{\circ}$ do período, que é $2$.`),

  mc('fn-enq-009', 'naturais-racionais', 'calculo', 1,
    String.raw`O número $1{,}272727\ldots$ é igual a:`,
    [String.raw`$\dfrac{127}{99}$`, String.raw`$\dfrac{14}{11}$`, String.raw`$\dfrac{127}{100}$`, String.raw`$\dfrac{13}{11}$`, String.raw`$\dfrac{126}{90}$`], 1,
    String.raw`Seja $x = 1{,}2727\ldots$. Então $100x = 127{,}2727\ldots$, e $100x - x = 126$, logo $x = \frac{126}{99} = \frac{14}{11}$. Conferindo: $14 \div 11 = 1{,}2727\ldots$.`),

  ab('fn-enq-010', 'naturais-racionais', 'demonstracao', 2,
    String.raw`Representação decimal dos racionais.`,
    [
      { enunciado: String.raw`(a) Prove que, se $p$ é inteiro e $q = 2^m 5^n$ com $m, n$ naturais, então $\frac{p}{q}$ tem representação decimal finita.`, valor: 0.5,
        solucao: String.raw`Seja $k = \max\{m, n\}$. Multiplicando numerador e denominador por $2^{k-m}5^{k-n}$ (expoentes $\ge 0$): $\frac{p}{2^m5^n} = \frac{p\cdot 2^{k-m}5^{k-n}}{2^k 5^k} = \frac{N}{10^k}$, com $N = p\cdot 2^{k-m}5^{k-n}$ inteiro. Dividir um inteiro por $10^k$ apenas desloca a vírgula $k$ casas para a esquerda; logo a representação decimal é finita (com no máximo $k$ casas).` },
      { enunciado: String.raw`(b) Explique por que $0{,}999\ldots = 1$.`, valor: 0.25,
        solucao: String.raw`$0{,}999\ldots$ significa a soma da série $\sum_{k\ge1} \frac{9}{10^k}$, uma progressão geométrica de primeiro termo $\frac{9}{10}$ e razão $\frac{1}{10}$, cuja soma é $\frac{9/10}{1-1/10} = 1$. Alternativamente: se $x = 0{,}999\ldots$, então $10x = 9{,}999\ldots$ e $10x - x = 9$, logo $x = 1$. Não há número entre $0{,}999\ldots$ e $1$: a diferença é menor que $10^{-k}$ para todo $k$, logo é zero.` },
      { enunciado: String.raw`(c) Determine a fração irredutível geratriz de $0{,}1\overline{36} = 0{,}13636\ldots$.`, valor: 0.5,
        solucao: String.raw`Seja $x = 0{,}13636\ldots$. Então $10x = 1{,}3636\ldots$ e $1000x = 136{,}3636\ldots$. Subtraindo: $990x = 135$, logo $x = \frac{135}{990} = \frac{3}{22}$ (dividindo por $45$). Conferindo: $3 \div 22 = 0{,}13636\ldots$.` },
    ],
    ['0,5 (a): reescreve com denominador potência de 10 justificando que os expoentes são não negativos (0,25 só com exemplo numérico).',
      '0,25 (b): argumento correto via série geométrica ou manipulação algébrica justificada.',
      '0,5 (c): montagem correta das equações (0,25) e simplificação para 3/22 (0,25).'],
    String.raw`Questão sobre a relação entre denominadores e expansões decimais, e sobre o cálculo de geratrizes.`),

  ab('fn-enq-011', 'naturais-racionais', 'demonstracao', 2,
    String.raw`Princípio de indução finita.`,
    [
      { enunciado: String.raw`(a) Prove, por indução, que $1 + 3 + 5 + \cdots + (2n-1) = n^2$ para todo natural $n \ge 1$.`, valor: 0.5,
        solucao: String.raw`**Base** ($n=1$): o lado esquerdo é $1$ e o direito é $1^2 = 1$. **Passo**: suponha $1 + 3 + \cdots + (2n-1) = n^2$ (hipótese de indução). Somando o próximo ímpar, $2(n+1)-1 = 2n+1$: $1 + 3 + \cdots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2$, que é a afirmação para $n+1$. Pelo princípio de indução, vale para todo $n\ge1$.` },
      { enunciado: String.raw`(b) Prove que $2^n > n^2$ para todo natural $n \ge 5$.`, valor: 0.75,
        solucao: String.raw`**Base** ($n=5$): $2^5 = 32 > 25 = 5^2$. **Passo**: suponha $2^n > n^2$ para algum $n \ge 5$. Então $2^{n+1} = 2\cdot 2^n > 2n^2$. Basta mostrar que $2n^2 \ge (n+1)^2$, isto é, $n^2 - 2n - 1 \ge 0$, ou $(n-1)^2 \ge 2$, que vale para $n \ge 3$ (em particular, para $n\ge5$). Assim $2^{n+1} > 2n^2 \ge (n+1)^2$. Pelo princípio de indução (a partir de $5$), a desigualdade vale para todo $n\ge5$. Note que ela falha para $n = 2, 3, 4$: $4 = 4$, $8 < 9$, $16 = 16$.` },
    ],
    ['0,5 (a): base (0,1) e passo indutivo explícito usando a hipótese (0,4).',
      '0,25 (b): base n = 5 verificada.',
      '0,5 (b): passo indutivo com justificativa de 2n² ≥ (n+1)² para n ≥ 5.'],
    String.raw`Questão clássica de indução; no item (b) o ponto delicado é a desigualdade auxiliar $2n^2 \ge (n+1)^2$.`),

  // ───────────────────────── 3. Números reais ─────────────────────────
  mc('fn-enq-012', 'reais', 'calculo', 1,
    String.raw`O conjunto solução, em $\mathbb{R}$, da inequação $|2x - 3| < 5$ é:`,
    [String.raw`$(-1, 4)$`, String.raw`$(-4, 1)$`, String.raw`$(-\infty, 4)$`, String.raw`$(-1, +\infty)$`, String.raw`$(-\infty,-1)\cup(4,+\infty)$`], 0,
    String.raw`Para $r > 0$, $|u| < r \iff -r < u < r$. Logo $-5 < 2x - 3 < 5 \iff -2 < 2x < 8 \iff -1 < x < 4$. Geometricamente: os $x$ cuja distância a $\frac32$ é menor que $\frac52$.`),

  mc('fn-enq-013', 'reais', 'calculo', 2,
    String.raw`A soma das soluções reais da equação $|x - 1| + |x + 2| = 5$ é:`,
    ['$-1$', '$1$', '$0$', '$2$', '$-3$'], 0,
    String.raw`Dividimos a reta pelos pontos $-2$ e $1$. Se $x \ge 1$: $(x-1) + (x+2) = 2x + 1 = 5$, logo $x = 2$ (válido). Se $-2 \le x < 1$: $(1 - x) + (x+2) = 3 \ne 5$, sem solução. Se $x < -2$: $(1-x) + (-x-2) = -2x - 1 = 5$, logo $x = -3$ (válido). Soluções: $2$ e $-3$; soma $-1$. Interpretação: a soma das distâncias de $x$ a $1$ e a $-2$ vale $5$; entre esses pontos ela é constante e igual a $3$.`),

  mc('fn-enq-014', 'reais', 'conceito', 2,
    String.raw`Qual dos números abaixo é irracional?`,
    [String.raw`$\dfrac{\sqrt{18}}{\sqrt 2}$`, String.raw`$(\sqrt3 - 1)(\sqrt 3 + 1)$`, String.raw`$\sqrt{0{,}444\ldots}$`, String.raw`$(1+\sqrt2)^2 - 2\sqrt2$`, String.raw`$\sqrt 2 + \sqrt 8$`], 4,
    String.raw`$\frac{\sqrt{18}}{\sqrt2} = \sqrt9 = 3$; $(\sqrt3-1)(\sqrt3+1) = 3 - 1 = 2$; $\sqrt{0{,}444\ldots} = \sqrt{4/9} = \frac23$; $(1+\sqrt2)^2 - 2\sqrt2 = 1 + 2\sqrt2 + 2 - 2\sqrt2 = 3$. Já $\sqrt2 + \sqrt8 = \sqrt2 + 2\sqrt2 = 3\sqrt2$, que é irracional: se $3\sqrt2 = r$ fosse racional, então $\sqrt2 = r/3$ seria racional, absurdo.`),

  mc('fn-enq-015', 'reais', 'calculo', 2,
    String.raw`O conjunto solução da inequação $\dfrac{x - 1}{x + 2} \ge 2$ é:`,
    [String.raw`$(-\infty, -5]$`, String.raw`$[-5, -2)$`, String.raw`$[-5, -2]$`, String.raw`$(-2, +\infty)$`, String.raw`$(-\infty,-5]\cup(-2,+\infty)$`], 1,
    String.raw`Não se pode multiplicar por $x+2$ sem conhecer o seu sinal. Passando tudo para um lado: $\frac{x-1}{x+2} - 2 = \frac{x - 1 - 2x - 4}{x+2} = \frac{-x-5}{x+2} \ge 0$, ou seja, $\frac{x+5}{x+2} \le 0$. O quociente é $\le 0$ quando numerador e denominador têm sinais opostos (ou o numerador é nulo), com $x \ne -2$: $-5 \le x < -2$. Teste: $x = -3$ dá $\frac{-4}{-1} = 4 \ge 2$.`),

  ab('fn-enq-016', 'reais', 'demonstracao', 2,
    String.raw`Irracionalidade.`,
    [
      { enunciado: String.raw`(a) Prove que $\sqrt 2$ é irracional.`, valor: 0.5,
        solucao: String.raw`Suponha, por absurdo, que $\sqrt2 = \frac{p}{q}$ com $p, q$ inteiros positivos e a fração irredutível. Então $p^2 = 2q^2$, logo $p^2$ é par e, portanto, $p$ é par (se $p$ fosse ímpar, $p^2$ seria ímpar). Escreva $p = 2k$: $4k^2 = 2q^2$, isto é, $q^2 = 2k^2$, de modo que $q$ também é par. Assim $2$ divide $p$ e $q$, contradizendo a irredutibilidade. Logo $\sqrt2$ é irracional.` },
      { enunciado: String.raw`(b) Prove que $\sqrt 2 + \sqrt 3$ é irracional.`, valor: 0.75,
        solucao: String.raw`Suponha que $r = \sqrt2 + \sqrt3$ seja racional. Elevando ao quadrado: $r^2 = 2 + 2\sqrt6 + 3 = 5 + 2\sqrt6$, logo $\sqrt6 = \frac{r^2 - 5}{2}$ seria racional. Mas $\sqrt6$ é irracional: se $\sqrt6 = \frac pq$ irredutível, $p^2 = 6q^2$, então $p^2$ é par, $p = 2k$, $4k^2 = 6q^2$, $2k^2 = 3q^2$, logo $3q^2$ é par e $q$ é par — contradição com a irredutibilidade. Portanto $\sqrt2+\sqrt3$ é irracional.` },
    ],
    ['0,5 (a): prova completa por absurdo, justificando "p² par ⇒ p par" (0,25 se omitir a justificativa).',
      '0,25 (b): reduz a racionalidade de √2+√3 à de √6.',
      '0,5 (b): prova a irracionalidade de √6.'],
    String.raw`Técnica padrão: supor racional, elevar ao quadrado para isolar uma raiz cuja irracionalidade se conhece ou se prova.`),

  ab('fn-enq-017', 'reais', 'demonstracao', 2,
    String.raw`Valor absoluto e desigualdades.`,
    [
      { enunciado: String.raw`(a) Prove a desigualdade triangular: $|a + b| \le |a| + |b|$ para todos $a, b \in \mathbb R$.`, valor: 0.5,
        solucao: String.raw`Para todo real $t$, $-|t| \le t \le |t|$. Somando $-|a| \le a \le |a|$ e $-|b| \le b \le |b|$: $-(|a|+|b|) \le a + b \le |a| + |b|$. Como $|u| \le r \iff -r\le u\le r$ (para $r \ge 0$), segue $|a+b| \le |a|+|b|$.` },
      { enunciado: String.raw`(b) Deduza que $\big||a| - |b|\big| \le |a - b|$.`, valor: 0.25,
        solucao: String.raw`Por (a), $|a| = |(a-b) + b| \le |a-b| + |b|$, logo $|a| - |b| \le |a-b|$. Trocando os papéis, $|b| - |a| \le |b - a| = |a-b|$. Assim $-|a-b| \le |a|-|b| \le |a-b|$, isto é, $\big||a|-|b|\big| \le |a-b|$.` },
      { enunciado: String.raw`(c) Resolva, em $\mathbb R$, a inequação $|x - 2| \le |x + 4|$.`, valor: 0.5,
        solucao: String.raw`Ambos os lados são $\ge 0$, então a inequação equivale a $(x-2)^2 \le (x+4)^2$: $x^2 - 4x + 4 \le x^2 + 8x + 16 \iff -12 \le 12x \iff x \ge -1$. Solução: $[-1, +\infty)$. Interpretação: pontos mais próximos de $2$ do que de $-4$ (ou equidistantes), isto é, à direita do ponto médio $-1$.` },
    ],
    ['0,5 (a): usa −|t| ≤ t ≤ |t| e a caracterização de |u| ≤ r.',
      '0,25 (b): aplica (a) nos dois sentidos.',
      '0,5 (c): elevação ao quadrado justificada pela não negatividade (0,25) e solução correta (0,25).'],
    String.raw`Valor absoluto como distância: $|x - a|$ é a distância de $x$ a $a$ na reta.`),

  // ───────────────────────── 4. Funções: conceito ─────────────────────────
  mc('fn-enq-018', 'funcoes-conceito', 'calculo', 2,
    String.raw`A função $f: \mathbb R \setminus \{3\} \to \mathbb R \setminus \{2\}$, $f(x) = \dfrac{2x + 1}{x - 3}$, é bijetiva. Sua inversa é:`,
    [String.raw`$f^{-1}(y) = \dfrac{y-3}{2y+1}$`, String.raw`$f^{-1}(y) = \dfrac{3y + 1}{y - 2}$`, String.raw`$f^{-1}(y) = \dfrac{3y - 1}{y + 2}$`, String.raw`$f^{-1}(y) = \dfrac{y + 3}{2 - y}$`, String.raw`$f^{-1}(y) = \dfrac{2y + 1}{y - 3}$`], 1,
    String.raw`Resolvemos $y = \frac{2x+1}{x-3}$ em $x$: $y(x - 3) = 2x + 1 \Rightarrow xy - 2x = 3y + 1 \Rightarrow x(y-2) = 3y+1 \Rightarrow x = \frac{3y+1}{y-2}$ (possível pois $y \ne 2$). Conferindo com $x = 4$: $f(4) = 9$ e $\frac{3\cdot 9 + 1}{9-2} = 4$.`),

  mc('fn-enq-019', 'funcoes-conceito', 'calculo', 1,
    String.raw`Sejam $f(x) = x^2 - 4x$ e $g(x) = 2x + 1$. Então $(f \circ g)(x)$ é igual a:`,
    [String.raw`$2x^2 - 8x + 1$`, String.raw`$4x^2 + 4x - 3$`, String.raw`$4x^2 - 4x + 1$`, String.raw`$4x^2 - 4x - 3$`, String.raw`$2x^2 - 4x + 1$`], 3,
    String.raw`$(f\circ g)(x) = f(g(x)) = (2x+1)^2 - 4(2x+1) = 4x^2 + 4x + 1 - 8x - 4 = 4x^2 - 4x - 3$. Atenção: $2x^2 - 8x + 1$ é $(g\circ f)(x) = 2(x^2-4x)+1$; a composição não é comutativa.`),

  mc('fn-enq-020', 'funcoes-conceito', 'conceito', 2,
    String.raw`Assinale a afirmação verdadeira.`,
    [
      String.raw`$f: \mathbb R \to \mathbb R$, $f(x) = x^2$, é injetiva.`,
      String.raw`$h: \mathbb N \to \mathbb N$, $h(n) = 2n$, é sobrejetiva.`,
      String.raw`$g: \mathbb Z \to \mathbb Z$, $g(n) = n + 5$, é bijetiva.`,
      String.raw`$f: \mathbb R \to [0, +\infty)$, $f(x) = |x|$, é injetiva.`,
      String.raw`$k: \mathbb R \to \mathbb R$, $k(x) = x^3 - x$, é injetiva.`,
    ], 2,
    String.raw`$g(n) = n+5$ é injetiva ($n+5 = m+5 \Rightarrow n = m$) e sobrejetiva (dado $m\in\mathbb Z$, $g(m-5) = m$), logo bijetiva. As demais são falsas: $(-1)^2 = 1^2$; $h$ não atinge números ímpares; $|-1| = |1|$; $k(0) = k(1) = 0$.`),

  ab('fn-enq-021', 'funcoes-conceito', 'demonstracao', 2,
    String.raw`Sejam $f: A \to B$ e $g: B \to C$ funções.`,
    [
      { enunciado: String.raw`(a) Prove que, se $f$ e $g$ são injetivas, então $g\circ f$ é injetiva.`, valor: 0.5,
        solucao: String.raw`Sejam $x_1, x_2 \in A$ com $(g\circ f)(x_1) = (g \circ f)(x_2)$, isto é, $g(f(x_1)) = g(f(x_2))$. Como $g$ é injetiva, $f(x_1) = f(x_2)$. Como $f$ é injetiva, $x_1 = x_2$. Logo $g\circ f$ é injetiva.` },
      { enunciado: String.raw`(b) Prove que, se $g \circ f$ é injetiva, então $f$ é injetiva.`, valor: 0.5,
        solucao: String.raw`Sejam $x_1, x_2 \in A$ com $f(x_1) = f(x_2)$. Aplicando $g$: $g(f(x_1)) = g(f(x_2))$, ou seja, $(g\circ f)(x_1) = (g\circ f)(x_2)$. Pela injetividade de $g\circ f$, $x_1 = x_2$. Logo $f$ é injetiva.` },
      { enunciado: String.raw`(c) Dê um exemplo em que $g\circ f$ é injetiva, mas $g$ não é injetiva.`, valor: 0.25,
        solucao: String.raw`Tome $f: [0, +\infty) \to \mathbb R$, $f(x) = x$ (inclusão) e $g: \mathbb R \to \mathbb R$, $g(x) = x^2$. Então $g$ não é injetiva ($g(-1) = g(1)$), mas $(g\circ f)(x) = x^2$ com $x\ge0$ é injetiva (se $x_1^2 = x_2^2$ com $x_1, x_2 \ge 0$, então $x_1 = x_2$).` },
    ],
    ['0,5 (a): argumento encadeado usando a injetividade de g e depois de f.',
      '0,5 (b): parte de f(x₁) = f(x₂) e aplica g (0,25 se partir na direção errada).',
      '0,25 (c): exemplo correto com verificação.'],
    String.raw`Para provar injetividade, parta de imagens iguais e conclua que os elementos são iguais.`),

  ab('fn-enq-022', 'funcoes-conceito', 'demonstracao', 3,
    String.raw`Considere $f: \mathbb R \setminus \{1\} \to \mathbb R \setminus\{1\}$ dada por $f(x) = \dfrac{x + 1}{x - 1}$.`,
    [
      { enunciado: String.raw`(a) Verifique que $f$ está bem definida (isto é, $f(x) \ne 1$) e que $f(f(x)) = x$ para todo $x \ne 1$.`, valor: 0.5,
        solucao: String.raw`Se $\frac{x+1}{x-1} = 1$, então $x + 1 = x - 1$, ou seja, $1 = -1$, absurdo; logo $f(x) \ne 1$. Agora, $f(f(x)) = \dfrac{\frac{x+1}{x-1} + 1}{\frac{x+1}{x-1} - 1} = \dfrac{\frac{2x}{x-1}}{\frac{2}{x-1}} = x$.` },
      { enunciado: String.raw`(b) Conclua que $f$ é bijetiva e determine $f^{-1}$.`, valor: 0.5,
        solucao: String.raw`De $f\circ f = \mathrm{id}$: **injetiva** — se $f(x_1) = f(x_2)$, aplicando $f$ obtemos $x_1 = f(f(x_1)) = f(f(x_2)) = x_2$; **sobrejetiva** — dado $y \ne 1$, $x = f(y)$ satisfaz $f(x) = f(f(y)) = y$. Logo $f$ é bijetiva e, como $f \circ f = \mathrm{id}$, $f^{-1} = f$.` },
      { enunciado: String.raw`(c) Calcule o valor obtido ao aplicar $f$ sucessivamente $2025$ vezes ao número $3$, isto é, $f(f(\cdots f(3)\cdots))$.`, valor: 0.25,
        solucao: String.raw`Como $f\circ f = \mathrm{id}$, aplicar $f$ um número par de vezes devolve o número; um número ímpar de vezes equivale a aplicar $f$ uma vez. Como $2025$ é ímpar, o resultado é $f(3) = \frac{4}{2} = 2$.` },
    ],
    ['0,5 (a): verifica f(x) ≠ 1 (0,15) e calcula f∘f corretamente (0,35).',
      '0,5 (b): justifica injetividade e sobrejetividade a partir de f∘f = id e conclui f⁻¹ = f.',
      '0,25 (c): usa a paridade e obtém 2.'],
    String.raw`Funções involutivas ($f\circ f = \mathrm{id}$) são suas próprias inversas; o gráfico é simétrico em relação à reta $y = x$.`),

  // ───────────────────────── 5. Função afim ─────────────────────────
  mc('fn-enq-023', 'afim', 'calculo', 1,
    String.raw`Uma função afim $f$ satisfaz $f(2) = 7$ e $f(5) = 16$. O valor de $f(10)$ é:`,
    ['31', '32', '30', '35', '28'], 0,
    String.raw`A taxa de variação é $a = \frac{16 - 7}{5 - 2} = 3$. Então $f(x) = 7 + 3(x - 2) = 3x + 1$, e $f(10) = 31$. Ou: de $5$ a $10$ há acréscimo $5$ em $x$, logo $f(10) = 16 + 3\cdot5 = 31$.`),

  mc('fn-enq-024', 'afim', 'calculo', 1,
    String.raw`Em uma cidade, a corrida de táxi custa uma bandeirada de 5 reais mais 2,50 reais por quilômetro rodado. Um passageiro pagou 40 reais. Quantos quilômetros foram percorridos?`,
    ['12', '14', '16', '18', '15'], 1,
    String.raw`O preço é $P(x) = 5 + 2{,}5x$. De $5 + 2{,}5x = 40$: $2{,}5x = 35$, logo $x = 14$ km.`),

  mc('fn-enq-025', 'afim', 'conceito', 3,
    String.raw`Seja $f: \mathbb R \to \mathbb R$ uma função crescente tal que $f(x + y) = f(x) + f(y)$ para todos $x, y$ reais, e $f(1) = 3$. Então $f(\sqrt 2)$ é igual a:`,
    [String.raw`$3$`, String.raw`$\sqrt 2$`, String.raw`$3\sqrt 2$`, String.raw`$9$`, String.raw`$6\sqrt2$`], 2,
    String.raw`Da equação aditiva prova-se que $f(r) = r f(1) = 3r$ para todo racional $r$ ($f(n) = nf(1)$ por indução, $f(-x) = -f(x)$ e $q\, f(p/q) = f(p)$). Como $f$ é monótona, isso se estende aos reais: se fosse $f(x) \ne 3x$ para algum $x$, haveria um racional $r$ entre $x$ e $f(x)/3$, e a comparação entre $f(r) = 3r$ e $f(x)$ contrariaria o crescimento. Logo $f(x) = 3x$ (teorema fundamental da proporcionalidade) e $f(\sqrt2) = 3\sqrt2$.`),

  ab('fn-enq-026', 'afim', 'demonstracao', 2,
    String.raw`Caracterização da função afim por acréscimos.`,
    [
      { enunciado: String.raw`(a) Seja $f(x) = ax + b$. Mostre que o acréscimo $f(x + h) - f(x)$ depende apenas de $h$, e não de $x$.`, valor: 0.25,
        solucao: String.raw`$f(x+h) - f(x) = a(x+h) + b - ax - b = ah$, que depende somente de $h$.` },
      { enunciado: String.raw`(b) Mostre que, se $(x_n)$ é uma progressão aritmética de razão $r$, então $(f(x_n))$ é uma progressão aritmética. Qual a sua razão?`, valor: 0.5,
        solucao: String.raw`$f(x_{n+1}) - f(x_n) = f(x_n + r) - f(x_n) = ar$ por (a), que é constante. Logo $(f(x_n))$ é PA de razão $ar$.` },
      { enunciado: String.raw`(c) Uma função afim $f$ é tal que $f(1), f(3), f(5)$ valem, nessa ordem, $4$, $10$ e $16$. Determine $f$ e calcule $f(101)$.`, valor: 0.5,
        solucao: String.raw`Os pontos $1, 3, 5$ formam PA de razão $r = 2$ e as imagens formam PA de razão $6 = ar$, logo $a = 3$. De $f(1) = 3 + b = 4$, $b = 1$: $f(x) = 3x + 1$. Então $f(101) = 304$.` },
    ],
    ['0,25 (a): cálculo correto.', '0,5 (b): identifica a razão ar com justificativa.', '0,5 (c): obtém a e b (0,25 cada, incluindo f(101) = 304).'],
    String.raw`O resultado recíproco (uma função monótona cujos acréscimos dependem só de $h$ é afim) é o teorema de caracterização da função afim.`),

  ab('fn-enq-027', 'afim', 'calculo', 2,
    String.raw`Determine todas as funções afins $f: \mathbb R \to \mathbb R$ tais que $f(f(x)) = 4x + 9$ para todo $x$ real.`,
    [
      { enunciado: String.raw`(a) Escrevendo $f(x) = ax + b$, obtenha um sistema de equações para $a$ e $b$.`, valor: 0.5,
        solucao: String.raw`$f(f(x)) = a(ax + b) + b = a^2x + ab + b$. Para que seja igual a $4x + 9$ para todo $x$, os coeficientes devem coincidir (duas funções afins iguais em todos os reais têm os mesmos coeficientes: compare os valores em $x = 0$ e $x = 1$): $a^2 = 4$ e $ab + b = 9$.` },
      { enunciado: String.raw`(b) Resolva o sistema e verifique as soluções.`, valor: 0.5,
        solucao: String.raw`Se $a = 2$: $3b = 9$, $b = 3$, $f(x) = 2x + 3$. Verificação: $f(f(x)) = 2(2x+3)+3 = 4x + 9$. Se $a = -2$: $-b = 9$, $b = -9$, $f(x) = -2x - 9$. Verificação: $f(f(x)) = -2(-2x-9) - 9 = 4x + 9$.` },
      { enunciado: String.raw`(c) Qual das soluções é crescente? Justifique.`, valor: 0.25,
        solucao: String.raw`Uma função afim é crescente se, e só se, $a > 0$. Logo $f(x) = 2x + 3$ é a crescente; $f(x) = -2x - 9$ é decrescente.` },
    ],
    ['0,5 (a): composição e igualdade de coeficientes justificada.', '0,5 (b): as duas soluções (0,25 cada) com verificação.', '0,25 (c): critério a > 0.'],
    String.raw`Equação funcional resolvida por identificação de coeficientes; cuidado para não esquecer a raiz negativa $a = -2$.`),

  // ───────────────────────── 6. Função quadrática ─────────────────────────
  mc('fn-enq-028', 'quadratica', 'calculo', 1,
    String.raw`A imagem da função $f(x) = -2x^2 + 8x - 3$ é:`,
    [String.raw`$(-\infty, 5]$`, String.raw`$[5, +\infty)$`, String.raw`$(-\infty, 2]$`, String.raw`$(-\infty, -3]$`, String.raw`$(-\infty, 13]$`], 0,
    String.raw`Como $a = -2 < 0$, a parábola tem concavidade para baixo e valor máximo no vértice: $x_v = -\frac{b}{2a} = -\frac{8}{-4} = 2$, $f(2) = -8 + 16 - 3 = 5$. Forma canônica: $f(x) = -2(x-2)^2 + 5$. Logo a imagem é $(-\infty, 5]$.`),

  mc('fn-enq-029', 'quadratica', 'calculo', 2,
    String.raw`Com 100 metros de tela, deseja-se cercar um terreno retangular aproveitando um muro reto já existente como um dos lados (que não recebe tela). A maior área possível, em m², é:`,
    ['625', '1000', '1250', '1500', '2500'], 2,
    String.raw`Sejam $x$ os dois lados perpendiculares ao muro e $y$ o lado paralelo: $2x + y = 100$. A área é $A(x) = x(100 - 2x) = -2x^2 + 100x$, com $0 < x < 50$. O máximo ocorre em $x_v = \frac{100}{4} = 25$, dando $y = 50$ e $A = 1250$ m².`),

  mc('fn-enq-030', 'quadratica', 'calculo', 2,
    String.raw`Os valores reais de $m$ para os quais a equação $x^2 - 2mx + m + 6 = 0$ possui duas raízes reais distintas são:`,
    [String.raw`$-2 < m < 3$`, String.raw`$m < -3$ ou $m > 2$`, String.raw`$m < -2$ ou $m > 3$`, String.raw`$m > 3$`, String.raw`$m \ne -2$ e $m\ne 3$`], 2,
    String.raw`Precisamos de $\Delta > 0$: $\Delta = 4m^2 - 4(m+6) = 4(m^2 - m - 6) = 4(m - 3)(m + 2)$. O produto $(m-3)(m+2)$ é positivo fora do intervalo entre as raízes: $m < -2$ ou $m > 3$.`),

  ab('fn-enq-031', 'quadratica', 'demonstracao', 2,
    String.raw`Seja $f(x) = ax^2 + bx + c$, com $a \ne 0$, e $\Delta = b^2 - 4ac$.`,
    [
      { enunciado: String.raw`(a) Mostre que $f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}$ (forma canônica).`, valor: 0.5,
        solucao: String.raw`$f(x) = a\left(x^2 + \frac{b}{a}x\right) + c = a\left(x^2 + \frac ba x + \frac{b^2}{4a^2}\right) - \frac{b^2}{4a} + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}$ (completamos o quadrado somando e subtraindo $\frac{b^2}{4a^2}$ dentro do parêntese).` },
      { enunciado: String.raw`(b) Deduza que, se $\Delta \ge 0$, as raízes são $x = \frac{-b \pm \sqrt\Delta}{2a}$, e que não há raízes reais se $\Delta < 0$.`, valor: 0.5,
        solucao: String.raw`$f(x) = 0 \iff \left(x + \frac b{2a}\right)^2 = \frac{\Delta}{4a^2}$. Se $\Delta < 0$, o lado direito é negativo e o esquerdo é $\ge 0$: sem raízes reais. Se $\Delta \ge 0$, $x + \frac b{2a} = \pm\frac{\sqrt\Delta}{2|a|} = \pm\frac{\sqrt\Delta}{2a}$ (o $\pm$ absorve o sinal de $a$), logo $x = \frac{-b\pm\sqrt\Delta}{2a}$.` },
      { enunciado: String.raw`(c) Mostre que, se $a > 0$, o valor mínimo de $f$ é $-\frac{\Delta}{4a}$, atingido em $x = -\frac{b}{2a}$.`, valor: 0.25,
        solucao: String.raw`Na forma canônica, $a\left(x + \frac b{2a}\right)^2 \ge 0$ para $a > 0$, com igualdade só em $x = -\frac b{2a}$. Logo $f(x) \ge -\frac{\Delta}{4a}$, com igualdade exatamente nesse ponto.` },
    ],
    ['0,5 (a): completamento de quadrado correto.', '0,5 (b): discussão do sinal de Δ (0,25) e fórmula (0,25).', '0,25 (c): argumento com o quadrado não negativo.'],
    String.raw`A forma canônica concentra tudo: vértice, raízes, imagem e eixo de simetria.`),

  ab('fn-enq-032', 'quadratica', 'demonstracao', 3,
    String.raw`Caracterização da função quadrática por diferenças.`,
    [
      { enunciado: String.raw`(a) Seja $f(x) = ax^2 + bx + c$ e $(x_n)$ uma PA de razão $r$. Mostre que as diferenças $d_n = f(x_{n+1}) - f(x_n)$ formam uma PA de razão $2ar^2$.`, valor: 0.5,
        solucao: String.raw`$d_n = a(x_n + r)^2 + b(x_n + r) + c - ax_n^2 - bx_n - c = 2arx_n + ar^2 + br$. Então $d_{n+1} - d_n = 2ar(x_{n+1} - x_n) = 2ar\cdot r = 2ar^2$, constante.` },
      { enunciado: String.raw`(b) Uma função quadrática satisfaz $f(0) = 3$, $f(1) = 6$ e $f(2) = 13$. Determine $f$ e calcule $f(10)$.`, valor: 0.5,
        solucao: String.raw`$c = f(0) = 3$; $a + b + 3 = 6$ e $4a + 2b + 3 = 13$, isto é, $a + b = 3$ e $2a + b = 5$. Logo $a = 2$, $b = 1$: $f(x) = 2x^2 + x + 3$, e $f(10) = 200 + 10 + 3 = 213$.` },
      { enunciado: String.raw`(c) Confira o item (a) com a função de (b) para $x_n = n$ e calcule $f(3)$ usando apenas diferenças.`, valor: 0.25,
        solucao: String.raw`As diferenças são $6 - 3 = 3$ e $13 - 6 = 7$; a segunda diferença é $4 = 2\cdot 2 \cdot 1^2 = 2ar^2$. A próxima diferença é $7 + 4 = 11$, logo $f(3) = 13 + 11 = 24$ (de fato $18 + 3 + 3 = 24$).` },
    ],
    ['0,5 (a): cálculo de d_n e da diferença constante.', '0,5 (b): sistema resolvido (0,35) e f(10) = 213 (0,15).', '0,25 (c): uso correto das diferenças.'],
    String.raw`Reciprocamente, uma função contínua que transforma PAs não constantes em sequências com segundas diferenças constantes e não nulas é quadrática.`),

  // ───────────────────────── 7. Funções polinomiais ─────────────────────────
  mc('fn-enq-033', 'polinomiais', 'calculo', 2,
    String.raw`O resto da divisão de $P(x) = x^{100} + 2x + 1$ por $x^2 - 1$ é:`,
    [String.raw`$4$`, String.raw`$2x + 2$`, String.raw`$0$`, String.raw`$2x$`, String.raw`$x + 3$`], 1,
    String.raw`O resto tem grau $\le 1$: $P(x) = (x^2 - 1)Q(x) + ax + b$. Substituindo $x = 1$: $P(1) = 1 + 2 + 1 = 4 = a + b$. Substituindo $x = -1$: $P(-1) = 1 - 2 + 1 = 0 = -a + b$. Logo $a = b = 2$ e o resto é $2x + 2$.`),

  mc('fn-enq-034', 'polinomiais', 'calculo', 2,
    String.raw`A soma dos quadrados das raízes (complexas) da equação $2x^3 - 5x^2 + 4x - 7 = 0$ é:`,
    [String.raw`$\dfrac{25}{4}$`, String.raw`$\dfrac{9}{4}$`, String.raw`$\dfrac{17}{4}$`, String.raw`$\dfrac{1}{4}$`, String.raw`$-\dfrac{3}{4}$`], 1,
    String.raw`Pelas relações de Girard, $\sigma_1 = r_1 + r_2 + r_3 = \frac{5}{2}$ e $\sigma_2 = r_1r_2 + r_1r_3 + r_2r_3 = \frac{4}{2} = 2$. Então $r_1^2 + r_2^2 + r_3^2 = \sigma_1^2 - 2\sigma_2 = \frac{25}{4} - 4 = \frac{9}{4}$.`),

  mc('fn-enq-035', 'polinomiais', 'calculo', 1,
    String.raw`Um polinômio $P$ de grau 3 tem raízes $1$, $2$ e $-1$, e $P(0) = 4$. O valor de $P(3)$ é:`,
    ['8', '12', '16', '24', '$-16$'], 2,
    String.raw`$P(x) = a(x-1)(x-2)(x+1)$. De $P(0) = a(-1)(-2)(1) = 2a = 4$, $a = 2$. Então $P(3) = 2\cdot 2 \cdot 1 \cdot 4 = 16$.`),

  ab('fn-enq-036', 'polinomiais', 'demonstracao', 3,
    String.raw`Raízes racionais de polinômios com coeficientes inteiros.`,
    [
      { enunciado: String.raw`(a) Seja $P(x) = a_nx^n + \cdots + a_1x + a_0$ com coeficientes inteiros, $a_n a_0 \ne 0$. Prove que, se $\frac pq$ (fração irredutível) é raiz de $P$, então $p \mid a_0$ e $q \mid a_n$.`, valor: 0.5,
        solucao: String.raw`De $P(p/q) = 0$, multiplicando por $q^n$: $a_np^n + a_{n-1}p^{n-1}q + \cdots + a_1pq^{n-1} + a_0q^n = 0$. Isolando, $a_0q^n = -p(a_np^{n-1} + \cdots + a_1q^{n-1})$, logo $p \mid a_0q^n$; como $\mathrm{mdc}(p, q) = 1$, $p \mid a_0$. Analogamente, $a_np^n = -q(a_{n-1}p^{n-1} + \cdots + a_0q^{n-1})$, logo $q \mid a_np^n$ e, como $\mathrm{mdc}(p,q) = 1$, $q \mid a_n$.` },
      { enunciado: String.raw`(b) Encontre todas as raízes de $2x^3 - 3x^2 - 11x + 6$.`, valor: 0.5,
        solucao: String.raw`Candidatos: $\pm1, \pm2, \pm3, \pm6, \pm\frac12, \pm\frac32$. Testando $x = 3$: $54 - 27 - 33 + 6 = 0$. Por Briot–Ruffini: $2x^3 - 3x^2 - 11x + 6 = (x - 3)(2x^2 + 3x - 2) = (x-3)(2x - 1)(x + 2)$. Raízes: $3$, $\frac12$ e $-2$.` },
      { enunciado: String.raw`(c) Use (a) para provar que $\sqrt[3]{2}$ é irracional.`, valor: 0.25,
        solucao: String.raw`$\sqrt[3]2$ é raiz de $x^3 - 2$. Pelo item (a), uma raiz racional $p/q$ teria $q \mid 1$ e $p \mid 2$, ou seja, seria $\pm1$ ou $\pm2$. Mas $1^3 - 2$, $(-1)^3 - 2$, $2^3 - 2$ e $(-2)^3 - 2$ são todos não nulos. Logo $x^3 - 2$ não tem raiz racional e $\sqrt[3]2$ é irracional.` },
    ],
    ['0,5 (a): duas divisibilidades, com uso de mdc(p,q) = 1 (0,25 cada).', '0,5 (b): encontra uma raiz (0,2), fatora (0,2), lista as três (0,1).', '0,25 (c): aplicação correta testando os candidatos.'],
    String.raw`O teorema das raízes racionais reduz a busca de raízes racionais a uma lista finita de candidatos.`),

  ab('fn-enq-037', 'polinomiais', 'demonstracao', 2,
    String.raw`Teorema do Resto.`,
    [
      { enunciado: String.raw`(a) Prove que o resto da divisão de um polinômio $P(x)$ por $x - a$ é $P(a)$.`, valor: 0.5,
        solucao: String.raw`Pelo algoritmo da divisão, $P(x) = (x - a)Q(x) + R(x)$ com $R = 0$ ou $\operatorname{gr} R < 1$, isto é, $R$ é uma constante $r$. Substituindo $x = a$: $P(a) = 0\cdot Q(a) + r = r$.` },
      { enunciado: String.raw`(b) Um polinômio $P$ deixa resto $3$ na divisão por $x - 1$ e resto $7$ na divisão por $x - 3$. Determine o resto da divisão de $P$ por $(x - 1)(x - 3)$.`, valor: 0.75,
        solucao: String.raw`O resto tem grau $\le 1$: $P(x) = (x-1)(x-3)Q(x) + ax + b$. Pelo item (a), $P(1) = 3$ e $P(3) = 7$. Substituindo: $a + b = 3$ e $3a + b = 7$, logo $a = 2$ e $b = 1$. O resto é $2x + 1$.` },
    ],
    ['0,5 (a): usa o algoritmo da divisão e o grau do resto.', '0,25 (b): escreve o resto como ax + b justificando o grau.', '0,5 (b): sistema e resposta 2x + 1.'],
    String.raw`Técnica geral: o resto na divisão por um produto de fatores lineares distintos é determinado pelos valores de $P$ nas raízes.`),

  // ───────────────────────── 8. Função exponencial ─────────────────────────
  mc('fn-enq-038', 'exponencial', 'calculo', 2,
    String.raw`A soma das soluções reais da equação $4^x - 3\cdot 2^{x+1} + 8 = 0$ é:`,
    ['2', '3', '6', '8', '1'], 1,
    String.raw`Com $y = 2^x > 0$: $4^x = y^2$ e $3\cdot 2^{x+1} = 6y$. A equação vira $y^2 - 6y + 8 = 0$, com raízes $y = 2$ e $y = 4$ (ambas positivas). Logo $2^x = 2 \Rightarrow x = 1$ e $2^x = 4 \Rightarrow x = 2$. Soma: $3$.`),

  mc('fn-enq-039', 'exponencial', 'calculo', 1,
    String.raw`Um medicamento tem meia-vida de 6 horas no organismo. Se um paciente recebe uma dose de 800 mg, quantos miligramas restarão após 24 horas (sem novas doses)?`,
    ['25', '50', '100', '200', '400'], 1,
    String.raw`A quantidade é $Q(t) = 800\cdot\left(\frac12\right)^{t/6}$. Em $24$ h há $4$ meias-vidas: $Q(24) = 800/2^4 = 50$ mg.`),

  mc('fn-enq-040', 'exponencial', 'calculo', 2,
    String.raw`O conjunto solução da inequação $\left(\dfrac13\right)^{x^2 - 4} > \dfrac{1}{27}$ é:`,
    [String.raw`$(-\sqrt7, \sqrt7)$`, String.raw`$(-\infty, -\sqrt7)\cup(\sqrt7, +\infty)$`, String.raw`$(-1, 1)$`, String.raw`$(\sqrt 7, +\infty)$`, String.raw`$(-7, 7)$`], 0,
    String.raw`$\frac1{27} = \left(\frac13\right)^3$. Como a base $\frac13$ está entre $0$ e $1$, a função $t\mapsto (1/3)^t$ é **decrescente** e a desigualdade se inverte: $x^2 - 4 < 3 \iff x^2 < 7 \iff -\sqrt7 < x < \sqrt7$.`),

  ab('fn-enq-041', 'exponencial', 'demonstracao', 3,
    String.raw`Seja $f: \mathbb R \to (0, +\infty)$ uma função tal que $f(x + y) = f(x)f(y)$ para todos $x, y$ reais, e seja $a = f(1)$.`,
    [
      { enunciado: String.raw`(a) Prove que $f(0) = 1$ e que $f(-x) = \frac{1}{f(x)}$.`, valor: 0.25,
        solucao: String.raw`$f(0) = f(0 + 0) = f(0)^2$; como $f(0) > 0$, dividindo obtemos $f(0) = 1$. Além disso, $1 = f(0) = f(x + (-x)) = f(x)f(-x)$, logo $f(-x) = 1/f(x)$.` },
      { enunciado: String.raw`(b) Prove, por indução, que $f(n) = a^n$ para todo natural $n$, e conclua que $f(n) = a^n$ para todo $n$ inteiro.`, valor: 0.5,
        solucao: String.raw`Base: $f(1) = a$ (e $f(0) = 1 = a^0$). Passo: se $f(n) = a^n$, então $f(n+1) = f(n)f(1) = a^n\cdot a = a^{n+1}$. Para $n$ negativo, $f(n) = 1/f(-n) = 1/a^{-n} = a^n$, por (a).` },
      { enunciado: String.raw`(c) Prove que $f\left(\frac pq\right) = a^{p/q}$ para $p$ inteiro e $q$ natural não nulo.`, valor: 0.5,
        solucao: String.raw`Por indução, como em (b), $f(nx) = f(x)^n$ para todo $x$ real e $n$ natural. Com $x = p/q$ e $n = q$: $f(p/q)^q = f(p) = a^p$. Como $f(p/q) > 0$ e a única raiz $q$-ésima positiva de $a^p$ é $a^{p/q}$, segue $f(p/q) = a^{p/q}$. (Se, além disso, $f$ for monótona, prova-se que $f(x) = a^x$ para todo real $x$: é a caracterização da função exponencial.)` },
    ],
    ['0,25 (a): ambas as identidades.', '0,5 (b): indução (0,35) e extensão aos negativos (0,15).', '0,5 (c): f(nx) = f(x)ⁿ (0,25) e uso da positividade para extrair a raiz (0,25).'],
    String.raw`Caracterização da exponencial: monotonia e $f(x+y) = f(x)f(y)$ implicam $f(x) = a^x$.`),

  ab('fn-enq-042', 'exponencial', 'calculo', 2,
    String.raw`Uma cultura de bactérias tem população $P(t) = P_0\cdot 2^{t/3}$, com $t$ em horas. Use, se necessário, $\log_{10} 2 \approx 0{,}30$.`,
    [
      { enunciado: String.raw`(a) Por qual fator a população fica multiplicada em 12 horas?`, valor: 0.25,
        solucao: String.raw`$\frac{P(12)}{P_0} = 2^{12/3} = 2^4 = 16$.` },
      { enunciado: String.raw`(b) Mostre que $\frac{P(t+h)}{P(t)}$ depende apenas de $h$ e interprete esse fato.`, valor: 0.5,
        solucao: String.raw`$\frac{P(t+h)}{P(t)} = \frac{P_0 2^{(t+h)/3}}{P_0 2^{t/3}} = 2^{h/3}$, que não depende de $t$. Interpretação: em intervalos de tempo de mesma duração, a população é sempre multiplicada pelo mesmo fator — por exemplo, dobra a cada 3 horas, qualquer que seja o instante inicial. Essa é a propriedade que caracteriza o crescimento exponencial.` },
      { enunciado: String.raw`(c) Em quanto tempo, aproximadamente, a população fica 1000 vezes maior?`, valor: 0.5,
        solucao: String.raw`$2^{t/3} = 1000 = 10^3 \iff \frac t3 \log 2 = 3 \iff t = \frac{9}{\log 2} \approx \frac{9}{0{,}30} = 30$ horas. (Com mais casas, $t \approx 29{,}9$ h; também se pode notar que $2^{10} = 1024 \approx 1000$, logo $t/3 \approx 10$.)` },
    ],
    ['0,25 (a): fator 16.', '0,5 (b): razão 2^(h/3) (0,25) e interpretação (0,25).', '0,5 (c): equação com logaritmo (0,25) e t ≈ 30 h (0,25).'],
    String.raw`Modelagem com exponenciais: razão constante em intervalos de tempo iguais.`),

  // ───────────────────────── 9. Logaritmos ─────────────────────────
  mc('fn-enq-043', 'logaritmos', 'calculo', 1,
    String.raw`O valor de $\log_2 3 \cdot \log_3 5 \cdot \log_5 32$ é:`,
    ['5', '1', '2', '32', '10'], 0,
    String.raw`Pela mudança de base, $\log_2 3 = \frac{\ln 3}{\ln 2}$, $\log_3 5 = \frac{\ln5}{\ln3}$, $\log_5 32 = \frac{\ln 32}{\ln 5}$. O produto se simplifica em cadeia: $\frac{\ln 32}{\ln 2} = \log_2 32 = 5$.`),

  mc('fn-enq-044', 'logaritmos', 'calculo', 2,
    String.raw`O conjunto solução da equação $\log_2(x - 1) + \log_2(x + 1) = 3$ é:`,
    [String.raw`$\{-3, 3\}$`, String.raw`$\{\sqrt 7\}$`, String.raw`$\{3\}$`, String.raw`$\{2\}$`, String.raw`$\{9\}$`], 2,
    String.raw`Condição de existência: $x - 1 > 0$ e $x + 1 > 0$, isto é, $x > 1$. Então $\log_2[(x-1)(x+1)] = 3 \Rightarrow x^2 - 1 = 8 \Rightarrow x = \pm 3$. Só $x = 3$ satisfaz $x > 1$. Conferindo: $\log_2 2 + \log_2 4 = 1 + 2 = 3$.`),

  mc('fn-enq-045', 'logaritmos', 'calculo', 2,
    String.raw`Sabendo que $\log 2 = a$ e $\log 3 = b$ (logaritmos decimais), o valor de $\log 1{,}2$ é:`,
    [String.raw`$2a + b$`, String.raw`$a + b - 1$`, String.raw`$2a + b + 1$`, String.raw`$2a + b - 1$`, String.raw`$\dfrac{2a+b}{10}$`], 3,
    String.raw`$1{,}2 = \frac{12}{10} = \frac{2^2\cdot 3}{10}$. Logo $\log 1{,}2 = 2\log 2 + \log 3 - \log 10 = 2a + b - 1$. (Numericamente, $0{,}602 + 0{,}477 - 1 \approx 0{,}079$.)`),

  mc('fn-enq-046', 'logaritmos', 'calculo', 2,
    String.raw`Usando $\log_{10} 2 \approx 0{,}301$, quantos algarismos tem o número $2^{100}$, escrito na base 10?`,
    ['29', '30', '31', '32', '100'], 2,
    String.raw`Um inteiro positivo $N$ tem $k$ algarismos quando $10^{k-1} \le N < 10^k$, isto é, $k = \lfloor \log N \rfloor + 1$. Temos $\log 2^{100} = 100\log 2 \approx 30{,}1$, logo $10^{30} < 2^{100} < 10^{31}$ e $2^{100}$ tem $31$ algarismos.`),

  ab('fn-enq-047', 'logaritmos', 'demonstracao', 2,
    String.raw`Sejam $a, b > 0$ com $a \ne 1$ e $b \ne 1$. Lembre que $\log_a x = y \iff a^y = x$ (para $x > 0$).`,
    [
      { enunciado: String.raw`(a) Prove que $\log_a(xy) = \log_a x + \log_a y$ para $x, y > 0$.`, valor: 0.5,
        solucao: String.raw`Sejam $u = \log_a x$ e $v = \log_a y$, ou seja, $a^u = x$ e $a^v = y$. Então $xy = a^u a^v = a^{u+v}$ e, pela definição, $\log_a(xy) = u + v = \log_a x + \log_a y$.` },
      { enunciado: String.raw`(b) Prove a fórmula de mudança de base: $\log_a x = \dfrac{\log_b x}{\log_b a}$.`, valor: 0.5,
        solucao: String.raw`Seja $y = \log_a x$, isto é, $a^y = x$. Como $a = b^{\log_b a}$, temos $x = a^y = b^{y\log_b a}$, logo $\log_b x = y\log_b a$. Como $a \ne 1$, $\log_b a \ne 0$, e então $y = \frac{\log_b x}{\log_b a}$.` },
      { enunciado: String.raw`(c) Calcule $\log_8 32$.`, valor: 0.25,
        solucao: String.raw`$\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}$. Conferindo: $8^{5/3} = (2^3)^{5/3} = 2^5 = 32$.` },
    ],
    ['0,5 (a): usa a definição e a propriedade das potências.', '0,5 (b): justifica log_b(a^y) = y·log_b a e que log_b a ≠ 0.', '0,25 (c): 5/3.'],
    String.raw`Todas as propriedades dos logaritmos decorrem das propriedades das potências, via a definição.`),

  ab('fn-enq-048', 'logaritmos', 'calculo', 3,
    String.raw`Considere a inequação $\log_{1/2}(x^2 - 3x) \ge -2$.`,
    [
      { enunciado: String.raw`(a) Determine a condição de existência.`, valor: 0.25,
        solucao: String.raw`É preciso $x^2 - 3x > 0$, isto é, $x(x - 3) > 0$: $x < 0$ ou $x > 3$.` },
      { enunciado: String.raw`(b) Explique por que, ao eliminar o logaritmo, o sentido da desigualdade se inverte.`, valor: 0.25,
        solucao: String.raw`A função $t \mapsto \log_{1/2} t$ é decrescente (base entre $0$ e $1$): se $\log_{1/2} u \ge \log_{1/2} v$, então $u \le v$. Como $-2 = \log_{1/2} 4$, a inequação equivale a $x^2 - 3x \le 4$ (dentro da condição de existência).` },
      { enunciado: String.raw`(c) Resolva a inequação.`, valor: 0.75,
        solucao: String.raw`$x^2 - 3x - 4 \le 0 \iff (x - 4)(x + 1) \le 0 \iff -1 \le x \le 4$. Intersectando com $x < 0$ ou $x > 3$: $S = [-1, 0) \cup (3, 4]$. Testes: $x = 4$ dá $\log_{1/2} 4 = -2$ (vale); $x = -1$ dá $\log_{1/2}4 = -2$ (vale); $x = 5$ dá $\log_{1/2}10 < -2$ (não vale).` },
    ],
    ['0,25 (a): domínio correto.', '0,25 (b): decrescimento da função logarítmica de base < 1.', '0,75 (c): inequação quadrática (0,35) e interseção com o domínio (0,4).'],
    String.raw`Erros comuns: esquecer o domínio e não inverter a desigualdade para base menor que 1.`),

  // ───────────────────────── 10. Trigonométricas ─────────────────────────
  mc('fn-enq-049', 'trigonometricas', 'calculo', 2,
    String.raw`Quantas soluções a equação $2\,\mathrm{sen}^2 x - \mathrm{sen}\, x = 0$ possui no intervalo $[0, 2\pi]$?`,
    ['2', '3', '4', '5', '6'], 3,
    String.raw`Fatorando: $\mathrm{sen}\,x\,(2\,\mathrm{sen}\,x - 1) = 0$. Se $\mathrm{sen}\,x = 0$: $x \in \{0, \pi, 2\pi\}$ (3 soluções no intervalo fechado). Se $\mathrm{sen}\,x = \frac12$: $x \in \{\frac\pi6, \frac{5\pi}6\}$. Total: $5$.`),

  mc('fn-enq-050', 'trigonometricas', 'conceito', 2,
    String.raw`O período e a imagem da função $f(x) = 3\,\mathrm{sen}\left(2x - \frac{\pi}{3}\right) + 1$ são, respectivamente:`,
    [String.raw`$2\pi$ e $[-3, 3]$`, String.raw`$\pi$ e $[-2, 4]$`, String.raw`$\pi$ e $[-3, 3]$`, String.raw`$\frac\pi2$ e $[-2, 4]$`, String.raw`$4\pi$ e $[-2, 4]$`], 1,
    String.raw`Para $f(x) = A\,\mathrm{sen}(bx + c) + d$, o período é $\frac{2\pi}{|b|} = \frac{2\pi}2 = \pi$ (a fase $c$ não altera o período). Como $\mathrm{sen}$ varia em $[-1, 1]$, $3\,\mathrm{sen}(\cdot)$ varia em $[-3, 3]$ e, somando $1$, a imagem é $[-2, 4]$.`),

  mc('fn-enq-051', 'trigonometricas', 'calculo', 1,
    String.raw`O valor de $\cos 75^\circ$ é:`,
    [String.raw`$\dfrac{\sqrt6 + \sqrt2}{4}$`, String.raw`$\dfrac{\sqrt3 - 1}{2}$`, String.raw`$\dfrac{\sqrt6 - \sqrt2}{4}$`, String.raw`$\dfrac{\sqrt2}{4}$`, String.raw`$\dfrac{\sqrt6 - \sqrt2}{2}$`], 2,
    String.raw`$\cos 75^\circ = \cos(45^\circ + 30^\circ) = \cos45^\circ\cos30^\circ - \mathrm{sen}\,45^\circ\,\mathrm{sen}\,30^\circ = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} - \frac{\sqrt2}2\cdot\frac12 = \frac{\sqrt6 - \sqrt2}{4} \approx 0{,}2588$.`),

  mc('fn-enq-052', 'trigonometricas', 'calculo', 2,
    String.raw`Se $\mathrm{sen}\,x = \frac35$ e $\frac\pi2 < x < \pi$, então $\mathrm{sen}(2x)$ vale:`,
    [String.raw`$\dfrac{24}{25}$`, String.raw`$-\dfrac{24}{25}$`, String.raw`$-\dfrac{12}{25}$`, String.raw`$\dfrac{7}{25}$`, String.raw`$-\dfrac{7}{25}$`], 1,
    String.raw`No 2º quadrante o cosseno é negativo: $\cos x = -\sqrt{1 - \frac9{25}} = -\frac45$. Então $\mathrm{sen}(2x) = 2\,\mathrm{sen}\,x\cos x = 2\cdot\frac35\cdot\left(-\frac45\right) = -\frac{24}{25}$.`),

  ab('fn-enq-053', 'trigonometricas', 'demonstracao', 2,
    String.raw`Identidades trigonométricas.`,
    [
      { enunciado: String.raw`(a) Usando o círculo trigonométrico, justifique que $\mathrm{sen}^2 x + \cos^2 x = 1$ para todo $x$ real.`, valor: 0.25,
        solucao: String.raw`O ponto do círculo unitário correspondente ao arco $x$ é $P = (\cos x, \mathrm{sen}\,x)$. Como $P$ está no círculo de centro na origem e raio $1$, sua distância à origem é $1$: $\cos^2 x + \mathrm{sen}^2 x = 1$.` },
      { enunciado: String.raw`(b) Prove que $1 + \mathrm{tg}^2 x = \sec^2 x$ sempre que $\cos x \ne 0$.`, valor: 0.25,
        solucao: String.raw`Dividindo $\mathrm{sen}^2 x + \cos^2 x = 1$ por $\cos^2 x \ne 0$: $\mathrm{tg}^2 x + 1 = \frac{1}{\cos^2 x} = \sec^2 x$.` },
      { enunciado: String.raw`(c) Prove que $\dfrac{1 - \cos 2x}{\mathrm{sen}\,2x} = \mathrm{tg}\,x$, para todo $x$ com $\mathrm{sen}\,2x \ne 0$.`, valor: 0.75,
        solucao: String.raw`Usando $\cos 2x = 1 - 2\,\mathrm{sen}^2 x$ e $\mathrm{sen}\,2x = 2\,\mathrm{sen}\,x\cos x$: $\frac{1 - \cos2x}{\mathrm{sen}\,2x} = \frac{2\,\mathrm{sen}^2x}{2\,\mathrm{sen}\,x\cos x} = \frac{\mathrm{sen}\,x}{\cos x} = \mathrm{tg}\,x$. A simplificação é legítima porque $\mathrm{sen}\,2x \ne 0$ garante $\mathrm{sen}\,x \ne 0$ e $\cos x \ne 0$.` },
    ],
    ['0,25 (a): uso das coordenadas do ponto no círculo unitário.', '0,25 (b): divisão por cos² x ≠ 0.', '0,75 (c): fórmulas de arco duplo (0,4), simplificação (0,2) e justificativa das condições (0,15).'],
    String.raw`Identidades: parta do lado mais complicado e use as fórmulas de arco duplo.`),

  ab('fn-enq-054', 'trigonometricas', 'calculo', 2,
    String.raw`Considere a equação $\cos 2x + 3\cos x + 2 = 0$.`,
    [
      { enunciado: String.raw`(a) Transforme-a em uma equação do 2º grau em $\cos x$.`, valor: 0.5,
        solucao: String.raw`Com $\cos 2x = 2\cos^2 x - 1$: $2\cos^2 x - 1 + 3\cos x + 2 = 0$, isto é, $2\cos^2x + 3\cos x + 1 = 0$. Com $c = \cos x$: $2c^2 + 3c + 1 = 0$, cujas raízes são $c = -\frac12$ e $c = -1$.` },
      { enunciado: String.raw`(b) Determine as soluções em $[0, 2\pi)$.`, valor: 0.5,
        solucao: String.raw`$\cos x = -1 \Rightarrow x = \pi$. $\cos x = -\frac12 \Rightarrow x = \frac{2\pi}3$ ou $x = \frac{4\pi}3$. Soluções: $\left\{\frac{2\pi}3, \pi, \frac{4\pi}3\right\}$.` },
      { enunciado: String.raw`(c) Escreva a solução geral em $\mathbb R$.`, valor: 0.25,
        solucao: String.raw`$x = \pi + 2k\pi$ ou $x = \pm\frac{2\pi}{3} + 2k\pi$, com $k \in \mathbb Z$.` },
    ],
    ['0,5 (a): substituição correta e raízes em cos x.', '0,5 (b): as três soluções (perde 0,15 por solução faltante).', '0,25 (c): solução geral com periodicidade 2π.'],
    String.raw`Estratégia: reduzir a uma única função trigonométrica do mesmo arco e resolver a equação algébrica resultante.`),

  // ───────────────────────── 11. Gráficos e transformações ─────────────────────────
  mc('fn-enq-055', 'graficos-transformacoes', 'conceito', 1,
    String.raw`O gráfico de $g(x) = f(x - 2) + 3$ é obtido a partir do gráfico de $f$ por meio de uma translação de:`,
    [
      '2 unidades para a esquerda e 3 para cima.',
      '2 unidades para a direita e 3 para cima.',
      '2 unidades para a direita e 3 para baixo.',
      '3 unidades para a direita e 2 para cima.',
      '2 unidades para a esquerda e 3 para baixo.',
    ], 1,
    String.raw`Se $(a, f(a))$ está no gráfico de $f$, então $g(a + 2) = f(a) + 3$, ou seja, o ponto $(a + 2, f(a) + 3)$ está no gráfico de $g$: deslocamento de $2$ para a direita e $3$ para cima. O "$x - 2$" desloca para a **direita**, o que costuma confundir.`),

  mc('fn-enq-056', 'graficos-transformacoes', 'calculo', 2,
    String.raw`O número de soluções reais da equação $\big|\,|x| - 2\,\big| = 1$ é:`,
    ['0', '2', '3', '4', '6'], 3,
    String.raw`$\big||x| - 2\big| = 1 \iff |x| - 2 = 1$ ou $|x| - 2 = -1 \iff |x| = 3$ ou $|x| = 1$. Logo $x \in \{-3, -1, 1, 3\}$: $4$ soluções. Graficamente, o gráfico em forma de "W" de $y = ||x| - 2|$ corta a reta $y = 1$ em quatro pontos.`),

  mc('fn-enq-057', 'graficos-transformacoes', 'calculo', 2,
    String.raw`Uma função $f: \mathbb R \to \mathbb R$ é periódica de período $4$ e satisfaz $f(x) = x^2 - 2x$ para $0 \le x < 4$. O valor de $f(19)$ é:`,
    ['$-1$', '$0$', '$3$', '$8$', '$323$'], 2,
    String.raw`Como $f(x + 4) = f(x)$, temos $f(19) = f(19 - 4\cdot4) = f(3) = 9 - 6 = 3$. (A alternativa $323 = 19^2 - 2\cdot 19$ ignora que a fórmula só vale em $[0,4)$.)`),

  mc('fn-enq-058', 'graficos-transformacoes', 'calculo', 2,
    String.raw`Seja $f(x) = \begin{cases} 2x + 1, & x < 1 \\ 4 - x, & x \ge 1 \end{cases}$. A soma das soluções da equação $f(x) = 2$ é:`,
    [String.raw`$\dfrac12$`, String.raw`$2$`, String.raw`$\dfrac52$`, String.raw`$\dfrac32$`, String.raw`$3$`], 2,
    String.raw`Em cada parte, resolvemos e conferimos o domínio da parte. Se $x < 1$: $2x + 1 = 2 \Rightarrow x = \frac12$, que é $< 1$ (vale). Se $x \ge 1$: $4 - x = 2 \Rightarrow x = 2 \ge 1$ (vale). Soma: $\frac12 + 2 = \frac52$.`),

  ab('fn-enq-059', 'graficos-transformacoes', 'calculo', 2,
    String.raw`Considere a função $f(x) = |x^2 - 4|$.`,
    [
      { enunciado: String.raw`(a) Descreva como obter o gráfico de $f$ a partir do gráfico de $y = x^2$, indicando os pontos em que o gráfico toca o eixo $x$ e o valor $f(0)$.`, valor: 0.5,
        solucao: String.raw`Partimos de $y = x^2$ e transladamos 4 unidades para baixo, obtendo $y = x^2 - 4$ (vértice $(0,-4)$, raízes $\pm2$). Em seguida, aplicamos o módulo: a parte do gráfico abaixo do eixo $x$ (para $-2 < x < 2$) é refletida em relação ao eixo $x$. O gráfico toca o eixo em $x = \pm2$ e tem um máximo local em $(0, 4)$, pois $f(0) = 4$.` },
      { enunciado: String.raw`(b) Discuta, em função do parâmetro real $k$, o número de soluções da equação $|x^2 - 4| = k$.`, valor: 0.75,
        solucao: String.raw`Contamos as interseções do gráfico com a reta horizontal $y = k$. Se $k < 0$: nenhuma solução. Se $k = 0$: duas ($x = \pm 2$). Se $0 < k < 4$: quatro (duas com $|x| > 2$, em que $x^2 = 4 + k$, e duas com $|x| < 2$, em que $x^2 = 4 - k$). Se $k = 4$: três ($x = 0$ e $x = \pm2\sqrt2$). Se $k > 4$: duas ($x^2 = 4 + k$; a equação $x^2 = 4 - k < 0$ não tem solução).` },
    ],
    ['0,5 (a): translação e reflexão da parte negativa (0,3), pontos ±2 e f(0) = 4 (0,2).', '0,75 (b): 0,15 por caso correto (cinco casos).'],
    String.raw`Equações com parâmetro: a leitura gráfica (interseção com retas horizontais) organiza a discussão.`),

  ab('fn-enq-060', 'graficos-transformacoes', 'demonstracao', 3,
    String.raw`Funções periódicas. Diz-se que $T > 0$ é um período de $f: \mathbb R \to \mathbb R$ se $f(x + T) = f(x)$ para todo $x$.`,
    [
      { enunciado: String.raw`(a) Prove que, se $T$ é período de $f$ e $b \ne 0$, então $\frac{T}{|b|}$ é período de $g(x) = f(bx)$.`, valor: 0.5,
        solucao: String.raw`Seja $S = T/|b| > 0$; então $bS = T$ se $b > 0$ e $bS = -T$ se $b < 0$. Observe que também $f(y - T) = f(y)$ para todo $y$, pois $f(y) = f((y - T) + T) = f(y - T)$. Assim, em ambos os casos, $g(x + S) = f(bx + bS) = f(bx \pm T) = f(bx) = g(x)$.` },
      { enunciado: String.raw`(b) Prove que, se $f$ tem período $2$ e $h$ tem período $3$, então $f + h$ tem período $6$.`, valor: 0.5,
        solucao: String.raw`Por indução, se $T$ é período, $nT$ também é, para $n$ natural não nulo: $f(x + (n+1)T) = f((x + nT) + T) = f(x + nT) = f(x)$. Assim $6 = 3\cdot2$ é período de $f$ e $6 = 2\cdot 3$ é período de $h$, e $(f + h)(x + 6) = f(x + 6) + h(x + 6) = f(x) + h(x)$.` },
      { enunciado: String.raw`(c) Determine um período de $u(x) = \mathrm{sen}(2x) + \cos(3x)$.`, valor: 0.25,
        solucao: String.raw`Por (a), $\mathrm{sen}(2x)$ tem período $\pi$ e $\cos(3x)$ tem período $\frac{2\pi}{3}$. O número $2\pi$ é múltiplo inteiro de ambos ($2\pi = 2\cdot\pi = 3\cdot\frac{2\pi}3$); logo, como em (b), $2\pi$ é período de $u$.` },
    ],
    ['0,5 (a): cálculo de g(x+S) tratando o sinal de b.', '0,5 (b): múltiplos de período são períodos (0,25) e conclusão (0,25).', '0,25 (c): período 2π justificado.'],
    String.raw`O período de uma soma é um múltiplo comum dos períodos das parcelas (quando existe).`),
];
