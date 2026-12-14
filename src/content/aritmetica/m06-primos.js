// Módulo 6 — Números primos e Teorema Fundamental da Aritmética
const figArvore = String.raw`<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="1.5" fill="none">
<line x1="200" y1="32" x2="150" y2="72"/><line x1="200" y1="32" x2="250" y2="72"/>
<line x1="250" y1="82" x2="200" y2="122"/><line x1="250" y1="82" x2="300" y2="122"/>
<line x1="300" y1="132" x2="250" y2="172"/><line x1="300" y1="132" x2="350" y2="172"/>
<line x1="350" y1="182" x2="300" y2="222"/><line x1="350" y1="182" x2="385" y2="222"/>
<line x1="300" y1="232" x2="262" y2="268"/><line x1="300" y1="232" x2="338" y2="268"/>
</g>
<text x="200" y="26" text-anchor="middle" fill="currentColor" font-size="16" font-weight="bold">360</text>
<circle cx="150" cy="80" r="13" fill="var(--accent)" opacity="0.25"/><text x="150" y="85" text-anchor="middle" fill="currentColor" font-size="15">2</text>
<text x="250" y="86" text-anchor="middle" fill="currentColor" font-size="15">180</text>
<circle cx="200" cy="130" r="13" fill="var(--accent)" opacity="0.25"/><text x="200" y="135" text-anchor="middle" fill="currentColor" font-size="15">2</text>
<text x="300" y="136" text-anchor="middle" fill="currentColor" font-size="15">90</text>
<circle cx="250" cy="180" r="13" fill="var(--accent)" opacity="0.25"/><text x="250" y="185" text-anchor="middle" fill="currentColor" font-size="15">2</text>
<text x="350" y="186" text-anchor="middle" fill="currentColor" font-size="15">45</text>
<circle cx="300" cy="230" r="13" fill="var(--accent-2)" opacity="0.3"/><text x="300" y="235" text-anchor="middle" fill="currentColor" font-size="15">15</text>
<circle cx="385" cy="230" r="13" fill="var(--accent)" opacity="0.25"/><text x="385" y="235" text-anchor="middle" fill="currentColor" font-size="15">3</text>
<circle cx="262" cy="276" r="13" fill="var(--accent)" opacity="0.25"/><text x="262" y="281" text-anchor="middle" fill="currentColor" font-size="15">3</text>
<circle cx="338" cy="276" r="13" fill="var(--accent)" opacity="0.25"/><text x="338" y="281" text-anchor="middle" fill="currentColor" font-size="15">5</text>
<text x="20" y="200" fill="var(--accent)" font-size="17">360 = 2³ · 3² · 5</text>
<text x="20" y="226" fill="var(--ink-2)" font-size="12">folhas destacadas = fatores primos</text>
</svg>`;

export default {
  id: 'primos',
  titulo: 'Números primos e Teorema Fundamental da Aritmética',
  nivel: 3,
  duracao: 55,
  resumo: 'Os primos são os "átomos" dos inteiros: todo número se decompõe neles de um único jeito. Daí saem a infinitude dos primos, o crivo, e fórmulas para o número e a soma dos divisores.',
  objetivos: [
    'Reconhecer primos e compostos e testar primalidade até a raiz quadrada',
    'Demonstrar o Lema de Euclides e o Teorema Fundamental da Aritmética',
    'Demonstrar que existem infinitos primos (e infinitos da forma 4k + 3)',
    'Calcular número e soma de divisores, mdc e mmc pela fatoração',
    'Resolver problemas de nível ENQ envolvendo fatoração (zeros de n!, quadrados, lacunas)',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Os átomos da multiplicação', md: String.raw`Na química, toda substância é feita de átomos. Na aritmética, todo número natural maior que 1 é "feito" de **primos**, só que a "ligação" é a multiplicação:
$$12 = 2 \cdot 2 \cdot 3, \qquad 45 = 3 \cdot 3 \cdot 5, \qquad 97 = 97.$$

Alguns números não se quebram em pedaços menores: 2, 3, 5, 7, 11, 13, ... Esses são os primos. Todos os outros (maiores que 1) se quebram. Neste módulo vamos provar que essa quebra **sempre existe** e é **única** — esse é o *Teorema Fundamental da Aritmética*, o resultado mais importante da disciplina.` },
    { tipo: 'definicao', titulo: 'Primo e composto', md: String.raw`Um inteiro $p > 1$ é **primo** se seus únicos divisores positivos são $1$ e $p$.

Um inteiro $n > 1$ que não é primo é **composto**: existe $a$ com $1 < a < n$ e $a \mid n$, ou seja, $n = ab$ com $1 < a, b < n$.

**Atenção:** o número $1$ **não** é primo nem composto. (Se 1 fosse primo, a fatoração deixaria de ser única: $6 = 2\cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3 \dots$)` },
    { tipo: 'teorema', titulo: 'Todo n > 1 tem um divisor primo', md: String.raw`Todo inteiro $n > 1$ possui pelo menos um divisor primo. Mais precisamente: o **menor** divisor de $n$ maior que 1 é primo.`, prova: String.raw`O conjunto $D = \{d \in \mathbb{N} : d > 1 \text{ e } d \mid n\}$ não é vazio (contém $n$). Pelo **Princípio da Boa Ordenação**, ele tem um menor elemento $p$.

Se $p$ não fosse primo, teria um divisor $a$ com $1 < a < p$. Mas $a \mid p$ e $p \mid n$ implicam $a \mid n$, logo $a \in D$ e $a < p$ — contradizendo a minimalidade de $p$. Portanto $p$ é primo. $\blacksquare$` },
    { tipo: 'teorema', titulo: 'Teste da raiz quadrada', md: String.raw`Se $n > 1$ é composto, então $n$ possui um divisor primo $p$ com $p \le \sqrt{n}$.

**Consequência prática:** para saber se $n$ é primo, basta testar a divisão pelos primos $p \le \sqrt{n}$. Se nenhum divide, $n$ é primo.`, prova: String.raw`Se $n$ é composto, $n = ab$ com $1 < a \le b < n$ (chamando de $a$ o menor fator). Então $a^2 \le ab = n$, ou seja, $a \le \sqrt{n}$. Pelo teorema anterior, $a$ tem um divisor primo $p$, e $p \le a \le \sqrt{n}$. Como $p \mid a$ e $a \mid n$, $p \mid n$. $\blacksquare$

**Intuição:** os divisores vêm em pares $(a, n/a)$. Num par, um está abaixo de $\sqrt{n}$ e o outro acima. Se não há nenhum "de baixo", não há par nenhum.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — 221 e 223 são primos?', md: String.raw`Decida se 221 e 223 são primos.`, solucao: String.raw`Como $14^2 = 196$ e $15^2 = 225$, temos $14 < \sqrt{221} < \sqrt{223} < 15$. Basta testar os primos $2, 3, 5, 7, 11, 13$.

**221:** não é par; soma dos algarismos 5 (não é múltiplo de 3); não termina em 0 ou 5; $221 = 7 \cdot 31 + 4$; $221 = 11 \cdot 20 + 1$; $221 = 13 \cdot 17$. **Composto!**

**223:** $223 = 7 \cdot 31 + 6$; $223 = 11 \cdot 20 + 3$; $223 = 13 \cdot 17 + 2$; também não é divisível por 2, 3 ou 5. Nenhum primo $\le 13$ divide: **223 é primo**.` },
    { tipo: 'texto', titulo: 'O crivo de Eratóstenes', md: String.raw`Para listar **todos** os primos até $N$, o grego Eratóstenes (séc. III a.C.) inventou um "peneira":
1. Escreva $2, 3, \dots, N$.
2. O primeiro número não riscado (2) é primo. Risque todos os seus múltiplos maiores que ele.
3. Vá ao próximo não riscado (3): é primo; risque seus múltiplos. Depois 5, 7, ...
4. **Pare quando o primo passar de $\sqrt{N}$**: tudo o que sobrou é primo (pelo teste da raiz!).

Para $N = 100$ basta peneirar com 2, 3, 5 e 7 — e sobram exatamente **25 primos**. Experimente abaixo e repare que, ao riscar os múltiplos de $p$, dá para começar em $p^2$: os múltiplos menores já foram riscados por primos menores.` },
    { tipo: 'widget', widget: 'CrivoEratostenes', props: { limite: 100 } },
    { tipo: 'quiz', pergunta: String.raw`Para usar o crivo e achar todos os primos até 200, basta riscar os múltiplos de quais primos?`, opcoes: ['2, 3, 5 e 7', '2, 3, 5, 7, 11 e 13', 'Todos os primos até 100', 'Todos os primos até 200'], correta: 1, explicacao: String.raw`$\sqrt{200} \approx 14{,}1$, então basta usar os primos $\le 14$: 2, 3, 5, 7, 11, 13. Todo composto $\le 200$ tem um fator primo $\le 14$.` },
    { tipo: 'teorema', titulo: 'Lema de Euclides', md: String.raw`Se $p$ é primo e $p \mid ab$, então $p \mid a$ ou $p \mid b$.

(Mais geralmente: se $p \mid a_1 a_2 \cdots a_k$, então $p$ divide algum $a_i$ — por indução em $k$.)`, prova: String.raw`Suponha $p \mid ab$ e $p \nmid a$. Os únicos divisores positivos de $p$ são 1 e $p$; como $p \nmid a$, temos $\text{mdc}(p, a) = 1$.

Pelo **Teorema de Bézout**, existem inteiros $r, s$ com $pr + as = 1$. Multiplicando por $b$:
$$b = p(rb) + (ab)s.$$
Ora, $p \mid p(rb)$ e $p \mid ab$, logo $p$ divide a soma, isto é, $p \mid b$. $\blacksquare$

**Comentário:** essa é exatamente a propriedade que **falha** para compostos: $6 \mid 4 \cdot 9 = 36$, mas $6 \nmid 4$ e $6 \nmid 9$. Ser primo é o que impede o "6" de se dividir entre os fatores.` },
    { tipo: 'atencao', md: String.raw`O Lema de Euclides vale **só para primos**. Para $n$ composto, $n \mid ab$ **não** implica $n \mid a$ ou $n \mid b$. O substituto para compostos é o **Lema de Gauss**: se $n \mid ab$ e $\text{mdc}(n, a) = 1$, então $n \mid b$.` },
    { tipo: 'teorema', titulo: 'Teorema Fundamental da Aritmética (TFA)', md: String.raw`Todo inteiro $n > 1$ pode ser escrito como produto de primos,
$$n = p_1 p_2 \cdots p_k,$$
e essa escrita é **única**, a menos da ordem dos fatores. Agrupando primos iguais, obtemos a **forma canônica**
$$n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_r^{\alpha_r}, \quad p_1 < p_2 < \dots < p_r, \ \alpha_i \ge 1.$$`, prova: String.raw`**Existência (indução forte).** Para $n = 2$: é primo, pronto. Suponha que todo $m$ com $2 \le m < n$ seja produto de primos. Se $n$ é primo, acabou. Senão, $n = ab$ com $1 < a, b < n$; pela hipótese, $a$ e $b$ são produtos de primos, e juntando as duas listas obtemos $n$ como produto de primos.

**Unicidade.** Suponha $n = p_1 p_2 \cdots p_k = q_1 q_2 \cdots q_s$, com todos primos. Vamos provar por indução em $k$ que as listas coincidem (a menos da ordem).

Como $p_1 \mid q_1 q_2 \cdots q_s$, pelo **Lema de Euclides** $p_1$ divide algum $q_j$. Mas $q_j$ é primo e $p_1 > 1$, então $p_1 = q_j$. Reordenando, $q_1 = p_1$. Cancelando:
$$p_2 \cdots p_k = q_2 \cdots q_s.$$
Esse número é menor que $n$; pela hipótese de indução (ou porque, se $k = 1$, o lado esquerdo é 1 e então não pode restar nenhum $q$), as listas restantes coincidem. $\blacksquare$

**Comentário:** a existência é "fácil" (só boa ordenação). A **unicidade** é o coração do teorema e depende do Lema de Euclides — que depende de Bézout. Toda a teoria do MDC estava preparando este momento!` },
    { tipo: 'figura', svg: figArvore, legenda: 'Árvore de fatoração de 360: quebramos o número até sobrarem só primos. Qualquer caminho de quebra leva às mesmas folhas — é o TFA.' },
    { tipo: 'widget', widget: 'FatoracaoArvore', props: { inicial: 360 } },
    { tipo: 'quiz', pergunta: String.raw`Qual alternativa mostra que a propriedade "$n \mid ab \Rightarrow n \mid a$ ou $n \mid b$" falha para $n$ composto?`, opcoes: [String.raw`$5 \mid 10 \cdot 3$`, String.raw`$6 \mid 4 \cdot 9$`, String.raw`$4 \mid 8 \cdot 3$`, String.raw`$7 \mid 14 \cdot 5$`], correta: 1, explicacao: String.raw`$6 \mid 36 = 4 \cdot 9$, mas $6 \nmid 4$ e $6 \nmid 9$. Nas outras alternativas o divisor divide um dos fatores ($5 \mid 10$, $4 \mid 8$, $7 \mid 14$), então não são contraexemplos.` },
    { tipo: 'teorema', titulo: 'Infinitude dos primos (Euclides)', md: String.raw`Existem infinitos números primos.`, prova: String.raw`Suponha, por absurdo, que haja apenas finitos primos: $p_1, p_2, \dots, p_k$. Considere
$$N = p_1 p_2 \cdots p_k + 1.$$
Como $N > 1$, ele tem um divisor primo $q$. Esse $q$ teria de ser um dos $p_i$ (pois são todos os primos). Então $q \mid p_1 \cdots p_k$ e $q \mid N$, logo $q$ divide a diferença $N - p_1\cdots p_k = 1$. Absurdo, pois $q > 1$. $\blacksquare$

**Cuidado com uma confusão comum:** a prova **não** diz que $N$ é primo! Por exemplo, $2\cdot3\cdot5\cdot7\cdot11\cdot13 + 1 = 30031 = 59 \cdot 509$. O que a prova garante é que $N$ tem um fator primo **fora da lista**.` },
    { tipo: 'teorema', titulo: 'Infinitos primos da forma 4k + 3', md: String.raw`Existem infinitos primos que deixam resto 3 na divisão por 4 (3, 7, 11, 19, 23, 31, ...).`, prova: String.raw`**Observação preliminar:** o produto de números da forma $4k + 1$ é da forma $4k + 1$, pois $(4a + 1)(4b + 1) = 4(4ab + a + b) + 1$.

Suponha que $p_1, \dots, p_k$ sejam **todos** os primos da forma $4k + 3$, e seja
$$N = 4 p_1 p_2 \cdots p_k - 1.$$
$N$ é ímpar e deixa resto 3 na divisão por 4. Seus fatores primos são ímpares, logo da forma $4k+1$ ou $4k+3$. Se **todos** fossem $4k + 1$, pela observação $N$ seria da forma $4k + 1$ — falso. Então $N$ tem um fator primo $q$ da forma $4k + 3$.

Pela hipótese, $q = p_i$ para algum $i$. Então $q \mid 4p_1 \cdots p_k$ e $q \mid N$, logo $q \mid 4p_1\cdots p_k - N = 1$. Absurdo. $\blacksquare$

**Por que não funciona para $4k+1$ do mesmo jeito?** Porque um produto de números $4k + 3$ pode ser $4k + 1$ (ex.: $3 \cdot 7 = 21$). O resultado também é verdadeiro para $4k + 1$, mas exige outra prova.` },
    { tipo: 'texto', titulo: 'Lacunas arbitrariamente grandes', md: String.raw`Os primos são infinitos, mas podem ficar **muito** espaçados. Para qualquer $n \ge 2$, os $n - 1$ números consecutivos
$$n! + 2,\ n! + 3,\ \dots,\ n! + n$$
são todos compostos: para $2 \le k \le n$, $k \mid n!$ e $k \mid k$, logo $k \mid n! + k$, e $n! + k > k$.

Por exemplo, com $n = 6$: $722, 723, 724, 725, 726$ são 5 compostos seguidos (divisíveis por 2, 3, 4, 5, 6, respectivamente). Existem, portanto, "desertos" de primos tão longos quanto se queira.` },
    { tipo: 'texto', titulo: 'Usando a fatoração: divisores', md: String.raw`Se $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$, pelo TFA os divisores positivos de $n$ são **exatamente** os números
$$d = p_1^{\beta_1} \cdots p_r^{\beta_r}, \qquad 0 \le \beta_i \le \alpha_i.$$
(Um divisor não pode ter primos novos, nem expoentes maiores.)

Para $360 = 2^3 \cdot 3^2 \cdot 5$: o expoente de 2 pode ser $0, 1, 2, 3$ (4 escolhas), o de 3, $0, 1, 2$ (3 escolhas), o de 5, $0, 1$ (2 escolhas). Pelo princípio multiplicativo, $4 \cdot 3 \cdot 2 = 24$ divisores.

E a soma? Abrindo o produto
$$(1 + 2 + 4 + 8)(1 + 3 + 9)(1 + 5)$$
aparece **cada divisor exatamente uma vez**. Logo a soma dos divisores é $15 \cdot 13 \cdot 6 = 1170$.` },
    { tipo: 'teorema', titulo: 'Número e soma de divisores', md: String.raw`Se $n = p_1^{\alpha_1} p_2^{\alpha_2}\cdots p_r^{\alpha_r}$, então
$$\tau(n) = (\alpha_1 + 1)(\alpha_2 + 1)\cdots(\alpha_r + 1), \qquad \sigma(n) = \prod_{i=1}^{r} \frac{p_i^{\alpha_i + 1} - 1}{p_i - 1}.$$
Além disso, o produto de todos os divisores positivos de $n$ é $n^{\tau(n)/2}$.`, prova: String.raw`**$\tau$:** cada divisor corresponde a uma escolha de expoentes $(\beta_1, \dots, \beta_r)$ com $0 \le \beta_i \le \alpha_i$ — e, pela unicidade do TFA, escolhas diferentes dão divisores diferentes. Há $\alpha_i + 1$ escolhas para cada $\beta_i$.

**$\sigma$:** expandindo $\prod_i (1 + p_i + p_i^2 + \dots + p_i^{\alpha_i})$, cada termo do resultado é um produto $p_1^{\beta_1}\cdots p_r^{\beta_r}$ — um divisor — e cada divisor aparece uma vez. Cada fator é uma soma de PG: $1 + p + \dots + p^{\alpha} = \frac{p^{\alpha+1} - 1}{p - 1}$.

**Produto:** emparelhe cada divisor $d$ com $n/d$. Multiplicando a lista dos divisores por ela mesma "ao contrário", $P^2 = n^{\tau(n)}$, logo $P = n^{\tau(n)/2}$. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — o menor número com 10 divisores', md: String.raw`Qual é o menor inteiro positivo com exatamente 10 divisores positivos?`, solucao: String.raw`Se $n = p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, precisamos de $(\alpha_1 + 1)\cdots(\alpha_r + 1) = 10$. As fatorações de 10 em fatores $\ge 2$ são $10$ e $2 \cdot 5$.

- $10$: $n = p^9$. O menor é $2^9 = 512$.
- $2 \cdot 5$: $n = p^4 q$. Para minimizar, o maior expoente vai no menor primo: $2^4 \cdot 3 = 48$. (Compare: $3^4 \cdot 2 = 162$.)

**Resposta: 48.** Conferindo: divisores de 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48 — são 10. (confere)` },
    { tipo: 'quiz', pergunta: String.raw`Quantos divisores positivos tem $720 = 2^4 \cdot 3^2 \cdot 5$?`, opcoes: ['18', '24', '30', '36'], correta: 2, explicacao: String.raw`$\tau(720) = (4+1)(2+1)(1+1) = 5 \cdot 3 \cdot 2 = 30$.` },
    { tipo: 'texto', titulo: 'MDC, MMC e quadrados pela fatoração', md: String.raw`Escrevendo dois números com os mesmos primos (usando expoente 0 quando preciso), $a = \prod p_i^{\alpha_i}$ e $b = \prod p_i^{\beta_i}$:
$$\text{mdc}(a, b) = \prod p_i^{\min(\alpha_i, \beta_i)}, \qquad \text{mmc}(a, b) = \prod p_i^{\max(\alpha_i, \beta_i)}.$$
Como $\min + \max = \alpha_i + \beta_i$, sai de graça a famosa relação $\text{mdc}(a,b)\cdot\text{mmc}(a,b) = ab$.

**Exemplo:** $360 = 2^3 \cdot 3^2 \cdot 5$ e $84 = 2^2 \cdot 3 \cdot 7$. Então $\text{mdc} = 2^2 \cdot 3 = 12$ e $\text{mmc} = 2^3 \cdot 3^2 \cdot 5 \cdot 7 = 2520$. Confere: $12 \cdot 2520 = 30240 = 360 \cdot 84$.

**Quadrados perfeitos:** $n$ é quadrado perfeito $\iff$ todos os expoentes da forma canônica são pares. Daí, por exemplo, $\tau(n)$ é ímpar $\iff$ $n$ é quadrado (todos os $\alpha_i + 1$ ímpares).` },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — quantos zeros tem 100! no final? (Legendre)', md: String.raw`Com quantos zeros termina a representação decimal de $100!$?`, solucao: String.raw`Cada zero final vem de um fator $10 = 2 \cdot 5$. Na fatoração de $100!$ há muito mais fatores 2 do que 5, então o número de zeros é o **expoente de 5** em $100!$.

**Fórmula de Legendre:** o expoente do primo $p$ em $n!$ é
$$\left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots$$
(os múltiplos de $p$ contribuem com um fator cada; os de $p^2$, com mais um; e assim por diante).

Para $p = 5$, $n = 100$: $\lfloor 100/5 \rfloor + \lfloor 100/25 \rfloor = 20 + 4 = 24$ (e $125 > 100$).

**Resposta: 24 zeros.**` },
    { tipo: 'dica', md: String.raw`**Kit de sobrevivência com fatoração:**
- Divisores de $n$ ↔ escolhas de expoentes. Contar divisores com uma propriedade (pares, quadrados, múltiplos de 6...) = contar escolhas de expoentes com restrição.
- "É primo?" → teste até $\sqrt{n}$.
- "Existem infinitos..." → suponha finitos e construa um número tipo $N = \text{produto} \pm 1$.
- Zeros de $n!$ → Legendre com $p = 5$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — divisores quadrados (nível ENQ)', md: String.raw`Quantos divisores positivos de $10^6$ são quadrados perfeitos? E quantos são múltiplos de 100?`, solucao: String.raw`$10^6 = 2^6 \cdot 5^6$. Um divisor é $2^a 5^b$ com $0 \le a, b \le 6$.

**Quadrados:** $a$ e $b$ pares: $a, b \in \{0, 2, 4, 6\}$, logo $4 \cdot 4 = 16$ divisores.

**Múltiplos de $100 = 2^2 5^2$:** $a, b \in \{2, \dots, 6\}$, logo $5 \cdot 5 = 25$ divisores. (Equivalentemente: divisores de $10^6/100 = 10^4$, que tem $5 \cdot 5 = 25$ divisores.)` },
    { tipo: 'quiz', pergunta: String.raw`Qual é o expoente de 2 na fatoração de $50!$?`, opcoes: ['25', '31', '47', '50'], correta: 2, explicacao: String.raw`Legendre: $\lfloor 50/2 \rfloor + \lfloor 50/4 \rfloor + \lfloor 50/8\rfloor + \lfloor 50/16\rfloor + \lfloor 50/32 \rfloor = 25 + 12 + 6 + 3 + 1 = 47$.` },
  ],
  pontosChave: [
    { ideia: 'Primo: inteiro p > 1 cujos únicos divisores positivos são 1 e p; 1 não é primo', termos: ['primo', 'divisores 1 e p', '1 nao e primo', 'composto'] },
    { ideia: 'Se n é composto, tem fator primo ≤ √n (teste de primalidade e crivo de Eratóstenes)', termos: ['raiz quadrada', 'raiz de n', 'crivo', 'eratostenes', 'testar'] },
    { ideia: 'Lema de Euclides: p primo e p | ab implica p | a ou p | b (prova via Bézout)', termos: ['lema de euclides', 'p | ab', 'p divide a ou', 'bezout'] },
    { ideia: 'TFA: todo n > 1 se escreve de modo único como produto de primos', termos: ['teorema fundamental', 'fatoracao', 'unica', 'produto de primos', 'forma canonica'] },
    { ideia: 'Existem infinitos primos: N = p1·p2·…·pk + 1 tem fator primo fora da lista', termos: ['infinitos primos', 'euclides', 'p1 p2', '+ 1', 'absurdo'] },
    { ideia: 'τ(n) = ∏(αi + 1) e σ(n) = ∏(p^(α+1) − 1)/(p − 1)', termos: ['numero de divisores', 'soma dos divisores', 'tau', 'sigma', 'alfa + 1'] },
    { ideia: 'mdc usa expoentes mínimos e mmc expoentes máximos; mdc·mmc = ab', termos: ['minimo', 'maximo', 'expoentes', 'mdc', 'mmc'] },
    { ideia: 'Fórmula de Legendre: expoente de p em n! é soma de ⌊n/p^k⌋ (zeros de n!)', termos: ['legendre', 'fatorial', 'zeros', 'n/p', 'expoente de 5'] },
  ],
  questoes: [
    { id: 'ar-pri-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Qual dos números abaixo é primo?`, opcoes: ['91', '119', '127', '133', '143'], correta: 2, solucao: String.raw`$91 = 7 \cdot 13$, $119 = 7 \cdot 17$, $133 = 7 \cdot 19$, $143 = 11 \cdot 13$. Para 127: $\sqrt{127} < 12$ e nenhum dos primos 2, 3, 5, 7, 11 o divide; logo é primo.` },
    { id: 'ar-pri-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantos números primos existem entre 1 e 100?`, resposta: 25, solucao: String.raw`Pelo crivo de Eratóstenes (riscando múltiplos de 2, 3, 5, 7): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97 — são 25.` },
    { id: 'ar-pri-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantos divisores positivos tem o número 360?`, resposta: 24, solucao: String.raw`$360 = 2^3 \cdot 3^2 \cdot 5$, logo $\tau(360) = 4 \cdot 3 \cdot 2 = 24$.` },
    { id: 'ar-pri-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Qual é a soma de todos os divisores positivos de 360?`, resposta: 1170, solucao: String.raw`$\sigma(360) = (1+2+4+8)(1+3+9)(1+5) = 15 \cdot 13 \cdot 6 = 1170$.` },
    { id: 'ar-pri-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Sejam $a = 2^3 \cdot 3^2 \cdot 5$ e $b = 2^2 \cdot 3 \cdot 7$. Então $\text{mdc}(a, b)$ vale:`, opcoes: ['6', '12', '24', '84', '2520'], correta: 1, solucao: String.raw`Menores expoentes dos primos comuns: $2^2 \cdot 3 = 12$. (O 5 e o 7 não são comuns.) Já $\text{mmc}(a,b) = 2^3 \cdot 3^2 \cdot 5 \cdot 7 = 2520$.` },
    { id: 'ar-pri-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Qual é o menor inteiro positivo que possui exatamente 10 divisores positivos?`, resposta: 48, solucao: String.raw`$\tau(n) = 10$ exige $n = p^9$ ou $n = p^4 q$. Os menores candidatos são $2^9 = 512$ e $2^4 \cdot 3 = 48$. Resposta: 48.` },
    { id: 'ar-pri-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Com quantos zeros termina a representação decimal de $100!$?`, resposta: 24, solucao: String.raw`É o expoente de 5 em $100!$ (há mais fatores 2): $\lfloor 100/5 \rfloor + \lfloor 100/25 \rfloor = 20 + 4 = 24$.` },
    { id: 'ar-pri-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Qual é o menor fator primo de 391?`, resposta: 17, solucao: String.raw`$\sqrt{391} < 20$. Testando 2, 3, 5, 7, 11, 13: nenhum divide ($391 = 7\cdot 55 + 6$, $391 = 11 \cdot 35 + 6$, $391 = 13 \cdot 30 + 1$). Já $391 = 17 \cdot 23$. Logo o menor fator primo é 17.` },
    { id: 'ar-pri-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`A afirmação "se $n \mid ab$, então $n \mid a$ ou $n \mid b$" é:`, opcoes: ['verdadeira para todo inteiro $n > 1$', 'verdadeira se, e somente se, $n$ é primo (para $n > 1$)', 'verdadeira só para $n$ par', 'verdadeira só quando $a = b$', 'sempre falsa'], correta: 1, solucao: String.raw`Para $n$ primo é o Lema de Euclides. Se $n > 1$ é composto, $n = rs$ com $1 < r, s < n$, e então $n \mid rs$ mas $n \nmid r$ e $n \nmid s$. Exemplo: $6 \mid 4 \cdot 9$.` },
    { id: 'ar-pri-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Quantos divisores positivos de $10^6$ são quadrados perfeitos?`, resposta: 16, solucao: String.raw`$10^6 = 2^6 5^6$. Divisores quadrados: $2^a 5^b$ com $a, b \in \{0, 2, 4, 6\}$: $4 \cdot 4 = 16$.` },
    { id: 'ar-pri-q11', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Qual é o expoente do primo 2 na fatoração de $50!$?`, resposta: 47, solucao: String.raw`Legendre: $25 + 12 + 6 + 3 + 1 = 47$.` },
    { id: 'ar-pri-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`O produto de todos os divisores positivos de 12 é:`, opcoes: ['144', '288', '1728', '20736', '28'], correta: 2, solucao: String.raw`$\tau(12) = 6$, logo o produto é $12^{6/2} = 12^3 = 1728$. Conferindo: $1\cdot2\cdot3\cdot4\cdot6\cdot12 = 1728$. (28 é a **soma** dos divisores.)` },
    { id: 'ar-pri-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`O valor de $\text{mmc}(2^3 \cdot 5,\ 2 \cdot 3^2 \cdot 5^2)$ é:`, opcoes: ['10', '360', '1800', '18000', '900'], correta: 2, solucao: String.raw`Maiores expoentes: $2^3 \cdot 3^2 \cdot 5^2 = 8 \cdot 9 \cdot 25 = 1800$.` },
    { id: 'ar-pri-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Prove que existem infinitos números primos.`, valor: 1, solucao: String.raw`Suponha que $p_1, \dots, p_k$ sejam todos os primos e seja $N = p_1 \cdots p_k + 1 > 1$. $N$ tem um divisor primo $q$, que deve ser algum $p_i$. Então $q \mid p_1 \cdots p_k$ e $q \mid N$, logo $q \mid N - p_1\cdots p_k = 1$, absurdo. Portanto há infinitos primos.`, rubrica: ['0,25: supõe por absurdo a finitude e define N = p1···pk + 1', '0,25: justifica que N > 1 possui divisor primo', '0,5: conclui que tal primo dividiria 1, obtendo a contradição'] },
    { id: 'ar-pri-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Prove que existem infinitos primos da forma $4k + 3$.`, valor: 1.25, solucao: String.raw`O produto de inteiros da forma $4k + 1$ é da forma $4k + 1$: $(4a+1)(4b+1) = 4(4ab + a + b) + 1$.

Suponha que $p_1, \dots, p_k$ sejam todos os primos da forma $4k+3$ e seja $N = 4p_1\cdots p_k - 1$. Então $N \equiv 3 \pmod 4$ e $N$ é ímpar, logo seus fatores primos são ímpares. Se todos fossem da forma $4k+1$, $N$ seria da forma $4k+1$; logo existe um primo $q \mid N$ com $q$ da forma $4k + 3$. Então $q = p_i$ para algum $i$, e $q \mid 4p_1\cdots p_k - N = 1$, absurdo.`, rubrica: ['0,25: prova que produtos de números 4k+1 são da forma 4k+1', '0,25: define N = 4p1···pk − 1 e observa que N ≡ 3 (mod 4)', '0,5: conclui que N tem fator primo da forma 4k+3', '0,25: obtém a contradição q | 1'] },
    { id: 'ar-pri-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Teste de primalidade.`, itens: [
      { enunciado: String.raw`(a) Prove que, se $n > 1$ é composto, então $n$ possui um divisor primo $p \le \sqrt{n}$.`, valor: 0.75, solucao: String.raw`Escreva $n = ab$ com $1 < a \le b < n$. Então $a^2 \le ab = n$, logo $a \le \sqrt{n}$. Como $a > 1$, $a$ tem um divisor primo $p$ (o menor divisor de $a$ maior que 1, que é primo pela boa ordenação), e $p \le a \le \sqrt{n}$; como $p \mid a \mid n$, $p \mid n$.` },
      { enunciado: String.raw`(b) Use o item (a) para decidir se 401 é primo.`, valor: 0.5, solucao: String.raw`$20^2 = 400 < 401 < 441 = 21^2$, logo basta testar os primos $\le 20$: 2, 3, 5, 7, 11, 13, 17, 19. Restos: $401 = 2\cdot200+1$, $3\cdot133+2$, $5 \cdot 80 + 1$, $7 \cdot 57 + 2$, $11 \cdot 36 + 5$, $13 \cdot 30 + 11$, $17 \cdot 23 + 10$, $19 \cdot 21 + 2$. Nenhum divide; 401 é primo.` },
    ], valor: 1.25, solucao: String.raw`Base do crivo de Eratóstenes e de qualquer teste de primalidade manual.`, rubrica: ['(a) 0,25: escreve n = ab com a ≤ b e deduz a ≤ √n', '(a) 0,5: justifica a existência de divisor primo de a e conclui', '(b) 0,25: identifica que basta testar primos até 20', '(b) 0,25: verifica todos os restos e conclui'] },
    { id: 'ar-pri-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Lacunas entre primos.`, itens: [
      { enunciado: String.raw`(a) Prove que, para todo inteiro $n \ge 2$, os números $n! + 2, n! + 3, \dots, n! + n$ são todos compostos.`, valor: 0.75, solucao: String.raw`Para $2 \le k \le n$, $k$ é um dos fatores de $n!$, logo $k \mid n!$; como $k \mid k$, $k \mid n! + k$. Além disso $1 < k < n! + k$, então $n! + k$ tem um divisor próprio e é composto.` },
      { enunciado: String.raw`(b) Exiba 5 inteiros consecutivos compostos usando o item (a).`, valor: 0.5, solucao: String.raw`Com $n = 6$: $722, 723, 724, 725, 726$, divisíveis respectivamente por 2, 3, 4, 5, 6.` },
    ], valor: 1.25, solucao: String.raw`Conclusão: existem sequências arbitrariamente longas de inteiros consecutivos compostos.`, rubrica: ['(a) 0,5: justifica que k | n! + k para 2 ≤ k ≤ n', '(a) 0,25: justifica que o divisor é próprio (1 < k < n! + k)', '(b) 0,5: exibe corretamente os cinco números'] },
    { id: 'ar-pri-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Seja $n > 1$ um inteiro. Prove que $\tau(n)$, o número de divisores positivos de $n$, é ímpar se, e somente se, $n$ é um quadrado perfeito.`, valor: 1.25, solucao: String.raw`Pelo TFA, $n = p_1^{\alpha_1}\cdots p_r^{\alpha_r}$ e $\tau(n) = (\alpha_1 + 1)\cdots(\alpha_r + 1)$.

$\tau(n)$ é ímpar $\iff$ cada $\alpha_i + 1$ é ímpar $\iff$ cada $\alpha_i$ é par. E $n$ é quadrado perfeito $\iff$ todos os $\alpha_i$ são pares: se $\alpha_i = 2\gamma_i$, $n = (p_1^{\gamma_1}\cdots p_r^{\gamma_r})^2$; reciprocamente, se $n = m^2$ e $m = \prod p_i^{\gamma_i}$, então $n = \prod p_i^{2\gamma_i}$ e, pela unicidade, $\alpha_i = 2\gamma_i$.

(Prova alternativa: os divisores se agrupam em pares $\{d, n/d\}$ com $d \ne n/d$; só sobra um divisor isolado quando $d = n/d$, isto é, $n = d^2$.)`, rubrica: ['0,25: escreve a fatoração canônica e a fórmula de τ(n)', '0,25: observa que um produto é ímpar sse todos os fatores são ímpares', '0,5: prova que n é quadrado sse todos os expoentes são pares (usando a unicidade do TFA)', '0,25: conclui as duas implicações'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Primo', md: String.raw`$p > 1$ cujos únicos divisores positivos são $1$ e $p$. O número 1 não é primo.` },
      { nome: 'Composto', md: String.raw`$n > 1$ não primo: $n = ab$ com $1 < a, b < n$.` },
      { nome: 'Forma canônica', md: String.raw`$n = p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, $p_1 < \dots < p_r$ primos, $\alpha_i \ge 1$.` },
      { nome: 'Número de divisores', md: String.raw`$\tau(n)$ (ou $d(n)$) = quantidade de divisores positivos de $n$.` },
      { nome: 'Soma de divisores', md: String.raw`$\sigma(n) = \sum_{d \mid n,\, d > 0} d$.` },
      { nome: 'Expoente p-ádico', md: String.raw`$v_p(n)$ = expoente de $p$ na fatoração de $n$.` },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Divisor primo', md: String.raw`Todo $n > 1$ tem divisor primo; o menor divisor $> 1$ de $n$ é primo.` },
      { tipo: 'Critério', nome: 'Raiz quadrada', md: String.raw`$n > 1$ composto $\Rightarrow$ existe primo $p \mid n$ com $p \le \sqrt{n}$.` },
      { tipo: 'Lema', nome: 'Euclides', md: String.raw`$p$ primo, $p \mid ab \Rightarrow p \mid a$ ou $p \mid b$.` },
      { tipo: 'Teorema', nome: 'TFA', md: String.raw`Todo $n > 1$ é produto de primos, de modo único a menos da ordem.` },
      { tipo: 'Teorema', nome: 'Euclides (infinitude)', md: String.raw`Há infinitos primos: $p_1\cdots p_k + 1$ tem fator primo fora da lista.` },
      { tipo: 'Teorema', nome: 'Primos 4k + 3', md: String.raw`Há infinitos primos $\equiv 3 \pmod 4$ (use $N = 4p_1\cdots p_k - 1$).` },
      { tipo: 'Proposição', nome: 'Lacunas', md: String.raw`$n! + 2, \dots, n! + n$ são $n - 1$ compostos consecutivos.` },
      { tipo: 'Fórmula', nome: 'Número de divisores', md: String.raw`$\tau(n) = \prod (\alpha_i + 1)$.` },
      { tipo: 'Fórmula', nome: 'Soma de divisores', md: String.raw`$\sigma(n) = \prod \frac{p_i^{\alpha_i + 1} - 1}{p_i - 1}$.` },
      { tipo: 'Fórmula', nome: 'Produto dos divisores', md: String.raw`$\prod_{d \mid n} d = n^{\tau(n)/2}$.` },
      { tipo: 'Fórmula', nome: 'MDC e MMC', md: String.raw`$\text{mdc} = \prod p^{\min(\alpha,\beta)}$, $\text{mmc} = \prod p^{\max(\alpha,\beta)}$, $\text{mdc}\cdot\text{mmc} = ab$.` },
      { tipo: 'Fórmula', nome: 'Legendre', md: String.raw`$v_p(n!) = \sum_{k \ge 1} \lfloor n / p^k \rfloor$.` },
      { tipo: 'Propriedade', nome: 'Quadrados', md: String.raw`$n$ é quadrado $\iff$ todos $\alpha_i$ pares $\iff \tau(n)$ ímpar.` },
    ],
    dicas: [
      String.raw`Primalidade: teste só primos até $\sqrt{n}$.`,
      String.raw`Contar divisores com propriedade = contar escolhas de expoentes com restrição.`,
      String.raw`Menor número com $\tau(n) = k$: fatore $k$ e ponha os maiores expoentes nos menores primos.`,
      String.raw`Infinitude de primos de uma forma: suponha finitos e construa $N = c \cdot \prod p_i \pm 1$.`,
      String.raw`Zeros finais de $n!$ = expoente de 5 (Legendre).`,
    ],
    erros: [
      String.raw`Dizer que 1 é primo.`,
      String.raw`Achar que $p_1 \cdots p_k + 1$ é sempre primo ($30031 = 59 \cdot 509$).`,
      String.raw`Usar "$n \mid ab \Rightarrow n \mid a$ ou $n \mid b$" com $n$ composto.`,
      String.raw`Esquecer o expoente 0 ao contar divisores: são $\alpha + 1$ escolhas, não $\alpha$.`,
    ],
  },
};
