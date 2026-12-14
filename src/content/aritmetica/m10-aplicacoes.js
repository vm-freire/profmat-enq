// Módulo 10 — Aplicações e problemas nível ENQ
export default {
  id: 'aplicacoes',
  titulo: 'Aplicações e problemas nível ENQ',
  nivel: 5,
  duracao: 60,
  resumo: 'Juntando tudo: restos de potências, últimos dígitos, quadrados perfeitos, expressões polinomiais divisíveis, números perfeitos, primos de Mersenne e Fermat e estratégias de prova para o ENQ.',
  objetivos: [
    'Calcular restos de potências grandes e últimos dígitos usando ciclos, Fermat e Euler.',
    'Usar restos de quadrados (mod 3, 4, 8, 10) para provar impossibilidades.',
    'Provar que expressões como n³ − n e n⁵ − n são sempre divisíveis por um número fixo.',
    'Entender e demonstrar o Teorema de Euclides–Euler sobre números perfeitos pares.',
    'Provar as condições necessárias para primos de Mersenne e de Fermat.',
    'Combinar ferramentas (TCR + Euler, casos por resto, fatoração) em problemas mistos.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'A caixa de ferramentas completa',
      md: String.raw`Chegamos ao último degrau. Até aqui você montou uma caixa de ferramentas: **indução**, **divisão euclidiana**, **mdc e Bézout**, **fatoração em primos**, **congruências**, **Fermat, Euler e Wilson**, **Teorema Chinês dos Restos**.

Nas questões do ENQ essas ferramentas raramente aparecem sozinhas. Um problema típico pede, por exemplo, "o resto de $2^{2026}$ por 30" — e a solução elegante usa Fermat em três módulos pequenos e depois cola tudo com o TCR. Outro pede "prove que $n^5 - n$ é divisível por 30" — e a solução usa Fermat, ou fatoração com casos por resto.

Neste módulo vamos treinar exatamente essas **combinações**. Cada seção apresenta um tipo clássico de problema, a ideia que o resolve e um exemplo resolvido passo a passo.`,
    },
    {
      tipo: 'texto',
      titulo: '1. Restos de potências: procure o ciclo',
      md: String.raw`Quanto é $7^{2026}$? Um número com mais de 1700 algarismos — ninguém calcula isso. Mas o **resto** por 10 (o último dígito) é fácil. Veja as potências de 7 módulo 10:
$$7^1 \equiv 7,\quad 7^2 = 49 \equiv 9,\quad 7^3 \equiv 9 \cdot 7 = 63 \equiv 3,\quad 7^4 \equiv 3 \cdot 7 = 21 \equiv 1.$$

Apareceu o 1! A partir daí tudo se repete: $7^5 \equiv 7^4 \cdot 7 \equiv 7$, $7^6 \equiv 9$, ... O ciclo tem tamanho 4.

**A regra de ouro:** se $a^k \equiv 1 \pmod m$, então os expoentes podem ser reduzidos módulo $k$:
$$n = kq + r \;\Rightarrow\; a^n = (a^k)^q \cdot a^r \equiv 1^q \cdot a^r = a^r \pmod m.$$

E quem garante que um "1" aparece? Se $\gcd(a, m) = 1$, o **Teorema de Euler** garante $a^{\varphi(m)} \equiv 1 \pmod m$ (e, para $m = p$ primo, Fermat: $a^{p-1} \equiv 1$). O ciclo real pode ser menor que $\varphi(m)$, mas sempre divide $\varphi(m)$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — último e penúltimo dígitos',
      md: String.raw`Determine o algarismo das unidades e os dois últimos algarismos de $7^{2026}$.`,
      solucao: String.raw`**Último dígito (mod 10).** Vimos que $7^4 \equiv 1 \pmod{10}$. Como $2026 = 4 \cdot 506 + 2$:
$$7^{2026} = (7^4)^{506} \cdot 7^2 \equiv 1 \cdot 49 \equiv 9 \pmod{10}.$$
O algarismo das unidades é **9**.

**Dois últimos dígitos (mod 100).** Calcule $7^4 = 2401 \equiv 1 \pmod{100}$. Sorte: o ciclo mod 100 também tem tamanho 4! Então
$$7^{2026} \equiv 7^2 = 49 \pmod{100}.$$
Os dois últimos algarismos são **49**.

*Observação:* $\varphi(100) = 40$, então Euler garantiria $7^{40} \equiv 1$; mas o ciclo verdadeiro (a **ordem** de 7 mod 100) é 4, que divide 40. Achar o menor ciclo economiza contas.`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="seta-ap" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <circle cx="200" cy="118" r="78" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <g stroke="var(--accent)" stroke-width="2.5" fill="none" marker-end="url(#seta-ap)">
    <path d="M222 44 A78 78 0 0 1 272 92"/>
    <path d="M272 146 A78 78 0 0 1 224 192"/>
    <path d="M176 192 A78 78 0 0 1 128 146"/>
    <path d="M128 92 A78 78 0 0 1 178 44"/>
  </g>
  <g fill="var(--card)" stroke="var(--accent)" stroke-width="2.5">
    <circle cx="200" cy="40" r="22"/><circle cx="278" cy="118" r="22"/><circle cx="200" cy="196" r="22"/><circle cx="122" cy="118" r="22"/>
  </g>
  <g fill="currentColor" font-size="18" font-weight="bold" text-anchor="middle">
    <text x="200" y="46">7</text><text x="278" y="124">9</text><text x="200" y="202">3</text><text x="122" y="124">1</text>
  </g>
  <g fill="var(--ink-2)" font-size="12" text-anchor="middle">
    <text x="240" y="22">7¹</text><text x="322" y="122">7²</text><text x="240" y="225">7³</text><text x="80" y="122">7⁴</text>
  </g>
  <text x="200" y="114" fill="currentColor" font-size="12" text-anchor="middle">último dígito</text>
  <text x="200" y="130" fill="currentColor" font-size="12" text-anchor="middle">de 7ⁿ: ciclo 4</text>
</svg>`,
      legenda: 'O último dígito das potências de 7 percorre o ciclo 7 → 9 → 3 → 1 → 7 → ... Para saber o último dígito de 7ⁿ basta saber o resto de n por 4 (resto 0 corresponde ao 1).',
    },
    {
      tipo: 'widget',
      widget: 'UltimosDigitos',
      props: { base: 7, digitos: 1 },
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual é o algarismo das unidades de $2^{2026}$?`,
      opcoes: ['2', '4', '6', '8'],
      correta: 1,
      explicacao: String.raw`Os últimos dígitos de $2^n$ ($n \ge 1$) seguem o ciclo $2, 4, 8, 6$. Como $2026 = 4 \cdot 506 + 2$, o dígito é o segundo do ciclo: **4**. (Cuidado: aqui não há "1" no ciclo, pois $\gcd(2, 10) \neq 1$; o ciclo começa em $n = 1$ e funciona porque $2^5 \equiv 2^1 \pmod{10}$.)`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — dois ciclos ao mesmo tempo',
      md: String.raw`Determine o resto da divisão de $3^{2026} + 5^{2026}$ por 13.`,
      solucao: String.raw`**Passo 1 — ciclo de 3 mod 13.** $3^1 = 3$, $3^2 = 9$, $3^3 = 27 \equiv 1$. Ciclo 3. Como $2026 = 3 \cdot 675 + 1$, $3^{2026} \equiv 3^1 = 3$.

**Passo 2 — ciclo de 5 mod 13.** $5^2 = 25 \equiv 12 \equiv -1$, então $5^4 \equiv 1$. Ciclo 4. Como $2026 = 4 \cdot 506 + 2$, $5^{2026} \equiv 5^2 \equiv -1 \equiv 12$.

**Passo 3 — some.** $3 + 12 = 15 \equiv 2 \pmod{13}$.

**Resposta:** resto **2**.

*Repare:* Fermat garante $a^{12} \equiv 1 \pmod{13}$ para os dois, e de fato $3 \mid 12$ e $4 \mid 12$. Usar o expoente 12 também funcionaria ($2026 = 12 \cdot 168 + 10$), mas daria mais trabalho.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — sistema misto: Fermat + TCR',
      md: String.raw`Determine o resto da divisão de $2^{2026}$ por 30.`,
      solucao: String.raw`$30 = 2 \cdot 3 \cdot 5$, com fatores coprimos. Calculamos o resto módulo cada fator e depois juntamos com o TCR.

**Mod 2:** $2^{2026} \equiv 0$.

**Mod 3:** $2 \equiv -1$, logo $2^{2026} \equiv (-1)^{2026} = 1$.

**Mod 5:** por Fermat, $2^4 \equiv 1$; $2026 = 4 \cdot 506 + 2$, então $2^{2026} \equiv 2^2 = 4$.

**Juntando:** queremos $x \in \{0, \dots, 29\}$ com $x$ par, $x \equiv 1 \pmod 3$ e $x \equiv 4 \pmod 5$. Os números $\equiv 4 \pmod 5$ são $4, 9, 14, 19, 24, 29$; os pares são $4, 14, 24$; e $4 \equiv 1 \pmod 3$. (confere)

**Resposta:** resto **4**.

*Por que não usar Euler direto?* $\gcd(2, 30) = 2 \neq 1$, então Euler **não se aplica** a $2$ mod $30$. Separar em fatores primos contorna o problema.`,
    },
    {
      tipo: 'texto',
      titulo: '2. Quadrados perfeitos têm poucos restos',
      md: String.raw`Uma das ideias mais poderosas para provar que algo é **impossível** é olhar os restos dos quadrados. Faça a tabela: se $n \equiv 0, 1, 2, 3 \pmod 4$, então $n^2 \equiv 0, 1, 4, 9 \equiv 0, 1, 0, 1 \pmod 4$. Ou seja:

| módulo | restos possíveis de $n^2$ |
|---|---|
| 3 | $0, 1$ |
| 4 | $0, 1$ |
| 8 | $0, 1, 4$ |
| 9 | $0, 1, 4, 7$ |
| 10 (último dígito) | $0, 1, 4, 5, 6, 9$ |

Consequências imediatas:
- Nenhum quadrado termina em 2, 3, 7 ou 8.
- Nenhum quadrado deixa resto 2 por 3, nem resto 2 ou 3 por 4.
- Todo quadrado **ímpar** deixa resto 1 por 8.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Quadrados módulo 4 e módulo 8',
      md: String.raw`Para todo inteiro $n$: $n^2 \equiv 0$ ou $1 \pmod 4$. Se $n$ é ímpar, $n^2 \equiv 1 \pmod 8$.`,
      prova: String.raw`**Mod 4.** Se $n = 2k$, $n^2 = 4k^2 \equiv 0$. Se $n = 2k + 1$, $n^2 = 4k^2 + 4k + 1 \equiv 1 \pmod 4$.

**Mod 8, $n$ ímpar.** Com $n = 2k + 1$:
$$n^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1.$$
O produto $k(k+1)$ de dois inteiros consecutivos é par, digamos $k(k+1) = 2j$. Então $n^2 = 8j + 1 \equiv 1 \pmod 8$. $\blacksquare$

*Comentário:* o truque "produto de consecutivos é par" (e, mais geralmente, "produto de $k$ consecutivos é divisível por $k!$") aparece o tempo todo.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — provando impossibilidades',
      md: String.raw`(a) Mostre que nenhum número da sequência $11, 111, 1111, 11111, \dots$ é quadrado perfeito.
(b) Mostre que 2027 não é soma de dois quadrados.`,
      solucao: String.raw`**(a)** Cada número da forma $11\ldots1$ (com pelo menos dois algarismos) se escreve como $100k + 11$. Como $100 \equiv 0$ e $11 \equiv 3 \pmod 4$, todos são $\equiv 3 \pmod 4$. Mas quadrados são $\equiv 0$ ou $1 \pmod 4$. Logo nenhum é quadrado.

**(b)** Se $2027 = x^2 + y^2$, olhando mod 4: $x^2 + y^2 \in \{0 + 0, 0 + 1, 1 + 1\} = \{0, 1, 2\} \pmod 4$. Mas $2027 = 4 \cdot 506 + 3 \equiv 3 \pmod 4$. Contradição. Logo 2027 não é soma de dois quadrados.

*Generalizando:* **nenhum inteiro $\equiv 3 \pmod 4$ é soma de dois quadrados.**`,
    },
    {
      tipo: 'teorema',
      titulo: 'Somas de três quadrados',
      md: String.raw`Nenhum inteiro da forma $8k + 7$ é soma de três quadrados.`,
      prova: String.raw`Os quadrados módulo 8 são $0, 1, 4$ (vimos: pares dão $0$ ou $4$, ímpares dão $1$). Somando três deles, as possibilidades módulo 8 são
$$0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6 \quad (\text{por exemplo } 1+1+1 = 3,\ 4+1+1 = 6,\ 4+4+4 = 12 \equiv 4),$$
e verificando todas as combinações de $\{0, 1, 4\}$ três a três, o resto **7 nunca aparece**: para obter 7 seria preciso algo como $4 + 1 + 1 + 1$ — quatro parcelas. Logo $8k + 7$ não é soma de três quadrados. $\blacksquare$

*Curiosidade:* o Teorema de Lagrange garante que **todo** natural é soma de **quatro** quadrados — por exemplo, $7 = 4 + 1 + 1 + 1$.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Qual dos números abaixo pode ser um quadrado perfeito?',
      opcoes: ['2023', '4447', '7056', '5558', '1002'],
      correta: 2,
      explicacao: String.raw`Quadrados não terminam em 2, 3, 7 ou 8, o que elimina 2023, 4447, 5558 e 1002. De fato $7056 = 84^2$.`,
    },
    {
      tipo: 'texto',
      titulo: '3. Expressões polinomiais sempre divisíveis',
      md: String.raw`Teste $n^3 - n$ para alguns valores: $n = 2 \to 6$, $n = 3 \to 24$, $n = 4 \to 60$, $n = 5 \to 120$. Todos múltiplos de 6! Coincidência? Não:
$$n^3 - n = (n - 1)\,n\,(n + 1),$$
o produto de **três inteiros consecutivos**. Entre eles há sempre um par e sempre um múltiplo de 3, então o produto é divisível por $2 \cdot 3 = 6$.

Há três técnicas clássicas para esse tipo de questão:
1. **Fatorar** e reconhecer consecutivos.
2. **Casos por resto**: verificar $n \equiv 0, 1, \dots, m-1 \pmod m$.
3. **Fermat**: $n^p \equiv n \pmod p$ para todo $n$ e todo primo $p$.

E sempre: para provar divisibilidade por $30 = 2 \cdot 3 \cdot 5$, prove por 2, por 3 e por 5 separadamente (os fatores são coprimos).`,
    },
    {
      tipo: 'teorema',
      titulo: '30 divide n⁵ − n',
      md: String.raw`Para todo inteiro $n$, $30 \mid n^5 - n$. Além disso, 30 é o maior inteiro com essa propriedade.`,
      prova: String.raw`**Por 5.** Pelo Pequeno Teorema de Fermat, $n^5 \equiv n \pmod 5$ para todo $n$. Logo $5 \mid n^5 - n$.

**Por 2 e por 3.** Fatorando, $n^5 - n = n(n^4 - 1) = n(n^2 - 1)(n^2 + 1) = (n-1)n(n+1)(n^2+1)$. O fator $(n-1)n(n+1)$ é produto de três consecutivos, divisível por 2 e por 3.

**Juntando.** 2, 3 e 5 são primos distintos e todos dividem $n^5 - n$; logo o produto $30$ divide $n^5 - n$.

**Maximalidade.** Para $n = 2$, $n^5 - n = 30$. Qualquer inteiro que divida $n^5 - n$ para **todo** $n$ precisa dividir 30, logo é no máximo 30. $\blacksquare$

*Comentário:* o argumento de maximalidade ("teste um valor pequeno") é frequentemente esquecido e costuma valer parte da pontuação.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — primos e o número 24',
      md: String.raw`Prove que, se $p \ge 5$ é primo, então $24 \mid p^2 - 1$.`,
      solucao: String.raw`$24 = 8 \cdot 3$ com $\gcd(8, 3) = 1$. Provamos as duas divisibilidades.

**Por 8.** $p \ge 5$ primo é ímpar. Todo quadrado ímpar é $\equiv 1 \pmod 8$, logo $8 \mid p^2 - 1$.

**Por 3.** $p \ge 5$ primo não é múltiplo de 3, então $p \equiv 1$ ou $2 \pmod 3$, e em ambos os casos $p^2 \equiv 1 \pmod 3$. (Ou: $p^2 - 1 = (p-1)(p+1)$, e entre os consecutivos $p - 1, p, p + 1$ um é múltiplo de 3 — não é $p$.)

**Conclusão.** $8 \mid p^2 - 1$ e $3 \mid p^2 - 1$ com $\gcd(8, 3) = 1$, logo $24 \mid p^2 - 1$. Exemplos: $5^2 - 1 = 24$, $7^2 - 1 = 48$, $11^2 - 1 = 120$. (confere)`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual o maior inteiro que divide $n^3 - n$ para todo inteiro $n$?`,
      opcoes: ['2', '3', '6', '12', '24'],
      correta: 2,
      explicacao: String.raw`$n^3 - n = (n-1)n(n+1)$ é sempre múltiplo de 6. E 6 é o maior: para $n = 2$, $n^3 - n = 6$.`,
    },
    {
      tipo: 'definicao',
      titulo: '4. Números perfeitos',
      md: String.raw`Seja $\sigma(n)$ a soma de **todos** os divisores positivos de $n$ (incluindo o próprio $n$). Dizemos que $n$ é
- **perfeito** se $\sigma(n) = 2n$ (a soma dos divisores próprios é o próprio $n$);
- **abundante** se $\sigma(n) > 2n$;
- **deficiente** se $\sigma(n) < 2n$.

Exemplos: $6 = 1 + 2 + 3$ e $28 = 1 + 2 + 4 + 7 + 14$ são perfeitos. $12$ é abundante ($\sigma(12) = 28 > 24$). Todo primo $p$ é deficiente ($\sigma(p) = p + 1$).

Lembre a fórmula (módulo 6): $\sigma$ é **multiplicativa** e $\sigma(p^k) = 1 + p + \cdots + p^k = \dfrac{p^{k+1} - 1}{p - 1}$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema de Euclides–Euler',
      md: String.raw`Um número **par** $n$ é perfeito se e somente se
$$n = 2^{p-1}(2^p - 1), \quad \text{com } 2^p - 1 \text{ primo}.$$
(A parte "se" é de Euclides, nos *Elementos*; a parte "somente se" é de Euler.)`,
      prova: String.raw`**Euclides ($\Leftarrow$).** Seja $q = 2^p - 1$ primo e $n = 2^{p-1}q$. Como $\gcd(2^{p-1}, q) = 1$ e $\sigma$ é multiplicativa:
$$\sigma(n) = \sigma(2^{p-1})\,\sigma(q) = (2^p - 1)(q + 1) = (2^p - 1)\,2^p = 2 \cdot 2^{p-1}(2^p - 1) = 2n.$$
Logo $n$ é perfeito.

**Euler ($\Rightarrow$).** Seja $n$ par perfeito; escreva $n = 2^k m$ com $k \ge 1$ e $m$ ímpar. Então
$$\sigma(n) = (2^{k+1} - 1)\,\sigma(m) = 2n = 2^{k+1} m.$$
Como $2^{k+1} - 1$ é ímpar e divide $2^{k+1} m$, ele divide $m$: $m = (2^{k+1} - 1)M$. Substituindo, $\sigma(m) = 2^{k+1}M = m + M$.

Agora, $m$ e $M$ são divisores de $m$, e são distintos (pois $2^{k+1} - 1 \ge 3$). Então $\sigma(m) \ge m + M$, com igualdade **só se** $m$ e $M$ forem os únicos divisores de $m$. Como temos igualdade, $m$ tem exatamente dois divisores: $M = 1$ e $m$ é primo. Logo $m = 2^{k+1} - 1$ é primo e, com $p = k + 1$, $n = 2^{p-1}(2^p - 1)$. $\blacksquare$

*Comentário:* ninguém sabe se existe número perfeito **ímpar** — é um dos problemas em aberto mais antigos da matemática.`,
    },
    {
      tipo: 'widget',
      widget: 'NumerosPerfeitos',
      props: { inicial: 28 },
    },
    {
      tipo: 'teorema',
      titulo: '5. Primos de Mersenne e de Fermat',
      md: String.raw`(a) Se $2^n - 1$ é primo, então $n$ é primo.
(b) Se $2^n + 1$ é primo (com $n \ge 1$), então $n$ é uma potência de 2.

As recíprocas são **falsas**: $2^{11} - 1 = 2047 = 23 \cdot 89$, e $2^{32} + 1 = 641 \cdot 6700417$ (Euler).`,
      prova: String.raw`A ferramenta é a fatoração
$$x^k - 1 = (x - 1)(x^{k-1} + x^{k-2} + \cdots + x + 1),$$
e, para $k$ **ímpar**, $x^k + 1 = (x + 1)(x^{k-1} - x^{k-2} + \cdots - x + 1)$.

**(a)** Suponha $n$ composto: $n = ab$ com $1 < a, b < n$. Com $x = 2^a$:
$$2^n - 1 = (2^a)^b - 1 = (2^a - 1)\big((2^a)^{b-1} + \cdots + 1\big).$$
Como $1 < a < n$, temos $1 < 2^a - 1 < 2^n - 1$: um divisor próprio. Logo $2^n - 1$ é composto. (Contrapositiva.)

**(b)** Suponha que $n$ não é potência de 2: então $n = 2^s k$ com $k \ge 3$ ímpar. Com $x = 2^{2^s}$:
$$2^n + 1 = x^k + 1 = (x + 1)(x^{k-1} - \cdots + 1).$$
Como $1 < x + 1 = 2^{2^s} + 1 < 2^n + 1$, é um divisor próprio, e $2^n + 1$ é composto. $\blacksquare$

*Comentário:* os primos $M_p = 2^p - 1$ são os **primos de Mersenne** (alimentam os números perfeitos pares); os números $F_k = 2^{2^k} + 1$ são os **números de Fermat** ($F_0, \dots, F_4 = 3, 5, 17, 257, 65537$ são primos, mas $F_5$ não).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`O número $2^{11} - 1 = 2047$ mostra que:`,
      opcoes: [
        String.raw`se $n$ é primo, então $2^n - 1$ é primo`,
        String.raw`a recíproca de "$2^n - 1$ primo $\Rightarrow$ $n$ primo" é falsa`,
        String.raw`todo número de Mersenne é primo`,
        String.raw`existem números perfeitos ímpares`,
      ],
      correta: 1,
      explicacao: String.raw`$11$ é primo, mas $2047 = 23 \cdot 89$ é composto. Logo "$n$ primo $\Rightarrow 2^n - 1$ primo" (a recíproca do teorema) é falsa. O teorema em si continua verdadeiro.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 6 — o divisor de Euler',
      md: String.raw`Mostre, sem calcular $2^{32}$, que $641 \mid 2^{32} + 1$.`,
      solucao: String.raw`A observação-chave: $641 = 5 \cdot 2^7 + 1 = 5^4 + 2^4$ (confira: $640 + 1$ e $625 + 16$).

**Passo 1.** De $641 = 5 \cdot 2^7 + 1$: $5 \cdot 2^7 \equiv -1 \pmod{641}$. Elevando à quarta: $5^4 \cdot 2^{28} \equiv 1 \pmod{641}$.

**Passo 2.** De $641 = 5^4 + 2^4$: $5^4 \equiv -2^4 \pmod{641}$.

**Passo 3.** Substituindo: $-2^4 \cdot 2^{28} \equiv 1$, ou seja, $-2^{32} \equiv 1$, isto é, $2^{32} \equiv -1 \pmod{641}$.

Logo $641 \mid 2^{32} + 1$, e $F_5$ não é primo.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Erros que custam pontos no ENQ:**
1. Usar Euler/Fermat sem verificar $\gcd(a, m) = 1$ (ex.: "$2^{\varphi(30)} \equiv 1 \pmod{30}$" é **falso**: $2^8 = 256 \equiv 16$).
2. Reduzir o **expoente** módulo $m$ em vez de módulo o tamanho do ciclo ($\varphi(m)$ ou a ordem).
3. Provar divisibilidade por 30 checando só por 2 e 15, sem justificar coprimalidade — ou multiplicar fatores **não** coprimos (de $4 \mid N$ e $6 \mid N$ não segue $24 \mid N$).
4. "Testar alguns valores" e chamar isso de prova. Exemplos sugerem; só argumentos gerais provam.
5. Confundir recíprocas: $2^n - 1$ primo $\Rightarrow n$ primo, mas não o contrário.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Checklist de estratégias para uma questão de demonstração:**
- **Paridade / mod pequeno:** olhe a equação mod 2, 3, 4, 8, 9 ou 10. Impossibilidades aparecem rápido.
- **Casos por resto:** divida em $n \equiv 0, 1, \dots, m-1$ — é sempre um caminho honesto.
- **Fatore:** $a^2 - b^2$, $x^k - 1$, $n^3 - n$; procure consecutivos.
- **Separe em primos coprimos:** para $\bmod 30$, faça mod 2, 3, 5 e junte (TCR).
- **Indução:** útil para afirmações do tipo "$7 \mid 3^{2n+1} + 2^{n+2}$ para todo $n$".
- **Contradição / descenso:** suponha o contrário e chegue a algo menor ou absurdo.
- **Termine sempre conferindo** com um valor pequeno e escrevendo a conclusão por extenso.`,
    },
  ],
  pontosChave: [
    { ideia: 'Para restos de potências, encontre um expoente k com a^k ≡ 1 (ciclo, Fermat ou Euler) e reduza o expoente módulo k', termos: ['ciclo', 'euler', 'fermat', 'reduzir o expoente', 'a^k ≡ 1', 'periodo'] },
    { ideia: 'Para módulos compostos (ou quando mdc ≠ 1), calcule módulo cada fator primo e junte com o TCR', termos: ['tcr', 'chines', 'separar', 'fatores', 'juntar'] },
    { ideia: 'Quadrados só deixam restos 0 ou 1 mod 3 e mod 4; quadrados ímpares são 1 mod 8; usar isso para impossibilidades', termos: ['quadrado', 'mod 4', 'mod 8', 'restos possiveis', 'impossivel', 'soma de dois quadrados'] },
    { ideia: 'Expressões polinomiais: fatorar em consecutivos e/ou usar Fermat; ex. 6 | n³ − n e 30 | n⁵ − n', termos: ['consecutivos', 'n^3 - n', 'n^5 - n', 'fatorar', 'casos'] },
    { ideia: 'Euclides–Euler: n par é perfeito sse n = 2^(p−1)(2^p − 1) com 2^p − 1 primo', termos: ['perfeito', 'euclides', 'euler', 'sigma', 'mersenne', '2^(p-1)'] },
    { ideia: '2^n − 1 primo ⇒ n primo; 2^n + 1 primo ⇒ n potência de 2 (recíprocas falsas)', termos: ['mersenne', 'fermat', 'potencia de 2', 'reciproca', '2047', '641'] },
    { ideia: 'Em demonstrações, exemplos não provam; casos por resto, fatoração e contradição sim', termos: ['casos', 'contradicao', 'demonstracao', 'exemplo nao prova', 'inducao'] },
  ],
  questoes: [
    {
      id: 'ar-apl-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O algarismo das unidades de $7^{2026}$ é:`,
      opcoes: ['1', '3', '7', '9', '5'],
      correta: 3,
      solucao: String.raw`Ciclo dos últimos dígitos de $7^n$: $7, 9, 3, 1$ (tamanho 4). $2026 \equiv 2 \pmod 4$, então o dígito é o de $7^2 = 49$: **9**.`,
    },
    {
      id: 'ar-apl-q02', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual o resto da divisão de $3^{100}$ por 100?`,
      resposta: 1,
      solucao: String.raw`$3^4 = 81$, $3^5 = 243 \equiv 43$, $3^{10} \equiv 43^2 = 1849 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$. Logo $3^{100} = (3^{20})^5 \equiv 1$. Resto **1** (os dois últimos algarismos são 01).`,
    },
    {
      id: 'ar-apl-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: 'Qual dos números abaixo é perfeito?',
      opcoes: ['220', '284', '496', '500', '945'],
      correta: 2,
      solucao: String.raw`$496 = 2^4 \cdot 31 = 2^{5-1}(2^5 - 1)$ com $31$ primo, logo é perfeito pelo Teorema de Euclides. De fato $\sigma(496) = 31 \cdot 32 = 992 = 2 \cdot 496$. (220 e 284 são "amigos": cada um é a soma dos divisores próprios do outro; 945 é abundante.)`,
    },
    {
      id: 'ar-apl-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual o resto da divisão de $2^{100}$ por 7?`,
      resposta: 2,
      solucao: String.raw`$2^3 = 8 \equiv 1 \pmod 7$. Como $100 = 3 \cdot 33 + 1$, $2^{100} \equiv 2^1 = 2$.`,
    },
    {
      id: 'ar-apl-q05', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: 'Qual dos números abaixo NÃO pode ser escrito como soma de dois quadrados de inteiros?',
      opcoes: ['2025', '2026', '2027', '2029', '2034'],
      correta: 2,
      solucao: String.raw`$2027 \equiv 3 \pmod 4$, e somas de dois quadrados são $\equiv 0, 1$ ou $2 \pmod 4$. Os demais são: $2025 = 45^2 + 0^2$, $2026 = 45^2 + 1^2$, $2029 = 45^2 + 2^2$, $2034 = 45^2 + 3^2$.`,
    },
    {
      id: 'ar-apl-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`O maior inteiro positivo que divide $n^5 - n$ para todo inteiro $n$ é:`,
      opcoes: ['5', '10', '15', '30', '60'],
      correta: 3,
      solucao: String.raw`$5 \mid n^5 - n$ por Fermat e $6 \mid (n-1)n(n+1) \mid n^5 - n$; logo $30 \mid n^5 - n$. Para $n = 2$ obtemos exatamente 30, então nada maior funciona.`,
    },
    {
      id: 'ar-apl-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual o resto da divisão de $1! + 2! + 3! + \cdots + 100!$ por 12?`,
      resposta: 9,
      solucao: String.raw`Para $k \ge 4$, $k!$ contém o fator $4! = 24$, múltiplo de 12. Então a soma é $\equiv 1! + 2! + 3! = 1 + 2 + 6 = 9 \pmod{12}$.`,
    },
    {
      id: 'ar-apl-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sabe-se que $2^{11} - 1 = 2047 = 23 \cdot 89$. Esse fato mostra que:`,
      opcoes: [
        String.raw`$2^n - 1$ primo implica $n$ primo é falso`,
        String.raw`$n$ primo não implica $2^n - 1$ primo`,
        String.raw`$2^n - 1$ é composto para todo $n$ primo maior que 7`,
        String.raw`existem números perfeitos ímpares`,
        String.raw`$2^{10}(2^{11} - 1)$ é perfeito`,
      ],
      correta: 1,
      solucao: String.raw`11 é primo e $2^{11} - 1$ é composto: a recíproca de "$2^n - 1$ primo $\Rightarrow n$ primo" falha. O teorema original continua verdadeiro. E $2^{10}(2^{11} - 1)$ **não** é perfeito, pois $2^{11} - 1$ não é primo. ($2^{13} - 1 = 8191$ é primo, então (c) é falsa.)`,
    },
    {
      id: 'ar-apl-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual o resto da divisão de $10^{100}$ por 7?`,
      resposta: 4,
      solucao: String.raw`$10 \equiv 3 \pmod 7$ e, por Fermat, $3^6 \equiv 1$. $100 = 6 \cdot 16 + 4$, logo $10^{100} \equiv 3^4 = 81 \equiv 4 \pmod 7$.`,
    },
    {
      id: 'ar-apl-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Os três primeiros números perfeitos são 6, 28 e 496. Use o Teorema de Euclides–Euler para determinar o quarto.`,
      resposta: 8128,
      solucao: String.raw`Os primos $p$ com $2^p - 1$ primo começam com $2, 3, 5, 7$ ($3, 7, 31, 127$). Para $p = 7$: $2^6 \cdot 127 = 64 \cdot 127 = 8128$. (Note que $p = 4$ não serve: $2^4 - 1 = 15$ não é primo.)`,
    },
    {
      id: 'ar-apl-q11', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Qual o resto da divisão de $2^{2026}$ por 30?`,
      resposta: 4,
      solucao: String.raw`Mod 2: 0. Mod 3: $(-1)^{2026} = 1$. Mod 5: $2^4 \equiv 1$ e $2026 \equiv 2 \pmod 4$, então $2^2 = 4$. Pelo TCR, o único $x \in \{0, \dots, 29\}$ par com $x \equiv 1 \pmod 3$ e $x \equiv 4 \pmod 5$ é $x = 4$.`,
    },
    {
      id: 'ar-apl-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Com quantos zeros termina a representação decimal de $100!$?`,
      resposta: 24,
      solucao: String.raw`Cada zero final vem de um fator $10 = 2 \cdot 5$; há mais fatores 2 que 5, então contamos os 5. Pelo Teorema de Legendre: $\lfloor 100/5 \rfloor + \lfloor 100/25 \rfloor = 20 + 4 = 24$.`,
    },
    {
      id: 'ar-apl-q13', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Se $n$ é um inteiro ímpar, o resto da divisão de $n^2$ por 8 é:`,
      opcoes: ['sempre 1', 'sempre 0', '1 ou 4', '1, 3, 5 ou 7, dependendo de n', 'sempre 7'],
      correta: 0,
      solucao: String.raw`$n = 2k + 1 \Rightarrow n^2 = 4k(k+1) + 1$, e $k(k+1)$ é par, logo $n^2 \equiv 1 \pmod 8$.`,
    },
    {
      id: 'ar-apl-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $n \ge 2$ um inteiro.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, para quaisquer inteiros $x$ e $k \ge 1$, $x - 1$ divide $x^k - 1$.`, valor: 0.25,
          solucao: String.raw`$x^k - 1 = (x - 1)(x^{k-1} + x^{k-2} + \cdots + x + 1)$, como se verifica distribuindo (a soma "telescopa"). Ou: $x \equiv 1 \pmod{x - 1}$ implica $x^k \equiv 1$.` },
        { enunciado: String.raw`(b) Prove que, se $2^n - 1$ é primo, então $n$ é primo.`, valor: 0.75,
          solucao: String.raw`Pela contrapositiva: se $n = ab$ com $1 < a, b < n$, então por (a) com $x = 2^a$, $2^a - 1 \mid (2^a)^b - 1 = 2^n - 1$. Como $1 < a < n$, vale $1 < 2^a - 1 < 2^n - 1$, um divisor próprio; logo $2^n - 1$ é composto.` },
        { enunciado: String.raw`(c) Mostre que a recíproca de (b) é falsa.`, valor: 0.25,
          solucao: String.raw`$n = 11$ é primo, mas $2^{11} - 1 = 2047 = 23 \cdot 89$.` },
      ],
      valor: 1.25,
      solucao: String.raw`A chave é a fatoração $x^k - 1 = (x-1)(x^{k-1} + \cdots + 1)$ aplicada com $x = 2^a$.`,
      rubrica: [
        '0,25: (a) apresenta a fatoração ou o argumento por congruência.',
        '0,25: (b) supõe n composto (contrapositiva) e escreve n = ab.',
        '0,5: (b) aplica (a) e justifica que 2^a − 1 é divisor próprio (1 < 2^a − 1 < 2^n − 1).',
        '0,25: (c) exibe contraexemplo correto com fatoração.',
      ],
    },
    {
      id: 'ar-apl-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $\sigma(n)$ a soma dos divisores positivos de $n$. Prove que, se $q = 2^p - 1$ é primo, então $N = 2^{p-1} q$ é perfeito, isto é, $\sigma(N) = 2N$. Verifique o resultado para $p = 3$.`,
      valor: 1.25,
      solucao: String.raw`Como $q$ é primo ímpar, $\gcd(2^{p-1}, q) = 1$ e, sendo $\sigma$ multiplicativa, $\sigma(N) = \sigma(2^{p-1})\sigma(q)$.

- $\sigma(2^{p-1}) = 1 + 2 + \cdots + 2^{p-1} = 2^p - 1 = q$ (soma de PG).
- $\sigma(q) = 1 + q = 2^p$, pois $q$ é primo.

Logo $\sigma(N) = q \cdot 2^p = 2 \cdot 2^{p-1} q = 2N$.

(Sem usar multiplicatividade: os divisores de $N$ são $2^i$ e $2^i q$, $0 \le i \le p - 1$, cuja soma é $(1 + q)(2^p - 1)$.)

**Verificação $p = 3$:** $q = 7$, $N = 4 \cdot 7 = 28$; divisores $1, 2, 4, 7, 14, 28$, soma $56 = 2 \cdot 28$.`,
      rubrica: [
        '0,25: justifica mdc(2^(p−1), q) = 1 e usa a multiplicatividade (ou lista os divisores).',
        '0,25: calcula σ(2^(p−1)) = 2^p − 1 pela soma da PG.',
        '0,25: usa σ(q) = q + 1 por q ser primo.',
        '0,25: conclui σ(N) = 2N.',
        '0,25: verifica corretamente o caso p = 3 (N = 28).',
      ],
    },
    {
      id: 'ar-apl-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove que, para todo inteiro $n$, o número $n^5 - n$ é divisível por 30.`,
      valor: 1.0,
      solucao: String.raw`Como $30 = 2 \cdot 3 \cdot 5$ com fatores primos distintos, basta provar a divisibilidade por 2, 3 e 5.

**Por 2 e 3:** $n^5 - n = n(n^4 - 1) = (n - 1)n(n + 1)(n^2 + 1)$. Entre os três consecutivos $n - 1, n, n + 1$ há um par e um múltiplo de 3.

**Por 5:** pelo Pequeno Teorema de Fermat, $n^5 \equiv n \pmod 5$ para todo $n$. (Alternativa por casos: $n \equiv 0, \pm 1, \pm 2 \pmod 5$ dá $n^5 - n \equiv 0$; por exemplo, $n \equiv 2$: $32 - 2 = 30 \equiv 0$.)

**Conclusão:** 2, 3, 5 dividem $n^5 - n$ e são coprimos dois a dois, logo $30 \mid n^5 - n$.`,
      rubrica: [
        '0,25: reduz a provar divisibilidade por 2, 3 e 5, citando a coprimalidade.',
        '0,25: fatora e usa três consecutivos para 2 e 3.',
        '0,25: prova a divisibilidade por 5 (Fermat ou casos).',
        '0,25: conclui corretamente.',
      ],
    },
    {
      id: 'ar-apl-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: 'Restos de quadrados e impossibilidades.',
      itens: [
        { enunciado: String.raw`(a) Prove que todo quadrado perfeito deixa resto 0, 1 ou 4 na divisão por 8.`, valor: 0.5,
          solucao: String.raw`Se $n$ é ímpar, $n = 2k + 1$ e $n^2 = 4k(k+1) + 1 \equiv 1$ (pois $k(k+1)$ é par). Se $n$ é par, $n = 2k$ e $n^2 = 4k^2$: se $k$ é par, $n^2 \equiv 0$; se $k$ é ímpar, $k^2 \equiv 1 \pmod 2$ e $n^2 \equiv 4 \pmod 8$.` },
        { enunciado: String.raw`(b) Prove que nenhum inteiro da forma $8k + 7$ é soma de três quadrados.`, valor: 0.5,
          solucao: String.raw`Por (a), cada quadrado é $0, 1$ ou $4 \pmod 8$. As somas de três desses valores são: $0,1,2,3,4,5,6$ e $8 \equiv 0$, $9 \equiv 1$, $12 \equiv 4$ (lista completa: $0+0+0, 0+0+1, 0+1+1, 1+1+1, 0+0+4, 0+1+4, 1+1+4, 0+4+4, 1+4+4, 4+4+4$ dão $0,1,2,3,4,5,6,0,1,4$). O resto 7 nunca ocorre.` },
        { enunciado: String.raw`(c) Conclua que a equação $x^2 + y^2 + z^2 = 2023$ não tem solução inteira.`, valor: 0.25,
          solucao: String.raw`$2023 = 8 \cdot 252 + 7 \equiv 7 \pmod 8$; por (b), não é soma de três quadrados.` },
      ],
      valor: 1.25,
      solucao: String.raw`Olhar a equação módulo 8 é a estratégia padrão para somas de quadrados.`,
      rubrica: [
        '0,5: (a) trata corretamente os casos ímpar e par (subcasos k par/ímpar).',
        '0,5: (b) lista todas as somas possíveis módulo 8 e conclui que 7 não aparece.',
        '0,25: (c) calcula 2023 mod 8 = 7 e aplica (b).',
      ],
    },
    {
      id: 'ar-apl-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Números de Fermat.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, se $2^n + 1$ é primo ($n \ge 1$), então $n$ é uma potência de 2.`, valor: 0.75,
          solucao: String.raw`Se $n$ não é potência de 2, então $n = 2^s k$ com $k \ge 3$ ímpar. Para $k$ ímpar vale $x^k + 1 = (x + 1)(x^{k-1} - x^{k-2} + \cdots - x + 1)$, ou seja, $x + 1 \mid x^k + 1$ (pois $x \equiv -1 \pmod{x+1}$ e $(-1)^k = -1$). Com $x = 2^{2^s}$: $2^{2^s} + 1 \mid 2^n + 1$, e $1 < 2^{2^s} + 1 < 2^n + 1$ (pois $2^s < n$). Logo $2^n + 1$ é composto.` },
        { enunciado: String.raw`(b) Sabendo que $641 = 5 \cdot 2^7 + 1 = 5^4 + 2^4$, prove que $641 \mid 2^{32} + 1$.`, valor: 0.5,
          solucao: String.raw`De $5 \cdot 2^7 \equiv -1 \pmod{641}$, elevando à quarta: $5^4 \cdot 2^{28} \equiv 1$. De $5^4 \equiv -2^4 \pmod{641}$: $-2^4 \cdot 2^{28} \equiv 1$, isto é, $2^{32} \equiv -1 \pmod{641}$. Logo $641 \mid 2^{32} + 1$.` },
      ],
      valor: 1.25,
      solucao: String.raw`O item (b) mostra que a recíproca de (a) é falsa: $32$ é potência de 2, mas $2^{32} + 1$ é composto.`,
      rubrica: [
        '0,25: (a) escreve n = 2^s·k com k ímpar ≥ 3.',
        '0,5: (a) usa x + 1 | x^k + 1 (k ímpar) e verifica que o divisor é próprio.',
        '0,25: (b) deduz 5^4·2^28 ≡ 1 (mod 641).',
        '0,25: (b) substitui 5^4 ≡ −2^4 e conclui.',
      ],
    },
    {
      id: 'ar-apl-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove que, se $p \ge 5$ é primo, então $p^2 - 1$ é divisível por 24.`,
      valor: 1.0,
      solucao: String.raw`$24 = 3 \cdot 8$ com $\gcd(3, 8) = 1$.

**Por 8:** $p$ é ímpar, $p = 2k + 1$, e $p^2 - 1 = 4k(k + 1)$; como $k(k+1)$ é par, $8 \mid p^2 - 1$.

**Por 3:** $p^2 - 1 = (p - 1)(p + 1)$. Entre os três consecutivos $p - 1, p, p + 1$ um é múltiplo de 3; não é $p$ (primo maior que 3), então 3 divide $p - 1$ ou $p + 1$.

**Conclusão:** $3 \mid p^2 - 1$ e $8 \mid p^2 - 1$ com $\gcd(3, 8) = 1$, logo $24 \mid p^2 - 1$.`,
      rubrica: [
        '0,25: decompõe 24 = 3·8 e cita a coprimalidade.',
        '0,25: prova a divisibilidade por 8.',
        '0,25: prova a divisibilidade por 3 usando que p não é múltiplo de 3.',
        '0,25: conclui corretamente.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Função σ', md: String.raw`$\sigma(n) = \sum_{d \mid n} d$; multiplicativa; $\sigma(p^k) = \frac{p^{k+1} - 1}{p - 1}$.` },
      { nome: 'Número perfeito', md: String.raw`$\sigma(n) = 2n$ (abundante: $>$; deficiente: $<$). Ex.: 6, 28, 496, 8128.` },
      { nome: 'Primo de Mersenne', md: String.raw`Primo da forma $M_p = 2^p - 1$ (ex.: 3, 7, 31, 127, 8191).` },
      { nome: 'Número de Fermat', md: String.raw`$F_k = 2^{2^k} + 1$; $F_0, \dots, F_4$ primos; $641 \mid F_5$.` },
      { nome: 'Ordem (ciclo) de a mod m', md: String.raw`Menor $k \ge 1$ com $a^k \equiv 1 \pmod m$; divide $\varphi(m)$ quando $\gcd(a, m) = 1$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Redução do expoente', md: String.raw`Se $a^k \equiv 1 \pmod m$ e $n \equiv r \pmod k$, então $a^n \equiv a^r \pmod m$.` },
      { tipo: 'Proposição', nome: 'Quadrados', md: String.raw`$n^2 \equiv 0, 1 \pmod 3$; $n^2 \equiv 0, 1 \pmod 4$; $n^2 \equiv 0, 1, 4 \pmod 8$; ímpar $\Rightarrow n^2 \equiv 1 \pmod 8$.` },
      { tipo: 'Corolário', nome: 'Somas de quadrados', md: String.raw`$4k + 3$ não é soma de 2 quadrados; $8k + 7$ não é soma de 3 quadrados.` },
      { tipo: 'Proposição', nome: 'Polinômios', md: String.raw`$6 \mid n^3 - n$; $30 \mid n^5 - n$; $p \ge 5$ primo $\Rightarrow 24 \mid p^2 - 1$.` },
      { tipo: 'Teorema', nome: 'Euclides–Euler', md: String.raw`$n$ par é perfeito $\iff n = 2^{p-1}(2^p - 1)$ com $2^p - 1$ primo.` },
      { tipo: 'Proposição', nome: 'Mersenne', md: String.raw`$2^n - 1$ primo $\Rightarrow n$ primo (recíproca falsa: $2^{11} - 1 = 23 \cdot 89$).` },
      { tipo: 'Proposição', nome: 'Fermat', md: String.raw`$2^n + 1$ primo $\Rightarrow n = 2^k$ (recíproca falsa: $641 \mid 2^{32} + 1$).` },
      { tipo: 'Fórmula', nome: 'Fatorações úteis', md: String.raw`$x^k - 1 = (x-1)(x^{k-1} + \cdots + 1)$; $k$ ímpar: $x + 1 \mid x^k + 1$; $a - b \mid a^k - b^k$.` },
      { tipo: 'Teorema', nome: 'Legendre', md: String.raw`O expoente de $p$ em $n!$ é $\sum_{i \ge 1} \lfloor n/p^i \rfloor$ (zeros finais de $n!$: use $p = 5$).` },
    ],
    dicas: [
      String.raw`Último dígito = mod 10; dois últimos = mod 100. Procure o primeiro $a^k \equiv 1$.`,
      String.raw`Se $\gcd(a, m) \neq 1$, separe $m$ em fatores primos e use o TCR.`,
      String.raw`Para impossibilidades com quadrados, teste mod 4 (duas parcelas) e mod 8 (três parcelas).`,
      String.raw`Divisibilidade por produto: prove por cada fator **coprimo** separadamente.`,
      String.raw`"Maior inteiro que sempre divide": prove a divisibilidade e teste $n = 2$ para a maximalidade.`,
    ],
    erros: [
      String.raw`Usar Euler com $\gcd(a, m) \neq 1$ (ex.: $2^{\varphi(30)} = 2^8 \not\equiv 1 \pmod{30}$).`,
      String.raw`Reduzir o expoente módulo $m$ em vez de módulo $\varphi(m)$ (ou da ordem).`,
      String.raw`De $4 \mid N$ e $6 \mid N$ concluir $24 \mid N$ (fatores não coprimos; só vale $12 \mid N$).`,
      String.raw`Confundir as recíprocas dos teoremas de Mersenne e Fermat.`,
      String.raw`Apresentar exemplos numéricos como se fossem demonstração.`,
    ],
  },
};
