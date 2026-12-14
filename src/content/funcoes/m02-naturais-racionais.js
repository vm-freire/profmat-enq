export default {
  id: 'naturais-racionais',
  titulo: 'Números naturais, inteiros e racionais',
  nivel: 1,
  duracao: 55,
  resumo: 'De contar a dividir: naturais e indução, inteiros, frações, representação decimal, dízimas periódicas e densidade dos racionais.',
  objetivos: [
    'Usar o princípio de indução e a boa ordenação nos naturais.',
    'Operar com racionais e entender por que são fechados para as quatro operações.',
    'Decidir quando uma fração tem representação decimal finita.',
    'Converter dízimas periódicas simples e compostas em frações, e justificar o método.',
    'Provar que toda fração gera uma dízima finita ou periódica.',
    'Entender e demonstrar a densidade de $\\mathbb{Q}$ na reta.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Contar, depois subtrair, depois dividir',
      md: String.raw`Os números nasceram para **contar**: $1, 2, 3, \dots$ São os **naturais**, $\mathbb{N} = \{1, 2, 3, \dots\}$ (alguns livros incluem o $0$; no PROFMAT costuma-se começar do $1$).

Mas em $\mathbb{N}$ nem toda subtração dá certo: $3 - 5$ não é natural. Por isso ampliamos para os **inteiros** $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$.

Em $\mathbb{Z}$ nem toda divisão dá certo: $3 \div 5$ não é inteiro. Ampliamos de novo para os **racionais**:
$$\mathbb{Q} = \left\{ \frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0 \right\}.$$

Cada ampliação resolve uma "falha" da anterior. No Módulo 3 veremos que $\mathbb{Q}$ também tem uma falha — e ela leva aos números reais.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Princípio da indução',
      md: String.raw`Seja $P(n)$ uma propriedade dos naturais. Se

1. **(base)** $P(1)$ é verdadeira, e
2. **(passo)** para todo $n \in \mathbb{N}$, $P(n) \Rightarrow P(n+1)$,

então $P(n)$ é verdadeira para **todo** $n \in \mathbb{N}$.

Pense numa fila infinita de dominós: o primeiro cai (base) e cada um que cai derruba o seguinte (passo). Então todos caem. Equivalente à indução é o **princípio da boa ordenação**: *todo subconjunto não vazio de $\mathbb{N}$ tem um menor elemento*.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — soma dos ímpares',
      md: String.raw`Prove que $1 + 3 + 5 + \cdots + (2n - 1) = n^2$ para todo $n \in \mathbb{N}$.`,
      solucao: String.raw`Seja $P(n)$: $1 + 3 + \cdots + (2n-1) = n^2$.

1. **Base:** $P(1)$: $1 = 1^2$. ✓
2. **Passo:** suponha $P(n)$ verdadeira (hipótese de indução). Somando o próximo ímpar, $2(n+1) - 1 = 2n + 1$, aos dois lados:
$$1 + 3 + \cdots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2.$$
Isso é exatamente $P(n+1)$.
3. Pelo princípio da indução, $P(n)$ vale para todo $n$. ∎

Visualmente: um quadrado $n \times n$ vira $(n+1) \times (n+1)$ acrescentando uma "cantoneira" de $2n + 1$ quadradinhos.`,
    },
    {
      tipo: 'texto',
      titulo: 'Racionais: frações que representam o mesmo número',
      md: String.raw`As frações $\frac{1}{2}$, $\frac{2}{4}$ e $\frac{-3}{-6}$ são escritas diferentes, mas representam o **mesmo** número racional. A regra é:
$$\frac{a}{b} = \frac{c}{d} \iff ad = bc.$$
Toda fração pode ser simplificada até a forma **irredutível** $\frac{p}{q}$, com $q > 0$ e $\text{mdc}(p, q) = 1$ — e essa forma é única.

As operações são as da escola:
$$\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}, \qquad \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}.$$
Repare que o resultado tem numerador e denominador inteiros (e $bd \neq 0$). Por isso $\mathbb{Q}$ é **fechado** para soma, subtração, multiplicação e divisão (por não nulo): fazer conta com racionais nunca nos tira de $\mathbb{Q}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual das frações abaixo é igual a $\frac{6}{15}$?`,
      opcoes: [String.raw`$\frac{3}{5}$`, String.raw`$\frac{2}{5}$`, String.raw`$\frac{12}{25}$`, String.raw`$\frac{8}{17}$`],
      correta: 1,
      explicacao: String.raw`$\frac{6}{15} = \frac{2}{5}$ pois $6 \cdot 5 = 30 = 15 \cdot 2$. Dividindo numerador e denominador por $\text{mdc}(6,15) = 3$ chega-se à forma irredutível.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Quando a decimal é finita?',
      md: String.raw`Seja $\frac{p}{q}$ uma fração **irredutível**, com $q > 0$. Ela tem representação decimal **finita** se, e somente se, $q$ não tem fatores primos além de $2$ e $5$, ou seja, $q = 2^m 5^n$ com $m, n \geq 0$.`,
      prova: String.raw`**(⇐)** Se $q = 2^m 5^n$, seja $k = \max(m, n)$. Multiplicando numerador e denominador por $2^{k-m} 5^{k-n}$, obtemos
$$\frac{p}{q} = \frac{p \cdot 2^{k-m} 5^{k-n}}{2^k 5^k} = \frac{N}{10^k},$$
com $N$ inteiro. Dividir por $10^k$ só desloca a vírgula $k$ casas: decimal finita. Exemplo: $\frac{7}{40} = \frac{7}{2^3 \cdot 5} = \frac{7 \cdot 25}{1000} = 0{,}175$.

**(⇒)** Se $\frac{p}{q}$ tem decimal finita com $k$ casas, então $\frac{p}{q} = \frac{N}{10^k}$, isto é, $p \cdot 10^k = N q$. Assim $q$ divide $p \cdot 10^k$. Como $\text{mdc}(p, q) = 1$, $q$ divide $10^k = 2^k 5^k$. Logo os únicos primos de $q$ são $2$ e $5$. ∎

**Atenção à hipótese "irredutível":** $\frac{3}{6}$ tem $6 = 2 \cdot 3$, mas $\frac{3}{6} = \frac{1}{2} = 0{,}5$ é finita. Simplifique antes!`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual das frações tem representação decimal **finita**?`,
      opcoes: [String.raw`$\frac{5}{12}$`, String.raw`$\frac{4}{15}$`, String.raw`$\frac{21}{70}$`, String.raw`$\frac{2}{9}$`],
      correta: 2,
      explicacao: String.raw`$\frac{21}{70} = \frac{3}{10} = 0{,}3$. As outras, já irredutíveis, têm denominadores $12 = 2^2 \cdot 3$, $15 = 3 \cdot 5$ e $9 = 3^2$, com o primo $3$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Dízimas periódicas',
      md: String.raw`Quando o denominador tem outros primos, a divisão nunca termina — mas ela **repete**. Faça $1 \div 7$ no papel: os restos vão aparecendo $3, 2, 6, 4, 5, 1$ e então volta o $3$... e tudo se repete:
$$\frac{1}{7} = 0{,}142857\,142857\,\ldots = 0{,}\overline{142857}.$$
O bloco que se repete é o **período**. Se o período começa logo após a vírgula, a dízima é **simples** ($0{,}\overline{3}$); se há uma parte que não se repete antes (o **anteperíodo**), é **composta** ($0{,}1\overline{6}$).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Toda fração é decimal finita ou dízima periódica',
      md: String.raw`Se $p, q$ são inteiros com $q > 0$, a representação decimal de $\frac{p}{q}$ é finita ou periódica. Além disso, o período tem no máximo $q - 1$ algarismos.`,
      prova: String.raw`Basta olhar o algoritmo da divisão. A cada passo, "baixamos um zero": multiplicamos o resto atual por $10$ e dividimos por $q$, obtendo um algarismo do quociente e um **novo resto** $r$, com $0 \leq r \leq q - 1$.

- Se algum resto for $0$, a divisão termina: decimal **finita**.
- Caso contrário, os restos estão em $\{1, 2, \dots, q-1\}$, que tem só $q - 1$ valores. Pelo **princípio da casa dos pombos**, entre os $q$ primeiros restos algum se repete.

E aqui está o ponto-chave: o próximo passo depende **só** do resto atual. Então, quando um resto se repete, toda a sequência de algarismos e restos daí em diante se repete também. Isso é a dízima periódica, e o comprimento do ciclo é no máximo $q - 1$.

Exemplo: $\frac{1}{7}$ tem período de tamanho $6 = 7 - 1$, o máximo possível.`,
    },
    {
      tipo: 'texto',
      titulo: 'De volta: da dízima para a fração',
      md: String.raw`O caminho inverso usa um truque elegante: **multiplicar por uma potência de 10 para alinhar os períodos e subtrair**. No passo a passo abaixo, escolha uma dízima (simples ou composta) e veja as duas equações sendo subtraídas e a fração sendo simplificada.`,
    },
    { tipo: 'widget', widget: 'DizimaFracao' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — dízima simples',
      md: String.raw`Escreva $x = 2{,}\overline{45} = 2{,}454545\ldots$ como fração irredutível.`,
      solucao: String.raw`1. O período tem $2$ algarismos, então multiplicamos por $10^2 = 100$: $100x = 245{,}4545\ldots$
2. Subtraímos $x = 2{,}4545\ldots$: as caudas são idênticas e se cancelam:
$$100x - x = 245{,}4545\ldots - 2{,}4545\ldots = 243.$$
3. Logo $99x = 243$ e $x = \frac{243}{99} = \frac{27}{11}$ (dividindo por $9$).

Confira: $27 \div 11 = 2{,}4545\ldots$ ✓`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — dízima composta',
      md: String.raw`Escreva $y = 0{,}3\overline{18} = 0{,}31818\ldots$ como fração irredutível.`,
      solucao: String.raw`Agora há anteperíodo ($3$, um algarismo) e período ($18$, dois algarismos).

1. Leve a vírgula para depois do anteperíodo: $10y = 3{,}1818\ldots$
2. Leve a vírgula para depois de um período inteiro a mais: $1000y = 318{,}1818\ldots$
3. Subtraia: $1000y - 10y = 318 - 3 = 315$, logo $990y = 315$.
4. $y = \frac{315}{990} = \frac{7}{22}$ (dividindo por $45$).

**Regra prática ("geratriz"):** numerador = (anteperíodo seguido do período) − (anteperíodo) $= 318 - 3$; denominador = tantos $9$ quantos algarismos do período, seguidos de tantos $0$ quantos algarismos do anteperíodo $= 990$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**$0{,}999\ldots = 1$, exatamente.** Não é "quase $1$". Pelo método: $x = 0{,}\overline{9}$, $10x = 9{,}\overline{9}$, $9x = 9$, $x = 1$. Outra forma: $\frac{1}{3} = 0{,}\overline{3}$; multiplicando por $3$, $1 = 0{,}\overline{9}$. Consequência: alguns números têm **duas** representações decimais ($0{,}5 = 0{,}4\overline{9}$). Isso só acontece com decimais finitas.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Fórmula geral da geratriz',
      md: String.raw`Se o período é formado pelos algarismos $a_1 a_2 \ldots a_k$ e $A$ é o inteiro escrito por eles, então
$$0{,}\overline{a_1 a_2 \ldots a_k} = \frac{A}{10^k - 1} = \frac{A}{\underbrace{99\ldots9}_{k}}.$$`,
      prova: String.raw`Seja $x = 0{,}\overline{a_1 \ldots a_k}$. Multiplicar por $10^k$ desloca a vírgula exatamente um período: $10^k x = A{,}\overline{a_1 \ldots a_k} = A + x$. Logo $(10^k - 1)x = A$.

Para quem prefere séries: $x = \frac{A}{10^k} + \frac{A}{10^{2k}} + \cdots$ é uma progressão geométrica de razão $\frac{1}{10^k}$, cuja soma é $\frac{A/10^k}{1 - 1/10^k} = \frac{A}{10^k - 1}$. As duas provas dizem a mesma coisa.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`A fração geratriz de $0{,}1\overline{2} = 0{,}1222\ldots$ é:`,
      opcoes: [String.raw`$\frac{12}{99}$`, String.raw`$\frac{11}{90}$`, String.raw`$\frac{12}{90}$`, String.raw`$\frac{1}{9}$`],
      correta: 1,
      explicacao: String.raw`Numerador $12 - 1 = 11$; denominador: um $9$ (período de $1$ algarismo) e um $0$ (anteperíodo de $1$ algarismo): $\frac{11}{90}$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Densidade dos racionais',
      md: String.raw`Entre dois racionais distintos sempre existe outro racional. Consequentemente, entre dois racionais distintos existem **infinitos** racionais.`,
      prova: String.raw`Sejam $r < s$ racionais. A média $m = \frac{r + s}{2}$ é racional (fechamento: soma e divisão por $2$). E está entre eles:
$$r = \frac{r + r}{2} < \frac{r + s}{2} < \frac{s + s}{2} = s.$$

Para "infinitos": aplique de novo entre $r$ e $m$, obtendo $m_2$; depois entre $r$ e $m_2$, obtendo $m_3$; e assim por diante. Obtemos $s > m > m_2 > m_3 > \cdots > r$, todos distintos e racionais. Se houvesse só uma quantidade finita de racionais entre $r$ e $s$, o menor deles, $t$, teria a média $\frac{r + t}{2}$ ainda menor e também entre $r$ e $s$ — absurdo.

**Moral:** em $\mathbb{Q}$ não existe "o próximo número". Não há sucessor como em $\mathbb{N}$.`,
    },
    {
      tipo: 'texto',
      md: String.raw`Veja a densidade acontecendo: no widget abaixo, comece com dois racionais e vá inserindo médias. Dê zoom e repare que **sempre** cabe mais um, por mais perto que os pontos estejam.`,
    },
    { tipo: 'widget', widget: 'DensidadeRacionais' },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 440 130" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="70" x2="420" y2="70" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="70" r="6" fill="var(--accent)"/><circle cx="400" cy="70" r="6" fill="var(--accent)"/><text x="30" y="100" fill="currentColor" font-size="14">r = 1/3</text><text x="372" y="100" fill="currentColor" font-size="14">s = 1/2</text><circle cx="220" cy="70" r="5" fill="var(--accent-2)"/><text x="200" y="100" fill="currentColor" font-size="13">5/12</text><circle cx="130" cy="70" r="4" fill="var(--accent-2)"/><text x="112" y="100" fill="currentColor" font-size="12">3/8</text><circle cx="85" cy="70" r="3.5" fill="var(--accent-2)"/><text x="70" y="50" fill="currentColor" font-size="11">17/48</text><circle cx="62" cy="70" r="3" fill="var(--accent-2)"/><path d="M40 60 Q220 10 400 60" fill="none" stroke="var(--ink-2)" stroke-dasharray="4 4"/><path d="M40 62 Q130 30 220 62" fill="none" stroke="var(--ink-2)" stroke-dasharray="4 4"/><path d="M40 64 Q85 45 130 64" fill="none" stroke="var(--ink-2)" stroke-dasharray="4 4"/></svg>`,
      legenda: 'Médias sucessivas entre 1/3 e 1/2: 5/12, depois 3/8, depois 17/48, ... Os pontos se acumulam perto de 1/3 sem nunca acabar.',
    },
    {
      tipo: 'dica',
      md: String.raw`Para achar um racional entre dois decimais "parecidos", olhe a primeira casa em que eles diferem. Entre $0{,}1234$ e $0{,}1235$ estão, por exemplo, $0{,}12345$ e $0{,}123401$. Para frações, além da média, vale a **mediante**: se $\frac{a}{b} < \frac{c}{d}$ (com $b, d > 0$), então $\frac{a}{b} < \frac{a + c}{b + d} < \frac{c}{d}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quantos números racionais existem entre $\frac{2}{7}$ e $\frac{3}{7}$?`,
      opcoes: ['Nenhum', 'Exatamente um', 'Exatamente seis', 'Infinitos'],
      correta: 3,
      explicacao: String.raw`Pela densidade, há infinitos. Exemplos: $\frac{5}{14}$ (média), $\frac{4}{14} < \frac{9}{28} < \frac{10}{28}$, etc. Não existe "o racional seguinte" a $\frac{2}{7}$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Princípio da indução: base e passo (P(n) implica P(n+1))', termos: ['inducao', 'base', 'passo', 'hipotese de inducao', 'boa ordenacao'] },
    { ideia: 'Q é fechado para as quatro operações (divisão por não nulo)', termos: ['fechado', 'operacoes', 'racional', 'p/q'] },
    { ideia: 'Fração irredutível tem decimal finita se e só se o denominador é da forma 2^m 5^n', termos: ['decimal finita', '2 e 5', 'irredutivel', 'denominador', '10^k'] },
    { ideia: 'Toda fração gera decimal finita ou periódica, pelo argumento dos restos (casa dos pombos)', termos: ['restos', 'casa dos pombos', 'periodica', 'periodo', 'repete'] },
    { ideia: 'Conversão de dízima em fração: multiplicar por potência de 10 e subtrair', termos: ['geratriz', 'multiplicar por 10', 'subtrair', '99', 'anteperiodo'] },
    { ideia: '0,999... = 1', termos: ['0,999', '0,9 periodico', 'igual a 1'] },
    { ideia: 'Densidade: entre dois racionais existe outro (a média), logo infinitos', termos: ['densidade', 'denso', 'media', 'infinitos racionais', 'entre dois'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Conjuntos numéricos', md: String.raw`$\mathbb{N} = \{1, 2, 3, \dots\} \subset \mathbb{Z} \subset \mathbb{Q} = \{p/q : p, q \in \mathbb{Z},\ q \neq 0\}$.` },
      { nome: 'Igualdade de frações', md: String.raw`$\frac{a}{b} = \frac{c}{d} \iff ad = bc$. Forma irredutível: $q > 0$, $\text{mdc}(p,q) = 1$ (única).` },
      { nome: 'Indução', md: String.raw`$P(1)$ e $[\forall n:\ P(n) \Rightarrow P(n+1)]$ implicam $\forall n:\ P(n)$.` },
      { nome: 'Boa ordenação', md: String.raw`Todo subconjunto não vazio de $\mathbb{N}$ tem menor elemento.` },
      { nome: 'Dízima periódica', md: String.raw`Simples: $0{,}\overline{a_1 \ldots a_k}$; composta: $0{,}b_1 \ldots b_j \overline{a_1 \ldots a_k}$ (anteperíodo $b_1\ldots b_j$).` },
      { nome: 'Densidade', md: String.raw`$X$ é denso em $\mathbb{R}$ se entre dois reais distintos sempre há um elemento de $X$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Decimal finita', md: String.raw`$p/q$ irredutível tem decimal finita $\iff q = 2^m 5^n$.` },
      { tipo: 'Teorema', nome: 'Periodicidade', md: String.raw`Toda fração tem decimal finita ou periódica; período de $p/q$ tem no máximo $q - 1$ algarismos.` },
      { tipo: 'Fórmula', nome: 'Geratriz simples', md: String.raw`$0{,}\overline{a_1 \ldots a_k} = \frac{A}{10^k - 1}$ ($A$ = inteiro formado pelo período).` },
      { tipo: 'Fórmula', nome: 'Geratriz composta', md: String.raw`$0{,}B\overline{A} = \frac{\overline{BA} - B}{\underbrace{9\ldots9}_{k}\underbrace{0\ldots0}_{j}}$, $k$ = algarismos do período, $j$ = do anteperíodo.` },
      { tipo: 'Proposição', nome: 'Representação dupla', md: String.raw`$0{,}\overline{9} = 1$; só decimais finitas têm duas representações ($0{,}5 = 0{,}4\overline{9}$).` },
      { tipo: 'Teorema', nome: 'Densidade de Q', md: String.raw`$r < s$ em $\mathbb{Q} \Rightarrow r < \frac{r+s}{2} < s$; há infinitos racionais entre $r$ e $s$.` },
      { tipo: 'Propriedade', nome: 'Mediante', md: String.raw`$\frac{a}{b} < \frac{c}{d}$ ($b,d>0$) $\Rightarrow \frac{a}{b} < \frac{a+c}{b+d} < \frac{c}{d}$.` },
      { tipo: 'Fórmula', nome: 'Soma dos ímpares', md: String.raw`$1 + 3 + \cdots + (2n-1) = n^2$.` },
    ],
    dicas: [
      String.raw`Antes de aplicar o critério $2^m 5^n$, **simplifique** a fração.`,
      String.raw`Dízima → fração: multiplique por $10^j$ e por $10^{j+k}$ e subtraia; as caudas se cancelam.`,
      String.raw`Algarismo na posição $N$ de uma dízima de período $k$: olhe o resto de $N$ (descontado o anteperíodo) por $k$.`,
      String.raw`Para provar que algo se repete, pense em "finitos restos possíveis" (casa dos pombos).`,
      String.raw`Na indução, escreva explicitamente $P(n)$, a base, a hipótese e o que se quer em $P(n+1)$.`,
    ],
    erros: [
      String.raw`Achar que $0{,}\overline{9}$ é "um pouco menor" que $1$.`,
      String.raw`Aplicar o critério da decimal finita a fração não irredutível ($\frac{3}{6}$ é finita).`,
      String.raw`Na dízima composta, usar só noves no denominador (esquecer os zeros do anteperíodo).`,
      String.raw`Na indução, verificar o passo mas esquecer a base (ou vice-versa).`,
    ],
  },
  questoes: [
    {
      id: 'fn-nr-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A fração geratriz de $0{,}\overline{45}$ é:`,
      opcoes: [String.raw`$\frac{45}{100}$`, String.raw`$\frac{9}{20}$`, String.raw`$\frac{5}{11}$`, String.raw`$\frac{45}{90}$`, String.raw`$\frac{4}{9}$`],
      correta: 2,
      solucao: String.raw`$x = 0{,}\overline{45}$, $100x = 45{,}\overline{45}$, $99x = 45$, $x = \frac{45}{99} = \frac{5}{11}$.`,
    },
    {
      id: 'fn-nr-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Escreva $0{,}1\overline{2} = 0{,}1222\ldots$ como fração irredutível (responda na forma $a/b$).`,
      resposta: '11/90',
      solucao: String.raw`$10x = 1{,}\overline{2}$ e $100x = 12{,}\overline{2}$. Subtraindo: $90x = 11$, $x = \frac{11}{90}$.`,
    },
    {
      id: 'fn-nr-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das frações abaixo possui representação decimal finita?`,
      opcoes: [String.raw`$\frac{7}{40}$`, String.raw`$\frac{3}{14}$`, String.raw`$\frac{5}{6}$`, String.raw`$\frac{1}{30}$`, String.raw`$\frac{8}{45}$`],
      correta: 0,
      solucao: String.raw`$40 = 2^3 \cdot 5$, logo $\frac{7}{40} = \frac{175}{1000} = 0{,}175$. As demais (irredutíveis) têm denominador com fator $3$ ou $7$.`,
    },
    {
      id: 'fn-nr-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o $2023$º algarismo após a vírgula na representação decimal de $\frac{1}{7}$?`,
      resposta: 1,
      solucao: String.raw`$\frac{1}{7} = 0{,}\overline{142857}$, período de tamanho $6$. Como $2023 = 6 \cdot 337 + 1$, o $2023$º algarismo é o $1$º do período: $1$.`,
    },
    {
      id: 'fn-nr-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Escrevendo $2{,}\overline{45}$ na forma irredutível $\frac{p}{q}$, quanto vale $p + q$?`,
      resposta: 38,
      solucao: String.raw`$99x = 245 - 2 = 243$, $x = \frac{243}{99} = \frac{27}{11}$; $p + q = 38$.`,
    },
    {
      id: 'fn-nr-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Sobre o número $x = 0{,}999\ldots$ (dízima com período $9$), é correto afirmar:`,
      opcoes: [String.raw`$x < 1$, pois sempre falta um pouco.`, String.raw`$x = 1$.`, String.raw`$x$ é irracional.`, String.raw`$x$ não é um número real.`, String.raw`$x = \frac{9}{10}$.`],
      correta: 1,
      solucao: String.raw`$10x - x = 9{,}\overline{9} - 0{,}\overline{9} = 9$, logo $x = 1$.`,
    },
    {
      id: 'fn-nr-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual dos números abaixo está estritamente entre $\frac{1}{3}$ e $\frac{1}{2}$?`,
      opcoes: [String.raw`$\frac{1}{4}$`, String.raw`$\frac{5}{12}$`, String.raw`$\frac{3}{5}$`, String.raw`$\frac{2}{7}$`, String.raw`$\frac{1}{2}$`],
      correta: 1,
      solucao: String.raw`$\frac{5}{12}$ é a média: $\frac{1}{2}\left(\frac{4}{12} + \frac{6}{12}\right) = \frac{5}{12}$, e $\frac{4}{12} < \frac{5}{12} < \frac{6}{12}$. (A mediante $\frac{1+1}{3+2} = \frac{2}{5}$ também estaria entre eles.) As demais: $\frac{1}{4}, \frac{2}{7} < \frac{1}{3}$; $\frac{3}{5} > \frac{1}{2}$; e $\frac{1}{2}$ não está estritamente entre.`,
    },
    {
      id: 'fn-nr-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos algarismos tem o período da dízima de $\frac{1}{41}$?`,
      resposta: 5,
      solucao: String.raw`$41 \cdot 2439 = 99999 = 10^5 - 1$, logo $\frac{1}{41} = \frac{2439}{99999} = 0{,}\overline{02439}$. E nenhum $10^k - 1$ com $k < 5$ ($9, 99, 999, 9999$) é múltiplo de $41$. Período: $5$ algarismos.`,
    },
    {
      id: 'fn-nr-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Escrevendo $0{,}3\overline{18}$ como fração irredutível $\frac{p}{q}$, quanto vale $p + q$?`,
      resposta: 29,
      solucao: String.raw`$1000x - 10x = 318 - 3 = 315$, $x = \frac{315}{990} = \frac{7}{22}$; $p + q = 29$.`,
    },
    {
      id: 'fn-nr-q10', tipo: 'num', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Para quantos inteiros $n$ com $1 \le n \le 50$ a fração $\frac{1}{n}$ tem representação decimal finita (considerando inteiros como decimais finitas)?`,
      resposta: 12,
      solucao: String.raw`Precisamos de $n = 2^a 5^b \le 50$: $1, 2, 4, 8, 16, 32$ (seis), $5, 10, 20, 40$ (quatro), $25, 50$ (dois). Total: $12$.`,
    },
    {
      id: 'fn-nr-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Seja $\frac{p}{q}$ irredutível com $q = 2^3 \cdot 5 \cdot 7$. Sobre sua representação decimal, é correto afirmar que ela é:`,
      opcoes: [
        'finita, com 3 casas decimais',
        'periódica simples, com período de no máximo 6 algarismos',
        'periódica composta, com anteperíodo de 3 algarismos',
        'periódica composta, com anteperíodo de 1 algarismo',
        'não periódica, pois o denominador tem três primos distintos',
      ],
      correta: 2,
      solucao: String.raw`Escreva $\frac{p}{q} = \frac{1}{10^3} \cdot \frac{25p}{7}$, pois $q = 280$ e $\frac{p}{280} = \frac{25p}{7000}$. A parte $\frac{25p}{7}$ não é inteira ($7 \nmid 25p$) e gera período (de $6$ algarismos); dividir por $10^3$ desloca a vírgula $3$ casas, criando um anteperíodo de $3$ algarismos. Em geral, o anteperíodo tem $\max(m, n)$ algarismos quando $q = 2^m 5^n q'$ com $q' > 1$ coprimo com $10$. Ex.: $\frac{1}{280} = 0{,}003\overline{571428}$.`,
    },
    {
      id: 'fn-nr-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove, por indução, que $1 + 3 + 5 + \cdots + (2n - 1) = n^2$ para todo $n \in \mathbb{N}$.`,
      valor: 1.0,
      solucao: String.raw`Base: $n = 1$: $1 = 1^2$. Passo: supondo $1 + \cdots + (2n-1) = n^2$, somamos $2n + 1$: $n^2 + 2n + 1 = (n+1)^2$, que é a afirmação para $n + 1$. Pelo princípio da indução, vale para todo $n$. ∎`,
      rubrica: ['0,25: verifica a base.', '0,25: enuncia corretamente a hipótese de indução.', '0,5: realiza o passo indutivo corretamente e conclui.'],
    },
    {
      id: 'fn-nr-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $\frac{p}{q}$ uma fração irredutível com $q > 0$. Prove que $\frac{p}{q}$ tem representação decimal finita se, e somente se, $q = 2^m 5^n$ para certos inteiros $m, n \geq 0$.`,
      itens: [
        { enunciado: '(a) Prove que, se $q = 2^m 5^n$, a decimal é finita.', valor: 0.5, solucao: String.raw`Com $k = \max(m,n)$, $\frac{p}{q} = \frac{p\, 2^{k-m} 5^{k-n}}{10^k}$, um inteiro dividido por $10^k$: decimal com no máximo $k$ casas.` },
        { enunciado: '(b) Prove a recíproca.', valor: 0.75, solucao: String.raw`Se $\frac{p}{q} = \frac{N}{10^k}$ com $N$ inteiro, então $p \cdot 10^k = Nq$, logo $q \mid p \cdot 10^k$. Como $\text{mdc}(p, q) = 1$, pelo lema de Euclides (generalizado) $q \mid 10^k = 2^k 5^k$. Pelo Teorema Fundamental da Aritmética, os fatores primos de $q$ estão entre $2$ e $5$: $q = 2^m 5^n$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. O ponto crucial em (b) é usar $\text{mdc}(p,q)=1$ para passar de $q \mid p \cdot 10^k$ para $q \mid 10^k$.`,
      rubrica: ['0,5: item (a), com a escolha explícita de $k$ e do fator multiplicativo.', '0,25: em (b), escreve $p \cdot 10^k = Nq$.', '0,25: usa a irredutibilidade para concluir $q \mid 10^k$.', '0,25: conclui sobre os fatores primos de $q$.'],
    },
    {
      id: 'fn-nr-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Prove que a representação decimal de qualquer fração $\frac{p}{q}$ (com $p, q$ inteiros positivos) é finita ou periódica, e que o período tem no máximo $q - 1$ algarismos.`,
      valor: 1.25,
      solucao: String.raw`No algoritmo da divisão, cada algarismo após a vírgula é obtido multiplicando o resto anterior por $10$ e dividindo por $q$: $10 r_{i} = q\, d_{i+1} + r_{i+1}$, com $0 \le r_{i+1} < q$. Se algum $r_i = 0$, a divisão termina (decimal finita). Caso contrário, todos os restos estão em $\{1, \dots, q-1\}$; considerando os $q$ restos $r_1, \dots, r_q$, pela casa dos pombos existem $i < j \le q$ com $r_i = r_j$. Como $(d_{i+1}, r_{i+1})$ é determinado unicamente por $r_i$, a sequência a partir de $j$ repete a sequência a partir de $i$: os algarismos $d_{i+1}, \dots, d_j$ se repetem indefinidamente. O período tem $j - i \le q - 1$ algarismos. ∎`,
      rubrica: ['0,25: descreve o algoritmo da divisão com restos entre $0$ e $q-1$.', '0,25: trata o caso de resto zero (finita).', '0,5: aplica a casa dos pombos para obter repetição de restos.', '0,25: justifica que a repetição de um resto implica a repetição dos algarismos e limita o período.'],
    },
    {
      id: 'fn-nr-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`(a) Prove que, se $r$ e $s$ são racionais com $r < s$, então existe um racional $t$ com $r < t < s$. (b) Conclua que entre $r$ e $s$ existem infinitos racionais.`,
      itens: [
        { enunciado: '(a)', valor: 0.5, solucao: String.raw`$t = \frac{r+s}{2}$ é racional (fechamento de $\mathbb{Q}$). De $r < s$ segue $2r < r + s < 2s$, ou seja, $r < t < s$.` },
        { enunciado: '(b)', valor: 0.75, solucao: String.raw`Suponha, por absurdo, que o conjunto $F$ dos racionais entre $r$ e $s$ seja finito. Ele é não vazio por (a); seja $t_0$ seu menor elemento. Por (a), existe racional $t_1$ com $r < t_1 < t_0$, e $t_1 \in F$ (pois $t_0 < s$), contradizendo a minimalidade de $t_0$. Logo $F$ é infinito.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,25: exibe $t$ racional (média ou mediante).', '0,25: verifica as desigualdades.', '0,75: argumento correto da infinitude (iteração bem justificada ou absurdo).'],
    },
    {
      id: 'fn-nr-q16', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O valor de $0{,}\overline{3} + 0{,}\overline{6} + 0{,}1\overline{6}$ é:`,
      opcoes: [String.raw`$\frac{7}{6}$`, String.raw`$1{,}1\overline{5}$`, String.raw`$\frac{19}{18}$`, String.raw`$\frac{6}{5}$`, String.raw`$1{,}\overline{16}$`],
      correta: 0,
      solucao: String.raw`$0{,}\overline{3} = \frac{1}{3}$, $0{,}\overline{6} = \frac{2}{3}$, $0{,}1\overline{6} = \frac{16 - 1}{90} = \frac{1}{6}$. Soma: $1 + \frac{1}{6} = \frac{7}{6}$.`,
    },
  ],
};
