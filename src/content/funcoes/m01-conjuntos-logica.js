export default {
  id: 'conjuntos-logica',
  titulo: 'Conjuntos e lógica',
  nivel: 1,
  duracao: 50,
  resumo: 'A linguagem de toda a matemática: conjuntos, operações, quantificadores, implicações, recíproca, contrapositiva e negação.',
  objetivos: [
    'Operar com conjuntos (união, interseção, diferença, complementar) e usar diagramas de Venn.',
    'Ler e escrever sentenças com quantificadores "para todo" e "existe".',
    'Distinguir implicação, recíproca, contrapositiva e equivalência.',
    'Negar corretamente sentenças com "e", "ou", "se... então" e quantificadores.',
    'Entender a estrutura das demonstrações direta, por contrapositiva e por absurdo.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Por que começar por aqui?',
      md: String.raw`Toda prova do ENQ é escrita numa língua própria: a língua dos **conjuntos** e da **lógica**. Quando o enunciado diz "mostre que se $n^2$ é par então $n$ é par", ele está usando uma *implicação*. Quando pede "dê um contraexemplo", está pedindo para você *negar* um "para todo".

Muita gente erra questões de prova não por falta de conta, mas por ler errado a frase. Este módulo é curto em contas e longo em clareza. Vamos devagar.

Um **conjunto** é, intuitivamente, uma coleção de objetos — os **elementos**. Escrevemos $x \in A$ para "$x$ pertence a $A$" e $x \notin A$ para "$x$ não pertence a $A$". Exemplo: se $A = \{1, 2, 3\}$, então $2 \in A$ e $5 \notin A$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Inclusão e igualdade de conjuntos',
      md: String.raw`Dizemos que $A$ **está contido** em $B$ (ou que $A$ é **subconjunto** de $B$), e escrevemos $A \subset B$, quando **todo** elemento de $A$ também é elemento de $B$:
$$A \subset B \iff (\forall x)(x \in A \Rightarrow x \in B).$$
Dois conjuntos são **iguais** quando têm exatamente os mesmos elementos, ou seja,
$$A = B \iff A \subset B \ \text{ e } \ B \subset A.$$
O **conjunto vazio** $\varnothing$ não tem elementos, e vale $\varnothing \subset A$ para qualquer $A$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Como provar que dois conjuntos são iguais?** Quase sempre pela *dupla inclusão*: pegue um $x$ qualquer de $A$ e mostre que ele está em $B$; depois pegue um $x$ qualquer de $B$ e mostre que está em $A$. É o método padrão nas questões discursivas.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Não confunda $\in$ com $\subset$. Se $A = \{1, \{2\}\}$, então $1 \in A$, $\{2\} \in A$, $\{1\} \subset A$, mas $2 \notin A$ e $\{2\} \not\subset A$ (pois $2 \notin A$). E por que $\varnothing \subset A$? Porque para negar isso precisaríamos de um elemento de $\varnothing$ fora de $A$ — e $\varnothing$ não tem elementos. Dizemos que a afirmação é *verdadeira por vacuidade*.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Operações com conjuntos',
      md: String.raw`Fixado um conjunto universo $U$ que contém todos os conjuntos em jogo:

- **União:** $A \cup B = \{x : x \in A \text{ ou } x \in B\}$.
- **Interseção:** $A \cap B = \{x : x \in A \text{ e } x \in B\}$.
- **Diferença:** $A \setminus B = A - B = \{x : x \in A \text{ e } x \notin B\}$.
- **Complementar:** $A^c = U \setminus A = \{x \in U : x \notin A\}$.

Se $A \cap B = \varnothing$, dizemos que $A$ e $B$ são **disjuntos**. Repare: o "ou" da matemática é **inclusivo** — $x \in A \cup B$ permite que $x$ esteja nos dois.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — operando',
      md: String.raw`Seja $U = \{1, 2, \dots, 10\}$, $A = \{1, 2, 3, 4, 5\}$ e $B = \{2, 4, 6, 8, 10\}$. Calcule $A \cup B$, $A \cap B$, $A \setminus B$, $B \setminus A$ e $(A \cup B)^c$.`,
      solucao: String.raw`1. União: junte tudo sem repetir: $A \cup B = \{1, 2, 3, 4, 5, 6, 8, 10\}$.
2. Interseção: só o que está nos dois: $A \cap B = \{2, 4\}$.
3. $A \setminus B$: tire de $A$ o que está em $B$: $\{1, 3, 5\}$.
4. $B \setminus A = \{6, 8, 10\}$. Note que $A \setminus B \neq B \setminus A$: a diferença não é comutativa.
5. $(A \cup B)^c$: o que falta em $U$: $\{7, 9\}$.

Confira a contagem: $|A \cup B| = |A| + |B| - |A \cap B| = 5 + 5 - 2 = 8$. ✓`,
    },
    {
      tipo: 'texto',
      titulo: 'Experimente: o diagrama de Venn',
      md: String.raw`No explorador abaixo, escolha uma operação e veja quais regiões do diagrama ficam pintadas. Tente "descobrir" as leis de De Morgan: compare as regiões de $(A \cup B)^c$ e de $A^c \cap B^c$.`,
    },
    { tipo: 'widget', widget: 'VennOperacoes' },
    {
      tipo: 'teorema',
      titulo: 'Leis de De Morgan e distributividade',
      md: String.raw`Para quaisquer conjuntos $A, B, C$ contidos em $U$:
$$(A \cup B)^c = A^c \cap B^c, \qquad (A \cap B)^c = A^c \cup B^c,$$
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \qquad A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$`,
      prova: String.raw`Vamos provar a primeira lei de De Morgan por dupla inclusão (as outras são análogas — é um ótimo exercício).

**($\subset$)** Seja $x \in (A \cup B)^c$. Então $x \notin A \cup B$. Se $x$ estivesse em $A$, estaria em $A \cup B$ — contradição; logo $x \notin A$, isto é, $x \in A^c$. Do mesmo modo $x \in B^c$. Portanto $x \in A^c \cap B^c$.

**($\supset$)** Seja $x \in A^c \cap B^c$. Então $x \notin A$ e $x \notin B$. Assim, $x$ não satisfaz "$x \in A$ ou $x \in B$", ou seja, $x \notin A \cup B$, e $x \in (A \cup B)^c$.

As duas inclusões dão a igualdade. Repare que, no fundo, usamos a lógica: "não ($p$ ou $q$)" é o mesmo que "(não $p$) e (não $q$)". Conjuntos e lógica andam de mãos dadas.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Em $U = \{1, \dots, 10\}$, com $A = \{1,2,3,4\}$ e $B = \{3,4,5,6\}$, qual é $(A \cap B)^c$?`,
      opcoes: [String.raw`$\{3, 4\}$`, String.raw`$\{1,2,5,6,7,8,9,10\}$`, String.raw`$\{7,8,9,10\}$`, String.raw`$\{1,2,5,6\}$`],
      correta: 1,
      explicacao: String.raw`$A \cap B = \{3,4\}$; o complementar é tudo em $U$ menos $3$ e $4$. Pela lei de De Morgan, também é $A^c \cup B^c = \{5,\dots,10\} \cup \{1,2,7,\dots,10\}$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Princípio da inclusão-exclusão (dois e três conjuntos)',
      md: String.raw`Para conjuntos finitos, indicando por $|X|$ o número de elementos:
$$|A \cup B| = |A| + |B| - |A \cap B|,$$
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$`,
      prova: String.raw`Na soma $|A| + |B|$, cada elemento de $A \cap B$ foi contado **duas** vezes (uma em $A$, outra em $B$); os demais elementos de $A \cup B$, uma vez só. Subtraindo $|A \cap B|$ corrigimos a dupla contagem. Para três conjuntos, um elemento que está nos três é contado $3$ vezes, descontado $3$ vezes e recolocado $1$ vez: saldo $1$. Um elemento em exatamente dois deles: $2 - 1 = 1$. Em exatamente um: $1$. Cada elemento é contado exatamente uma vez.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — pesquisa com três conjuntos',
      md: String.raw`Numa turma de $40$ professores, $22$ lecionam Álgebra, $18$ Geometria, $15$ Estatística; $8$ lecionam Álgebra e Geometria, $6$ Álgebra e Estatística, $5$ Geometria e Estatística e $3$ as três. Quantos não lecionam nenhuma das três?`,
      solucao: String.raw`1. Pela inclusão-exclusão: $|A \cup G \cup E| = 22 + 18 + 15 - 8 - 6 - 5 + 3 = 39$.
2. Os que não lecionam nenhuma: $40 - 39 = 1$.

**Conferência pelo diagrama**, de dentro para fora. Centro: $3$. Só A e G: $8 - 3 = 5$; só A e E: $6 - 3 = 3$; só G e E: $5 - 3 = 2$. Só A: $22 - 5 - 3 - 3 = 11$; só G: $18 - 5 - 2 - 3 = 8$; só E: $15 - 3 - 2 - 3 = 7$. Soma: $3+5+3+2+11+8+7 = 39$. ✓`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="404" height="214" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="20" y="30" fill="currentColor" font-size="14">U</text><circle cx="170" cy="95" r="62" fill="var(--accent)" fill-opacity="0.15" stroke="var(--accent)" stroke-width="2"/><circle cx="250" cy="95" r="62" fill="var(--accent-2)" fill-opacity="0.15" stroke="var(--accent-2)" stroke-width="2"/><circle cx="210" cy="152" r="62" fill="var(--muted)" fill-opacity="0.15" stroke="var(--ink-2)" stroke-width="2"/><text x="112" y="58" fill="currentColor" font-size="15">A</text><text x="298" y="58" fill="currentColor" font-size="15">G</text><text x="276" y="212" fill="currentColor" font-size="15">E</text><text x="140" y="95" fill="currentColor" font-size="14">11</text><text x="270" y="95" fill="currentColor" font-size="14">8</text><text x="204" y="80" fill="currentColor" font-size="14">5</text><text x="168" y="140" fill="currentColor" font-size="14">3</text><text x="240" y="140" fill="currentColor" font-size="14">2</text><text x="204" y="122" fill="var(--accent)" font-size="15" font-weight="bold">3</text><text x="204" y="185" fill="currentColor" font-size="14">7</text><text x="370" y="205" fill="currentColor" font-size="14">1</text></svg>`,
      legenda: 'Diagrama de Venn do Exemplo 2, preenchido de dentro para fora: o centro (3) primeiro, depois as interseções duplas, depois as regiões exclusivas. Fora dos círculos: 1 professor.',
    },
    {
      tipo: 'texto',
      titulo: 'Proposições e conectivos',
      md: String.raw`Uma **proposição** é uma frase que é verdadeira (V) ou falsa (F), nunca as duas. "$7$ é primo" é V; "$4 > 9$" é F; "feche a porta" não é proposição.

Com proposições $p, q$ formamos novas:

- **Negação** $\neg p$ ("não $p$"): V exatamente quando $p$ é F.
- **Conjunção** $p \wedge q$ ("$p$ e $q$"): V só quando ambas são V.
- **Disjunção** $p \vee q$ ("$p$ ou $q$"): F só quando ambas são F.
- **Implicação** $p \Rightarrow q$ ("se $p$, então $q$"): F **só** quando $p$ é V e $q$ é F.
- **Bicondicional** $p \Leftrightarrow q$ ("$p$ se, e somente se, $q$"): V quando $p$ e $q$ têm o mesmo valor.

O caso que mais confunde é a implicação com hipótese falsa: "se $2 + 2 = 5$, então a Lua é de queijo" é **verdadeira**! Pense numa promessa: "se chover, levo o guarda-chuva". Se não chover, a promessa não foi quebrada, faça eu o que fizer.`,
    },
    {
      tipo: 'texto',
      md: String.raw`Monte tabelas-verdade no construtor abaixo. Escolha a fórmula e compare as colunas: verifique que $p \Rightarrow q$ tem a **mesma coluna** que $\neg q \Rightarrow \neg p$ e que $\neg p \vee q$, mas **não** a mesma que $q \Rightarrow p$.`,
    },
    { tipo: 'widget', widget: 'TabelaVerdade' },
    {
      tipo: 'definicao',
      titulo: 'Recíproca, contrapositiva e inversa',
      md: String.raw`Dada a implicação $p \Rightarrow q$:

- **Recíproca:** $q \Rightarrow p$.
- **Contrapositiva:** $\neg q \Rightarrow \neg p$.
- **Inversa (contrária):** $\neg p \Rightarrow \neg q$ (é a contrapositiva da recíproca).

Na implicação $p \Rightarrow q$, dizemos que $p$ é **condição suficiente** para $q$ e que $q$ é **condição necessária** para $p$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'A contrapositiva é equivalente à implicação',
      md: String.raw`Para quaisquer proposições $p, q$: $\ (p \Rightarrow q) \iff (\neg q \Rightarrow \neg p)$. Já a recíproca **não** é, em geral, equivalente à implicação.`,
      prova: String.raw`Basta comparar as tabelas-verdade. $p \Rightarrow q$ só é F na linha em que $p$ é V e $q$ é F. A contrapositiva $\neg q \Rightarrow \neg p$ só é F quando $\neg q$ é V e $\neg p$ é F, ou seja, quando $q$ é F e $p$ é V — **a mesma linha**. Logo as duas têm valores iguais em todas as linhas.

Para a recíproca, um contraexemplo basta: com $p$: "$n = 4$" e $q$: "$n$ é par", a implicação $p \Rightarrow q$ é verdadeira, mas a recíproca "se $n$ é par então $n = 4$" é falsa (tome $n = 2$).

**Consequência prática:** para provar $p \Rightarrow q$ podemos, se for mais fácil, provar $\neg q \Rightarrow \neg p$. Isso é a *demonstração por contrapositiva*.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — prova por contrapositiva',
      md: String.raw`Prove: para todo inteiro $n$, se $n^2$ é par, então $n$ é par.`,
      solucao: String.raw`A prova direta é desconfortável (o que fazer com "$n^2$ par"?). Vamos pela contrapositiva: **se $n$ é ímpar, então $n^2$ é ímpar.**

1. Suponha $n$ ímpar: existe $k \in \mathbb{Z}$ com $n = 2k + 1$.
2. Então $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$.
3. Como $2k^2 + 2k$ é inteiro, $n^2$ é da forma $2m + 1$: é ímpar.

Provamos $\neg q \Rightarrow \neg p$; logo vale $p \Rightarrow q$. ∎`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual é a contrapositiva de "se um quadrilátero é um quadrado, então ele é um retângulo"?`,
      opcoes: [
        'Se um quadrilátero é um retângulo, então ele é um quadrado.',
        'Se um quadrilátero não é um quadrado, então ele não é um retângulo.',
        'Se um quadrilátero não é um retângulo, então ele não é um quadrado.',
        'Um quadrilátero é um quadrado e não é um retângulo.',
      ],
      correta: 2,
      explicacao: String.raw`Contrapositiva de $p \Rightarrow q$ é $\neg q \Rightarrow \neg p$: troca a ordem **e** nega as duas. A primeira opção é a recíproca; a segunda, a inversa; a quarta é a negação.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Quantificadores',
      md: String.raw`Sentenças abertas como "$x > 3$" não são V nem F até sabermos quem é $x$. Os **quantificadores** as transformam em proposições:

- **Universal** $\forall$: "$\forall x \in A,\ P(x)$" — *para todo* $x$ de $A$, $P(x)$ vale.
- **Existencial** $\exists$: "$\exists x \in A,\ P(x)$" — *existe* (pelo menos um) $x$ em $A$ com $P(x)$.
- $\exists!$: existe um **único**.

A **ordem** importa: "$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$" é verdadeira (dado $x$, tome $y = x + 1$), mas "$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$" é falsa (não há número maior que todos).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Regras de negação',
      md: String.raw`$$\neg(p \wedge q) \equiv \neg p \vee \neg q, \qquad \neg(p \vee q) \equiv \neg p \wedge \neg q,$$
$$\neg(p \Rightarrow q) \equiv p \wedge \neg q,$$
$$\neg\big(\forall x,\ P(x)\big) \equiv \exists x,\ \neg P(x), \qquad \neg\big(\exists x,\ P(x)\big) \equiv \forall x,\ \neg P(x).$$`,
      prova: String.raw`As duas primeiras são as leis de De Morgan da lógica (confira na tabela-verdade). A terceira: $p \Rightarrow q$ é falsa exatamente quando $p$ é V e $q$ é F, isto é, quando $p \wedge \neg q$ é V.

Para quantificadores: "$P(x)$ vale para todo $x$" é falsa exatamente quando **algum** $x$ não satisfaz $P$ — é isso que chamamos de **contraexemplo**. E "existe $x$ com $P(x)$" é falsa quando **nenhum** $x$ satisfaz $P$, ou seja, todo $x$ satisfaz $\neg P$.

**Receita:** para negar, troque $\forall \leftrightarrow \exists$ e negue o que vem depois, da esquerda para a direita.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — negando uma sentença longa',
      md: String.raw`Negue a sentença: "Para todo $\varepsilon > 0$, existe $\delta > 0$ tal que, para todo $x$, se $|x| < \delta$ então $|f(x)| < \varepsilon$."`,
      solucao: String.raw`Vamos andando da esquerda para a direita:

1. "$\forall \varepsilon > 0$" vira "$\exists \varepsilon > 0$".
2. "$\exists \delta > 0$" vira "$\forall \delta > 0$".
3. "$\forall x$" vira "$\exists x$".
4. "se $|x| < \delta$ então $|f(x)| < \varepsilon$" vira "$|x| < \delta$ **e** $|f(x)| \geq \varepsilon$".

**Negação:** "Existe $\varepsilon > 0$ tal que, para todo $\delta > 0$, existe $x$ com $|x| < \delta$ e $|f(x)| \geq \varepsilon$."

Repare: a negação de uma implicação **não** é outra implicação; é um "e".`,
    },
    {
      tipo: 'texto',
      md: String.raw`Treine no negador interativo: escolha uma sentença e avance passo a passo, vendo cada quantificador e cada conectivo sendo trocado.`,
    },
    { tipo: 'widget', widget: 'NegacaoQuantificadores' },
    {
      tipo: 'quiz',
      pergunta: String.raw`A negação de "todo número primo é ímpar" é:`,
      opcoes: ['Todo número primo é par.', 'Nenhum número primo é ímpar.', 'Existe um número primo que é par.', 'Existe um número ímpar que não é primo.'],
      correta: 2,
      explicacao: String.raw`$\neg(\forall p \text{ primo},\ p \text{ ímpar}) \equiv \exists p \text{ primo},\ p \text{ não é ímpar}$. E de fato $2$ é um contraexemplo, logo a frase original é falsa.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Pegadinhas clássicas do ENQ:
- A negação de "todos os alunos passaram" **não** é "nenhum aluno passou"; é "algum aluno não passou".
- A negação de "$x > 2$" é "$x \leq 2$", e não "$x < 2$".
- A negação de "$a = 0$ ou $b = 0$" é "$a \neq 0$ **e** $b \neq 0$".
- Provar a recíproca **não** prova a implicação original.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Demonstração por absurdo',
      md: String.raw`Para provar uma proposição $P$, suponha $\neg P$ e deduza uma contradição (algo da forma $r \wedge \neg r$). Como uma contradição nunca é verdadeira, $\neg P$ é falsa, e portanto $P$ é verdadeira.`,
      prova: String.raw`O raciocínio repousa na tautologia $(\neg P \Rightarrow (r \wedge \neg r)) \Rightarrow P$. Se $P$ fosse falsa, $\neg P$ seria V e a implicação nos obrigaria a aceitar $r \wedge \neg r$ como V, o que é impossível.

**Exemplo:** "existem infinitos primos". Suponha, por absurdo, que sejam só $p_1, \dots, p_k$. O número $N = p_1 p_2 \cdots p_k + 1$ é maior que $1$, logo tem algum divisor primo, que deve ser algum $p_i$. Mas $p_i \mid p_1 \cdots p_k$ e $p_i \mid N$ implicam $p_i \mid 1$: absurdo. No Módulo 3 usaremos o mesmo método para provar que $\sqrt 2$ é irracional.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Qual método escolher?**
- Hipótese que dá algo concreto para manipular → prova **direta**.
- Conclusão do tipo "é par", "é racional", difícil de atacar mas cuja negação dá uma fórmula ($n = 2k + 1$, $x = p/q$) → **contrapositiva** ou **absurdo**.
- "Para todo..." é falso? Exiba **um contraexemplo** — basta um.
- "Se e somente se" → prove as **duas** implicações separadamente.`,
    },
  ],
  pontosChave: [
    { ideia: 'Igualdade de conjuntos se prova por dupla inclusão', termos: ['dupla inclusao', 'contido', 'subconjunto', 'inclusao'] },
    { ideia: 'Operações: união (ou inclusivo), interseção (e), diferença e complementar', termos: ['uniao', 'intersecao', 'diferenca', 'complementar'] },
    { ideia: 'Leis de De Morgan para conjuntos e para proposições', termos: ['de morgan', 'complementar da uniao', 'nao (p ou q)'] },
    { ideia: 'Inclusão-exclusão para contar elementos de uniões', termos: ['inclusao-exclusao', 'inclusao e exclusao', 'menos a intersecao'] },
    { ideia: 'Implicação só é falsa com hipótese verdadeira e conclusão falsa', termos: ['implicacao', 'se entao', 'hipotese falsa', 'condicao suficiente', 'condicao necessaria'] },
    { ideia: 'A contrapositiva é equivalente à implicação; a recíproca não', termos: ['contrapositiva', 'reciproca', 'equivalente'] },
    { ideia: 'Negação troca para todo por existe e nega o predicado; negação de implicação é p e não q', termos: ['negacao', 'para todo', 'existe', 'contraexemplo', 'quantificador'] },
    { ideia: 'Demonstração por absurdo: supor a negação e chegar a contradição', termos: ['absurdo', 'contradicao', 'reducao ao absurdo'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Inclusão', md: String.raw`$A \subset B \iff \forall x\,(x \in A \Rightarrow x \in B)$; $\ A = B \iff A \subset B \wedge B \subset A$.` },
      { nome: 'Operações', md: String.raw`$A \cup B$ (ou), $A \cap B$ (e), $A \setminus B = \{x \in A : x \notin B\}$, $A^c = U \setminus A$.` },
      { nome: 'Conectivos', md: String.raw`$\neg p$, $p \wedge q$, $p \vee q$ (inclusivo), $p \Rightarrow q$ (F só quando V implica F), $p \Leftrightarrow q$.` },
      { nome: 'Recíproca / contrapositiva / inversa', md: String.raw`De $p \Rightarrow q$: recíproca $q \Rightarrow p$; contrapositiva $\neg q \Rightarrow \neg p$; inversa $\neg p \Rightarrow \neg q$.` },
      { nome: 'Necessária e suficiente', md: String.raw`Em $p \Rightarrow q$: $p$ é suficiente para $q$; $q$ é necessária para $p$.` },
      { nome: 'Quantificadores', md: String.raw`$\forall$ (para todo), $\exists$ (existe ao menos um), $\exists!$ (existe um único). A ordem importa.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'De Morgan (conjuntos)', md: String.raw`$(A \cup B)^c = A^c \cap B^c$ e $(A \cap B)^c = A^c \cup B^c$.` },
      { tipo: 'Propriedade', nome: 'Distributividade', md: String.raw`$A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$; $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$.` },
      { tipo: 'Fórmula', nome: 'Inclusão-exclusão', md: String.raw`$|A \cup B| = |A| + |B| - |A \cap B|$; para três: $\sum|A| - \sum|A \cap B| + |A \cap B \cap C|$.` },
      { tipo: 'Propriedade', nome: 'Diferença', md: String.raw`$A \setminus B = A \cap B^c$.` },
      { tipo: 'Teorema', nome: 'Contrapositiva', md: String.raw`$(p \Rightarrow q) \equiv (\neg q \Rightarrow \neg p) \equiv (\neg p \vee q)$.` },
      { tipo: 'Propriedade', nome: 'De Morgan (lógica)', md: String.raw`$\neg(p \wedge q) \equiv \neg p \vee \neg q$; $\neg(p \vee q) \equiv \neg p \wedge \neg q$.` },
      { tipo: 'Propriedade', nome: 'Negação da implicação', md: String.raw`$\neg(p \Rightarrow q) \equiv p \wedge \neg q$.` },
      { tipo: 'Propriedade', nome: 'Negação de quantificadores', md: String.raw`$\neg \forall x\, P(x) \equiv \exists x\, \neg P(x)$; $\neg \exists x\, P(x) \equiv \forall x\, \neg P(x)$.` },
      { tipo: 'Proposição', nome: 'Número de subconjuntos', md: String.raw`Um conjunto com $n$ elementos tem $2^n$ subconjuntos.` },
    ],
    dicas: [
      String.raw`Igualdade de conjuntos: dupla inclusão, pegando um elemento genérico $x$.`,
      String.raw`Para negar, vá da esquerda para a direita trocando $\forall \leftrightarrow \exists$ e negando o final.`,
      String.raw`"Para todo" falso? Basta **um** contraexemplo. "Existe" verdadeiro? Basta **um** exemplo.`,
      String.raw`Conclusão difícil de atacar (par, racional, primo)? Tente contrapositiva ou absurdo.`,
      String.raw`Em Venn com três conjuntos, preencha do centro para fora.`,
    ],
    erros: [
      String.raw`Confundir recíproca com contrapositiva: só a contrapositiva é equivalente.`,
      String.raw`Negar "todos" com "nenhum": o certo é "existe um que não".`,
      String.raw`Negar $x > 2$ como $x < 2$ (o certo é $x \le 2$).`,
      String.raw`Achar que a negação de $p \Rightarrow q$ é $\neg p \Rightarrow \neg q$ (o certo é $p \wedge \neg q$).`,
      String.raw`Confundir $\in$ (elemento) com $\subset$ (subconjunto).`,
    ],
  },
  questoes: [
    {
      id: 'fn-cl-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Sejam $A = \{1, 2, 3, 4, 5, 6\}$ e $B = \{4, 5, 6, 7, 8\}$. O conjunto $(A \setminus B) \cup (B \setminus A)$ é:`,
      opcoes: [String.raw`$\{4, 5, 6\}$`, String.raw`$\{1, 2, 3, 7, 8\}$`, String.raw`$\{1, 2, 3\}$`, String.raw`$\{1, \dots, 8\}$`, String.raw`$\{7, 8\}$`],
      correta: 1,
      solucao: String.raw`$A \setminus B = \{1,2,3\}$ e $B \setminus A = \{7, 8\}$. A união é $\{1,2,3,7,8\}$ (a chamada diferença simétrica: elementos que estão em exatamente um dos conjuntos).`,
    },
    {
      id: 'fn-cl-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Numa escola, $120$ alunos fazem judô ou natação. Sabe-se que $70$ fazem judô e $65$ fazem natação. Quantos fazem as duas atividades?`,
      resposta: 15,
      solucao: String.raw`$|J \cup N| = |J| + |N| - |J \cap N| \Rightarrow 120 = 70 + 65 - x \Rightarrow x = 15$.`,
    },
    {
      id: 'fn-cl-q03', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Entre os inteiros de $1$ a $300$, quantos são divisíveis por $3$ ou por $5$ ou por $7$?`,
      resposta: 162,
      solucao: String.raw`Seja $A_k$ o conjunto dos múltiplos de $k$ em $\{1,\dots,300\}$; $|A_k| = \lfloor 300/k \rfloor$.
$|A_3| = 100$, $|A_5| = 60$, $|A_7| = 42$, $|A_{15}| = 20$, $|A_{21}| = 14$, $|A_{35}| = 8$, $|A_{105}| = 2$.
Inclusão-exclusão: $100 + 60 + 42 - 20 - 14 - 8 + 2 = 162$.`,
    },
    {
      id: 'fn-cl-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`A negação da proposição "Todos os triângulos são isósceles" é:`,
      opcoes: ['Nenhum triângulo é isósceles.', 'Todos os triângulos não são isósceles.', 'Existe pelo menos um triângulo que não é isósceles.', 'Existe pelo menos um triângulo isósceles.', 'Todos os triângulos são escalenos.'],
      correta: 2,
      solucao: String.raw`$\neg(\forall t,\ P(t)) \equiv \exists t,\ \neg P(t)$: existe um triângulo que não é isósceles.`,
    },
    {
      id: 'fn-cl-q05', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Considere a afirmação: "Se $n$ é múltiplo de $6$, então $n$ é múltiplo de $3$." Qual alternativa é **equivalente** a ela?`,
      opcoes: ['Se $n$ é múltiplo de $3$, então $n$ é múltiplo de $6$.', 'Se $n$ não é múltiplo de $6$, então $n$ não é múltiplo de $3$.', 'Se $n$ não é múltiplo de $3$, então $n$ não é múltiplo de $6$.', '$n$ é múltiplo de $6$ e não é múltiplo de $3$.', '$n$ é múltiplo de $3$ ou é múltiplo de $6$.'],
      correta: 2,
      solucao: String.raw`A contrapositiva $\neg q \Rightarrow \neg p$ é equivalente à implicação. A primeira é a recíproca, a segunda é a inversa, a quarta é a negação. A última não é equivalente: $p \Rightarrow q \equiv \neg p \vee q$, isto é, "$n$ não é múltiplo de $6$ ou é múltiplo de $3$".`,
    },
    {
      id: 'fn-cl-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`A negação de "$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R}$ tal que $x + y = 0$ e $y > 0$" é:`,
      opcoes: [
        String.raw`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \neq 0$ e $y \le 0$`,
        String.raw`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \neq 0$ ou $y \le 0$`,
        String.raw`$\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \neq 0$ ou $y \le 0$`,
        String.raw`$\exists x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \neq 0$ ou $y \le 0$`,
        String.raw`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \neq 0$ e $y \le 0$`,
      ],
      correta: 1,
      solucao: String.raw`Troca-se $\forall \to \exists$, $\exists \to \forall$ e nega-se "$x+y=0$ e $y>0$", que vira "$x + y \neq 0$ ou $y \le 0$" (De Morgan). Observação: a afirmação original é falsa (para $x = 1$ o único $y$ com $x + y = 0$ é $-1 < 0$), logo a negação é verdadeira.`,
    },
    {
      id: 'fn-cl-q07', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sobre conjuntos quaisquer $A$, $B$, $C$, qual afirmação é **sempre** verdadeira?`,
      opcoes: [
        String.raw`$A \setminus (B \cup C) = (A \setminus B) \cup (A \setminus C)$`,
        String.raw`$A \setminus (B \cup C) = (A \setminus B) \cap (A \setminus C)$`,
        String.raw`$A \cup (B \cap C) = (A \cup B) \cap C$`,
        String.raw`$A \setminus B = B \setminus A$`,
        String.raw`$(A \cap B)^c = A^c \cap B^c$`,
      ],
      correta: 1,
      solucao: String.raw`$A \setminus (B \cup C) = A \cap (B \cup C)^c = A \cap B^c \cap C^c = (A \cap B^c) \cap (A \cap C^c) = (A \setminus B) \cap (A \setminus C)$. A primeira falha com $A = B = \{1\}$, $C = \varnothing$ (dá $\varnothing$ contra $\{1\}$); a terceira falha com $A = \{1\}$, $C = \varnothing$; a quarta com $A = \{1\}$, $B = \varnothing$; a última contraria De Morgan.`,
    },
    {
      id: 'fn-cl-q08', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quantos subconjuntos possui o conjunto $\{a, b, c, d, e, f\}$, incluindo o vazio e o próprio conjunto?`,
      resposta: 64,
      solucao: String.raw`Para cada um dos $6$ elementos decidimos "entra" ou "não entra": $2^6 = 64$ subconjuntos.`,
    },
    {
      id: 'fn-cl-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Sendo $p$ falsa e $q$ verdadeira, qual das proposições é **falsa**?`,
      opcoes: [String.raw`$p \Rightarrow q$`, String.raw`$p \vee q$`, String.raw`$\neg p \wedge q$`, String.raw`$q \Rightarrow p$`, String.raw`$p \Rightarrow \neg q$`],
      correta: 3,
      solucao: String.raw`$q \Rightarrow p$ tem hipótese V e conclusão F: é falsa. As implicações $p \Rightarrow q$ e $p \Rightarrow \neg q$ têm hipótese falsa e são verdadeiras.`,
    },
    {
      id: 'fn-cl-q10', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Sejam as afirmações sobre números reais: (I) $\forall x\ \exists y : y^2 = x$; (II) $\forall x\ \exists y : y^3 = x$; (III) $\exists y\ \forall x : xy = 0$; (IV) $\exists y\ \forall x : x + y = x$ e $y \neq 0$. São verdadeiras:`,
      opcoes: ['apenas II', 'apenas II e III', 'apenas I, II e III', 'apenas III e IV', 'apenas I e IV'],
      correta: 1,
      solucao: String.raw`(I) falsa: $x = -1$ não tem raiz quadrada real. (II) verdadeira: $y = \sqrt[3]{x}$. (III) verdadeira: $y = 0$. (IV) falsa: $x + y = x$ força $y = 0$.`,
    },
    {
      id: 'fn-cl-q11', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Em uma pesquisa com $200$ pessoas sobre três aplicativos X, Y e Z: $110$ usam X, $90$ usam Y, $80$ usam Z, $40$ usam X e Y, $35$ usam X e Z, $30$ usam Y e Z e $15$ usam os três. Quantas pessoas usam **exatamente um** aplicativo?`,
      resposta: 115,
      solucao: String.raw`Preenchendo o diagrama de dentro para fora: centro $15$; só X e Y: $40 - 15 = 25$; só X e Z: $35 - 15 = 20$; só Y e Z: $30 - 15 = 15$.
Só X: $110 - 25 - 20 - 15 = 50$. Só Y: $90 - 25 - 15 - 15 = 35$. Só Z: $80 - 20 - 15 - 15 = 30$.
Exatamente um: $50 + 35 + 30 = 115$. (Conferência: usam algum: $110+90+80-40-35-30+15 = 190$, e $115 + 25 + 20 + 15 + 15 = 190$.)`,
    },
    {
      id: 'fn-cl-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $A$, $B$, $C$ subconjuntos de um universo $U$. Prove que $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.`,
      valor: 1.0,
      solucao: String.raw`Dupla inclusão.
($\subset$) Seja $x \in A \cap (B \cup C)$. Então $x \in A$ e ($x \in B$ ou $x \in C$). Se $x \in B$, então $x \in A \cap B$; se $x \in C$, então $x \in A \cap C$. Em qualquer caso $x \in (A \cap B) \cup (A \cap C)$.
($\supset$) Seja $x \in (A \cap B) \cup (A \cap C)$. Se $x \in A \cap B$, então $x \in A$ e $x \in B \subset B \cup C$; se $x \in A \cap C$, então $x \in A$ e $x \in C \subset B \cup C$. Em ambos os casos $x \in A \cap (B \cup C)$.
Logo os conjuntos são iguais. ∎`,
      rubrica: ['0,25: indica a estratégia de dupla inclusão.', '0,375: prova correta da inclusão ⊂ (com análise dos dois casos).', '0,375: prova correta da inclusão ⊃.'],
    },
    {
      id: 'fn-cl-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Considere a afirmação: "para todo inteiro $n$, se $n^2 + 2n$ é ímpar, então $n$ é ímpar". (a) Escreva sua contrapositiva e sua recíproca. (b) Prove a afirmação. (c) A recíproca é verdadeira? Justifique.`,
      itens: [
        { enunciado: '(a) Contrapositiva e recíproca.', valor: 0.25, solucao: String.raw`Contrapositiva: "se $n$ é par, então $n^2 + 2n$ é par". Recíproca: "se $n$ é ímpar, então $n^2 + 2n$ é ímpar".` },
        { enunciado: '(b) Prove a afirmação.', valor: 0.5, solucao: String.raw`Pela contrapositiva: se $n = 2k$, então $n^2 + 2n = 4k^2 + 4k = 2(2k^2 + 2k)$, que é par. Como a contrapositiva é equivalente, a afirmação está provada.` },
        { enunciado: '(c) A recíproca vale?', valor: 0.5, solucao: String.raw`Sim. Se $n = 2k + 1$, então $n^2 + 2n = n(n + 2) = (2k+1)(2k+3)$, produto de ímpares, logo ímpar. (Assim, $n^2 + 2n$ é ímpar se e somente se $n$ é ímpar.)` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. A ideia central é a equivalência entre implicação e contrapositiva, e o fato de que a recíproca precisa de prova própria.`,
      rubrica: ['0,25: contrapositiva e recíproca corretas.', '0,5: prova de (b) correta (direta ou contrapositiva).', '0,5: (c) responde sim com prova.'],
    },
    {
      id: 'fn-cl-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Sejam $A$ e $B$ subconjuntos de $U$. Prove que as seguintes afirmações são equivalentes: (i) $A \subset B$; (ii) $A \cap B = A$; (iii) $A \cup B = B$; (iv) $B^c \subset A^c$.`,
      valor: 1.25,
      solucao: String.raw`Provamos (i) ⇒ (ii) ⇒ (iii) ⇒ (iv) ⇒ (i).
**(i)⇒(ii):** sempre $A \cap B \subset A$. Se $x \in A$, por (i) $x \in B$, logo $x \in A \cap B$. Assim $A \cap B = A$.
**(ii)⇒(iii):** sempre $B \subset A \cup B$. Seja $x \in A \cup B$: se $x \in A$, então $x \in A = A \cap B \subset B$; se $x \in B$, nada a fazer. Logo $A \cup B = B$.
**(iii)⇒(iv):** seja $x \in B^c$. Se fosse $x \in A$, teríamos $x \in A \cup B = B$, absurdo. Logo $x \in A^c$.
**(iv)⇒(i):** seja $x \in A$. Se fosse $x \notin B$, então $x \in B^c \subset A^c$, isto é, $x \notin A$: absurdo. Logo $x \in B$. ∎`,
      rubrica: ['0,25: organiza um ciclo de implicações (ou prova todas as equivalências).', '0,25 por implicação correta do ciclo (4 implicações).'],
    },
    {
      id: 'fn-cl-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $P$ a afirmação: "existe um número real $M$ tal que $x^2 \le M$ para todo $x \in \mathbb{R}$". (a) Escreva, usando quantificadores, a negação de $P$. (b) Prove que a negação é verdadeira (e portanto $P$ é falsa).`,
      itens: [
        { enunciado: '(a) Negação.', valor: 0.5, solucao: String.raw`$P$: $\exists M \in \mathbb{R}\ \forall x \in \mathbb{R},\ x^2 \le M$. Negação: $\forall M \in \mathbb{R}\ \exists x \in \mathbb{R},\ x^2 > M$.` },
        { enunciado: '(b) Prova.', valor: 0.75, solucao: String.raw`Dado $M$ real qualquer, tome $x = |M| + 1$. Então $x \ge 1$, logo $x^2 \ge x = |M| + 1 > |M| \ge M$. Assim, para cada $M$ exibimos $x$ com $x^2 > M$. ∎` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens: ao negar, trocam-se os quantificadores e nega-se a desigualdade; para provar um "para todo... existe", exibe-se o $x$ em função de $M$.`,
      rubrica: ['0,25: troca correta dos quantificadores.', '0,25: negação correta da desigualdade ($>$).', '0,5: escolha explícita de $x$ em função de $M$.', '0,25: verificação da desigualdade.'],
    },
    {
      id: 'fn-cl-q16', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Para um inteiro $n$, considere $p$: "$n$ é divisível por $4$" e $q$: "$n$ é par". Assinale a alternativa correta.`,
      opcoes: [
        String.raw`$p$ é condição necessária para $q$.`,
        String.raw`$q$ é condição suficiente para $p$.`,
        String.raw`$p$ é condição suficiente, mas não necessária, para $q$.`,
        String.raw`$p$ é condição necessária e suficiente para $q$.`,
        String.raw`$q$ não é condição necessária para $p$.`,
      ],
      correta: 2,
      solucao: String.raw`Vale $p \Rightarrow q$ (múltiplo de $4$ é par), logo $p$ é suficiente para $q$ e $q$ é necessária para $p$. A recíproca falha ($n = 2$), então $p$ não é necessária para $q$.`,
    },
  ],
};
