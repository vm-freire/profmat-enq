// Módulo 3 — Sistemas de numeração e critérios de divisibilidade
const FIG_POSICIONAL = `<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg">
  <g fill="currentColor" font-size="15">
    <text x="20" y="28" fill="var(--ink-2)">O mesmo algarismo vale coisas diferentes conforme a posição:</text>
  </g>
  <g stroke="currentColor" stroke-width="1.5">
    <rect x="40" y="50" width="80" height="60" rx="4" fill="var(--card)" stroke="var(--accent)" stroke-width="2.5"/>
    <rect x="140" y="50" width="80" height="60" rx="4" fill="var(--card)"/>
    <rect x="240" y="50" width="80" height="60" rx="4" fill="var(--card)" stroke="var(--accent)" stroke-width="2.5"/>
    <rect x="340" y="50" width="80" height="60" rx="4" fill="var(--card)"/>
  </g>
  <g fill="currentColor" font-size="34" text-anchor="middle" font-weight="bold">
    <text x="80" y="93">2</text><text x="180" y="93">0</text><text x="280" y="93">2</text><text x="380" y="93">4</text>
  </g>
  <g stroke="var(--accent-2)" stroke-width="2" fill="none">
    <path d="M80 112 L80 140"/><path d="M180 112 L180 140"/><path d="M280 112 L280 140"/><path d="M380 112 L380 140"/>
  </g>
  <g fill="currentColor" font-size="14" text-anchor="middle">
    <text x="80" y="160">2 × 10³</text><text x="180" y="160">0 × 10²</text><text x="280" y="160">2 × 10¹</text><text x="380" y="160">4 × 10⁰</text>
    <text x="80" y="182" fill="var(--ink-2)">= 2000</text><text x="180" y="182" fill="var(--ink-2)">= 0</text><text x="280" y="182" fill="var(--ink-2)">= 20</text><text x="380" y="182" fill="var(--ink-2)">= 4</text>
  </g>
  <g fill="var(--accent)" font-size="13" text-anchor="middle">
    <text x="230" y="204">os dois "2" valem 2000 e 20: a POSIÇÃO decide o valor</text>
  </g>
</svg>`;

export default {
  id: 'numeracao',
  titulo: 'Sistemas de numeração e critérios de divisibilidade',
  nivel: 2,
  duracao: 45,
  resumo: 'Como escrever números em qualquer base, converter entre bases e por que os critérios de divisibilidade (por 2, 3, 4, 5, 7, 8, 9, 11, 13...) funcionam.',
  objetivos: [
    'Entender o sistema posicional e escrever um número em qualquer base b ≥ 2.',
    'Converter números entre a base 10 e outras bases (divisões sucessivas e soma de potências).',
    'Demonstrar a existência e unicidade da representação em base b.',
    'Demonstrar os critérios de divisibilidade por 2, 3, 4, 5, 8, 9, 10 e 11.',
    'Usar o truque do 1001 = 7 · 11 · 13 e adaptar critérios para outras bases.',
    'Resolver problemas de "algarismos desconhecidos" típicos do ENQ.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Dez dedos, dez algarismos',
      md: String.raw`Por que escrevemos números usando exatamente dez símbolos, $0, 1, 2, \dots, 9$? A resposta mais honesta é: porque temos dez dedos. Não há nada de especial no número dez do ponto de vista matemático.

O que é genial no nosso sistema não é o dez — é a **ideia posicional**: o mesmo algarismo vale coisas diferentes conforme o lugar em que aparece. No número $2024$, o primeiro "2" vale dois mil e o segundo vale vinte.

Quando escrevemos $2024$, estamos, na verdade, abreviando uma soma:
$$2024 = 2\cdot 10^3 + 0 \cdot 10^2 + 2 \cdot 10^1 + 4 \cdot 10^0.$$

Neste módulo vamos fazer duas coisas:
1. Trocar o $10$ por qualquer número $b \ge 2$ (a **base**) e ver que tudo continua funcionando.
2. Usar essa escrita para entender, de verdade, **por que** os critérios de divisibilidade que aprendemos na escola funcionam.`,
    },
    {
      tipo: 'figura',
      svg: FIG_POSICIONAL,
      legenda: 'No sistema posicional, cada casa vale uma potência da base. Os dois algarismos 2 de 2024 valem 2000 e 20.',
    },
    {
      tipo: 'definicao',
      titulo: 'Representação na base b',
      md: String.raw`Seja $b \ge 2$ um inteiro. Dizemos que o número natural $n$ está escrito na **base $b$** como
$$n = (a_k a_{k-1} \dots a_1 a_0)_b$$
quando
$$n = a_k b^k + a_{k-1} b^{k-1} + \dots + a_1 b + a_0,$$
com cada **algarismo** $a_i$ satisfazendo $0 \le a_i \le b-1$ e $a_k \neq 0$.

Exemplos:
- Base $2$ (binária): algarismos $0$ e $1$. $(1011)_2 = 8 + 0 + 2 + 1 = 11$.
- Base $5$: algarismos $0, \dots, 4$. $(243)_5 = 2 \cdot 25 + 4 \cdot 5 + 3 = 73$.
- Base $16$ (hexadecimal): usamos $A = 10, B = 11, \dots, F = 15$. $(FF)_{16} = 15 \cdot 16 + 15 = 255$.

Quando não indicamos a base, ela é $10$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — Da base b para a base 10',
      md: String.raw`Escreva na base $10$ os números $(1203)_5$ e $(2A3)_{16}$.`,
      solucao: String.raw`Basta "abrir" a soma de potências.

**$(1203)_5$:** as posições, da direita para a esquerda, valem $5^0 = 1$, $5^1 = 5$, $5^2 = 25$, $5^3 = 125$.
$$(1203)_5 = 1 \cdot 125 + 2 \cdot 25 + 0 \cdot 5 + 3 \cdot 1 = 125 + 50 + 0 + 3 = 178.$$

**$(2A3)_{16}$:** lembre que $A = 10$. As posições valem $1$, $16$ e $256$.
$$(2A3)_{16} = 2 \cdot 256 + 10 \cdot 16 + 3 = 512 + 160 + 3 = 675.$$

**Macete (esquema de Horner):** em vez de calcular potências, vá multiplicando pela base e somando o próximo algarismo. Para $(1203)_5$: $1 \to 1\cdot 5 + 2 = 7 \to 7 \cdot 5 + 0 = 35 \to 35 \cdot 5 + 3 = 178$.`,
    },
    {
      tipo: 'texto',
      titulo: 'O caminho de volta: divisões sucessivas',
      md: String.raw`E se quisermos escrever $2024$ na base $2$? A chave é perceber o que significa o **último algarismo**.

Se $n = a_k b^k + \dots + a_1 b + a_0$, então
$$n = b\,(a_k b^{k-1} + \dots + a_1) + a_0, \qquad 0 \le a_0 < b.$$
Isso é exatamente a **divisão euclidiana** de $n$ por $b$! Logo:

> o último algarismo $a_0$ é o **resto** da divisão de $n$ por $b$, e o quociente é o número $(a_k \dots a_1)_b$ — o próprio $n$ "sem o último algarismo".

Repetindo o processo com o quociente, obtemos $a_1$, depois $a_2$, e assim por diante, até o quociente zerar. Os algarismos saem **de trás para frente**: lemos os restos de baixo para cima.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — 2024 na base 2 e na base 8',
      md: String.raw`Escreva $2024$ nas bases $2$ e $8$.`,
      solucao: String.raw`**Base 2.** Dividimos sucessivamente por $2$ e anotamos os restos:

| divisão | quociente | resto |
|---|---|---|
| $2024 \div 2$ | $1012$ | $0$ |
| $1012 \div 2$ | $506$ | $0$ |
| $506 \div 2$ | $253$ | $0$ |
| $253 \div 2$ | $126$ | $1$ |
| $126 \div 2$ | $63$ | $0$ |
| $63 \div 2$ | $31$ | $1$ |
| $31 \div 2$ | $15$ | $1$ |
| $15 \div 2$ | $7$ | $1$ |
| $7 \div 2$ | $3$ | $1$ |
| $3 \div 2$ | $1$ | $1$ |
| $1 \div 2$ | $0$ | $1$ |

Lendo os restos de baixo para cima: $2024 = (11111101000)_2$.

**Base 8.** $2024 = 8 \cdot 253 + 0$; $253 = 8 \cdot 31 + 5$; $31 = 8 \cdot 3 + 7$; $3 = 8 \cdot 0 + 3$. Logo $2024 = (3750)_8$.

**Conferência:** $3 \cdot 512 + 7 \cdot 64 + 5 \cdot 8 + 0 = 1536 + 448 + 40 = 2024$. (confere)

**Curiosidade:** como $8 = 2^3$, basta agrupar os bits de $3$ em $3$ a partir da direita: $11\,|\,111\,|\,101\,|\,000 \to 3\,|\,7\,|\,5\,|\,0$.`,
    },
    {
      tipo: 'widget',
      widget: 'ConversorBases',
      props: { inicial: 2024, base: 2 },
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quanto vale $(101101)_2$ na base 10?`,
      opcoes: ['$37$', '$45$', '$54$', '$90$'],
      correta: 1,
      explicacao: String.raw`$(101101)_2 = 32 + 0 + 8 + 4 + 0 + 1 = 45$. (O valor $90$ seria $(1011010)_2$: acrescentar um zero à direita, na base 2, multiplica por 2.)`,
    },
    {
      tipo: 'teorema',
      titulo: 'Existência e unicidade da representação',
      md: String.raw`Seja $b \ge 2$. Todo natural $n \ge 1$ se escreve **de modo único** como
$$n = a_k b^k + \dots + a_1 b + a_0, \quad 0 \le a_i \le b-1, \ a_k \neq 0.$$`,
      prova: String.raw`**Existência (indução forte em $n$).** Se $n < b$, basta tomar $k = 0$ e $a_0 = n$. Suponha agora $n \ge b$ e que todo natural $m$ com $1 \le m < n$ tenha representação. Pela divisão euclidiana, $n = bq + r$ com $0 \le r < b$. Como $n \ge b$, temos $q \ge 1$; e como $b \ge 2$, $q \le n/b < n$. Pela hipótese de indução, $q = c_j b^j + \dots + c_0$. Então
$$n = b q + r = c_j b^{j+1} + \dots + c_0 b + r,$$
que é uma representação de $n$ (com algarismos $c_j, \dots, c_0, r$, todos entre $0$ e $b-1$).

**Unicidade.** Suponha $n = a_k b^k + \dots + a_0 = c_j b^j + \dots + c_0$. Olhando as duas expressões como $n = b(\dots) + a_0$ e $n = b(\dots) + c_0$, ambas são divisões euclidianas de $n$ por $b$ (pois $0 \le a_0, c_0 < b$). Pela **unicidade do resto** na divisão euclidiana, $a_0 = c_0$ e os quocientes coincidem: $a_k b^{k-1} + \dots + a_1 = c_j b^{j-1} + \dots + c_1$. Esse quociente é menor que $n$, então (por indução forte) suas representações são iguais, ou seja, $k = j$ e $a_i = c_i$ para todo $i$.

**Comentário:** a prova é o próprio algoritmo das divisões sucessivas! A existência diz que ele funciona; a unicidade diz que qualquer outro método dará a mesma resposta.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Quantos algarismos?** $n$ tem exatamente $k$ algarismos na base $b$ se, e somente se, $b^{k-1} \le n < b^k$. Por exemplo, $2^{10} = 1024 = (10000000000)_2$ tem $11$ algarismos em binário. Um "1" seguido de $k$ zeros na base $b$ vale sempre $b^k$; e $k$ algarismos iguais a $b - 1$ valem $b^k - 1$ — o análogo de $999 = 10^3 - 1$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Agora, os critérios: a ideia por trás de tudo',
      md: String.raw`Na escola aprendemos "regras": um número é divisível por $3$ se a soma dos algarismos for. Mas **por quê**? A resposta está na escrita posicional e em dois fatos simples:
$$10 = 9 + 1 \qquad \text{e} \qquad 10 = 11 - 1.$$

Veja o que acontece com as potências de $10$:
- $10 - 1 = 9$, $100 - 1 = 99$, $1000 - 1 = 999$, ... Todo número $10^k - 1 = 99\dots9$ é **múltiplo de 9** (e portanto de $3$).
- $10 + 1 = 11$, $100 - 1 = 99 = 9 \cdot 11$, $1000 + 1 = 1001 = 91 \cdot 11$, ... Em geral, $10^k - (-1)^k$ é **múltiplo de 11**.

Em outras palavras: $10^k$ deixa resto $1$ na divisão por $9$, e "se comporta como $(-1)^k$" na divisão por $11$. Os critérios são consequência direta disso.

Lembre também a propriedade básica (do módulo de divisibilidade): se $d \mid x$ e $d \mid y$, então $d \mid x \pm y$; e se $d \mid x$, então $d \mid cx$ para todo inteiro $c$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Critérios de divisibilidade por 9 e por 3',
      md: String.raw`Seja $n = (a_k \dots a_1 a_0)_{10}$ e $S = a_k + \dots + a_1 + a_0$ a soma de seus algarismos. Então $9 \mid n - S$. Consequentemente:
- $9 \mid n \iff 9 \mid S$;
- $3 \mid n \iff 3 \mid S$;
- mais ainda: $n$ e $S$ deixam o **mesmo resto** na divisão por $9$ (e por $3$).`,
      prova: String.raw`Subtraia $S$ de $n$, casa por casa:
$$n - S = a_k(10^k - 1) + a_{k-1}(10^{k-1} - 1) + \dots + a_1(10 - 1) + a_0(1 - 1).$$
Cada $10^i - 1 = 99\dots9$ (com $i$ noves) é múltiplo de $9$ (de fato, $10^i - 1 = (10-1)(10^{i-1} + \dots + 10 + 1)$). Logo cada parcela é múltipla de $9$, e a soma também: $9 \mid n - S$.

Agora, como $n = (n - S) + S$ e $9 \mid n - S$:
- se $9 \mid S$, então $9 \mid n$ (soma de múltiplos de 9);
- se $9 \mid n$, então $9 \mid n - (n - S) = S$.

Como $3 \mid 9$, também $3 \mid n - S$ e o mesmo raciocínio vale para $3$. Por fim, se $n - S = 9t$, a divisão de $n$ por $9$ e a de $S$ por $9$ diferem apenas por $t$ no quociente, logo têm o mesmo resto.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Critério de divisibilidade por 11',
      md: String.raw`Seja $n = (a_k \dots a_1 a_0)_{10}$ e $T = a_0 - a_1 + a_2 - a_3 + \dots + (-1)^k a_k$ a **soma alternada** dos algarismos, começando pelas unidades com sinal $+$. Então $11 \mid n - T$, e portanto
$$11 \mid n \iff 11 \mid T.$$`,
      prova: String.raw`Primeiro, um lema: $11 \mid 10^i - (-1)^i$ para todo $i \ge 0$.

- Se $i$ é par, $i = 2j$: $10^{2j} - 1 = 100^j - 1 = (100 - 1)(100^{j-1} + \dots + 1) = 99 \cdot (\dots)$, múltiplo de $11$.
- Se $i$ é ímpar, $i = 2j+1$: $10^{2j+1} + 1 = 10\cdot(10^{2j} - 1) + 11$, soma de dois múltiplos de $11$.

Agora, como no critério do $9$:
$$n - T = a_0(1 - 1) + a_1(10 + 1) + a_2(10^2 - 1) + a_3(10^3 + 1) + \dots = \sum_{i=0}^{k} a_i\,\big(10^i - (-1)^i\big).$$
Cada parcela é múltipla de $11$, logo $11 \mid n - T$. Daí $11 \mid n \iff 11 \mid T$, exatamente como antes.

**Exemplo:** $918\,082$: $T = 2 - 8 + 0 - 8 + 1 - 9 = -22$, múltiplo de $11$. Logo $11 \mid 918\,082$ (de fato, $918\,082 = 11 \cdot 83\,462$).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual é o resto da divisão de $987\,654\,321$ por $11$?`,
      opcoes: ['$0$', '$1$', '$5$', '$6$', '$9$'],
      correta: 2,
      explicacao: String.raw`Soma alternada a partir das unidades: $1 - 2 + 3 - 4 + 5 - 6 + 7 - 8 + 9 = 5$. Como $11 \mid n - T$, $n$ e $T = 5$ deixam o mesmo resto: $5$. (Cuidado: se $T$ der negativo, some múltiplos de $11$ até cair entre $0$ e $10$.)`,
    },
    {
      tipo: 'teorema',
      titulo: 'Critérios por 2, 5, 10, 4, 8 (e por potências de 2 e de 5)',
      md: String.raw`Seja $n = (a_k \dots a_1 a_0)_{10}$.
- $2 \mid n \iff 2 \mid a_0$; $\quad 5 \mid n \iff a_0 \in \{0, 5\}$; $\quad 10 \mid n \iff a_0 = 0$.
- $4 \mid n \iff 4 \mid (a_1 a_0)_{10}$ (o número formado pelos **dois** últimos algarismos).
- $8 \mid n \iff 8 \mid (a_2 a_1 a_0)_{10}$ (os **três** últimos).
- Em geral: $2^j \mid n \iff 2^j$ divide o número formado pelos $j$ últimos algarismos; idem para $5^j$.`,
      prova: String.raw`Escreva $n = 10^j \cdot Q + R$, onde $R = (a_{j-1}\dots a_0)_{10}$ é o número formado pelos $j$ últimos algarismos e $Q$ é "o que sobra à esquerda".

Como $10^j = 2^j \cdot 5^j$, temos $2^j \mid 10^j Q$ e $5^j \mid 10^j Q$. Logo
$$2^j \mid n \iff 2^j \mid n - 10^j Q = R,$$
e o mesmo para $5^j$. Os casos $j = 1, 2, 3$ dão os critérios por $2, 5$; $4, 25$; $8, 125$. Para o $10$: $10 \mid n \iff 2 \mid n$ e $5 \mid n \iff a_0$ é par e $a_0 \in \{0,5\} \iff a_0 = 0$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas clássicas:**
- O critério do $4$ olha os **dois** últimos algarismos, não só o último: $14$ termina em $4$ e não é múltiplo de $4$; $316$ é (pois $4 \mid 16$).
- "Soma dos algarismos" serve **apenas** para $3$ e $9$. Não serve para $27$: $1899$ tem soma $27$, mas $1899 = 27 \cdot 70 + 9$ não é múltiplo de $27$.
- Para $6$, $12$, $15$, $18$, $72$... combine critérios de fatores **primos entre si**: $72 = 8 \cdot 9$, logo $72 \mid n \iff 8 \mid n$ e $9 \mid n$. Não vale combinar fatores com fator comum: $4 \mid 12$ e $6 \mid 12$, mas $24 \nmid 12$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**O truque do 1001 (critério para 7, 11 e 13 de uma vez).** Note que $1001 = 7 \cdot 11 \cdot 13$ e $1000 = 1001 - 1$. Separe $n$ em blocos de $3$ algarismos a partir da direita e faça a **soma alternada dos blocos**. O resultado deixa o mesmo resto que $n$ na divisão por $7$, $11$ e $13$.

Exemplo: $n = 123\,456$. Blocos: $456 - 123 = 333$. Como $333 = 7 \cdot 47 + 4$, $\ 333 = 11 \cdot 30 + 3$ e $\ 333 = 13 \cdot 25 + 8$, os restos de $123\,456$ por $7, 11, 13$ são $4, 3, 8$.

Por quê? $123\,456 = 123 \cdot 1000 + 456 = 123 \cdot 1001 + (456 - 123)$, e $123 \cdot 1001$ é múltiplo de $7$, $11$ e $13$.`,
    },
    {
      tipo: 'widget',
      widget: 'CriteriosDivisibilidade',
      props: { inicial: 123456 },
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — Algarismos desconhecidos (estilo ENQ)',
      md: String.raw`Determine todos os algarismos $a$ e $b$ para os quais o número $\overline{42a8b}$ é divisível por $72$.`,
      solucao: String.raw`**Passo 1 — decompor.** $72 = 8 \cdot 9$ e $\text{mdc}(8, 9) = 1$, então $72 \mid n \iff 8 \mid n$ e $9 \mid n$.

**Passo 2 — critério do 8.** Os três últimos algarismos formam $\overline{a8b} = 100a + 80 + b$. Como $100a = 96a + 4a$ e $80 = 8\cdot 10$, precisamos $8 \mid 4a + b$. Em particular, $b$ tem de ser par.

**Passo 3 — critério do 9.** Soma dos algarismos: $4 + 2 + a + 8 + b = 14 + a + b$. Precisamos $9 \mid 14 + a + b$. Como $0 \le a + b \le 18$, temos $14 + a + b \in \{18, 27\}$, ou seja, $a + b = 4$ ou $a + b = 13$.

**Passo 4 — combinar.**
- $a + b = 4$, com $b$ par: $(4,0), (2,2), (0,4)$. Testando $8 \mid 4a + b$: $16$ (sim), $10$ (não), $4$ (não). Fica $(4, 0)$.
- $a + b = 13$, com $b$ par: $(9,4), (7,6), (5,8)$. Testando: $40$ (sim), $34$ (não), $28$ (não). Fica $(9, 4)$.

**Resposta:** $(a,b) = (4,0)$ ou $(9,4)$, isto é, os números $42\,480$ e $42\,984$. Conferindo: $42\,480 = 72 \cdot 590$ e $42\,984 = 72 \cdot 597$. (confere)`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`O número $\overline{3a7b}$ é divisível por $45$. Qual é o **maior** valor possível desse número?`,
      opcoes: ['$3375$', '$3870$', '$3975$', '$3780$', '$3970$'],
      correta: 1,
      explicacao: String.raw`$45 = 5 \cdot 9$. Por $5$: $b \in \{0, 5\}$. Por $9$: $3 + a + 7 + b = 10 + a + b$ múltiplo de $9$. Se $b = 0$: $a = 8$ (soma $18$) → $3870$. Se $b = 5$: $a + 15 \in \{18, 27\}$ dá $a = 3$ → $3375$. O maior é $3870$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Critérios em uma base qualquer',
      md: String.raw`Seja $b \ge 2$ e $n = (a_k \dots a_0)_b$. Então
- $(b - 1) \mid n \iff (b-1) \mid a_k + \dots + a_1 + a_0$ (soma dos algarismos);
- $(b + 1) \mid n \iff (b+1) \mid a_0 - a_1 + a_2 - \dots + (-1)^k a_k$ (soma alternada).`,
      prova: String.raw`É a mesma prova da base $10$, trocando $10$ por $b$:
- $b^i - 1 = (b - 1)(b^{i-1} + \dots + b + 1)$, logo $(b-1) \mid b^i - 1$ e $n - \sum a_i = \sum a_i (b^i - 1)$ é múltiplo de $b - 1$.
- $b^i - (-1)^i$ é múltiplo de $b + 1$: para $i$ par, $b^i - 1 = (b^2)^{i/2} - 1$ é múltiplo de $b^2 - 1 = (b-1)(b+1)$; para $i$ ímpar, $b^i + 1 = b(b^{i-1} - 1) + (b + 1)$. Logo $n - \sum (-1)^i a_i$ é múltiplo de $b + 1$.

**Moral:** o "9" e o "11" da base $10$ são, na verdade, $b - 1$ e $b + 1$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — Uma equação com bases',
      md: String.raw`Em que base $b$ vale a igualdade $(24)_b + (13)_b = (41)_b$?`,
      solucao: String.raw`Escrevemos tudo na base $10$:
$$(24)_b = 2b + 4, \quad (13)_b = b + 3, \quad (41)_b = 4b + 1.$$
A igualdade fica $3b + 7 = 4b + 1$, logo $b = 6$.

**Não esqueça de conferir a validade:** os algarismos usados ($1, 2, 3, 4$) precisam ser menores que $b$. Como $4 < 6$, está tudo certo. Checando: $(24)_6 = 16$, $(13)_6 = 9$, $(41)_6 = 25$ e $16 + 9 = 25$. (confere)`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`O número $(5432)_6$ é divisível por $5$?`,
      opcoes: [
        String.raw`Sim: a soma dos algarismos é $14$.`,
        String.raw`Não: a soma dos algarismos é $14$, que não é múltiplo de $5 = 6 - 1$.`,
        String.raw`Sim: o último algarismo é $2$, que é par.`,
        'Não é possível decidir sem converter para a base 10.',
      ],
      correta: 1,
      explicacao: String.raw`Na base $6$, o "critério do 9" vira critério do $5 = 6 - 1$: soma $5 + 4 + 3 + 2 = 14$, que deixa resto $4$ por $5$. Logo $(5432)_6$ também deixa resto $4$. Conferindo: $(5432)_6 = 1244 = 5 \cdot 248 + 4$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Sistema posicional: n = a_k b^k + ... + a_1 b + a_0 com 0 ≤ a_i ≤ b − 1', termos: ['posicional', 'potencias', 'base', 'algarismos', 'posicao'] },
    { ideia: 'Conversão para a base b por divisões sucessivas (restos lidos de baixo para cima)', termos: ['divisoes sucessivas', 'restos', 'de baixo para cima', 'converter', 'conversao'] },
    { ideia: 'Existência e unicidade da representação, ligada à unicidade da divisão euclidiana', termos: ['unicidade', 'existencia', 'unica', 'divisao euclidiana', 'inducao'] },
    { ideia: 'Critérios por 3 e 9: 10^k − 1 = 99...9 é múltiplo de 9, então n − S(n) é múltiplo de 9', termos: ['soma dos algarismos', '99', '10^k - 1', 'por 9', 'por 3'] },
    { ideia: 'Critério por 11: soma alternada, pois 10^k − (−1)^k é múltiplo de 11', termos: ['alternada', 'por 11', '-1', 'sinais alternados'] },
    { ideia: 'Critérios por 2^k e 5^k olham os k últimos algarismos, pois 10^k = 2^k · 5^k', termos: ['ultimos algarismos', 'dois ultimos', 'tres ultimos', 'por 4', 'por 8'] },
    { ideia: '1001 = 7 · 11 · 13: soma alternada de blocos de três algarismos', termos: ['1001', 'blocos', 'por 7', 'por 13'] },
    { ideia: 'Combinar critérios só com fatores primos entre si (ex.: 72 = 8 · 9)', termos: ['primos entre si', 'mdc', 'combinar', '72', 'fatores'] },
  ],
  questoes: [
    {
      id: 'ar-num-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O número $(101101)_2$, escrito na base $10$, é:`,
      opcoes: ['$37$', '$45$', '$54$', '$90$', '$101$'], correta: 1,
      solucao: String.raw`$(101101)_2 = 1\cdot 32 + 0 \cdot 16 + 1 \cdot 8 + 1 \cdot 4 + 0 \cdot 2 + 1 = 45$.`,
    },
    {
      id: 'ar-num-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Escreva $(1203)_5$ na base $10$.`,
      resposta: 178,
      solucao: String.raw`$1 \cdot 125 + 2 \cdot 25 + 0 \cdot 5 + 3 = 178$. (Horner: $1 \to 7 \to 35 \to 178$.)`,
    },
    {
      id: 'ar-num-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A representação de $100$ na base $3$ é:`,
      opcoes: ['$(10201)_3$', '$(10102)_3$', '$(1021)_3$', '$(10200)_3$', '$(11011)_3$'], correta: 0,
      solucao: String.raw`Divisões sucessivas por $3$: $100 = 3\cdot 33 + 1$; $33 = 3 \cdot 11 + 0$; $11 = 3 \cdot 3 + 2$; $3 = 3 \cdot 1 + 0$; $1 = 3 \cdot 0 + 1$. Lendo os restos de baixo para cima: $(10201)_3$. Conferindo: $81 + 0 + 18 + 0 + 1 = 100$.`,
    },
    {
      id: 'ar-num-q04', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O número $365$ escrito na base $7$ é:`,
      opcoes: ['$(1031)_7$', '$(1301)_7$', '$(1130)_7$', '$(1013)_7$', '$(731)_7$'], correta: 0,
      solucao: String.raw`$365 = 7 \cdot 52 + 1$; $52 = 7 \cdot 7 + 3$; $7 = 7 \cdot 1 + 0$; $1 = 7 \cdot 0 + 1$. Restos de baixo para cima: $(1031)_7$. Conferindo: $343 + 0 + 21 + 1 = 365$. (A alternativa $(731)_7$ nem é válida: $7$ não é algarismo da base $7$.)`,
    },
    {
      id: 'ar-num-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Escreva o número hexadecimal $(2A3)_{16}$ na base $10$ (lembre que $A = 10$).`,
      resposta: 675,
      solucao: String.raw`$2 \cdot 16^2 + 10 \cdot 16 + 3 = 512 + 160 + 3 = 675$.`,
    },
    {
      id: 'ar-num-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das afirmações abaixo é **verdadeira** para todo inteiro positivo $n$?`,
      opcoes: [
        String.raw`Se o último algarismo de $n$ é divisível por $4$, então $4 \mid n$.`,
        String.raw`Se a soma dos algarismos de $n$ é múltiplo de $27$, então $27 \mid n$.`,
        String.raw`Se $2 \mid n$ e $3 \mid n$, então $6 \mid n$.`,
        String.raw`Se $4 \mid n$ e $6 \mid n$, então $24 \mid n$.`,
        String.raw`Se $n$ termina em $5$, então $25 \mid n$.`,
      ], correta: 2,
      solucao: String.raw`Como $\text{mdc}(2,3) = 1$, $2 \mid n$ e $3 \mid n$ implicam $6 \mid n$. Contraexemplos para as outras: $14$ (termina em $4$, não é múltiplo de $4$); $1899$ (soma $27$, mas $1899 = 27 \cdot 70 + 9$); $12$ ($4 \mid 12$, $6 \mid 12$, $24 \nmid 12$); $15$ (termina em $5$, $25 \nmid 15$).`,
    },
    {
      id: 'ar-num-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O resto da divisão de $987\,654\,321$ por $11$ é:`,
      opcoes: ['$0$', '$1$', '$5$', '$6$', '$10$'], correta: 2,
      solucao: String.raw`Soma alternada dos algarismos começando pelas unidades: $1 - 2 + 3 - 4 + 5 - 6 + 7 - 8 + 9 = 5$. Como $11 \mid n - T$, o resto é $5$.`,
    },
    {
      id: 'ar-num-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o resto da divisão de $123\,456$ por $7$?`,
      resposta: 4,
      solucao: String.raw`Como $1000 = 1001 - 1$ e $7 \mid 1001$: $123\,456 = 123 \cdot 1001 + (456 - 123) = 123 \cdot 1001 + 333$. Logo o resto é o de $333$ por $7$: $333 = 7 \cdot 47 + 4$. Resto $4$.`,
    },
    {
      id: 'ar-num-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos pares de algarismos $(a, b)$ tornam o número $\overline{42a8b}$ divisível por $72$?`,
      opcoes: ['$0$', '$1$', '$2$', '$3$', '$4$'], correta: 2,
      solucao: String.raw`$72 = 8 \cdot 9$, com $\text{mdc}(8,9)=1$. Por $9$: $14 + a + b \in \{18, 27\}$, ou seja, $a + b \in \{4, 13\}$. Por $8$: $8 \mid \overline{a8b} = 100a + 80 + b$, o que equivale a $8 \mid 4a + b$. Testando: com $a + b = 4$ só $(4,0)$ funciona; com $a + b = 13$ só $(9,4)$. São $2$ pares: $42\,480$ e $42\,984$.`,
    },
    {
      id: 'ar-num-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O número $\overline{3a7b}$ é divisível por $45$. Qual é o maior valor possível desse número?`,
      resposta: 3870,
      solucao: String.raw`Por $5$: $b \in \{0,5\}$. Por $9$: $10 + a + b \in \{18, 27\}$. Com $b = 0$: $a = 8$, número $3870$. Com $b = 5$: $a = 3$, número $3375$ ($a=12$ é impossível). O maior é $3870 = 45 \cdot 86$.`,
    },
    {
      id: 'ar-num-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O número de cinco algarismos $\overline{a459b}$ é divisível por $88$. O valor de $a + b$ é:`,
      opcoes: ['$4$', '$6$', '$8$', '$10$', '$11$'], correta: 2,
      solucao: String.raw`$88 = 8 \cdot 11$, primos entre si. Por $8$: $8 \mid \overline{59b} = 590 + b$; como $590 = 8 \cdot 73 + 6$, precisamos $8 \mid 6 + b$, logo $b = 2$. Por $11$: soma alternada $b - 9 + 5 - 4 + a = a - 6$ (com $b=2$) deve ser múltiplo de $11$; como $1 \le a \le 9$, $a = 6$. Número: $64\,592 = 88 \cdot 734$. Então $a + b = 8$.`,
    },
    {
      id: 'ar-num-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Em que base $b$ vale a igualdade $(24)_b + (13)_b = (41)_b$?`,
      opcoes: ['$5$', '$6$', '$7$', '$8$', '$9$'], correta: 1,
      solucao: String.raw`$(2b + 4) + (b + 3) = 4b + 1 \Rightarrow b = 6$. Os algarismos $1,2,3,4$ são menores que $6$, logo a escrita é válida. Conferindo: $16 + 9 = 25$.`,
    },
    {
      id: 'ar-num-q13', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Quantos algarismos tem o número $2^{10}$ quando escrito na base $2$? E na base $4$?`,
      opcoes: ['$10$ e $5$', '$11$ e $6$', '$11$ e $5$', '$10$ e $6$', '$12$ e $6$'], correta: 1,
      solucao: String.raw`$2^{10}$ na base $2$ é um "1" seguido de dez zeros: $11$ algarismos. Na base $4$: $2^{10} = 4^5 = (100000)_4$, com $6$ algarismos. (Em geral, $n$ tem $k$ algarismos na base $b$ sse $b^{k-1} \le n < b^k$.)`,
    },
    {
      id: 'ar-num-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $n = (a_k a_{k-1} \dots a_1 a_0)_{10}$ um número natural e $S = a_0 + a_1 + \dots + a_k$ a soma de seus algarismos.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $9 \mid n - S$.`, valor: 0.5, solucao: String.raw`$n - S = \sum_{i=0}^{k} a_i (10^i - 1)$. Para cada $i \ge 1$, $10^i - 1 = (10 - 1)(10^{i-1} + \dots + 10 + 1) = 9\cdot(\dots)$, e para $i = 0$ a parcela é $0$. Logo cada parcela é múltipla de $9$, e a soma também.` },
        { enunciado: String.raw`(b) Conclua que $9 \mid n \iff 9 \mid S$ e que o mesmo vale para $3$.`, valor: 0.5, solucao: String.raw`Escreva $n = (n - S) + S$. Se $9 \mid S$, então $9 \mid n$ como soma de múltiplos de $9$. Se $9 \mid n$, então $9 \mid n - (n - S) = S$. Como $3 \mid 9$, temos $3 \mid n - S$ e o mesmo argumento vale com $3$.` },
        { enunciado: String.raw`(c) Determine o resto da divisão de $4\cdot 10^{50} + 7$ por $9$.`, valor: 0.25, solucao: String.raw`O número é escrito como um $4$, seguido de $49$ zeros, seguido de um $7$; a soma dos algarismos é $4 + 7 = 11$. Pelo item (a), $n$ e $S$ deixam o mesmo resto por $9$: o resto de $11$ por $9$ é $2$.` },
      ],
      valor: 1.25,
      solucao: String.raw`A ideia-chave é que $10 = 9 + 1$, de modo que cada potência $10^i$ "vale $1$" na divisão por $9$: $10^i - 1 = 99\dots9$.`,
      rubrica: [
        '0,25: escreve n − S como soma de a_i(10^i − 1).',
        '0,25: justifica que 10^i − 1 é múltiplo de 9 (fatoração ou 99...9).',
        '0,25: conclui a equivalência 9 | n ⟺ 9 | S nos dois sentidos.',
        '0,25: estende o resultado para 3 usando 3 | 9.',
        '0,25: calcula corretamente o resto 2 no item (c).',
      ],
    },
    {
      id: 'ar-num-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove o critério de divisibilidade por $11$: se $n = (a_k \dots a_1 a_0)_{10}$ e $T = a_0 - a_1 + a_2 - \dots + (-1)^k a_k$, então $11 \mid n$ se, e somente se, $11 \mid T$.`,
      valor: 1.25,
      solucao: String.raw`**Lema:** $11 \mid 10^i - (-1)^i$ para todo $i \ge 0$. Para $i = 0$: $1 - 1 = 0$. Para $i$ par, $i = 2j \ge 2$: $10^{2j} - 1 = 100^j - 1 = (100 - 1)(100^{j-1} + \dots + 1)$, múltiplo de $99 = 9 \cdot 11$. Para $i$ ímpar, $i = 2j + 1$: $10^{2j+1} + 1 = 10(10^{2j} - 1) + 11$, soma de múltiplos de $11$.

**Critério:** $n - T = \sum_{i=0}^k a_i \big(10^i - (-1)^i\big)$, soma de múltiplos de $11$; logo $11 \mid n - T$. Então, como $n = (n - T) + T$: se $11 \mid T$, $11 \mid n$; se $11 \mid n$, $11 \mid n - (n - T) = T$.`,
      rubrica: [
        '0,5: prova que 11 divide 10^i − (−1)^i (casos par e ímpar, ou indução).',
        '0,25: escreve n − T = Σ a_i(10^i − (−1)^i).',
        '0,25: conclui que 11 | n − T.',
        '0,25: deduz a equivalência nos dois sentidos.',
      ],
    },
    {
      id: 'ar-num-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $\overline{abc}$ um número de três algarismos ($a \neq 0$).`,
      itens: [
        { enunciado: String.raw`(a) Prove que o número de seis algarismos $\overline{abcabc}$ é divisível por $7$, por $11$ e por $13$.`, valor: 0.5, solucao: String.raw`$\overline{abcabc} = \overline{abc}\cdot 1000 + \overline{abc} = \overline{abc} \cdot 1001$, e $1001 = 7 \cdot 11 \cdot 13$. Logo $7$, $11$ e $13$ dividem $\overline{abcabc}$.` },
        { enunciado: String.raw`(b) Prove que $\overline{abc} - \overline{cba}$ é múltiplo de $99$ (aqui $c \neq 0$).`, valor: 0.5, solucao: String.raw`$\overline{abc} - \overline{cba} = (100a + 10b + c) - (100c + 10b + a) = 99a - 99c = 99(a - c)$.` },
        { enunciado: String.raw`(c) Use (b) para mostrar que, se $\overline{abc} - \overline{cba} = 297$, então $a - c = 3$, e dê um exemplo.`, valor: 0.25, solucao: String.raw`Por (b), $99(a - c) = 297$, logo $a - c = 3$. Exemplo: $512 - 215 = 297$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ambos os itens são aplicações diretas da escrita posicional: escreva o número como soma de potências de $10$ e fatore.`,
      rubrica: [
        '0,25: escreve abcabc = abc · 1001.',
        '0,25: fatora 1001 = 7 · 11 · 13 e conclui.',
        '0,5: expande abc − cba = 99(a − c).',
        '0,25: conclui a − c = 3 com exemplo válido.',
      ],
    },
    {
      id: 'ar-num-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $b \ge 2$ um inteiro e $n = (a_k \dots a_1 a_0)_b$ um número escrito na base $b$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $n$ é divisível por $b - 1$ se, e somente se, $a_0 + a_1 + \dots + a_k$ é divisível por $b - 1$.`, valor: 0.5, solucao: String.raw`$n - \sum a_i = \sum a_i (b^i - 1)$ e $b^i - 1 = (b - 1)(b^{i-1} + \dots + 1)$, então $(b - 1) \mid n - \sum a_i$. Daí $(b-1) \mid n \iff (b-1) \mid \sum a_i$.` },
        { enunciado: String.raw`(b) Prove que $n$ é divisível por $b + 1$ se, e somente se, $a_0 - a_1 + a_2 - \dots + (-1)^k a_k$ é divisível por $b + 1$.`, valor: 0.5, solucao: String.raw`Basta ver que $(b+1) \mid b^i - (-1)^i$. Para $i$ par, $b^i - 1 = (b^2)^{i/2} - 1$ é múltiplo de $b^2 - 1 = (b-1)(b+1)$. Para $i$ ímpar, $b^i + 1 = b(b^{i-1} - 1) + (b + 1)$, soma de múltiplos de $b + 1$. Então $n - \sum (-1)^i a_i = \sum a_i (b^i - (-1)^i)$ é múltiplo de $b+1$ e a equivalência segue.` },
        { enunciado: String.raw`(c) Decida, sem converter para a base $10$, se $(5432)_6$ é divisível por $5$ e por $7$.`, valor: 0.25, solucao: String.raw`Por $5 = 6 - 1$: soma $5+4+3+2 = 14$, não é múltiplo de $5$, então não. Por $7 = 6 + 1$: soma alternada $2 - 3 + 4 - 5 = -2$, não é múltiplo de $7$, então não. (De fato, $(5432)_6 = 1244 = 5 \cdot 248 + 4 = 7 \cdot 177 + 5$.)` },
      ],
      valor: 1.25,
      solucao: String.raw`Generalização dos critérios por $9$ e por $11$: na base $b$, eles viram critérios por $b - 1$ e por $b + 1$.`,
      rubrica: [
        '0,25: fatoração de b^i − 1 por (b − 1).',
        '0,25: conclusão do item (a).',
        '0,25: prova de que b + 1 divide b^i − (−1)^i.',
        '0,25: conclusão do item (b).',
        '0,25: aplicação correta em (c).',
      ],
    },
    {
      id: 'ar-num-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Prove que todo natural $n \ge 1$ admite uma representação na base $2$, isto é, $n = a_k 2^k + \dots + a_1 2 + a_0$ com $a_i \in \{0, 1\}$ e $a_k = 1$, e que essa representação é única.`,
      valor: 1.25,
      solucao: String.raw`**Existência (indução forte).** Para $n = 1$: $1 = (1)_2$. Suponha $n \ge 2$ e que todo $m$ com $1 \le m < n$ tenha representação. Divida: $n = 2q + r$, $r \in \{0, 1\}$. Então $1 \le q < n$ (pois $n \ge 2$). Por hipótese, $q = c_j 2^j + \dots + c_0$, e $n = c_j 2^{j+1} + \dots + c_0 \cdot 2 + r$ é uma representação de $n$.

**Unicidade.** Se $n = \sum a_i 2^i = \sum c_i 2^i$, então $n = 2(\dots) + a_0 = 2(\dots) + c_0$ com $a_0, c_0 \in \{0,1\}$; pela unicidade da divisão euclidiana por $2$, $a_0 = c_0$ e os quocientes são iguais. O quociente é menor que $n$, então, por indução forte, as demais "casas" também coincidem (incluindo o número de algarismos).`,
      rubrica: [
        '0,25: caso base e enunciado da hipótese de indução forte.',
        '0,25: usa a divisão euclidiana n = 2q + r e justifica 1 ≤ q < n.',
        '0,25: monta a representação de n a partir da de q.',
        '0,5: unicidade via unicidade do resto e indução.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Representação na base b', md: String.raw`$n = (a_k \dots a_0)_b \iff n = \sum_{i=0}^k a_i b^i$, com $0 \le a_i \le b - 1$ e $a_k \neq 0$.` },
      { nome: 'Algarismo / dígito', md: String.raw`Cada $a_i \in \{0, 1, \dots, b-1\}$; na base 16 usam-se $A=10, \dots, F=15$.` },
      { nome: 'Soma dos algarismos', md: String.raw`$S(n) = a_0 + a_1 + \dots + a_k$.` },
      { nome: 'Soma alternada', md: String.raw`$T(n) = a_0 - a_1 + a_2 - \dots + (-1)^k a_k$ (começando pelas unidades com $+$).` },
      { nome: 'Notação de algarismos', md: String.raw`$\overline{abc} = 100a + 10b + c$ (base 10).` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Existência e unicidade', md: String.raw`Para $b \ge 2$, todo $n \ge 1$ tem uma única representação na base $b$.` },
      { tipo: 'Proposição', nome: 'Algoritmo de conversão', md: String.raw`$a_0$ é o resto de $n$ por $b$; os demais algarismos são os de $\lfloor n/b \rfloor$. Divisões sucessivas, restos lidos de baixo para cima.` },
      { tipo: 'Proposição', nome: 'Número de algarismos', md: String.raw`$n$ tem $k$ algarismos na base $b \iff b^{k-1} \le n < b^k$.` },
      { tipo: 'Critério', nome: 'Por 3 e por 9', md: String.raw`$9 \mid n - S(n)$; logo $9 \mid n \iff 9 \mid S(n)$ e $3 \mid n \iff 3 \mid S(n)$ (mesmo resto).` },
      { tipo: 'Critério', nome: 'Por 11', md: String.raw`$11 \mid n - T(n)$; logo $11 \mid n \iff 11 \mid T(n)$. Base: $11 \mid 10^i - (-1)^i$.` },
      { tipo: 'Critério', nome: 'Por potências de 2 e de 5', md: String.raw`$2^j \mid n \iff 2^j$ divide o número dos $j$ últimos algarismos (idem $5^j$). Ex.: $4$ → 2 últimos; $8$ → 3 últimos.` },
      { tipo: 'Critério', nome: 'Por 7, 11, 13 (truque do 1001)', md: String.raw`$1001 = 7\cdot 11 \cdot 13$: a soma alternada dos blocos de 3 algarismos deixa o mesmo resto que $n$ por $7, 11, 13$.` },
      { tipo: 'Critério', nome: 'Em base b', md: String.raw`$(b-1) \mid n \iff (b-1) \mid \sum a_i$; $\ (b+1) \mid n \iff (b+1) \mid \sum (-1)^i a_i$.` },
      { tipo: 'Propriedade', nome: 'Combinação de critérios', md: String.raw`Se $\text{mdc}(m_1, m_2) = 1$: $m_1 m_2 \mid n \iff m_1 \mid n$ e $m_2 \mid n$.` },
      { tipo: 'Fórmula', nome: 'Potências da base', md: String.raw`Um "1" seguido de $k$ zeros na base $b$ vale $b^k$; $k$ algarismos iguais a $b-1$ valem $b^k - 1$.` },
    ],
    dicas: [
      String.raw`Horner para converter da base $b$ para a base 10: multiplique por $b$ e some o próximo algarismo.`,
      String.raw`Bases que são potências uma da outra ($2 \leftrightarrow 8$, $2 \leftrightarrow 16$): agrupe os bits de 3 em 3 ou de 4 em 4.`,
      String.raw`Algarismos desconhecidos: decomponha o divisor em fatores primos entre si ($72 = 8\cdot 9$, $88 = 8 \cdot 11$) e use as limitações $0 \le a, b \le 9$.`,
      String.raw`Em equações com base desconhecida, confira se todos os algarismos são menores que $b$.`,
      String.raw`Para provar critérios: escreva $n - (\text{expressão})$ como $\sum a_i(b^i - c_i)$ e mostre que cada $b^i - c_i$ é múltiplo do divisor.`,
    ],
    erros: [
      String.raw`O critério do $4$ usa os **dois** últimos algarismos (e o do $8$, os três), não apenas o último.`,
      String.raw`Soma dos algarismos só decide divisibilidade por $3$ e $9$ — não por $27$.`,
      String.raw`Não combine critérios de fatores com fator comum: $4 \mid n$ e $6 \mid n$ não implicam $24 \mid n$.`,
      String.raw`Na conversão por divisões sucessivas, os restos são lidos de **baixo para cima** (o primeiro resto é o algarismo das unidades).`,
    ],
  },
};
