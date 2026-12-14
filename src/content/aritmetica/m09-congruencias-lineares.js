// Módulo 9 — Congruências lineares e Teorema Chinês dos Restos
export default {
  id: 'congruencias-lineares',
  titulo: 'Congruências lineares e Teorema Chinês dos Restos',
  nivel: 4,
  duracao: 50,
  resumo: 'Como resolver ax ≡ b (mod m), quantas soluções existem e como juntar várias congruências num único resto com o Teorema Chinês dos Restos.',
  objetivos: [
    'Decidir se uma congruência linear tem solução usando o mdc.',
    'Encontrar todas as soluções de ax ≡ b (mod m), inclusive quando há mais de uma.',
    'Calcular inversos modulares pelo algoritmo de Euclides.',
    'Resolver sistemas de congruências com módulos coprimos (Teorema Chinês dos Restos) de forma construtiva.',
    'Tratar sistemas com módulos não coprimos (condição de compatibilidade).',
    'Modelar problemas clássicos (ovos na cesta, soldados em fila) como sistemas de congruências.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'De onde viemos e para onde vamos',
      md: String.raw`Nos módulos anteriores aprendemos a **fazer contas** com congruências: somar, multiplicar, elevar a potências. Agora vamos fazer o caminho inverso, como na álgebra da escola: em vez de calcular $3 \cdot 4 \bmod 7$, vamos perguntar **qual número multiplicado por 3 dá resto 5 na divisão por 7?**

Isso é uma *equação* — só que no mundo dos restos. Escrevemos
$$3x \equiv 5 \pmod 7.$$

Teste rápido, sem teoria nenhuma: $x = 0, 1, 2, 3, 4, 5, 6$ dão $3x = 0, 3, 6, 9, 12, 15, 18$, cujos restos por 7 são $0, 3, 6, 2, 5, 1, 4$. O resto 5 aparece em $x = 4$. Então $x \equiv 4 \pmod 7$ — e qualquer $x = 4 + 7t$ também serve.

Tentativa e erro funciona para módulos pequenos. Mas e $35x \equiv 14 \pmod{56}$? Ou $17x \equiv 1 \pmod{100}$? Precisamos de um método — e o método vai ser, de novo, o velho **algoritmo de Euclides**.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Congruência linear',
      md: String.raw`Uma **congruência linear** na incógnita $x$ é uma expressão
$$ax \equiv b \pmod m,$$
com $a, b \in \mathbb{Z}$ e $m \ge 2$. Uma **solução** é um inteiro $x_0$ tal que $m \mid ax_0 - b$.

Se $x_0$ é solução, então $x_0 + km$ também é, para todo $k$ (pois $a(x_0 + km) = ax_0 + akm \equiv ax_0$). Por isso contamos soluções **módulo $m$**: duas soluções congruentes mod $m$ são consideradas "a mesma". Quando dizemos "a congruência tem 3 soluções", queremos dizer *3 soluções incongruentes módulo $m$*, ou seja, 3 valores em $\{0, 1, \dots, m-1\}$.`,
    },
    {
      tipo: 'texto',
      titulo: 'A ponte com as equações diofantinas',
      md: String.raw`Olhe de novo para a definição: $ax \equiv b \pmod m$ significa que $ax - b$ é múltiplo de $m$, isto é, existe um inteiro $y$ com
$$ax - b = my \quad\Longleftrightarrow\quad ax - my = b.$$

Isso é uma **equação diofantina linear** nas incógnitas $x$ e $y$! E nós já sabemos tudo sobre elas (módulo 5): $ax + by = c$ tem solução inteira **se e somente se** $\gcd(a, b) \mid c$.

Moral da história: resolver congruência linear é resolver diofantina disfarçada. Toda a teoria vem de graça.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Quando ax ≡ b (mod m) tem solução',
      md: String.raw`Seja $d = \gcd(a, m)$. A congruência $ax \equiv b \pmod m$ tem solução **se e somente se** $d \mid b$.

Nesse caso, ela tem **exatamente $d$ soluções incongruentes módulo $m$**. Se $x_0$ é uma delas, todas são
$$x_0,\; x_0 + \frac{m}{d},\; x_0 + 2\frac{m}{d},\; \dots,\; x_0 + (d-1)\frac{m}{d}.$$`,
      prova: String.raw`**Existência.** Pela ponte acima, $ax \equiv b \pmod m$ tem solução se e só se a diofantina $ax - my = b$ tem solução, o que ocorre se e só se $\gcd(a, m) = d$ divide $b$.

**Quais são as soluções.** Suponha $d \mid b$ e escreva $a = da'$, $m = dm'$, $b = db'$, com $\gcd(a', m') = 1$. Então
$$m \mid ax - b \iff dm' \mid d(a'x - b') \iff m' \mid a'x - b'.$$
Ou seja, a congruência original equivale a $a'x \equiv b' \pmod{m'}$. Como $\gcd(a', m') = 1$, $a'$ tem inverso mod $m'$ e essa congruência tem **uma única** solução $x_0$ módulo $m'$. Logo o conjunto de soluções é $\{x_0 + tm' : t \in \mathbb{Z}\}$.

**Contando módulo $m$.** Os números $x_0 + tm'$ com $t = 0, 1, \dots, d-1$ são incongruentes mod $m$: a diferença entre dois deles é $(t - s)m'$ com $0 < |t - s| < d$, que é menor que $m = dm'$ em valor absoluto e não nula, logo não é múltiplo de $m$. E qualquer outro $t$ se escreve $t = qd + s$ com $0 \le s < d$, dando $x_0 + tm' = x_0 + sm' + qm \equiv x_0 + sm' \pmod m$. Portanto há exatamente $d$ soluções mod $m$. $\blacksquare$

*Comentário:* a ideia-chave é **dividir tudo por $d$** — inclusive o módulo! Esse é o passo que mais se erra.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`A congruência $12x \equiv 7 \pmod{18}$:`,
      opcoes: [
        String.raw`tem exatamente uma solução mod 18`,
        String.raw`tem 6 soluções mod 18`,
        String.raw`não tem solução`,
        String.raw`tem 7 soluções mod 18`,
      ],
      correta: 2,
      explicacao: String.raw`$\gcd(12, 18) = 6$ e $6 \nmid 7$. Logo não há solução. (Intuição: $12x$ e $18y$ são sempre pares, então $12x - 18y$ nunca vale o ímpar 7.)`,
    },
    {
      tipo: 'definicao',
      titulo: 'Inverso modular',
      md: String.raw`Um inteiro $\bar a$ é **inverso de $a$ módulo $m$** quando $a\bar a \equiv 1 \pmod m$.

Pelo teorema anterior com $b = 1$: **$a$ tem inverso mod $m$ se e somente se $\gcd(a, m) = 1$**, e nesse caso o inverso é único mod $m$.

Quando o inverso existe, resolver $ax \equiv b$ fica igual a resolver $ax = b$ nos reais: "multiplique os dois lados pelo inverso":
$$ax \equiv b \;\Rightarrow\; \bar a a x \equiv \bar a b \;\Rightarrow\; x \equiv \bar a b \pmod m.$$`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — inverso pelo algoritmo de Euclides',
      md: String.raw`Resolva $7x \equiv 3 \pmod{15}$.`,
      solucao: String.raw`**Passo 1 — existe solução?** $\gcd(7, 15) = 1$, que divide 3. Há exatamente **uma** solução mod 15.

**Passo 2 — inverso de 7 mod 15 pelo algoritmo de Euclides.**
$$15 = 2 \cdot 7 + 1.$$
Então $1 = 15 - 2 \cdot 7$, ou seja, $7 \cdot (-2) \equiv 1 \pmod{15}$. O inverso de 7 é $-2 \equiv 13 \pmod{15}$.
(Confira: $7 \cdot 13 = 91 = 6 \cdot 15 + 1$. (confere))

**Passo 3 — multiplique os dois lados por 13.**
$$x \equiv 13 \cdot 3 = 39 \equiv 9 \pmod{15}.$$

**Passo 4 — confira.** $7 \cdot 9 = 63 = 4 \cdot 15 + 3$. (confere)

**Resposta:** $x \equiv 9 \pmod{15}$, isto é, $x = 9 + 15t$, $t \in \mathbb{Z}$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — quando há várias soluções',
      md: String.raw`Resolva $35x \equiv 14 \pmod{56}$.`,
      solucao: String.raw`**Passo 1.** $\gcd(35, 56) = 7$ e $7 \mid 14$. Haverá **7 soluções** mod 56.

**Passo 2 — divida tudo por 7 (inclusive o módulo):**
$$5x \equiv 2 \pmod 8.$$

**Passo 3 — inverso de 5 mod 8.** $5 \cdot 5 = 25 = 3 \cdot 8 + 1$, então $\bar 5 = 5$.
$$x \equiv 5 \cdot 2 = 10 \equiv 2 \pmod 8.$$

**Passo 4 — volte para o módulo 56.** As soluções mod 56 são $2 + 8t$ para $t = 0, \dots, 6$:
$$x \equiv 2,\ 10,\ 18,\ 26,\ 34,\ 42,\ 50 \pmod{56}.$$

**Conferência:** $35 \cdot 2 = 70 = 56 + 14$. (confere) E, por exemplo, $35 \cdot 10 = 350 = 6 \cdot 56 + 14$. (confere)`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Não "cancele" sem cuidado!** De $6x \equiv 4 \pmod{10}$ **não** se conclui $3x \equiv 2 \pmod{10}$. Ao dividir por um fator comum que **não** é coprimo com o módulo, o módulo também é dividido: $6x \equiv 4 \pmod{10} \iff 3x \equiv 2 \pmod 5$. A regra geral é
$$ac \equiv bc \pmod m \iff a \equiv b \pmod{\tfrac{m}{\gcd(c, m)}}.$$
Resultado correto: $x \equiv 4 \pmod 5$, ou seja, $x \equiv 4$ ou $9 \pmod{10}$ (duas soluções, pois $\gcd(6, 10) = 2$).`,
    },
    {
      tipo: 'widget',
      widget: 'CongruenciaLinear',
      props: { a: 6, b: 4, m: 10 },
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quantas soluções incongruentes módulo 30 tem $12x \equiv 18 \pmod{30}$?`,
      opcoes: ['Nenhuma', '1', '3', '6', '12'],
      correta: 3,
      explicacao: String.raw`$d = \gcd(12, 30) = 6$ e $6 \mid 18$, então há exatamente $d = 6$ soluções. Dividindo por 6: $2x \equiv 3 \pmod 5$, logo $x \equiv 4 \pmod 5$, e as soluções mod 30 são $4, 9, 14, 19, 24, 29$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Agora, várias condições ao mesmo tempo',
      md: String.raw`Um problema que aparece num livro chinês antigo (o *Sunzi Suanjing*) diz, em linguagem moderna:

> Há uma quantidade de objetos. Contando de 3 em 3, sobram 2. Contando de 5 em 5, sobram 3. Contando de 7 em 7, sobram 2. Quantos são?

Em congruências:
$$x \equiv 2 \pmod 3,\qquad x \equiv 3 \pmod 5,\qquad x \equiv 2 \pmod 7.$$

É um **sistema** de congruências. Tente pela força bruta: os números $\equiv 2 \pmod 7$ são $2, 9, 16, 23, \dots$. Desses, o 23 deixa resto 3 por 5 (confere) e resto 2 por 3 (confere). Achamos $x = 23$.

E as outras soluções? Se $x$ e $x'$ são soluções, $x - x'$ é múltiplo de 3, de 5 e de 7 — logo de $3 \cdot 5 \cdot 7 = 105$. Então as soluções são exatamente $x \equiv 23 \pmod{105}$. O teorema a seguir diz que **isso sempre funciona** quando os módulos são coprimos dois a dois.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema Chinês dos Restos (TCR)',
      md: String.raw`Sejam $m_1, m_2, \dots, m_k$ inteiros $\ge 2$, **coprimos dois a dois** ($\gcd(m_i, m_j) = 1$ para $i \neq j$), e $a_1, \dots, a_k$ inteiros quaisquer. Então o sistema
$$x \equiv a_1 \pmod{m_1},\quad x \equiv a_2 \pmod{m_2},\quad \dots,\quad x \equiv a_k \pmod{m_k}$$
tem solução, e ela é **única módulo $M = m_1 m_2 \cdots m_k$**.

Mais ainda, uma solução é dada explicitamente por
$$x_0 = a_1 M_1 y_1 + a_2 M_2 y_2 + \cdots + a_k M_k y_k,$$
onde $M_i = M / m_i$ e $y_i$ é um inverso de $M_i$ módulo $m_i$.`,
      prova: String.raw`**Por que os $y_i$ existem.** $M_i$ é o produto de todos os módulos menos $m_i$. Como $m_i$ é coprimo com cada um dos outros, é coprimo com o produto deles: $\gcd(M_i, m_i) = 1$. Logo $M_i$ tem inverso $y_i$ mod $m_i$.

**Existência — por que $x_0$ funciona.** Fixe um índice $i$ e olhe $x_0$ módulo $m_i$:
- para $j \neq i$, o número $M_j$ contém o fator $m_i$, então $a_j M_j y_j \equiv 0 \pmod{m_i}$;
- o termo $i$ vale $a_i M_i y_i \equiv a_i \cdot 1 = a_i \pmod{m_i}$.

Somando, $x_0 \equiv a_i \pmod{m_i}$. Isso vale para todo $i$, então $x_0$ resolve o sistema.

**Unicidade módulo $M$.** Se $x$ e $x'$ são soluções, então $m_i \mid x - x'$ para todo $i$. Como os $m_i$ são coprimos dois a dois, seu produto também divide $x - x'$ (por indução, usando que se $a \mid n$, $b \mid n$ e $\gcd(a, b) = 1$ então $ab \mid n$). Logo $x \equiv x' \pmod M$. Reciprocamente, todo $x \equiv x_0 \pmod M$ é solução. $\blacksquare$

*Comentário:* a construção é como montar um "interruptor" para cada congruência: o termo $a_i M_i y_i$ vale $a_i$ no módulo $m_i$ e **zero** em todos os outros. Somando os interruptores, cada módulo enxerga só o seu.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — o problema de Sunzi pela fórmula',
      md: String.raw`Resolva $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$ usando a construção do TCR.`,
      solucao: String.raw`**Passo 1.** $M = 3 \cdot 5 \cdot 7 = 105$. Então $M_1 = 35$, $M_2 = 21$, $M_3 = 15$.

**Passo 2 — inversos:**
- $35 \equiv 2 \pmod 3$; inverso de 2 mod 3 é 2. Então $y_1 = 2$.
- $21 \equiv 1 \pmod 5$; $y_2 = 1$.
- $15 \equiv 1 \pmod 7$; $y_3 = 1$.

**Passo 3 — monte a soma:**
$$x_0 = 2 \cdot 35 \cdot 2 + 3 \cdot 21 \cdot 1 + 2 \cdot 15 \cdot 1 = 140 + 63 + 30 = 233.$$

**Passo 4 — reduza mod 105:** $233 - 2 \cdot 105 = 23$.

**Resposta:** $x \equiv 23 \pmod{105}$. A menor quantidade positiva é 23. (confere)`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Método da substituição (muitas vezes mais rápido na prova).** Em vez da fórmula, resolva uma congruência por vez: de $x \equiv 2 \pmod 7$ escreva $x = 2 + 7t$. Substitua na próxima: $2 + 7t \equiv 3 \pmod 5 \Rightarrow 2t \equiv 1 \Rightarrow t \equiv 3 \pmod 5$, então $t = 3 + 5s$ e $x = 23 + 35s$. Substitua na última: $23 + 35s \equiv 2 \pmod 3 \Rightarrow 2 + 2s \equiv 2 \Rightarrow s \equiv 0 \pmod 3$. Logo $x = 23 + 105r$. Esse método também funciona quando os módulos **não** são coprimos.`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 520 210" xmlns="http://www.w3.org/2000/svg">
  <text x="10" y="22" fill="currentColor" font-size="13">Números de 0 a 104 vistos por três "lentes": restos por 3, por 5 e por 7</text>
  <g font-size="12" fill="currentColor">
    <text x="10" y="62">x ≡ 2 (mod 3)</text>
    <text x="10" y="112">x ≡ 3 (mod 5)</text>
    <text x="10" y="162">x ≡ 2 (mod 7)</text>
  </g>
  <line x1="110" y1="58" x2="510" y2="58" stroke="var(--muted)" stroke-width="1"/>
  <line x1="110" y1="108" x2="510" y2="108" stroke="var(--muted)" stroke-width="1"/>
  <line x1="110" y1="158" x2="510" y2="158" stroke="var(--muted)" stroke-width="1"/>
  <g fill="var(--accent-2)">
    <circle cx="117.6" cy="58" r="3"/><circle cx="129" cy="58" r="3"/><circle cx="140.4" cy="58" r="3"/><circle cx="151.8" cy="58" r="3"/><circle cx="163.2" cy="58" r="3"/><circle cx="174.6" cy="58" r="3"/><circle cx="186" cy="58" r="3"/><circle cx="197.4" cy="58" r="3"/><circle cx="208.8" cy="58" r="3"/><circle cx="220.2" cy="58" r="3"/><circle cx="231.6" cy="58" r="3"/><circle cx="243" cy="58" r="3"/><circle cx="254.4" cy="58" r="3"/><circle cx="265.8" cy="58" r="3"/><circle cx="277.2" cy="58" r="3"/><circle cx="288.6" cy="58" r="3"/><circle cx="300" cy="58" r="3"/><circle cx="311.4" cy="58" r="3"/><circle cx="322.8" cy="58" r="3"/><circle cx="334.2" cy="58" r="3"/><circle cx="345.6" cy="58" r="3"/><circle cx="357" cy="58" r="3"/><circle cx="368.4" cy="58" r="3"/><circle cx="379.8" cy="58" r="3"/><circle cx="391.2" cy="58" r="3"/><circle cx="402.6" cy="58" r="3"/><circle cx="414" cy="58" r="3"/><circle cx="425.4" cy="58" r="3"/><circle cx="436.8" cy="58" r="3"/><circle cx="448.2" cy="58" r="3"/><circle cx="459.6" cy="58" r="3"/><circle cx="471" cy="58" r="3"/><circle cx="482.4" cy="58" r="3"/><circle cx="493.8" cy="58" r="3"/><circle cx="505.2" cy="58" r="3"/>
    <circle cx="121.4" cy="108" r="3"/><circle cx="140.4" cy="108" r="3"/><circle cx="159.4" cy="108" r="3"/><circle cx="178.4" cy="108" r="3"/><circle cx="197.4" cy="108" r="3"/><circle cx="216.4" cy="108" r="3"/><circle cx="235.4" cy="108" r="3"/><circle cx="254.4" cy="108" r="3"/><circle cx="273.4" cy="108" r="3"/><circle cx="292.4" cy="108" r="3"/><circle cx="311.4" cy="108" r="3"/><circle cx="330.4" cy="108" r="3"/><circle cx="349.4" cy="108" r="3"/><circle cx="368.4" cy="108" r="3"/><circle cx="387.4" cy="108" r="3"/><circle cx="406.4" cy="108" r="3"/><circle cx="425.4" cy="108" r="3"/><circle cx="444.4" cy="108" r="3"/><circle cx="463.4" cy="108" r="3"/><circle cx="482.4" cy="108" r="3"/><circle cx="501.4" cy="108" r="3"/>
    <circle cx="117.6" cy="158" r="3"/><circle cx="144.2" cy="158" r="3"/><circle cx="170.8" cy="158" r="3"/><circle cx="197.4" cy="158" r="3"/><circle cx="224" cy="158" r="3"/><circle cx="250.6" cy="158" r="3"/><circle cx="277.2" cy="158" r="3"/><circle cx="303.8" cy="158" r="3"/><circle cx="330.4" cy="158" r="3"/><circle cx="357" cy="158" r="3"/><circle cx="383.6" cy="158" r="3"/><circle cx="410.2" cy="158" r="3"/><circle cx="436.8" cy="158" r="3"/><circle cx="463.4" cy="158" r="3"/><circle cx="490" cy="158" r="3"/>
  </g>
  <line x1="197.4" y1="40" x2="197.4" y2="176" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 4"/>
  <circle cx="197.4" cy="58" r="6" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <circle cx="197.4" cy="108" r="6" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <circle cx="197.4" cy="158" r="6" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <text x="177" y="195" fill="var(--accent)" font-size="13" font-weight="bold">x = 23</text>
  <text x="250" y="195" fill="currentColor" font-size="12">única posição (de 0 a 104) com as três marcas</text>
</svg>`,
      legenda: 'Cada linha marca os números de 0 a 104 que satisfazem uma das congruências. Só uma posição tem as três marcas alinhadas: x = 23. O TCR garante que, com módulos coprimos, sempre existe exatamente uma posição assim em cada bloco de M = 105 números consecutivos.',
    },
    {
      tipo: 'widget',
      widget: 'RestoChines',
      props: {},
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual o menor inteiro positivo que deixa resto 1 na divisão por 2, 3, 4, 5 e 6 e é divisível por 7?`,
      opcoes: ['61', '121', '301', '421', '721'],
      correta: 2,
      explicacao: String.raw`Resto 1 por 2, 3, 4, 5, 6 equivale a $x \equiv 1 \pmod{60}$ ($60 = \operatorname{mmc}(2,3,4,5,6)$). Testando $1, 61, 121, 181, 241, 301$ no módulo 7: $301 = 7 \cdot 43$. (confere) (É o clássico problema da cesta de ovos.)`,
    },
    {
      tipo: 'texto',
      titulo: 'E se os módulos não forem coprimos?',
      md: String.raw`O TCR exige módulos coprimos dois a dois. Sem isso, o sistema pode **não ter** solução. Exemplo:
$$x \equiv 1 \pmod 4,\qquad x \equiv 2 \pmod 6.$$
A primeira diz que $x$ é ímpar; a segunda, que $x$ é par. Impossível! O conflito está no fator comum 2: as duas congruências "falam" sobre o resto por 2, e falam coisas diferentes.

Quando as informações sobre o fator comum **concordam**, tudo dá certo. É o que diz o resultado a seguir.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Sistema com dois módulos quaisquer',
      md: String.raw`O sistema $x \equiv a \pmod m$, $x \equiv b \pmod n$ tem solução **se e somente se** $\gcd(m, n) \mid a - b$. Nesse caso, a solução é única módulo $\operatorname{mmc}(m, n)$.`,
      prova: String.raw`Seja $d = \gcd(m, n)$. As soluções da primeira congruência são $x = a + mt$. Substituindo na segunda:
$$a + mt \equiv b \pmod n \iff mt \equiv b - a \pmod n.$$
Pelo teorema das congruências lineares, essa congruência em $t$ tem solução **se e só se** $d \mid b - a$. Isso prova a condição.

Para a unicidade: se $x, x'$ são soluções, $m \mid x - x'$ e $n \mid x - x'$, logo $\operatorname{mmc}(m, n) \mid x - x'$. E todo $x' \equiv x \pmod{\operatorname{mmc}(m,n)}$ continua solução (pois $m$ e $n$ dividem o mmc). $\blacksquare$

*Comentário:* quando $d = 1$ a condição é automática e o mmc vira o produto $mn$ — reencontramos o TCR para dois módulos.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — módulos não coprimos',
      md: String.raw`Resolva $x \equiv 3 \pmod 6$ e $x \equiv 5 \pmod 8$.`,
      solucao: String.raw`**Passo 1 — compatibilidade.** $\gcd(6, 8) = 2$ e $2 \mid 5 - 3 = 2$. (confere) Há solução, única mod $\operatorname{mmc}(6, 8) = 24$.

**Passo 2 — substituição.** $x = 3 + 6t$. Então $3 + 6t \equiv 5 \pmod 8 \Rightarrow 6t \equiv 2 \pmod 8$.

**Passo 3 — divida por 2 (inclusive o módulo):** $3t \equiv 1 \pmod 4$. Como $3 \cdot 3 = 9 \equiv 1$, $t \equiv 3 \pmod 4$.

**Passo 4.** $t = 3 + 4s$, logo $x = 3 + 6(3 + 4s) = 21 + 24s$.

**Resposta:** $x \equiv 21 \pmod{24}$. Conferindo: $21 = 3 \cdot 6 + 3$ (confere) e $21 = 2 \cdot 8 + 5$ (confere).`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — o truque do "falta um"',
      md: String.raw`Um general conta seus soldados. Em filas de 7, sobram 6; em filas de 11, sobram 10; em filas de 13, sobram 12. Sabendo que há entre 1000 e 2000 soldados, quantos são?`,
      solucao: String.raw`**Observação esperta:** "sobram 6 de 7" é o mesmo que "falta 1 para completar". Então
$$x \equiv -1 \pmod 7,\quad x \equiv -1 \pmod{11},\quad x \equiv -1 \pmod{13}.$$

**Passo 1.** Isso diz que $x + 1$ é múltiplo de 7, de 11 e de 13. Como são primos distintos, $x + 1$ é múltiplo de $7 \cdot 11 \cdot 13 = 1001$.

**Passo 2.** $x = 1001k - 1$. Entre 1000 e 2000: $k = 1$ dá $x = 1000$; $k = 2$ dá $2001$ (fora).

**Resposta:** 1000 soldados.

*Moral:* quando os restos são "módulo menos uma constante fixa" (ou todos iguais), não precisa de fórmula: some/subtraia a constante e use o mmc.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas frequentes no ENQ:**
1. Aplicar a fórmula do TCR com módulos **não coprimos** (os inversos $y_i$ podem nem existir).
2. Esquecer de dar a resposta **módulo $M$** (ou "todas as soluções são $x = x_0 + Mt$").
3. Em problemas com intervalo ("entre 100 e 200"), esquecer de verificar se há **mais de uma** solução no intervalo.
4. Dizer que $ax \equiv b \pmod m$ tem uma única solução sem verificar $\gcd(a, m) = 1$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro de prova para "resolva o sistema":** (1) verifique a compatibilidade ($\gcd$ dos módulos divide a diferença dos restos), (2) resolva por substituição, simplificando cada congruência linear, (3) dê a solução geral $x = x_0 + \operatorname{mmc} \cdot t$, (4) **confira** substituindo $x_0$ em cada congruência. A conferência vale pontos e evita erros bobos.`,
    },
  ],
  pontosChave: [
    { ideia: 'ax ≡ b (mod m) tem solução se e somente se d = mdc(a, m) divide b', termos: ['mdc', 'divide b', 'tem solucao', 'se e somente se', 'd | b'] },
    { ideia: 'Havendo solução, são exatamente d soluções incongruentes mod m, espaçadas de m/d', termos: ['d solucoes', 'm/d', 'incongruentes', 'exatamente d'] },
    { ideia: 'a tem inverso mod m se e somente se mdc(a, m) = 1; o inverso sai do algoritmo de Euclides (Bézout)', termos: ['inverso', 'coprimo', 'euclides', 'bezout', 'mdc(a,m)=1'] },
    { ideia: 'Ao dividir a congruência por um fator comum, o módulo também é dividido por mdc(c, m)', termos: ['dividir o modulo', 'cancelamento', 'm/d', 'dividir tudo'] },
    { ideia: 'TCR: módulos coprimos dois a dois ⇒ o sistema tem solução única módulo o produto M', termos: ['teorema chines', 'coprimos dois a dois', 'unica modulo', 'produto dos modulos', 'tcr'] },
    { ideia: 'Construção: x = Σ a_i M_i y_i, com M_i = M/m_i e y_i inverso de M_i mod m_i', termos: ['m_i', 'y_i', 'inverso de m_i', 'construtiva', 'soma'] },
    { ideia: 'Módulos quaisquer: x ≡ a (mod m), x ≡ b (mod n) tem solução sse mdc(m, n) | a − b; única mod mmc(m, n)', termos: ['compatibilidade', 'mdc(m,n)', 'a - b', 'mmc', 'nao coprimos'] },
  ],
  questoes: [
    {
      id: 'ar-lin-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`As soluções de $6x \equiv 4 \pmod{10}$ no conjunto $\{0, 1, \dots, 9\}$ são:`,
      opcoes: [String.raw`apenas $x = 4$`, String.raw`$x = 4$ e $x = 9$`, String.raw`$x = 2$ e $x = 7$`, String.raw`apenas $x = 9$`, 'não há solução'],
      correta: 1,
      solucao: String.raw`$\gcd(6, 10) = 2 \mid 4$: duas soluções. Dividindo por 2: $3x \equiv 2 \pmod 5$; o inverso de 3 mod 5 é 2, então $x \equiv 4 \pmod 5$. Mod 10: $x = 4$ e $x = 9$. Conferindo: $24 \equiv 4$ e $54 \equiv 4 \pmod{10}$.`,
    },
    {
      id: 'ar-lin-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Determine o inverso de 7 módulo 15, isto é, o único $y \in \{0, 1, \dots, 14\}$ com $7y \equiv 1 \pmod{15}$.`,
      resposta: 13,
      solucao: String.raw`$15 = 2 \cdot 7 + 1 \Rightarrow 1 = 15 - 2 \cdot 7$, logo $7 \cdot (-2) \equiv 1$. Então $y \equiv -2 \equiv 13$. Conferência: $7 \cdot 13 = 91 = 6 \cdot 15 + 1$.`,
    },
    {
      id: 'ar-lin-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Quantas soluções incongruentes módulo 30 possui a congruência $12x \equiv 18 \pmod{30}$?`,
      opcoes: ['0', '1', '2', '6', '12'],
      correta: 3,
      solucao: String.raw`$d = \gcd(12, 30) = 6$ divide 18, então há exatamente 6 soluções mod 30 (a saber, $x \equiv 4 \pmod 5$: $4, 9, 14, 19, 24, 29$).`,
    },
    {
      id: 'ar-lin-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual o menor inteiro positivo $x$ tal que $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$ e $x \equiv 2 \pmod 7$?`,
      resposta: 23,
      solucao: String.raw`De $x \equiv 2 \pmod 3$ e $x \equiv 2 \pmod 7$ vem $x \equiv 2 \pmod{21}$: $x \in \{2, 23, 44, \dots\}$. O 23 deixa resto 3 por 5. Logo $x \equiv 23 \pmod{105}$ e o menor positivo é 23.`,
    },
    {
      id: 'ar-lin-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma cesta contém ovos. Tirando-os de 2 em 2, de 3 em 3, de 4 em 4, de 5 em 5 ou de 6 em 6, sempre sobra 1 ovo; tirando-os de 7 em 7, não sobra nenhum. Qual a menor quantidade possível de ovos na cesta?`,
      resposta: 301,
      solucao: String.raw`As cinco primeiras condições equivalem a $x \equiv 1 \pmod{60}$, pois $\operatorname{mmc}(2,3,4,5,6) = 60$. Queremos ainda $7 \mid x$. Com $x = 1 + 60t$: $1 + 60t \equiv 1 + 4t \equiv 0 \pmod 7 \Rightarrow 4t \equiv 6 \Rightarrow t \equiv 5 \pmod 7$ (o inverso de 4 é 2: $t \equiv 12 \equiv 5$). Logo $x = 1 + 300 = 301$. Conferência: $301 = 7 \cdot 43$.`,
    },
    {
      id: 'ar-lin-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: 'Qual das congruências abaixo NÃO possui solução?',
      opcoes: [
        String.raw`$5x \equiv 3 \pmod 7$`,
        String.raw`$4x \equiv 6 \pmod{10}$`,
        String.raw`$12x \equiv 7 \pmod{18}$`,
        String.raw`$9x \equiv 6 \pmod{15}$`,
        String.raw`$8x \equiv 4 \pmod{12}$`,
      ],
      correta: 2,
      solucao: String.raw`Basta testar se $\gcd(a, m) \mid b$: $\gcd(5,7)=1 \mid 3$; $\gcd(4,10)=2 \mid 6$; $\gcd(12,18)=6 \nmid 7$; $\gcd(9,15)=3 \mid 6$; $\gcd(8,12)=4 \mid 4$. Só $12x \equiv 7 \pmod{18}$ não tem solução.`,
    },
    {
      id: 'ar-lin-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Determine o menor inteiro positivo $x$ tal que $x \equiv 3 \pmod 6$ e $x \equiv 5 \pmod 8$.`,
      resposta: 21,
      solucao: String.raw`$\gcd(6,8) = 2 \mid 5 - 3$, então há solução única mod 24. $x = 3 + 6t \Rightarrow 6t \equiv 2 \pmod 8 \Rightarrow 3t \equiv 1 \pmod 4 \Rightarrow t \equiv 3 \pmod 4$. Então $x = 21 + 24s$; o menor positivo é 21.`,
    },
    {
      id: 'ar-lin-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Encontre o inverso de 17 módulo 100 (um número entre 0 e 99).`,
      resposta: 53,
      solucao: String.raw`Euclides: $100 = 5 \cdot 17 + 15$, $17 = 1 \cdot 15 + 2$, $15 = 7 \cdot 2 + 1$. Voltando: $1 = 15 - 7 \cdot 2 = 15 - 7(17 - 15) = 8 \cdot 15 - 7 \cdot 17 = 8(100 - 5 \cdot 17) - 7 \cdot 17 = 8 \cdot 100 - 47 \cdot 17$. Logo $17 \cdot (-47) \equiv 1$, e $-47 \equiv 53 \pmod{100}$. Conferência: $17 \cdot 53 = 901$.`,
    },
    {
      id: 'ar-lin-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos inteiros $x$ com $1 \le x \le 1000$ satisfazem simultaneamente $x \equiv 1 \pmod 4$ e $x \equiv 2 \pmod 5$?`,
      opcoes: ['20', '49', '50', '51', '100'],
      correta: 2,
      solucao: String.raw`Pelo TCR, $x \equiv 17 \pmod{20}$ (17 deixa resto 1 por 4 e 2 por 5). Os valores são $17, 37, \dots, 997$: são $\frac{997 - 17}{20} + 1 = 50$ números.`,
    },
    {
      id: 'ar-lin-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Determine o menor inteiro positivo $x$ tal que $3x \equiv 2 \pmod 5$ e $4x \equiv 3 \pmod 7$.`,
      resposta: 34,
      solucao: String.raw`$3x \equiv 2 \pmod 5$: o inverso de 3 é 2, $x \equiv 4 \pmod 5$. $4x \equiv 3 \pmod 7$: o inverso de 4 é 2, $x \equiv 6 \pmod 7$. Agora $x = 4 + 5t \equiv 6 \pmod 7 \Rightarrow 5t \equiv 2 \Rightarrow t \equiv 6 \pmod 7$ (o inverso de 5 é 3; $3 \cdot 2 = 6$). $x = 4 + 30 = 34$. Conferência: $102 = 20 \cdot 5 + 2$, $136 = 19 \cdot 7 + 3$.`,
    },
    {
      id: 'ar-lin-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sejam $m, n \ge 2$ inteiros e $a, b$ inteiros. Sobre o sistema $x \equiv a \pmod m$, $x \equiv b \pmod n$, é correto afirmar:`,
      opcoes: [
        String.raw`sempre tem solução, única módulo $mn$`,
        String.raw`tem solução se e somente se $\gcd(m, n) = 1$`,
        String.raw`tem solução se e somente se $\gcd(m, n) \mid a - b$, e ela é única módulo $\operatorname{mmc}(m, n)$`,
        String.raw`tem solução se e somente se $\operatorname{mmc}(m, n) \mid a - b$`,
        String.raw`quando tem solução, ela é única módulo $\gcd(m, n)$`,
      ],
      correta: 2,
      solucao: String.raw`Substituindo $x = a + mt$ na segunda congruência: $mt \equiv b - a \pmod n$, que tem solução se e só se $\gcd(m, n) \mid b - a$. Duas soluções diferem de um múltiplo comum de $m$ e $n$, logo de $\operatorname{mmc}(m, n)$. Note que $\gcd(m,n) = 1$ é suficiente mas não necessário: $x \equiv 3 \pmod 6$, $x \equiv 5 \pmod 8$ tem solução.`,
    },
    {
      id: 'ar-lin-q12', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um número natural deixa resto 2 na divisão por 3, resto 3 na divisão por 4, resto 4 na divisão por 5 e resto 5 na divisão por 6. Qual o menor desses números?`,
      resposta: 59,
      solucao: String.raw`Em todos os casos falta 1 para o próximo múltiplo: $x \equiv -1$ módulo 3, 4, 5 e 6. Logo $x + 1$ é múltiplo de $\operatorname{mmc}(3,4,5,6) = 60$, e o menor é $x = 59$.`,
    },
    {
      id: 'ar-lin-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $a, b, m$ inteiros com $m \ge 2$ e $d = \gcd(a, m)$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, se a congruência $ax \equiv b \pmod m$ tem solução, então $d \mid b$.`, valor: 0.25,
          solucao: String.raw`Se $ax_0 \equiv b \pmod m$, existe $y$ com $ax_0 - b = my$, isto é, $b = ax_0 - my$. Como $d \mid a$ e $d \mid m$, $d$ divide a combinação $ax_0 - my = b$.` },
        { enunciado: String.raw`(b) Prove a recíproca: se $d \mid b$, a congruência tem solução.`, valor: 0.5,
          solucao: String.raw`Por Bézout existem $r, s$ com $ar + ms = d$. Escrevendo $b = dk$, multiplicamos: $a(rk) + m(sk) = b$, logo $a(rk) \equiv b \pmod m$ e $x_0 = rk$ é solução.` },
        { enunciado: String.raw`(c) Mostre que, nesse caso, existem exatamente $d$ soluções incongruentes módulo $m$.`, valor: 0.5,
          solucao: String.raw`Com $a = da'$, $b = db'$, $m = dm'$ e $\gcd(a', m') = 1$: $m \mid ax - b \iff m' \mid a'x - b'$. Como $a'$ é invertível mod $m'$, há uma única solução $x_0$ mod $m'$, e as soluções são $x_0 + tm'$. Os valores $t = 0, \dots, d-1$ dão números incongruentes mod $m$ (diferenças $(t - s)m'$ com $0 < |t-s| < d$ não são múltiplas de $dm'$), e qualquer $t = qd + s$ dá $x_0 + tm' \equiv x_0 + sm' \pmod m$. Logo há exatamente $d$ soluções.` },
      ],
      valor: 1.25,
      solucao: String.raw`A congruência equivale à diofantina $ax - my = b$; a existência segue de Bézout, e a contagem vem de reduzir à congruência $a'x \equiv b' \pmod{m/d}$ com $\gcd(a', m/d) = 1$.`,
      rubrica: [
        '0,25: (a) escreve ax₀ − b = my e conclui que d divide b por ser combinação de a e m.',
        '0,5: (b) usa Bézout corretamente e exibe uma solução explícita.',
        '0,25: (c) reduz à congruência a\'x ≡ b\' (mod m/d) e justifica a unicidade mod m/d pela invertibilidade.',
        '0,25: (c) mostra que t = 0, ..., d−1 dão soluções distintas mod m e que não há outras.',
      ],
    },
    {
      id: 'ar-lin-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $m, n$ inteiros positivos com $\gcd(m, n) = 1$ e $a, b$ inteiros quaisquer. Prove que o sistema $x \equiv a \pmod m$, $x \equiv b \pmod n$ possui solução e que duas soluções quaisquer são congruentes módulo $mn$.`,
      valor: 1.25,
      solucao: String.raw`**Existência.** Por Bézout, existem $r, s$ com $mr + ns = 1$. Tome $x_0 = a \cdot ns + b \cdot mr$. Módulo $m$: $ns = 1 - mr \equiv 1$, então $x_0 \equiv a \cdot 1 + b \cdot 0 = a$. Módulo $n$: $mr = 1 - ns \equiv 1$, então $x_0 \equiv a \cdot 0 + b = b$. Logo $x_0$ é solução.

**Unicidade mod $mn$.** Se $x$ e $x'$ são soluções, então $m \mid x - x'$ e $n \mid x - x'$. Escreva $x - x' = mk$. Como $n \mid mk$ e $\gcd(m, n) = 1$, pelo Lema de Euclides $n \mid k$, logo $k = nl$ e $x - x' = mnl$, ou seja, $x \equiv x' \pmod{mn}$.

(Além disso, todo $x \equiv x_0 \pmod{mn}$ é solução, pois $m$ e $n$ dividem $mn$.)`,
      rubrica: [
        '0,25: usa Bézout para obter mr + ns = 1.',
        '0,5: constrói explicitamente uma solução e verifica as duas congruências.',
        '0,5: prova a unicidade módulo mn usando o Lema de Euclides (ou o fato de que coprimos que dividem N têm produto que divide N).',
      ],
    },
    {
      id: 'ar-lin-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Sejam $m, n \ge 2$ e $d = \gcd(m, n)$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que o sistema $x \equiv a \pmod m$, $x \equiv b \pmod n$ tem solução se e somente se $d \mid a - b$.`, valor: 0.75,
          solucao: String.raw`($\Rightarrow$) Se $x$ é solução, $x = a + mt = b + nu$, logo $a - b = nu - mt$ é divisível por $d$. ($\Leftarrow$) Se $d \mid a - b$, por Bézout $mr + ns = d$; escrevendo $b - a = dk$ temos $m(rk) + n(sk) = b - a$. Tome $x = a + m(rk) = b - n(sk)$: então $x \equiv a \pmod m$ e $x \equiv b \pmod n$.` },
        { enunciado: String.raw`(b) Decida, justificando, se o sistema $x \equiv 7 \pmod{12}$, $x \equiv 4 \pmod{18}$ tem solução. Faça o mesmo para $x \equiv 7 \pmod{12}$, $x \equiv 13 \pmod{18}$ e, nesse caso, determine todas as soluções.`, valor: 0.5,
          solucao: String.raw`$\gcd(12, 18) = 6$. No primeiro, $7 - 4 = 3$ e $6 \nmid 3$: sem solução. No segundo, $13 - 7 = 6$ e $6 \mid 6$: há solução, única mod $\operatorname{mmc}(12, 18) = 36$. Com $x = 7 + 12t$: $12t \equiv 6 \pmod{18} \Rightarrow 2t \equiv 1 \pmod 3 \Rightarrow t \equiv 2 \pmod 3$. Logo $x = 31 + 36s$. Conferência: $31 = 2 \cdot 12 + 7$ e $31 = 18 + 13$.` },
      ],
      valor: 1.25,
      solucao: String.raw`A condição de compatibilidade diz que as duas congruências devem concordar quanto ao resto módulo o fator comum $d$.`,
      rubrica: [
        '0,25: prova a necessidade (d | a − b).',
        '0,5: prova a suficiência via Bézout, exibindo a solução.',
        '0,25: decide corretamente que o primeiro sistema é impossível.',
        '0,25: resolve o segundo sistema obtendo x ≡ 31 (mod 36).',
      ],
    },
    {
      id: 'ar-lin-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Um general organiza seus soldados: em filas de 7 sobram 6, em filas de 11 sobram 10 e em filas de 13 sobram 12.`,
      itens: [
        { enunciado: String.raw`(a) Mostre que o número $N$ de soldados satisfaz $1001 \mid N + 1$.`, valor: 0.5,
          solucao: String.raw`As condições são $N \equiv -1$ módulo 7, 11 e 13, ou seja, $7 \mid N + 1$, $11 \mid N + 1$, $13 \mid N + 1$. Como 7, 11, 13 são primos distintos (coprimos dois a dois), o produto $7 \cdot 11 \cdot 13 = 1001$ divide $N + 1$.` },
        { enunciado: String.raw`(b) Sabendo que há entre 1000 e 2000 soldados, determine $N$.`, valor: 0.25,
          solucao: String.raw`$N = 1001k - 1$. Para $k = 1$, $N = 1000$; para $k = 2$, $N = 2001 > 2000$. Logo $N = 1000$.` },
        { enunciado: String.raw`(c) Se, em vez disso, em filas de 13 sobrassem 2, qual seria o menor $N$ positivo?`, valor: 0.5,
          solucao: String.raw`Agora $N \equiv -1 \pmod{77}$ e $N \equiv 2 \pmod{13}$. $N = 77t - 1$, e $77 \equiv 12 \equiv -1 \pmod{13}$, logo $-t - 1 \equiv 2 \Rightarrow t \equiv -3 \equiv 10 \pmod{13}$. Então $N = 770 - 1 = 769$. Conferência: $769 = 7 \cdot 109 + 6$, $769 = 11 \cdot 69 + 10$, $769 = 13 \cdot 59 + 2$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Reescrever os restos como $-1$ simplifica muito; para o item (c) usa-se substituição.`,
      rubrica: [
        '0,25: traduz as condições como N ≡ −1 nos três módulos.',
        '0,25: justifica que o produto 1001 divide N + 1 por os fatores serem coprimos.',
        '0,25: encontra N = 1000 verificando o intervalo.',
        '0,5: resolve (c) obtendo 769 com verificação.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Congruência linear', md: String.raw`$ax \equiv b \pmod m$; solução: $x_0$ com $m \mid ax_0 - b$. Soluções contadas módulo $m$.` },
      { nome: 'Inverso modular', md: String.raw`$\bar a$ com $a\bar a \equiv 1 \pmod m$; existe $\iff \gcd(a, m) = 1$, único mod $m$.` },
      { nome: 'Sistema de congruências', md: String.raw`$x \equiv a_i \pmod{m_i}$, $i = 1, \dots, k$, a serem satisfeitas simultaneamente.` },
      { nome: 'Módulos coprimos dois a dois', md: String.raw`$\gcd(m_i, m_j) = 1$ para todo $i \neq j$ (mais forte que $\gcd(m_1, \dots, m_k) = 1$).` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Solubilidade', md: String.raw`$ax \equiv b \pmod m$ tem solução $\iff d = \gcd(a, m) \mid b$; então há exatamente $d$ soluções mod $m$: $x_0 + t\frac{m}{d}$, $t = 0, \dots, d-1$.` },
      { tipo: 'Propriedade', nome: 'Cancelamento', md: String.raw`$ac \equiv bc \pmod m \iff a \equiv b \pmod{m/\gcd(c, m)}$.` },
      { tipo: 'Proposição', nome: 'Cálculo do inverso', md: String.raw`Se $\gcd(a, m) = 1$, Euclides estendido dá $ar + ms = 1$, e $\bar a \equiv r \pmod m$.` },
      { tipo: 'Teorema', nome: 'Teorema Chinês dos Restos', md: String.raw`$m_i$ coprimos dois a dois $\Rightarrow$ o sistema $x \equiv a_i \pmod{m_i}$ tem solução única mod $M = \prod m_i$.` },
      { tipo: 'Fórmula', nome: 'Solução construtiva do TCR', md: String.raw`$x_0 = \sum a_i M_i y_i$, com $M_i = M/m_i$ e $M_i y_i \equiv 1 \pmod{m_i}$.` },
      { tipo: 'Teorema', nome: 'Módulos quaisquer', md: String.raw`$x \equiv a \pmod m$, $x \equiv b \pmod n$ tem solução $\iff \gcd(m, n) \mid a - b$; única mod $\operatorname{mmc}(m, n)$.` },
      { tipo: 'Propriedade', nome: 'Restos iguais', md: String.raw`$x \equiv r \pmod{m_i}$ para todo $i$ $\iff x \equiv r \pmod{\operatorname{mmc}(m_1, \dots, m_k)}$.` },
    ],
    dicas: [
      String.raw`Primeiro o $\gcd$: ele diz se há solução e quantas.`,
      String.raw`Resolva sistemas por substituição: $x = a + mt$ e jogue na próxima congruência.`,
      String.raw`Restos "módulo menos 1" (ou todos iguais): some a constante e use o mmc.`,
      String.raw`Sempre confira a resposta em cada congruência — é rápido e vale pontos.`,
      String.raw`Inversos pequenos: teste $a \cdot 1, a \cdot 2, \dots$ até dar 1; grandes: Euclides estendido.`,
    ],
    erros: [
      String.raw`Dividir $6x \equiv 4 \pmod{10}$ por 2 sem dividir o módulo.`,
      String.raw`Usar a fórmula do TCR com módulos não coprimos.`,
      String.raw`Afirmar solução única para $ax \equiv b \pmod m$ sem checar $\gcd(a, m) = 1$.`,
      String.raw`Esquecer outras soluções no intervalo pedido (a solução se repete a cada $M$).`,
    ],
  },
};
