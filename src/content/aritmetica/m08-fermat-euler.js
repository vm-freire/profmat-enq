// Módulo 8 — Pequeno Teorema de Fermat, função φ e Teorema de Euler, Teorema de Wilson
const FIG_PERMUTA = `<svg viewBox="0 0 440 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="currentColor" font-size="14">
    <text x="10" y="45">a</text>
    <text x="10" y="165">3a mod 7</text>
  </g>
  <g font-size="16" text-anchor="middle" fill="currentColor">
    <circle cx="120" cy="40" r="16" fill="var(--card)" stroke="currentColor"/><text x="120" y="46">1</text>
    <circle cx="175" cy="40" r="16" fill="var(--card)" stroke="currentColor"/><text x="175" y="46">2</text>
    <circle cx="230" cy="40" r="16" fill="var(--card)" stroke="currentColor"/><text x="230" y="46">3</text>
    <circle cx="285" cy="40" r="16" fill="var(--card)" stroke="currentColor"/><text x="285" y="46">4</text>
    <circle cx="340" cy="40" r="16" fill="var(--card)" stroke="currentColor"/><text x="340" y="46">5</text>
    <circle cx="395" cy="40" r="16" fill="var(--card)" stroke="currentColor"/><text x="395" y="46">6</text>
    <circle cx="120" cy="160" r="16" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="120" y="166">3</text>
    <circle cx="175" cy="160" r="16" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="175" y="166">6</text>
    <circle cx="230" cy="160" r="16" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="230" y="166">2</text>
    <circle cx="285" cy="160" r="16" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="285" y="166">5</text>
    <circle cx="340" cy="160" r="16" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="340" y="166">1</text>
    <circle cx="395" cy="160" r="16" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/><text x="395" y="166">4</text>
  </g>
  <g stroke="var(--accent)" stroke-width="2">
    <line x1="120" y1="58" x2="120" y2="142"/><line x1="175" y1="58" x2="175" y2="142"/>
    <line x1="230" y1="58" x2="230" y2="142"/><line x1="285" y1="58" x2="285" y2="142"/>
    <line x1="340" y1="58" x2="340" y2="142"/><line x1="395" y1="58" x2="395" y2="142"/>
  </g>
  <text x="120" y="105" fill="var(--ink-2)" font-size="12">×3</text>
  <text x="250" y="195" fill="var(--ink-2)" font-size="12" text-anchor="middle">mesmos números, só que embaralhados ⇒ produtos iguais: 3⁶·6! ≡ 6! (mod 7)</text>
</svg>`;

export default {
  id: 'fermat-euler',
  titulo: 'Teoremas de Fermat, Euler e Wilson',
  nivel: 4,
  duracao: 60,
  resumo: 'Os três grandes teoremas das congruências: eles dizem de antemão quando uma potência vale 1 e quanto vale (p − 1)! módulo p.',
  objetivos: [
    'Enunciar e demonstrar o Pequeno Teorema de Fermat (duas provas)',
    'Calcular a função φ de Euler pela fatoração e entender por que ela é multiplicativa',
    'Demonstrar o Teorema de Euler via sistema reduzido de resíduos',
    'Usar a ordem multiplicativa para reduzir expoentes',
    'Enunciar e demonstrar o Teorema de Wilson e sua recíproca',
    'Resolver problemas de restos de potências enormes e de divisibilidade nível ENQ',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Um padrão que salta aos olhos',
      md: String.raw`No módulo anterior, para achar o resto de uma potência, procurávamos "na mão" um expoente $k$ com $a^k \equiv 1$. Será que dá para saber esse $k$ sem procurar?

Faça a experiência módulo $7$ e eleve cada número de $1$ a $6$ à **sexta** potência:
$$1^6 = 1,\quad 2^6 = 64 = 9\cdot 7 + 1,\quad 3^6 = 729 = 104 \cdot 7 + 1,\quad 4^6 = 4096 = 585\cdot 7 + 1, \dots$$
Todos deixam resto $1$! Tente módulo $5$ com a quarta potência: $2^4 = 16$, $3^4 = 81$, $4^4 = 256$ — todos $\equiv 1 \pmod 5$.

Pierre de Fermat percebeu isso em 1640: **módulo um primo $p$, elevar à potência $p - 1$ sempre dá $1$** (desde que o número não seja múltiplo de $p$). Neste módulo vamos provar isso, generalizar para qualquer módulo (Euler) e ainda descobrir quanto vale $(p-1)!$ módulo $p$ (Wilson).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Pequeno Teorema de Fermat',
      md: String.raw`Seja $p$ primo e $a$ um inteiro com $p \nmid a$. Então
$$a^{p-1} \equiv 1 \pmod p.$$
**Forma equivalente** (vale para todo inteiro $a$): $a^p \equiv a \pmod p$.`,
      prova: String.raw`**Ideia:** multiplicar a lista $1, 2, \dots, p-1$ por $a$ só embaralha os restos.

**Passo 1.** Considere os números $a, 2a, 3a, \dots, (p-1)a$. Nenhum deles é $\equiv 0 \pmod p$: se $p \mid ia$, como $p$ é primo e $p \nmid a$, teríamos $p \mid i$, impossível pois $1 \le i \le p-1$.

**Passo 2.** Eles são dois a dois incongruentes: se $ia \equiv ja$, como $\mathrm{mdc}(a, p) = 1$ podemos cancelar $a$ e obter $i \equiv j$, isto é, $i = j$.

**Passo 3.** Então os $p - 1$ números $a, 2a, \dots, (p-1)a$ deixam, em alguma ordem, exatamente os restos $1, 2, \dots, p - 1$. Multiplicando tudo:
$$a \cdot 2a \cdots (p-1)a \equiv 1 \cdot 2 \cdots (p-1) \pmod p \quad\Longrightarrow\quad a^{p-1}(p-1)! \equiv (p-1)! \pmod p.$$

**Passo 4.** Como $\mathrm{mdc}((p-1)!, p) = 1$ (nenhum fator de $(p-1)!$ é múltiplo de $p$), cancelamos $(p-1)!$: $a^{p-1} \equiv 1 \pmod p$.

**Forma $a^p \equiv a$:** se $p \nmid a$, multiplique o resultado por $a$; se $p \mid a$, os dois lados são $\equiv 0$. $\blacksquare$`,
    },
    {
      tipo: 'figura',
      svg: FIG_PERMUTA,
      legenda: 'Com p = 7 e a = 3: multiplicar 1, 2, …, 6 por 3 apenas permuta os restos. É o coração da prova de Fermat.',
    },
    {
      tipo: 'teorema',
      titulo: 'Segunda prova de Fermat: indução e binômio',
      md: String.raw`Para $p$ primo e $1 \le k \le p - 1$, temos $p \mid \binom{p}{k}$. Consequentemente $(a+1)^p \equiv a^p + 1 \pmod p$, e daí $a^p \equiv a \pmod p$ para todo $a \ge 0$.`,
      prova: String.raw`**Lema.** $\binom{p}{k} = \dfrac{p!}{k!(p-k)!}$ é inteiro e $p!$ = $\binom{p}{k}\, k!\,(p-k)!$. O primo $p$ divide o lado esquerdo, mas não divide $k!$ nem $(p-k)!$ (todos os fatores são menores que $p$). Logo $p \mid \binom{p}{k}$.

**Indução em $a$.** Para $a = 0$: $0^p = 0$. Suponha $a^p \equiv a$. Pelo binômio de Newton,
$$(a+1)^p = a^p + \binom{p}{1}a^{p-1} + \dots + \binom{p}{p-1}a + 1 \equiv a^p + 1 \equiv a + 1 \pmod p,$$
porque todos os termos do meio são múltiplos de $p$. Para $a$ negativo, use $a \equiv a + kp$ com $a + kp \ge 0$. $\blacksquare$

Essa prova é bonita porque não usa cancelamento: só o fato de que $p$ divide os coeficientes binomiais "do meio".`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — reduzindo o expoente com Fermat',
      md: String.raw`Calcule o resto da divisão de $5^{2026}$ por $11$.`,
      solucao: String.raw`**Passo 1 — verifique as hipóteses.** $11$ é primo e $11 \nmid 5$. Pelo Pequeno Teorema de Fermat, $5^{10} \equiv 1 \pmod{11}$.

**Passo 2 — divida o expoente por $p - 1 = 10$.** $2026 = 10 \cdot 202 + 6$.

**Passo 3 — reduza:** $5^{2026} = (5^{10})^{202} \cdot 5^6 \equiv 5^6 \pmod{11}$.

**Passo 4 — termine na mão:** $5^2 = 25 \equiv 3$, então $5^6 = (5^2)^3 \equiv 3^3 = 27 \equiv 5 \pmod{11}$.

**Resposta:** $5$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Pelo Pequeno Teorema de Fermat, qual o resto de $2^{100}$ na divisão por $101$ (que é primo)?`,
      opcoes: ['0', '1', '2', '100'],
      correta: 1,
      explicacao: String.raw`$101$ é primo e não divide $2$, logo $2^{101-1} = 2^{100} \equiv 1 \pmod{101}$.`,
    },
    {
      tipo: 'widget',
      widget: 'CiclosPotencias',
      props: { a: 3, m: 7 },
    },
    {
      tipo: 'atencao',
      md: String.raw`**A recíproca de Fermat é falsa.** Saber que $a^{n-1} \equiv 1 \pmod n$ **não** garante que $n$ seja primo. Exemplo clássico: $341 = 11 \cdot 31$ e, mesmo assim, $2^{340} \equiv 1 \pmod{341}$ ($341$ é um *pseudoprimo* na base 2). Pior: $561 = 3\cdot 11\cdot 17$ satisfaz $a^{560} \equiv 1 \pmod{561}$ para **todo** $a$ primo com 561 (*número de Carmichael*). Também não esqueça a hipótese $p \nmid a$: $7^{6} \equiv 0 \pmod 7$, não $1$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — divisibilidade para todo n',
      md: String.raw`Mostre que $30 \mid n^5 - n$ para todo inteiro $n$.`,
      solucao: String.raw`**Passo 1 — fatore o 30 em primos:** $30 = 2 \cdot 3 \cdot 5$. Como esses primos são distintos, basta mostrar que cada um divide $n^5 - n$.

**Passo 2 — primo 5:** Fermat na forma $n^5 \equiv n \pmod 5$. Direto!

**Passo 3 — primo 3:** $n^3 \equiv n \pmod 3$, logo $n^5 = n^3 \cdot n^2 \equiv n \cdot n^2 = n^3 \equiv n \pmod 3$.

**Passo 4 — primo 2:** $n^2 \equiv n \pmod 2$, logo $n^5 \equiv n \pmod 2$ (aplicando repetidamente).

**Passo 5 — junte:** $2, 3, 5$ dividem $n^5 - n$ e são primos entre si dois a dois, logo o produto $30$ divide $n^5 - n$. $\blacksquare$

**Macete geral:** se $(p - 1) \mid (k - 1)$, então $n^k \equiv n \pmod p$ para todo $n$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Função φ de Euler',
      md: String.raw`Para $n \ge 1$, $\varphi(n)$ é a **quantidade de inteiros em $\{1, 2, \dots, n\}$ que são primos com $n$**.

Exemplos: $\varphi(1) = 1$; $\varphi(7) = 6$ (todos de 1 a 6); $\varphi(12) = 4$ (são $1, 5, 7, 11$); $\varphi(9) = 6$ (tiramos $3, 6, 9$).

Um **sistema reduzido de resíduos** módulo $n$ é um conjunto de $\varphi(n)$ inteiros, primos com $n$, dois a dois incongruentes módulo $n$ — por exemplo $\{1, 5, 7, 11\}$ módulo 12. São exatamente os representantes das classes invertíveis de $\mathbb{Z}_n$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Como calcular φ',
      md: String.raw`1. Se $p$ é primo: $\varphi(p) = p - 1$ e $\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)$.
2. **Multiplicatividade:** se $\mathrm{mdc}(m, n) = 1$, então $\varphi(mn) = \varphi(m)\varphi(n)$.
3. Juntando: se $n = p_1^{k_1} \cdots p_r^{k_r}$, então
$$\varphi(n) = n\left(1 - \frac{1}{p_1}\right)\left(1 - \frac{1}{p_2}\right)\cdots\left(1 - \frac{1}{p_r}\right).$$`,
      prova: String.raw`**(1)** Entre $1$ e $p^k$, os números **não** primos com $p^k$ são exatamente os múltiplos de $p$: $p, 2p, \dots, p^{k-1}\cdot p$. São $p^{k-1}$ deles. Sobram $p^k - p^{k-1}$.

**(2) Ideia da tabela.** Escreva $1, 2, \dots, mn$ numa tabela com $m$ colunas:
$$\begin{array}{cccc} 1 & 2 & \cdots & m \\ m+1 & m+2 & \cdots & 2m \\ \vdots & & & \vdots \\ (n-1)m+1 & \cdots & \cdots & nm \end{array}$$
Um número é primo com $mn$ se, e só se, é primo com $m$ **e** com $n$.
- Primo com $m$: a coluna $r$ contém números $\equiv r \pmod m$; logo uma coluna é toda "boa" ou toda "ruim" para $m$. Há $\varphi(m)$ colunas boas.
- Dentro de cada coluna, $r, r + m, \dots, r + (n-1)m$ formam um sistema completo módulo $n$ (pois $\mathrm{mdc}(m,n) = 1$ e $r + im \equiv r + jm \Rightarrow i \equiv j \pmod n$). Logo cada coluna tem exatamente $\varphi(n)$ números primos com $n$.

Total: $\varphi(m)\varphi(n)$.

**(3)** Aplique (2) às potências de primos distintos e (1) a cada uma: $\varphi(n) = \prod p_i^{k_i}(1 - 1/p_i) = n\prod (1 - 1/p_i)$. $\blacksquare$`,
    },
    {
      tipo: 'widget',
      widget: 'PhiExplorer',
      props: { inicial: 36 },
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — calculando φ',
      md: String.raw`Calcule $\varphi(84)$ e $\varphi(1000)$.`,
      solucao: String.raw`**$\varphi(84)$:** $84 = 2^2 \cdot 3 \cdot 7$. Logo
$$\varphi(84) = 84 \cdot \tfrac{1}{2} \cdot \tfrac{2}{3} \cdot \tfrac{6}{7} = 24.$$
Ou, por multiplicatividade: $\varphi(4)\varphi(3)\varphi(7) = 2 \cdot 2 \cdot 6 = 24$.

**$\varphi(1000)$:** $1000 = 2^3 \cdot 5^3$, então $\varphi(1000) = 1000 \cdot \tfrac12 \cdot \tfrac45 = 400$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quanto vale $\varphi(100)$?`,
      opcoes: ['20', '40', '50', '80'],
      correta: 1,
      explicacao: String.raw`$100 = 2^2\cdot 5^2$, logo $\varphi(100) = 100 \cdot \tfrac12 \cdot \tfrac45 = 40$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema de Euler',
      md: String.raw`Se $n \ge 1$ e $\mathrm{mdc}(a, n) = 1$, então
$$a^{\varphi(n)} \equiv 1 \pmod n.$$
Quando $n = p$ é primo, $\varphi(p) = p - 1$ e recuperamos o Pequeno Teorema de Fermat.`,
      prova: String.raw`É a mesma ideia da prova de Fermat, trocando "todos os restos não nulos" por "os restos primos com $n$".

**Passo 1.** Seja $\{r_1, r_2, \dots, r_{\varphi(n)}\}$ um sistema reduzido de resíduos módulo $n$.

**Passo 2.** Os números $ar_1, ar_2, \dots, ar_{\varphi(n)}$ também são primos com $n$ (produto de dois números primos com $n$) e são dois a dois incongruentes: $ar_i \equiv ar_j$ implica, cancelando $a$ (pois $\mathrm{mdc}(a,n)=1$), $r_i \equiv r_j$.

**Passo 3.** Logo $\{ar_1, \dots, ar_{\varphi(n)}\}$ é outro sistema reduzido: os mesmos restos, em outra ordem. Multiplicando:
$$a^{\varphi(n)}\, r_1 r_2 \cdots r_{\varphi(n)} \equiv r_1 r_2 \cdots r_{\varphi(n)} \pmod n.$$

**Passo 4.** O produto $r_1 \cdots r_{\varphi(n)}$ é primo com $n$, então pode ser cancelado: $a^{\varphi(n)} \equiv 1 \pmod n$. $\blacksquare$`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — os dois últimos algarismos de 3²⁰²⁶',
      md: String.raw`Determine os dois últimos algarismos de $3^{2026}$.`,
      solucao: String.raw`"Dois últimos algarismos" = resto na divisão por $100$.

**Passo 1 — Euler:** $\mathrm{mdc}(3, 100) = 1$ e $\varphi(100) = 40$, logo $3^{40} \equiv 1 \pmod{100}$.

**Passo 2 — reduza o expoente:** $2026 = 40 \cdot 50 + 26$, logo $3^{2026} \equiv 3^{26} \pmod{100}$.

**Passo 3 — calcule $3^{26}$ por quadrados:** $3^5 = 243 \equiv 43$; $3^{10} \equiv 43^2 = 1849 \equiv 49$; $3^{20} \equiv 49^2 = 2401 \equiv 1$.

Surpresa: já $3^{20} \equiv 1$! Então $3^{26} = 3^{20}\cdot 3^6 \equiv 3^6 = 729 \equiv 29 \pmod{100}$.

**Resposta:** os dois últimos algarismos são $29$.

A "surpresa" do passo 3 mostra que Euler dá **um** expoente que funciona, mas nem sempre o menor. O menor é a *ordem*, que vemos a seguir.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Ordem multiplicativa',
      md: String.raw`Se $\mathrm{mdc}(a, n) = 1$, a **ordem de $a$ módulo $n$**, denotada $\mathrm{ord}_n(a)$, é o **menor** inteiro $k \ge 1$ tal que $a^k \equiv 1 \pmod n$. (Ela existe, pois Euler garante que $k = \varphi(n)$ funciona.)

Exemplos: $\mathrm{ord}_7(2) = 3$ ($2, 4, 1$); $\mathrm{ord}_7(3) = 6$; $\mathrm{ord}_{13}(3) = 3$ ($3, 9, 27 \equiv 1$); $\mathrm{ord}_{100}(3) = 20$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'A ordem divide todo expoente que dá 1',
      md: String.raw`Seja $k = \mathrm{ord}_n(a)$. Então $a^N \equiv 1 \pmod n \iff k \mid N$. Em particular, $\mathrm{ord}_n(a) \mid \varphi(n)$ e, para $p$ primo, $\mathrm{ord}_p(a) \mid p - 1$.`,
      prova: String.raw`($\Leftarrow$) Se $N = kq$, então $a^N = (a^k)^q \equiv 1$.

($\Rightarrow$) Divida $N$ por $k$: $N = kq + r$ com $0 \le r < k$. Então $1 \equiv a^N = (a^k)^q a^r \equiv a^r$. Se fosse $r \ge 1$, teríamos um expoente positivo menor que $k$ com $a^r \equiv 1$, contrariando a minimalidade de $k$. Logo $r = 0$ e $k \mid N$.

Como $a^{\varphi(n)} \equiv 1$ (Euler), segue $k \mid \varphi(n)$. $\blacksquare$

**Uso prático:** para achar a ordem de $a$ módulo $p$, só teste os divisores de $p - 1$. Ex.: módulo 13, as ordens possíveis são $1, 2, 3, 4, 6, 12$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Teorema de Wilson: o fatorial módulo p',
      md: String.raw`Mudemos de assunto: quanto vale $(p-1)!$ módulo $p$? Testando: $1! = 1 \equiv -1 \pmod 2$; $2! = 2 \equiv -1 \pmod 3$; $4! = 24 \equiv -1 \pmod 5$; $6! = 720 = 103\cdot 7 - 1 \equiv -1 \pmod 7$.

Sempre $-1$! O segredo está nos inversos: módulo um primo, cada número de $1$ a $p - 1$ tem um inverso, e quase todos **formam pares** $\{a, a^{-1}\}$ cujo produto é $1$. Por exemplo, módulo 7: $2 \cdot 4 = 8 \equiv 1$ e $3 \cdot 5 = 15 \equiv 1$. Então
$$6! = 1 \cdot (2\cdot 4)\cdot(3\cdot 5)\cdot 6 \equiv 1 \cdot 1 \cdot 1 \cdot 6 \equiv -1 \pmod 7.$$
Só sobram sem par o $1$ e o $p - 1$, que são seus próprios inversos.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema de Wilson',
      md: String.raw`Se $p$ é primo, então $(p - 1)! \equiv -1 \pmod p$.`,
      prova: String.raw`Para $p = 2$ e $p = 3$ é verificação direta ($1! = 1 \equiv -1 \pmod 2$, $2! = 2 \equiv -1 \pmod 3$). Seja $p \ge 5$.

**Passo 1 — inversos existem.** Cada $a \in \{1, \dots, p-1\}$ é primo com $p$, logo tem um único inverso $a'$ no mesmo conjunto.

**Passo 2 — quem é seu próprio inverso?** $a \equiv a' \iff a^2 \equiv 1 \iff p \mid (a - 1)(a + 1)$. Como $p$ é primo, $p \mid a - 1$ ou $p \mid a + 1$, ou seja, $a = 1$ ou $a = p - 1$.

**Passo 3 — pareie o resto.** Os $p - 3$ números $2, 3, \dots, p - 2$ se agrupam em $\tfrac{p-3}{2}$ pares $\{a, a'\}$ distintos, cada par com produto $\equiv 1$. Logo $2 \cdot 3 \cdots (p-2) \equiv 1 \pmod p$.

**Passo 4.** $(p-1)! = 1 \cdot [2 \cdots (p-2)] \cdot (p - 1) \equiv 1 \cdot 1 \cdot (-1) = -1 \pmod p$. $\blacksquare$`,
    },
    {
      tipo: 'widget',
      widget: 'WilsonPares',
      props: { p: 13 },
    },
    {
      tipo: 'teorema',
      titulo: 'Recíproca de Wilson: um teste de primalidade',
      md: String.raw`Seja $n \ge 2$. Se $(n - 1)! \equiv -1 \pmod n$, então $n$ é primo. Assim: **$n$ é primo $\iff (n-1)! \equiv -1 \pmod n$.** Mais ainda: se $n > 4$ é composto, então $(n - 1)! \equiv 0 \pmod n$.`,
      prova: String.raw`**Recíproca.** Suponha $n$ composto, $n = ab$ com $1 < a < n$. Então $a \le n - 1$, logo $a \mid (n-1)!$. Se valesse $(n-1)! \equiv -1 \pmod n$, como $a \mid n$ teríamos $(n-1)! \equiv -1 \pmod a$, isto é, $a \mid (n-1)! + 1$. Junto com $a \mid (n-1)!$, dá $a \mid 1$: absurdo.

**Composto $n > 4$.** Escreva $n = ab$ com $1 < a \le b < n$.
- Se $a < b$: ambos aparecem como fatores distintos de $(n-1)!$, logo $ab = n$ divide $(n-1)!$.
- Se $a = b$, ou seja $n = a^2$ com $a > 2$ (pois $n > 4$): então $a$ e $2a$ são fatores distintos de $(n-1)!$ (já que $2a < a^2 = n$), logo $2a^2$ divide $(n-1)!$, e em particular $n = a^2$ também.

(Para $n = 4$: $3! = 6 \equiv 2 \pmod 4$ — é a única exceção.) $\blacksquare$`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual é o resto da divisão de $15!$ por $17$?`,
      opcoes: ['0', '1', '15', '16'],
      correta: 1,
      explicacao: String.raw`Por Wilson, $16! \equiv -1 \pmod{17}$. Como $16 \equiv -1$, temos $15! \cdot (-1) \equiv -1$, logo $15! \equiv 1 \pmod{17}$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — torre de expoentes (nível ENQ)',
      md: String.raw`Determine o resto da divisão de $3^{4^5}$ por $11$. (Atenção: $3^{4^5}$ significa $3^{(4^5)} = 3^{1024}$.)`,
      solucao: String.raw`**Passo 1 — Fermat no módulo 11:** $3^{10} \equiv 1 \pmod{11}$. Então só importa o expoente $4^5$ **módulo 10**.

**Passo 2 — reduza o expoente:** $4^5 = 1024 \equiv 4 \pmod{10}$. Logo $3^{4^5} \equiv 3^4 \pmod{11}$.

**Passo 3:** $3^4 = 81 = 7 \cdot 11 + 4$.

**Resposta:** $4$.

**Esquema mental:** o módulo de cima ($11$) manda reduzir o expoente módulo $\varphi(11) = 10$; se o expoente for outra potência, repita a ideia um andar abaixo.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro para restos de potências enormes, $a^N \bmod n$:**
1. Confira $\mathrm{mdc}(a, n) = 1$ (se não, separe os fatores de $n$).
2. Calcule $\varphi(n)$ (ou $p - 1$ se $n = p$ primo).
3. Troque $N$ pelo resto de $N$ na divisão por $\varphi(n)$.
4. Termine com quadrados sucessivos e, se puder, ache a ordem para encurtar.
5. Para fatoriais, lembre de Wilson: $(p-1)! \equiv -1$, e $(p-2)! \equiv 1 \pmod p$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Pequeno Teorema de Fermat: p primo, p ∤ a ⇒ a^(p−1) ≡ 1 (mod p); equivalentemente a^p ≡ a', termos: ['fermat', 'a^(p-1)', 'a^p ≡ a', 'p-1', 'primo'] },
    { ideia: 'A prova de Fermat/Euler usa que multiplicar um sistema (reduzido) de resíduos por a apenas os permuta', termos: ['permuta', 'sistema reduzido', 'embaralha', 'mesmos restos', 'cancelar'] },
    { ideia: 'φ(n) conta os inteiros de 1 a n primos com n; é multiplicativa e φ(n) = n∏(1 − 1/p)', termos: ['phi', 'φ', 'multiplicativa', 'primos com n', '1 - 1/p', 'totiente'] },
    { ideia: 'Teorema de Euler: mdc(a, n) = 1 ⇒ a^φ(n) ≡ 1 (mod n)', termos: ['euler', 'a^φ(n)', 'a^phi', 'mdc(a,n) = 1'] },
    { ideia: 'Ordem de a módulo n: menor k com a^k ≡ 1; a^N ≡ 1 ⇔ ord | N; ord divide φ(n)', termos: ['ordem', 'menor k', 'divide phi', 'ord'] },
    { ideia: 'Teorema de Wilson: p primo ⇒ (p − 1)! ≡ −1 (mod p), por pareamento de inversos', termos: ['wilson', '(p-1)!', '-1', 'inversos', 'pares'] },
    { ideia: 'Recíproca de Wilson: (n − 1)! ≡ −1 (mod n) implica n primo; e a recíproca de Fermat é falsa (341, 561)', termos: ['reciproca', 'pseudoprimo', 'carmichael', '341', '561'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Função φ de Euler', md: String.raw`$\varphi(n) = \#\{ 1 \le k \le n : \mathrm{mdc}(k, n) = 1 \}$.` },
      { nome: 'Sistema reduzido de resíduos', md: String.raw`$\varphi(n)$ inteiros primos com $n$, dois a dois incongruentes módulo $n$.` },
      { nome: 'Ordem', md: String.raw`$\mathrm{ord}_n(a) = \min\{ k \ge 1 : a^k \equiv 1 \pmod n \}$, definida se $\mathrm{mdc}(a,n) = 1$.` },
      { nome: 'Pseudoprimo / Carmichael', md: String.raw`Composto $n$ com $a^{n-1} \equiv 1 \pmod n$ (para uma base $a$ / para toda base $a$ prima com $n$). Ex.: $341$ (base 2), $561$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Pequeno Teorema de Fermat', md: String.raw`$p$ primo, $p \nmid a \Rightarrow a^{p-1} \equiv 1 \pmod p$; para todo $a$: $a^p \equiv a \pmod p$.` },
      { tipo: 'Lema', nome: 'Binomiais', md: String.raw`$p$ primo, $1 \le k \le p-1 \Rightarrow p \mid \binom{p}{k}$; logo $(a + b)^p \equiv a^p + b^p \pmod p$.` },
      { tipo: 'Fórmula', nome: 'φ de potência de primo', md: String.raw`$\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p-1)$.` },
      { tipo: 'Proposição', nome: 'Multiplicatividade', md: String.raw`$\mathrm{mdc}(m,n) = 1 \Rightarrow \varphi(mn) = \varphi(m)\varphi(n)$.` },
      { tipo: 'Fórmula', nome: 'φ pela fatoração', md: String.raw`$\varphi(n) = n \prod_{p \mid n}\left(1 - \frac1p\right)$.` },
      { tipo: 'Teorema', nome: 'Euler', md: String.raw`$\mathrm{mdc}(a, n) = 1 \Rightarrow a^{\varphi(n)} \equiv 1 \pmod n$.` },
      { tipo: 'Proposição', nome: 'Ordem', md: String.raw`$a^N \equiv 1 \pmod n \iff \mathrm{ord}_n(a) \mid N$; logo $\mathrm{ord}_n(a) \mid \varphi(n)$.` },
      { tipo: 'Teorema', nome: 'Wilson', md: String.raw`$p$ primo $\iff (p-1)! \equiv -1 \pmod p$ (para $p \ge 2$).` },
      { tipo: 'Corolário', nome: 'Fatoriais compostos', md: String.raw`$n > 4$ composto $\Rightarrow (n-1)! \equiv 0 \pmod n$; e $(p - 2)! \equiv 1 \pmod p$.` },
      { tipo: 'Propriedade', nome: 'Redução do expoente', md: String.raw`$\mathrm{mdc}(a,n)=1$ e $N \equiv r \pmod{\varphi(n)} \Rightarrow a^N \equiv a^r \pmod n$.` },
      { tipo: 'Propriedade', nome: 'Expoente geral', md: String.raw`Se $(p-1) \mid (k - 1)$, então $n^k \equiv n \pmod p$ para todo $n$ (ex.: $2730 \mid n^{13} - n$).` },
    ],
    dicas: [
      String.raw`Restos de $a^N$: reduza $N$ módulo $\varphi(n)$ (ou $p - 1$) e termine na mão.`,
      String.raw`Divisibilidade "para todo $n$": fatore o divisor em primos e use $n^p \equiv n \pmod p$ em cada um.`,
      String.raw`Para achar a ordem módulo $p$, teste apenas os divisores de $p - 1$.`,
      String.raw`Fatoriais módulo primo: Wilson e "voltar" dividindo por $-1, -2, \dots$: $(p-2)! \equiv 1$, $(p-3)! \equiv -\tfrac12 \pmod p$.`,
      String.raw`Torres $a^{b^c} \bmod n$: reduza $b^c$ módulo $\varphi(n)$.`,
    ],
    erros: [
      String.raw`Esquecer a hipótese: Fermat exige $p \nmid a$; Euler exige $\mathrm{mdc}(a, n) = 1$.`,
      String.raw`Achar que $a^{n-1} \equiv 1 \pmod n$ prova que $n$ é primo (falso: $2^{340} \equiv 1 \pmod{341}$, $341 = 11 \cdot 31$).`,
      String.raw`Reduzir o expoente módulo $n$ em vez de módulo $\varphi(n)$.`,
      String.raw`Usar $\varphi(mn) = \varphi(m)\varphi(n)$ sem $\mathrm{mdc}(m,n) = 1$: $\varphi(4) = 2 \ne \varphi(2)^2 = 1$.`,
    ],
  },
  questoes: [
    {
      id: 'ar-fer-q01', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é o resto da divisão de $3^{100}$ por $13$?`,
      resposta: 3,
      solucao: String.raw`Por Fermat, $3^{12} \equiv 1$; mas já $3^3 = 27 \equiv 1 \pmod{13}$ (ordem 3, que divide 12). Como $100 = 3\cdot 33 + 1$, $3^{100} \equiv 3 \pmod{13}$.`,
    },
    {
      id: 'ar-fer-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\varphi(360)$.`,
      resposta: 96,
      solucao: String.raw`$360 = 2^3\cdot 3^2 \cdot 5$. $\varphi(360) = 360\cdot \tfrac12 \cdot \tfrac23 \cdot \tfrac45 = 96$.`,
    },
    {
      id: 'ar-fer-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O valor de $\varphi(1000)$ é:`,
      opcoes: ['100', '200', '400', '500', '600'],
      correta: 2,
      solucao: String.raw`$1000 = 2^3 \cdot 5^3$, logo $\varphi(1000) = 1000\cdot\tfrac12\cdot\tfrac45 = 400$.`,
    },
    {
      id: 'ar-fer-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o número formado pelos dois últimos algarismos de $7^{2026}$?`,
      resposta: 49,
      solucao: String.raw`$7^2 = 49$, $7^4 = 2401 \equiv 1 \pmod{100}$. Como $2026 = 4\cdot 506 + 2$, $7^{2026} \equiv 7^2 = 49 \pmod{100}$. (Euler daria $7^{40} \equiv 1$; a ordem 4 divide 40.)`,
    },
    {
      id: 'ar-fer-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o resto da divisão de $2^{1000}$ por $101$?`,
      resposta: 1,
      solucao: String.raw`$101$ é primo, então $2^{100} \equiv 1 \pmod{101}$ (Fermat). Logo $2^{1000} = (2^{100})^{10} \equiv 1$.`,
    },
    {
      id: 'ar-fer-q06', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é o resto da divisão de $16!$ por $17$?`,
      resposta: 16,
      solucao: String.raw`$17$ é primo; por Wilson, $16! \equiv -1 \equiv 16 \pmod{17}$.`,
    },
    {
      id: 'ar-fer-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o resto da divisão de $17!$ por $19$?`,
      resposta: 1,
      solucao: String.raw`Wilson: $18! \equiv -1 \pmod{19}$. Como $18 \equiv -1$, $17!\cdot(-1) \equiv -1$, logo $17! \equiv 1 \pmod{19}$.`,
    },
    {
      id: 'ar-fer-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sobre um inteiro $n > 1$, assinale a afirmação **verdadeira**.`,
      opcoes: [
        String.raw`Se $2^{n-1} \equiv 1 \pmod n$, então $n$ é primo.`,
        String.raw`Se $(n-1)! \equiv -1 \pmod n$, então $n$ é primo.`,
        String.raw`Se $n$ é primo, então $a^{n-1} \equiv 1 \pmod n$ para todo inteiro $a$.`,
        String.raw`$\varphi(n) = n - 1$ para todo $n$ ímpar.`,
        String.raw`Se $n$ é composto, então $(n-1)! \equiv 0 \pmod n$.`,
      ],
      correta: 1,
      solucao: String.raw`(B) é a recíproca de Wilson, verdadeira. (A) falha para $n = 341$. (C) falha para $a$ múltiplo de $n$. (D) falha para $n = 9$ ($\varphi(9) = 6$). (E) falha para $n = 4$ ($3! = 6 \equiv 2$).`,
    },
    {
      id: 'ar-fer-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Determine a ordem de $2$ módulo $11$, isto é, o menor $k \ge 1$ com $2^k \equiv 1 \pmod{11}$.`,
      resposta: 10,
      solucao: String.raw`A ordem divide $10$: candidatos $1, 2, 5, 10$. $2^1 = 2$, $2^2 = 4$, $2^5 = 32 \equiv 10 \equiv -1$. Nenhum dá 1, logo a ordem é $10$.`,
    },
    {
      id: 'ar-fer-q10', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Qual é o algarismo das unidades de $7^{7^7}$ (isto é, $7^{(7^7)}$)?`,
      resposta: 3,
      solucao: String.raw`Módulo 10, as potências de 7 têm ciclo $7, 9, 3, 1$ de tamanho 4, então importa $7^7 \bmod 4$. Como $7 \equiv -1 \pmod 4$ e $7$ é ímpar, $7^7 \equiv -1 \equiv 3 \pmod 4$. Logo $7^{7^7} \equiv 7^3 = 343 \equiv 3 \pmod{10}$.`,
    },
    {
      id: 'ar-fer-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O resto da divisão de $2^{2025}$ por $11$ é:`,
      opcoes: ['1', '2', '5', '9', '10'],
      correta: 4,
      solucao: String.raw`Fermat: $2^{10} \equiv 1 \pmod{11}$. $2025 = 10\cdot 202 + 5$, logo $2^{2025} \equiv 2^5 = 32 \equiv 10 \pmod{11}$.`,
    },
    {
      id: 'ar-fer-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`O resto da divisão de $13^{2026}$ por $11$ é:`,
      opcoes: ['1', '3', '4', '9', '10'],
      correta: 3,
      solucao: String.raw`$13 \equiv 2 \pmod{11}$ e $2^{10} \equiv 1$. $2026 \equiv 6 \pmod{10}$, logo $13^{2026} \equiv 2^6 = 64 = 5\cdot 11 + 9 \equiv 9$.`,
    },
    {
      id: 'ar-fer-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $p$ primo. (a) Mostre que $p \mid \binom{p}{k}$ para $1 \le k \le p - 1$. (b) Usando (a), prove por indução que $a^p \equiv a \pmod p$ para todo inteiro $a \ge 0$.`,
      valor: 1.25,
      itens: [
        { enunciado: '(a) Divisibilidade dos binomiais.', valor: 0.5, solucao: String.raw`$p! = \binom{p}{k} k! (p-k)!$. O primo $p$ divide $p!$, mas não divide $k!$ nem $(p-k)!$, pois são produtos de inteiros menores que $p$. Como $p$ é primo, $p \mid \binom{p}{k}$.` },
        { enunciado: '(b) Indução.', valor: 0.75, solucao: String.raw`Base $a = 0$: $0^p = 0$. Passo: se $a^p \equiv a$, então $(a+1)^p = \sum_{k=0}^{p}\binom{p}{k}a^k \equiv a^p + 1 \equiv a + 1 \pmod p$, pois os termos com $1 \le k \le p-1$ são múltiplos de $p$ por (a). $\blacksquare$` },
      ],
      solucao: String.raw`Prova binomial do Pequeno Teorema de Fermat — ver itens.`,
      rubrica: ['(a) 0,25: escreve p! = C(p,k)·k!·(p−k)!', '(a) 0,25: justifica que p não divide k!(p−k)! e conclui pela primalidade', '(b) 0,25: base da indução', '(b) 0,5: expande (a+1)^p e anula os termos do meio usando (a)'],
    },
    {
      id: 'ar-fer-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Mostre que $n^{13} - n$ é divisível por $2730$ para todo inteiro $n$.`,
      valor: 1.25,
      solucao: String.raw`$2730 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 13$, produto de primos distintos; basta mostrar que cada $p \in \{2, 3, 5, 7, 13\}$ divide $n^{13} - n$.

**Lema:** se $(p - 1) \mid (k - 1)$, então $n^k \equiv n \pmod p$. De fato, se $p \mid n$ ambos os lados são $\equiv 0$; se $p \nmid n$, escrevendo $k - 1 = (p-1)t$, Fermat dá $n^{k-1} = (n^{p-1})^t \equiv 1$, e multiplicando por $n$: $n^k \equiv n$.

Com $k = 13$, $k - 1 = 12$, e $p - 1 \in \{1, 2, 4, 6, 12\}$ divide $12$ em todos os casos. Logo cada um dos cinco primos divide $n^{13} - n$ e, sendo primos distintos, o produto $2730$ também divide. $\blacksquare$`,
      rubrica: ['0,25: fatora 2730 em primos distintos', '0,5: prova (ou usa corretamente) que (p−1) | 12 ⇒ n^13 ≡ n (mod p), tratando p | n', '0,25: verifica p − 1 | 12 para os cinco primos', '0,25: conclui pelo produto de primos distintos'],
    },
    {
      id: 'ar-fer-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $n > 4$ um inteiro composto. Mostre que $(n - 1)! \equiv 0 \pmod n$. O resultado vale para $n = 4$?`,
      valor: 1.25,
      solucao: String.raw`Seja $n = ab$ com $1 < a \le b < n$.

**Caso $a < b$:** $a$ e $b$ são fatores distintos de $(n-1)! = 1 \cdot 2 \cdots (n-1)$, logo $ab = n$ divide $(n-1)!$.

**Caso $a = b$:** então $n = a^2$ e, como $n > 4$, $a > 2$. Assim $2a < a^2 = n$, e $a$ e $2a$ são fatores distintos de $(n-1)!$. Logo $a \cdot 2a = 2a^2 = 2n$ divide $(n-1)!$, e portanto $n \mid (n-1)!$.

**$n = 4$:** $3! = 6 \equiv 2 \pmod 4$, então o resultado falha — por isso a hipótese $n > 4$. $\blacksquare$`,
      rubrica: ['0,25: escreve n = ab com fatores não triviais', '0,375: trata o caso a ≠ b', '0,375: trata o caso n = a² usando a e 2a (com a > 2)', '0,25: exibe o contraexemplo n = 4'],
    },
    {
      id: 'ar-fer-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`(a) Enuncie o Teorema de Euler. (b) Use-o para mostrar que $\varphi(n)$ é par para todo $n \ge 3$. (Sugestão: considere $a = n - 1 \equiv -1$ e a ordem de $-1$.) (c) Calcule o resto de $3^{2026}$ por $100$.`,
      valor: 1.25,
      itens: [
        { enunciado: '(a) Enunciado.', valor: 0.25, solucao: String.raw`Se $\mathrm{mdc}(a, n) = 1$, então $a^{\varphi(n)} \equiv 1 \pmod n$.` },
        { enunciado: '(b) φ(n) par.', valor: 0.5, solucao: String.raw`$\mathrm{mdc}(n-1, n) = 1$, então por Euler $(-1)^{\varphi(n)} \equiv 1 \pmod n$. Se $\varphi(n)$ fosse ímpar, teríamos $-1 \equiv 1$, isto é, $n \mid 2$, impossível para $n \ge 3$. Logo $\varphi(n)$ é par.` },
        { enunciado: '(c) Resto de 3^2026 por 100.', valor: 0.5, solucao: String.raw`$\varphi(100) = 40$ e $2026 \equiv 26 \pmod{40}$. $3^{10} = 59049 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1$, então $3^{26} \equiv 3^6 = 729 \equiv 29$. Resto: $29$.` },
      ],
      solucao: String.raw`Ver itens.`,
      rubrica: ['(a) 0,25: enunciado completo com a hipótese do mdc', '(b) 0,5: aplica Euler a −1 e conclui por absurdo', '(c) 0,25: reduz o expoente módulo 40', '(c) 0,25: chega a 29'],
    },
  ],
};
