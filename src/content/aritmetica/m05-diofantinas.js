// Módulo 5 — Equações diofantinas lineares
const figReta = String.raw`<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<g stroke="var(--muted)" stroke-width="0.6" opacity="0.5">
<line x1="40" y1="30" x2="40" y2="230"/><line x1="125" y1="30" x2="125" y2="230"/><line x1="231.25" y1="30" x2="231.25" y2="230"/><line x1="337.5" y1="30" x2="337.5" y2="230"/>
<line x1="40" y1="210" x2="380" y2="210"/><line x1="40" y1="150" x2="380" y2="150"/><line x1="40" y1="90" x2="380" y2="90"/>
</g>
<line x1="40" y1="230" x2="385" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="230" x2="40" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="388" y="234" fill="currentColor" font-size="13">x</text>
<text x="34" y="16" fill="currentColor" font-size="13">y</text>
<line x1="40" y1="42" x2="372.9" y2="230" stroke="var(--accent)" stroke-width="2.5"/>
<circle cx="125" cy="90" r="6" fill="var(--accent-2)" stroke="var(--card)" stroke-width="2"/>
<circle cx="231.25" cy="150" r="6" fill="var(--accent-2)" stroke="var(--card)" stroke-width="2"/>
<circle cx="337.5" cy="210" r="6" fill="var(--accent-2)" stroke="var(--card)" stroke-width="2"/>
<text x="133" y="80" fill="currentColor" font-size="13">(4, 7)</text>
<text x="239" y="140" fill="currentColor" font-size="13">(9, 4)</text>
<text x="300" y="196" fill="currentColor" font-size="13">(14, 1)</text>
<text x="120" y="248" fill="var(--ink-2)" font-size="12">4</text>
<text x="226" y="248" fill="var(--ink-2)" font-size="12">9</text>
<text x="328" y="248" fill="var(--ink-2)" font-size="12">14</text>
<text x="200" y="60" fill="var(--accent)" font-size="14">3x + 5y = 47</text>
<text x="240" y="112" fill="var(--ink-2)" font-size="11">passo: (−5, +3)</text>
</svg>`;

export default {
  id: 'diofantinas',
  titulo: 'Equações diofantinas lineares',
  nivel: 3,
  duracao: 45,
  resumo: 'Quando ax + by = c tem solução inteira, como achar todas elas e como contar as soluções naturais — incluindo problemas de troco e o número de Frobenius.',
  objetivos: [
    'Decidir se uma equação ax + by = c tem soluções inteiras usando o mdc',
    'Encontrar uma solução particular pelo algoritmo de Euclides estendido',
    'Escrever e demonstrar a solução geral',
    'Contar soluções naturais ou positivas em problemas contextualizados',
    'Conhecer e demonstrar o resultado do número de Frobenius ab − a − b',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Um problema de troco', md: String.raw`Imagine uma lanchonete que só vende dois itens: um suco de **3 reais** e um sanduíche de **5 reais**. Um cliente gastou exatamente **47 reais**. Quantos sucos e quantos sanduíches ele pode ter comprado?

Chamando de $x$ o número de sucos e de $y$ o de sanduíches, queremos
$$3x + 5y = 47,$$
com $x$ e $y$ **inteiros** (não dá para comprar meio suco!) e, neste caso, não negativos.

Se fossem números reais, haveria infinitas soluções (a reta inteira). Mas exigir **inteiros** muda tudo: só alguns pontos da reta servem. Equações assim, em que procuramos soluções inteiras, chamam-se **equações diofantinas**, em homenagem a Diofanto de Alexandria (século III).

Neste módulo vamos responder, nesta ordem, três perguntas:
1. **Existe** solução inteira?
2. Se existe, **como encontrar uma**?
3. A partir de uma, **como obter todas** — e quantas satisfazem restrições como $x, y \ge 0$?` },
    { tipo: 'definicao', titulo: 'Equação diofantina linear', md: String.raw`Uma **equação diofantina linear** em duas variáveis é uma equação da forma
$$ax + by = c,$$
em que $a, b, c$ são inteiros dados, com $a$ e $b$ não ambos nulos, e procuramos **pares de inteiros** $(x, y)$ que a satisfaçam.

Um par $(x_0, y_0)$ que satisfaz a equação é uma **solução particular**. A expressão que descreve **todas** as soluções é a **solução geral**.` },
    { tipo: 'texto', titulo: 'Primeira observação: nem sempre há solução', md: String.raw`Tente resolver $6x + 9y = 20$ em inteiros. Por mais que você tente, não vai conseguir. Por quê?

Olhe para o lado esquerdo: $6x + 9y = 3(2x + 3y)$ é **sempre múltiplo de 3**, quaisquer que sejam os inteiros $x, y$. Já $20$ não é múltiplo de 3. Logo, impossível!

A ideia geral é a mesma: se $d = \text{mdc}(a, b)$, então $d$ divide $a$ e divide $b$, portanto divide $ax + by$ para todos os inteiros $x, y$. Assim, **se $d \nmid c$, não há solução**.

E a volta? Se $d \mid c$, há solução? Sim — e quem garante é o **Teorema de Bézout**, que você viu no módulo de MDC: existem inteiros $r, s$ com $ar + bs = d$.` },
    { tipo: 'teorema', titulo: 'Existência de soluções', md: String.raw`Sejam $a, b, c$ inteiros, com $a, b$ não ambos nulos, e $d = \text{mdc}(a, b)$. A equação $ax + by = c$ possui solução inteira **se, e somente se**, $d \mid c$.`, prova: String.raw`**(⇒)** Suponha que $(x_0, y_0)$ seja solução: $ax_0 + by_0 = c$. Como $d \mid a$ e $d \mid b$, podemos escrever $a = d a'$ e $b = d b'$. Então
$$c = d a' x_0 + d b' y_0 = d(a'x_0 + b'y_0),$$
ou seja, $d \mid c$.

**(⇐)** Suponha $d \mid c$, digamos $c = d k$. Pelo Teorema de Bézout, existem inteiros $r, s$ com $ar + bs = d$. Multiplicando tudo por $k$:
$$a(rk) + b(sk) = dk = c.$$
Logo $(x_0, y_0) = (rk, sk)$ é uma solução. $\blacksquare$

**Comentário:** a prova da volta é *construtiva*: ela ensina a achar a solução. Basta obter os coeficientes de Bézout (pelo algoritmo de Euclides estendido) e multiplicá-los por $c/d$.` },
    { tipo: 'quiz', pergunta: String.raw`Qual das equações abaixo possui solução inteira?`, opcoes: [String.raw`$4x + 6y = 9$`, String.raw`$10x + 15y = 7$`, String.raw`$12x + 18y = 30$`, String.raw`$14x + 21y = 10$`], correta: 2, explicacao: String.raw`$\text{mdc}(12, 18) = 6$ e $6 \mid 30$. Nas outras: $\text{mdc}(4,6)=2 \nmid 9$; $\text{mdc}(10,15)=5\nmid 7$; $\text{mdc}(14,21)=7 \nmid 10$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — achando uma solução particular', md: String.raw`Encontre uma solução inteira de $56x + 72y = 40$.`, solucao: String.raw`**Passo 1 — existe?** Pelo algoritmo de Euclides: $72 = 1\cdot 56 + 16$, $56 = 3 \cdot 16 + 8$, $16 = 2 \cdot 8 + 0$. Logo $\text{mdc}(56, 72) = 8$, e $8 \mid 40$. Há solução.

**Passo 2 — simplificar.** Dividindo tudo por 8: $7x + 9y = 5$. (As soluções são as mesmas!) Agora $\text{mdc}(7, 9) = 1$.

**Passo 3 — Bézout para 7 e 9.** $9 = 1 \cdot 7 + 2$ e $7 = 3 \cdot 2 + 1$. Voltando:
$$1 = 7 - 3 \cdot 2 = 7 - 3(9 - 7) = 4 \cdot 7 - 3 \cdot 9.$$
Então $7 \cdot 4 + 9 \cdot (-3) = 1$.

**Passo 4 — multiplicar por 5.** $7 \cdot 20 + 9 \cdot (-15) = 5$.

Solução particular: $(x_0, y_0) = (20, -15)$. Conferindo na original: $56 \cdot 20 + 72 \cdot (-15) = 1120 - 1080 = 40$. (confere)

(Outra solução válida: $(-25, 20)$, pois $-1400 + 1440 = 40$. Há infinitas!)` },
    { tipo: 'widget', widget: 'EuclidesPassos', props: { a: 72, b: 56 } },
    { tipo: 'texto', titulo: 'De uma solução para todas', md: String.raw`Voltemos a $3x + 5y = 47$. Por tentativa, $(14, 1)$ funciona: $42 + 5 = 47$.

Agora repare: se eu **diminuir $x$ em 5** e **aumentar $y$ em 3**, o lado esquerdo muda em $3\cdot(-5) + 5 \cdot 3 = -15 + 15 = 0$. Ou seja, continua dando 47! Assim, $(9, 4)$, $(4, 7)$, $(-1, 10)$, $(19, -2)$, ... são todas soluções.

Em geral, a partir de $(x_0, y_0)$, os pares
$$x = x_0 + b t, \qquad y = y_0 - a t \quad (t \in \mathbb{Z})$$
são soluções. A pergunta delicada é: **são todas?** E será que não existe um "passo" menor? Em $6x + 9y = 21$, por exemplo, $(2, 1)$ é solução, mas $(2 + 3, 1 - 2) = (5, -1)$ também é — o passo é $(3, -2)$, e não $(9, -6)$. O segredo é dividir pelo mdc primeiro.` },
    { tipo: 'teorema', titulo: 'Solução geral', md: String.raw`Seja $d = \text{mdc}(a, b)$, com $d \mid c$, e seja $(x_0, y_0)$ uma solução particular de $ax + by = c$ (com $a, b \neq 0$). Então **todas** as soluções inteiras são dadas por
$$x = x_0 + \frac{b}{d}\, t, \qquad y = y_0 - \frac{a}{d}\, t, \qquad t \in \mathbb{Z}.$$`, prova: String.raw`**Esses pares são soluções.** Substituindo:
$$a\left(x_0 + \tfrac{b}{d}t\right) + b\left(y_0 - \tfrac{a}{d}t\right) = ax_0 + by_0 + \tfrac{ab}{d}t - \tfrac{ab}{d}t = c.$$

**Não há outras.** Seja $(x, y)$ uma solução qualquer. Subtraindo $ax_0 + by_0 = c$ de $ax + by = c$:
$$a(x - x_0) = b(y_0 - y).$$
Escreva $a = d a'$, $b = d b'$, com $\text{mdc}(a', b') = 1$ (dividir pelo mdc deixa os números primos entre si). Cancelando $d$:
$$a'(x - x_0) = b'(y_0 - y).$$
Então $b' \mid a'(x - x_0)$. Como $\text{mdc}(a', b') = 1$, pelo **Lema de Gauss**, $b' \mid x - x_0$. Logo existe $t \in \mathbb{Z}$ com $x - x_0 = b' t$, isto é, $x = x_0 + \frac{b}{d}t$.

Substituindo de volta: $a' b' t = b'(y_0 - y)$. Como $b' \neq 0$, cancelamos $b'$ e obtemos $y = y_0 - a' t = y_0 - \frac{a}{d}t$. $\blacksquare$

**Comentário:** o passo-chave é o Lema de Gauss ($m \mid nk$ e $\text{mdc}(m,n)=1 \Rightarrow m \mid k$). É ele que garante que o "passo" $(b/d, -a/d)$ é o **menor possível**.` },
    { tipo: 'figura', svg: figReta, legenda: 'As soluções inteiras de 3x + 5y = 47 são pontos igualmente espaçados sobre a reta, com passo (−5, +3). No primeiro quadrante só cabem três: (14, 1), (9, 4) e (4, 7).' },
    { tipo: 'widget', widget: 'DiofantinaReta', props: { a: 3, b: 5, c: 47 } },
    { tipo: 'quiz', pergunta: String.raw`Sabendo que $(2, 1)$ é solução de $6x + 9y = 21$, qual é a solução geral?`, opcoes: [String.raw`$x = 2 + 9t,\ y = 1 - 6t$`, String.raw`$x = 2 + 3t,\ y = 1 - 2t$`, String.raw`$x = 2 + 2t,\ y = 1 - 3t$`, String.raw`$x = 2 - 3t,\ y = 1 - 2t$`], correta: 1, explicacao: String.raw`$d = \text{mdc}(6, 9) = 3$, então o passo é $(b/d, -a/d) = (3, -2)$. A primeira opção dá soluções corretas, mas pula metade delas (ex.: $(5, -1)$ fica de fora).` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — contando soluções naturais', md: String.raw`Quantas são as soluções de $3x + 5y = 47$ com $x, y \ge 0$? (Voltando à lanchonete.)`, solucao: String.raw`**Solução geral.** Com $(x_0, y_0) = (14, 1)$ e $d = 1$:
$$x = 14 - 5t, \qquad y = 1 + 3t.$$
(Trocamos $t$ por $-t$ só para deixar o $y$ crescente; é a mesma família.)

**Restrições.**
- $x \ge 0 \iff 14 - 5t \ge 0 \iff t \le 2{,}8$, ou seja, $t \le 2$.
- $y \ge 0 \iff 1 + 3t \ge 0 \iff t \ge -\tfrac{1}{3}$, ou seja, $t \ge 0$.

Logo $t \in \{0, 1, 2\}$: **3 soluções** — $(14, 1)$, $(9, 4)$ e $(4, 7)$.

**Moral:** as condições de sinal viram desigualdades em $t$; o número de soluções é a quantidade de inteiros num intervalo.` },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — o atalho das congruências', md: String.raw`Canetas custam 7 reais e cadernos, 11 reais. Gastei exatamente 100 reais. Quantas canetas comprei?`, solucao: String.raw`Queremos $7x + 11y = 100$, com $x, y \ge 0$.

**Truque:** olhe a equação "módulo 7" (isto é, só os restos na divisão por 7). Como $7x$ deixa resto 0, $11 \equiv 4$ e $100 \equiv 2$:
$$4y \equiv 2 \pmod 7.$$
Testando $y = 0, 1, \dots, 6$: $4 \cdot 4 = 16 \equiv 2$. Então $y \equiv 4 \pmod 7$, isto é, $y \in \{4, 11, 18, \dots\}$.

Mas $11y \le 100$ força $y \le 9$. Sobra só $y = 4$, e então $7x = 100 - 44 = 56$, $x = 8$.

**Resposta:** 8 canetas (e 4 cadernos). A solução é única.

Se você ainda não estudou congruências, pode fazer o mesmo testando $y = 0, 1, 2, \dots$ até $100 - 11y$ ser múltiplo de 7. A ideia de fundo é igual.` },
    { tipo: 'dica', md: String.raw`**Roteiro para qualquer equação diofantina linear (cai muito no ENQ):**
1. Calcule $d = \text{mdc}(a, b)$. Se $d \nmid c$: não há solução, acabou.
2. Divida tudo por $d$.
3. Ache uma solução particular (Euclides estendido, inspeção ou congruência).
4. Escreva a solução geral $x = x_0 + b' t$, $y = y_0 - a' t$.
5. Imponha as restrições do problema (positivo, natural, limitado) como desigualdades em $t$ e conte.` },
    { tipo: 'atencao', md: String.raw`Dois erros clássicos: (1) usar o passo $(b, -a)$ **sem dividir por $d$** — você perde soluções; (2) confundir **positivo** ($x \ge 1$) com **natural/não negativo** ($x \ge 0$). Em $5x + 8y = 200$ há **6** soluções com $x, y \ge 0$, mas só **4** com $x, y \ge 1$. Leia o enunciado com lupa!` },
    { tipo: 'quiz', pergunta: String.raw`Quantas soluções com $x, y$ inteiros **positivos** tem $5x + 8y = 200$?`, opcoes: ['3', '4', '5', '6'], correta: 1, explicacao: String.raw`$8y$ deve ser múltiplo de 5, logo $5 \mid y$. Com $y \in \{5, 10, 15, 20\}$ temos $x = 32, 24, 16, 8$. ($y = 0$ e $y = 25$ dariam $x = 40$ ou $x = 0$ — não positivos.)` },
    { tipo: 'texto', titulo: 'Quais valores dá para pagar? O problema das moedas', md: String.raw`Mude a pergunta: com moedas de **3** e de **5** (quantas quiser), **quais** valores conseguimos pagar exatamente, sem troco?

- 1, 2: impossível. 3 (sim), 4 (não), 5 (sim), 6 (sim), 7 (não), 8 = 3 + 5 (sim), 9 (sim), 10 (sim), 11 = 6 + 5 (sim), ...
- A partir de **8**, tudo dá certo: tendo 8, 9, 10, basta somar moedas de 3 para cobrir todo o resto!

O maior valor impossível é **7**, e repare: $7 = 3 \cdot 5 - 3 - 5$. Coincidência? Não! Esse é o **número de Frobenius** (ou problema de Sylvester). E os valores impossíveis são 1, 2, 4, 7 — exatamente $\frac{(3-1)(5-1)}{2} = 4$ valores.` },
    { tipo: 'widget', widget: 'Frobenius', props: { a: 3, b: 5 } },
    { tipo: 'teorema', titulo: 'Número de Frobenius (Sylvester)', md: String.raw`Sejam $a, b$ inteiros positivos com $\text{mdc}(a, b) = 1$. Então:
1. $ab - a - b$ **não** pode ser escrito como $ax + by$ com $x, y \ge 0$;
2. todo inteiro $n > ab - a - b$ **pode** ser escrito como $ax + by$ com $x, y \ge 0$.

(Além disso, exatamente $\frac{(a-1)(b-1)}{2}$ inteiros positivos não são representáveis.)`, prova: String.raw`**Parte 1.** Suponha, por absurdo, $ax + by = ab - a - b$ com $x, y \ge 0$. Somando $a + b$ aos dois lados:
$$a(x + 1) + b(y + 1) = ab.$$
Então $b \mid a(x+1)$ e, como $\text{mdc}(a,b)=1$, $b \mid x + 1$. Como $x + 1 \ge 1$, temos $x + 1 \ge b$. Do mesmo modo, $a \mid y + 1$ e $y + 1 \ge a$. Daí
$$ab = a(x+1) + b(y+1) \ge ab + ab = 2ab,$$
absurdo, pois $ab > 0$.

**Parte 2.** Seja $n > ab - a - b$. Como $\text{mdc}(a, b) = 1$, a equação $ax + by = n$ tem soluções inteiras, da forma $x = x_0 + bt$, $y = y_0 - at$. Escolhendo $t$ adequado, podemos supor $0 \le x_0 \le b - 1$ (é o resto de $x_0$ na divisão por $b$). Então
$$b y_0 = n - a x_0 \ge n - a(b - 1) > (ab - a - b) - ab + a = -b.$$
Logo $y_0 > -1$, isto é, $y_0 \ge 0$. Assim $(x_0, y_0)$ é uma representação com $x_0, y_0 \ge 0$. $\blacksquare$

**Comentário:** a ideia da parte 2 é "empurrar" o $x$ para o menor valor não negativo possível; isso deixa o $y$ o maior possível. Se nem assim $y \ge 0$, nenhuma escolha funciona.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — selos (nível ENQ)', md: String.raw`Os correios têm selos de 5 e de 8 centavos. (a) Qual o maior valor que **não** pode ser pago exatamente? (b) Mostre que 27 é impossível, mas 28, 29, 30, 31 e 32 são possíveis.`, solucao: String.raw`(a) $\text{mdc}(5, 8) = 1$, então o maior valor impossível é $5 \cdot 8 - 5 - 8 = 27$ centavos.

(b) **27 é impossível:** testando $y \in \{0, 1, 2, 3\}$ (pois $8y \le 27$): sobram $27, 19, 11, 3$ — nenhum é múltiplo de 5.

**28 a 32 são possíveis:** $28 = 5\cdot 4 + 8 \cdot 1$; $29 = 5 \cdot 1 + 8 \cdot 3$; $30 = 5 \cdot 6$; $31 = 5 \cdot 3 + 8 \cdot 2$; $32 = 8 \cdot 4$.

Como são **cinco** valores consecutivos possíveis, somando selos de 5 chegamos a qualquer valor maior: todo $n \ge 28$ é possível. (Esse argumento é uma indução forte disfarçada!)` },
    { tipo: 'quiz', pergunta: String.raw`Com fichas de 4 e de 9 pontos, qual o maior total que **não** pode ser obtido?`, opcoes: ['13', '23', '27', '35'], correta: 1, explicacao: String.raw`$\text{mdc}(4,9) = 1$ e $4 \cdot 9 - 4 - 9 = 23$.` },
    { tipo: 'texto', titulo: 'Fechando: o que o ENQ costuma cobrar', md: String.raw`Nas provas, as diofantinas aparecem de três jeitos:
- **Problema contextualizado** (troco, compras, animais, selos): monte a equação, ache a solução geral e conte as soluções com restrição.
- **Demonstração** da existência (via Bézout) ou da solução geral (via Lema de Gauss).
- **Frobenius**: "qual o maior valor impossível?" ou "prove que todo $n \ge N$ é representável".

Domine o roteiro da dica acima e as duas provas deste módulo — elas usam exatamente as ferramentas de MDC que você já conhece.` },
  ],
  pontosChave: [
    { ideia: 'ax + by = c tem solução inteira se e somente se mdc(a,b) divide c', termos: ['mdc', 'divide c', 'se e somente se', 'existe solucao', 'd | c'] },
    { ideia: 'A solução particular vem de Bézout (Euclides estendido) multiplicado por c/d', termos: ['bezout', 'euclides', 'estendido', 'particular', 'c/d'] },
    { ideia: 'Solução geral: x = x0 + (b/d)t, y = y0 − (a/d)t', termos: ['solucao geral', 'b/d', 'a/d', 'x0', 'parametro', 't inteiro'] },
    { ideia: 'A prova da solução geral usa o Lema de Gauss (mdc(a/d, b/d) = 1)', termos: ['gauss', 'primos entre si', 'cancelar', 'divide x - x0'] },
    { ideia: 'Restrições (positivo/natural) viram desigualdades em t; contam-se os inteiros do intervalo', termos: ['desigualdade', 'positivas', 'naturais', 'intervalo', 'contar'] },
    { ideia: 'Frobenius: com mdc(a,b)=1, o maior valor não representável com x,y ≥ 0 é ab − a − b', termos: ['frobenius', 'ab - a - b', 'maior valor', 'nao representavel', 'moedas'] },
  ],
  questoes: [
    { id: 'ar-dio-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`Qual das equações abaixo **possui** solução em inteiros?`, opcoes: [String.raw`$6x + 9y = 20$`, String.raw`$4x + 6y = 9$`, String.raw`$10x + 15y = 7$`, String.raw`$12x + 18y = 30$`, String.raw`$14x + 21y = 10$`], correta: 3, solucao: String.raw`Basta verificar se $\text{mdc}(a,b) \mid c$. Só em $12x + 18y = 30$ isso ocorre: $\text{mdc}(12,18) = 6$ e $6 \mid 30$ (ex.: $x = 1, y = 1$).` },
    { id: 'ar-dio-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantas soluções $(x, y)$ com $x, y$ inteiros **não negativos** tem a equação $3x + 5y = 47$?`, resposta: 3, solucao: String.raw`Solução particular $(14, 1)$; geral $x = 14 - 5t$, $y = 1 + 3t$. $x \ge 0 \Rightarrow t \le 2$; $y \ge 0 \Rightarrow t \ge 0$. São 3: $(14,1), (9,4), (4,7)$.` },
    { id: 'ar-dio-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Sabendo que $(14, 1)$ é solução de $3x + 5y = 47$, a solução geral em inteiros é:`, opcoes: [String.raw`$x = 14 + 3t,\ y = 1 - 5t$`, String.raw`$x = 14 + 5t,\ y = 1 - 3t$`, String.raw`$x = 14 + 5t,\ y = 1 + 3t$`, String.raw`$x = 14 + 15t,\ y = 1 - 15t$`, String.raw`$x = 14t,\ y = t$`], correta: 1, solucao: String.raw`Com $d = 1$: $x = x_0 + bt = 14 + 5t$ e $y = y_0 - at = 1 - 3t$. Conferindo: $3(14 + 5t) + 5(1 - 3t) = 47$.` },
    { id: 'ar-dio-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Quantos pares $(x, y)$ de inteiros **positivos** satisfazem $5x + 8y = 200$?`, resposta: 4, solucao: String.raw`Como $5 \mid 200$ e $5 \mid 5x$, temos $5 \mid 8y$, logo $5 \mid y$. Com $y = 5k$: $x = 40 - 8k > 0 \Rightarrow k < 5$, e $k \ge 1$. Assim $k = 1, 2, 3, 4$: 4 pares.` },
    { id: 'ar-dio-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Com selos de 5 e de 8 centavos (em quantidade ilimitada), qual é o **maior** valor, em centavos, que não pode ser pago exatamente?`, resposta: 27, solucao: String.raw`$\text{mdc}(5, 8) = 1$, e pelo teorema de Frobenius o maior valor não representável é $5 \cdot 8 - 5 - 8 = 27$.` },
    { id: 'ar-dio-q06', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantos inteiros positivos **não** podem ser escritos na forma $3x + 5y$ com $x, y$ inteiros não negativos?`, resposta: 4, solucao: String.raw`São 1, 2, 4 e 7. Confere com a fórmula $\frac{(3-1)(5-1)}{2} = 4$. A partir de 8 todos são representáveis (8, 9, 10 são, e somando 3 cobrimos o resto).` },
    { id: 'ar-dio-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Canetas custam 7 reais e cadernos 11 reais. Uma pessoa gastou exatamente 100 reais comprando esses itens. Quantas canetas ela comprou?`, opcoes: ['4', '6', '8', '9', '11'], correta: 2, solucao: String.raw`$7x + 11y = 100$. Módulo 7: $4y \equiv 2$, logo $y \equiv 4 \pmod 7$. Como $11y \le 100$, $y \le 9$, então $y = 4$ e $x = (100 - 44)/7 = 8$.` },
    { id: 'ar-dio-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Considere a equação $56x + 72y = 40$. Qual é o **menor** valor inteiro positivo que $x$ pode assumir numa solução inteira?`, resposta: 2, solucao: String.raw`Dividindo por 8: $7x + 9y = 5$. Uma solução: $(20, -15)$. Geral: $x = 20 + 9t$, $y = -15 - 7t$. O menor $x$ positivo é $20 - 18 = 2$ (com $t = -2$, $y = -1$). Conferindo: $56 \cdot 2 - 72 = 40$.` },
    { id: 'ar-dio-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: String.raw`Seja $d = \text{mdc}(a, b)$, com $a, b \neq 0$, e suponha que $ax + by = c$ tenha solução. Se $(x_1, y_1)$ e $(x_2, y_2)$ são duas soluções inteiras, então necessariamente:`, opcoes: [String.raw`$x_1 - x_2$ é múltiplo de $b$`, String.raw`$x_1 - x_2$ é múltiplo de $b/d$`, String.raw`$x_1 - x_2$ é múltiplo de $a/d$`, String.raw`$x_1 = x_2$`, String.raw`$x_1 - x_2$ é múltiplo de $a$`], correta: 1, solucao: String.raw`Pela solução geral, $x = x_0 + \frac{b}{d}t$; logo duas soluções diferem em $x$ por um múltiplo de $b/d$ (não necessariamente de $b$: em $6x + 9y = 21$, $(2,1)$ e $(5,-1)$ diferem em 3).` },
    { id: 'ar-dio-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Quantos pares $(x, y)$ de inteiros **positivos** satisfazem $4x + 7y = 150$?`, resposta: 5, solucao: String.raw`Módulo 4: $7y \equiv 3y \equiv 150 \equiv 2 \pmod 4$, e como $3 \cdot 3 \equiv 1$, $y \equiv 6 \equiv 2 \pmod 4$. Além disso $7y < 150 \Rightarrow y \le 21$. Logo $y \in \{2, 6, 10, 14, 18\}$, dando $x = 34, 27, 20, 13, 6$. São 5 pares.` },
    { id: 'ar-dio-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 3, enunciado: String.raw`Num jogo, só se marcam 9 ou 15 pontos por jogada. Qual dos totais abaixo **não** pode ser obtido?`, opcoes: ['21', '48', '51', '57', '60'], correta: 0, solucao: String.raw`Todos são múltiplos de 3, então dividimos por 3: queremos $3x + 5y \in \{7, 16, 17, 19, 20\}$. Ora, 7 é o número de Frobenius de 3 e 5 (impossível), enquanto $16 = 6 + 10$, $17 = 12 + 5$, $19 = 9 + 10$, $20 = 4 \cdot 5$. Logo 21 é impossível. Cuidado: ser múltiplo de $\text{mdc} = 3$ garante solução **inteira**, não solução **não negativa**!` },
    { id: 'ar-dio-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Sejam $a, b, c$ inteiros, com $a, b$ não ambos nulos, e $d = \text{mdc}(a, b)$. Prove que a equação $ax + by = c$ tem solução inteira se, e somente se, $d \mid c$.`, valor: 1, solucao: String.raw`(⇒) Se $ax_0 + by_0 = c$, como $d \mid a$ e $d \mid b$, $d$ divide a combinação $ax_0 + by_0 = c$.

(⇐) Se $c = dk$, pelo Teorema de Bézout existem $r, s \in \mathbb{Z}$ com $ar + bs = d$. Multiplicando por $k$: $a(rk) + b(sk) = c$, logo $(rk, sk)$ é solução.`, rubrica: ['0,25: prova a ida usando que d divide combinações lineares de a e b', '0,25: enuncia/invoca corretamente o Teorema de Bézout', '0,5: constrói explicitamente a solução (rk, sk) e verifica'] },
    { id: 'ar-dio-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Seja $(x_0, y_0)$ uma solução inteira de $ax + by = c$, com $a, b$ não nulos e $d = \text{mdc}(a, b)$. Prove que toda solução inteira é da forma $x = x_0 + \frac{b}{d}t$, $y = y_0 - \frac{a}{d}t$, com $t \in \mathbb{Z}$, e que todos esses pares são soluções.`, valor: 1.25, solucao: String.raw`**São soluções:** $a(x_0 + \frac{b}{d}t) + b(y_0 - \frac{a}{d}t) = ax_0 + by_0 = c$.

**São todas:** se $(x,y)$ é solução, $a(x - x_0) = b(y_0 - y)$. Com $a = da'$, $b = db'$ e $\text{mdc}(a', b') = 1$: $a'(x - x_0) = b'(y_0 - y)$. Logo $b' \mid a'(x - x_0)$ e, pelo Lema de Gauss, $b' \mid x - x_0$: $x = x_0 + b't$. Substituindo, $a'b't = b'(y_0 - y)$; como $b' \neq 0$, $y = y_0 - a't$.`, rubrica: ['0,25: verifica que os pares da família são soluções', '0,25: obtém a(x − x0) = b(y0 − y)', '0,25: divide por d e justifica mdc(a/d, b/d) = 1', '0,25: aplica o Lema de Gauss para concluir b/d | x − x0', '0,25: conclui a expressão de y'] },
    { id: 'ar-dio-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Sejam $a, b$ inteiros positivos com $\text{mdc}(a, b) = 1$.`, itens: [
      { enunciado: String.raw`(a) Prove que não existem inteiros $x, y \ge 0$ com $ax + by = ab - a - b$.`, valor: 0.5, solucao: String.raw`Se existissem, $a(x+1) + b(y+1) = ab$. Então $b \mid a(x+1)$ e, como $\text{mdc}(a,b)=1$, $b \mid x+1$; sendo $x + 1 \ge 1$, $x + 1 \ge b$. Analogamente $y + 1 \ge a$. Daí $ab = a(x+1) + b(y+1) \ge 2ab$, absurdo.` },
      { enunciado: String.raw`(b) Prove que todo inteiro $n > ab - a - b$ pode ser escrito como $ax + by$ com $x, y \ge 0$.`, valor: 0.75, solucao: String.raw`Como $\text{mdc}(a,b)=1$, há solução inteira, e a família $x_0 + bt$ permite escolher $0 \le x_0 \le b - 1$. Então $by_0 = n - ax_0 \ge n - a(b-1) > ab - a - b - ab + a = -b$, logo $y_0 > -1$, isto é, $y_0 \ge 0$.` },
    ], valor: 1.25, solucao: String.raw`Este é o teorema do número de Frobenius (Sylvester): o maior inteiro não representável é $ab - a - b$.`, rubrica: ['(a) 0,25: soma a + b e usa o Lema de Gauss para obter b | x+1 e a | y+1', '(a) 0,25: chega à contradição ab ≥ 2ab', '(b) 0,25: justifica a existência de solução inteira e a escolha 0 ≤ x0 ≤ b − 1', '(b) 0,5: estima b·y0 > −b e conclui y0 ≥ 0'] },
    { id: 'ar-dio-q15', tipo: 'aberta', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Responda aos itens a seguir.`, itens: [
      { enunciado: String.raw`(a) Mostre que $24x + 36y = 100$ não tem solução inteira.`, valor: 0.25, solucao: String.raw`$\text{mdc}(24, 36) = 12$ e $12 \nmid 100$.` },
      { enunciado: String.raw`(b) Encontre todas as soluções inteiras de $24x + 36y = 120$.`, valor: 0.5, solucao: String.raw`Dividindo por 12: $2x + 3y = 10$. Solução particular $(5, 0)$. Geral: $x = 5 + 3t$, $y = -2t$, $t \in \mathbb{Z}$.` },
      { enunciado: String.raw`(c) Quais dessas soluções têm $x, y \ge 0$?`, valor: 0.5, solucao: String.raw`$x \ge 0 \Rightarrow t \ge -5/3$, ou seja $t \ge -1$; $y \ge 0 \Rightarrow t \le 0$. Logo $t \in \{-1, 0\}$: $(2, 2)$ e $(5, 0)$.` },
    ], valor: 1.25, solucao: String.raw`Roteiro: mdc, simplificação, solução particular, solução geral, restrições em $t$.`, rubrica: ['(a) 0,25: calcula o mdc e conclui', '(b) 0,25: simplifica e acha solução particular', '(b) 0,25: escreve a solução geral correta', '(c) 0,5: impõe as desigualdades e lista as duas soluções'] },
    { id: 'ar-dio-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Prove, por indução, que todo inteiro $n \ge 8$ pode ser escrito na forma $n = 3x + 5y$ com $x, y$ inteiros não negativos.`, valor: 1, solucao: String.raw`**Bases:** $8 = 3 + 5$, $9 = 3 \cdot 3$, $10 = 5 \cdot 2$.

**Passo (indução forte):** seja $n \ge 11$ e suponha o resultado para todo $m$ com $8 \le m < n$. Então $n - 3 \ge 8$, logo $n - 3 = 3x + 5y$ com $x, y \ge 0$, e $n = 3(x + 1) + 5y$.

(Alternativa com uma só base: se uma representação de $n$ usa ao menos uma moeda de 5, troque-a por duas de 3, pois $-5 + 6 = +1$; se não usa nenhuma de 5, então usa ao menos três de 3, pois $n \ge 8$, e troque três de 3 por duas de 5, pois $-9 + 10 = +1$.)`, rubrica: ['0,25: verifica corretamente os casos base (8, 9 e 10)', '0,25: formula a hipótese de indução (forte) corretamente', '0,5: realiza o passo indutivo, justificando n − 3 ≥ 8'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Equação diofantina linear', md: String.raw`$ax + by = c$, com $a, b, c \in \mathbb{Z}$ e soluções procuradas em $\mathbb{Z}^2$.` },
      { nome: 'Solução particular', md: String.raw`Um par $(x_0, y_0) \in \mathbb{Z}^2$ com $ax_0 + by_0 = c$.` },
      { nome: 'Solução geral', md: String.raw`Expressão paramétrica $(x(t), y(t))$, $t \in \mathbb{Z}$, que descreve todas as soluções.` },
      { nome: 'Representável', md: String.raw`$n$ é representável por $a, b$ se $n = ax + by$ com $x, y \ge 0$ inteiros.` },
      { nome: 'Número de Frobenius', md: String.raw`Para $\text{mdc}(a,b) = 1$: o maior inteiro não representável, $g(a, b) = ab - a - b$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Existência', md: String.raw`$ax + by = c$ tem solução inteira $\iff \text{mdc}(a, b) \mid c$.` },
      { tipo: 'Proposição', nome: 'Construção', md: String.raw`Se $ar + bs = d$ (Bézout) e $c = dk$, então $(rk, sk)$ é solução.` },
      { tipo: 'Teorema', nome: 'Solução geral', md: String.raw`$x = x_0 + \frac{b}{d}t,\ y = y_0 - \frac{a}{d}t$, $t \in \mathbb{Z}$, com $d = \text{mdc}(a, b)$.` },
      { tipo: 'Lema', nome: 'Gauss (usado na prova)', md: String.raw`$m \mid nk$ e $\text{mdc}(m, n) = 1 \Rightarrow m \mid k$.` },
      { tipo: 'Proposição', nome: 'Soluções naturais', md: String.raw`Com $a, b, c > 0$, há só finitas soluções com $x, y \ge 0$: são os $t$ inteiros num intervalo limitado.` },
      { tipo: 'Teorema', nome: 'Frobenius / Sylvester', md: String.raw`$\text{mdc}(a,b)=1$: $ab - a - b$ não é representável e todo $n > ab - a - b$ é.` },
      { tipo: 'Fórmula', nome: 'Quantidade de não representáveis', md: String.raw`Exatamente $\frac{(a-1)(b-1)}{2}$ inteiros positivos não são representáveis.` },
      { tipo: 'Proposição', nome: 'Método das congruências', md: String.raw`$ax + by = c \Rightarrow by \equiv c \pmod a$; resolva para $y$ e depois obtenha $x = (c - by)/a$.` },
    ],
    dicas: [
      String.raw`Sempre divida a equação pelo mdc antes de escrever a solução geral.`,
      String.raw`Confira a solução particular substituindo na equação **original**.`,
      String.raw`Para contar soluções com restrições, transforme $x \ge 0$, $y \ge 0$ (ou $\ge 1$) em desigualdades em $t$.`,
      String.raw`Em problemas de troco, reduzir módulo o maior coeficiente costuma achar a solução mais rápido.`,
      String.raw`"Todo $n \ge N$ é representável": mostre $N, N+1, \dots, N + a - 1$ e some moedas de $a$ (indução forte).`,
    ],
    erros: [
      String.raw`Usar o passo $(b, -a)$ sem dividir por $d$: perde soluções.`,
      String.raw`Confundir soluções positivas ($\ge 1$) com naturais ($\ge 0$).`,
      String.raw`Achar que $d \mid c$ garante solução **não negativa**: garante só solução inteira (ex.: $3x + 5y = 7$).`,
      String.raw`Aplicar Frobenius com $\text{mdc}(a, b) \neq 1$ (aí há infinitos não representáveis).`,
    ],
  },
};
