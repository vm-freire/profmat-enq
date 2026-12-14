// Módulo 7 — Congruências e aritmética modular
const FIG_RELOGIO = `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
  <circle cx="110" cy="110" r="82" fill="var(--card)" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="110" y="44">0</text><text x="144" y="53">1</text><text x="168" y="77">2</text>
    <text x="177" y="114">3</text><text x="168" y="150">4</text><text x="144" y="174">5</text>
    <text x="110" y="183">6</text><text x="76" y="174">7</text><text x="52" y="150">8</text>
    <text x="43" y="114">9</text><text x="52" y="77">10</text><text x="76" y="53">11</text>
  </g>
  <line x1="110" y1="110" x2="160" y2="80" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>
  <circle cx="110" cy="110" r="5" fill="var(--accent)"/>
  <circle cx="168" cy="73" r="13" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <g fill="currentColor" font-size="14">
    <text x="215" y="60">Relógio de 12 horas:</text>
    <text x="215" y="90" fill="var(--accent)">2 ≡ 14 ≡ 26 ≡ −10 (mod 12)</text>
    <text x="215" y="120">mesma posição do ponteiro</text>
    <text x="215" y="145">⇔ mesmo resto na divisão por 12</text>
    <text x="215" y="175" fill="var(--ink-2)">14 − 2 = 12, 26 − 2 = 24: múltiplos de 12</text>
  </g>
</svg>`;

export default {
  id: 'congruencias',
  titulo: 'Congruências e aritmética modular',
  nivel: 3,
  duracao: 55,
  resumo: 'A "aritmética do relógio": trocar números enormes por seus restos e fazer contas com eles como se fossem números comuns.',
  objetivos: [
    'Entender a definição de congruência módulo m e suas três formulações equivalentes',
    'Operar com congruências: somar, multiplicar e elevar a potências',
    'Saber quando é permitido cancelar (e quando não é)',
    'Trabalhar com classes residuais, o conjunto Z_m e inversos multiplicativos',
    'Calcular restos de potências enormes procurando ciclos',
    'Demonstrar critérios de divisibilidade usando congruências',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'A aritmética do relógio',
      md: String.raw`Se agora são 10 horas, que horas serão daqui a 5 horas? Ninguém responde "15 horas" num relógio de ponteiros: a resposta é **3 horas**. Sem perceber, você acabou de fazer uma conta em que $10 + 5 = 3$.

No relógio, o que importa não é o número em si, mas **o resto que ele deixa na divisão por 12**. As horas 3, 15, 27 e 39 caem todas no mesmo lugar, porque todas deixam resto 3 quando divididas por 12.

Essa ideia simples — *trocar um número pelo seu resto* — é uma das ferramentas mais poderosas da Aritmética. Com ela vamos descobrir, em poucas linhas, coisas como o resto de $2^{100}$ por 7 ou o último algarismo de $3^{2024}$, sem nunca calcular esses números gigantes. Quem organizou tudo isso foi Gauss, em 1801, e a notação que ele inventou é usada até hoje.`,
    },
    {
      tipo: 'figura',
      svg: FIG_RELOGIO,
      legenda: 'Números que ocupam a mesma posição no relógio de 12 horas são congruentes módulo 12.',
    },
    {
      tipo: 'definicao',
      titulo: 'Congruência módulo m',
      md: String.raw`Seja $m \ge 1$ um inteiro. Dizemos que $a$ é **congruente** a $b$ **módulo** $m$, e escrevemos
$$a \equiv b \pmod{m},$$
quando $m \mid (a - b)$, isto é, quando $a - b$ é múltiplo de $m$.

São três maneiras equivalentes de dizer a mesma coisa:
1. $m \mid a - b$;
2. existe $k \in \mathbb{Z}$ com $a = b + km$;
3. $a$ e $b$ deixam **o mesmo resto** na divisão euclidiana por $m$.

Exemplos: $17 \equiv 2 \pmod 5$ (pois $17 - 2 = 15$), $-3 \equiv 4 \pmod 7$ (pois $-3 - 4 = -7$), $100 \equiv 0 \pmod{25}$. E $a \equiv 0 \pmod m$ é só outro jeito de dizer $m \mid a$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Por que "mesmo resto" é o mesmo que "diferença múltipla de m"',
      md: String.raw`$a \equiv b \pmod m$ se, e somente se, $a$ e $b$ deixam o mesmo resto na divisão por $m$.`,
      prova: String.raw`Escreva as divisões euclidianas $a = mq_1 + r_1$ e $b = mq_2 + r_2$, com $0 \le r_1, r_2 < m$.

Subtraindo: $a - b = m(q_1 - q_2) + (r_1 - r_2)$.

($\Leftarrow$) Se $r_1 = r_2$, então $a - b = m(q_1 - q_2)$, que é múltiplo de $m$.

($\Rightarrow$) Se $m \mid a - b$, então $m$ divide $(a-b) - m(q_1 - q_2) = r_1 - r_2$. Mas $-m < r_1 - r_2 < m$, e o único múltiplo de $m$ nesse intervalo é o $0$. Logo $r_1 = r_2$. $\blacksquare$

O detalhe-chave é esse "único múltiplo de $m$ entre $-m$ e $m$ é zero": é ele que transforma divisibilidade em igualdade de restos.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual das congruências abaixo é **falsa**?`,
      opcoes: [String.raw`$38 \equiv 3 \pmod 7$`, String.raw`$-5 \equiv 7 \pmod 6$`, String.raw`$100 \equiv 1 \pmod 9$`, String.raw`$23 \equiv 5 \pmod 4$`],
      correta: 3,
      explicacao: String.raw`$23 - 5 = 18$, que não é múltiplo de 4 (de fato $23$ deixa resto 3 e $5$ deixa resto 1). As outras: $38-3=35=5\cdot 7$; $-5-7=-12$; $100-1=99=11\cdot 9$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Congruência é uma relação de equivalência',
      md: String.raw`Para todo $m \ge 1$ e quaisquer inteiros $a, b, c$:
- **Reflexiva:** $a \equiv a \pmod m$;
- **Simétrica:** se $a \equiv b$, então $b \equiv a \pmod m$;
- **Transitiva:** se $a \equiv b$ e $b \equiv c$, então $a \equiv c \pmod m$.`,
      prova: String.raw`Reflexiva: $a - a = 0 = 0\cdot m$.

Simétrica: se $a - b = km$, então $b - a = (-k)m$.

Transitiva: se $a - b = km$ e $b - c = lm$, somando as duas igualdades o $b$ some: $a - c = (k + l)m$. $\blacksquare$

Na prática isso permite escrever **cadeias** como $2^{10} = 1024 \equiv 1024 - 1023 = 1 \pmod{11}$ e encadear vários passos com segurança.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Operações com congruências',
      md: String.raw`Se $a \equiv b \pmod m$ e $c \equiv d \pmod m$, então:
1. $a + c \equiv b + d \pmod m$;
2. $a - c \equiv b - d \pmod m$;
3. $ac \equiv bd \pmod m$;
4. $a^n \equiv b^n \pmod m$ para todo $n \ge 1$.

Em palavras: **dentro de uma soma, produto ou potência, você pode trocar qualquer número por outro congruente a ele** — tipicamente pelo seu resto, ou por um número negativo pequeno.`,
      prova: String.raw`Escreva $a = b + km$ e $c = d + lm$.

(1) e (2): $(a \pm c) - (b \pm d) = (k \pm l)m$.

(3) O truque é somar e subtrair $bc$:
$$ac - bd = ac - bc + bc - bd = (a - b)c + b(c - d) = kmc + blm = m(kc + bl).$$

(4) Por indução em $n$. Para $n = 1$ é a hipótese. Se $a^n \equiv b^n$, aplicando (3) às congruências $a^n \equiv b^n$ e $a \equiv b$ obtemos $a^{n+1} \equiv b^{n+1}$. $\blacksquare$

(Outra prova de (4): $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \dots + b^{n-1})$, e $m \mid a - b$.)`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — o resto de 2¹⁰⁰ por 7',
      md: String.raw`Determine o resto da divisão de $2^{100}$ por $7$.`,
      solucao: String.raw`**Passo 1 — procure uma potência pequena que dê 1.** Calculando: $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 1 \pmod 7$.

**Passo 2 — divida o expoente pelo tamanho do ciclo.** $100 = 3 \cdot 33 + 1$.

**Passo 3 — use as propriedades das potências:**
$$2^{100} = (2^3)^{33} \cdot 2^1 \equiv 1^{33} \cdot 2 = 2 \pmod 7.$$

**Resposta:** o resto é $2$. Repare que nunca precisamos escrever $2^{100}$, um número com 31 algarismos.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Use números negativos!** Muitas vezes é mais fácil achar uma potência que dê $-1$ do que uma que dê $1$. Exemplo: o resto de $5^{99}$ por $6$. Como $5 \equiv -1 \pmod 6$, temos $5^{99} \equiv (-1)^{99} = -1 \equiv 5 \pmod 6$. Também: $10 \equiv -1 \pmod{11}$ e $2^5 = 32 \equiv -1 \pmod{11}$.`,
    },
    {
      tipo: 'widget',
      widget: 'RelogioModular',
      props: { m: 12 },
    },
    {
      tipo: 'atencao',
      md: String.raw`**Não se pode "dividir" uma congruência à vontade.** Veja: $6 \cdot 2 = 12 \equiv 42 = 6 \cdot 7 \pmod{10}$, mas $2 \not\equiv 7 \pmod{10}$. Cortar o 6 dos dois lados deu errado! O problema é que $6$ e $10$ têm fator comum. O próximo teorema diz exatamente quando o cancelamento é permitido.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Lei do cancelamento',
      md: String.raw`Se $ac \equiv bc \pmod m$ e $d = \mathrm{mdc}(c, m)$, então
$$a \equiv b \pmod{\tfrac{m}{d}}.$$
Em particular, **se $\mathrm{mdc}(c, m) = 1$, pode-se cancelar $c$**: $ac \equiv bc \pmod m \Rightarrow a \equiv b \pmod m$.`,
      prova: String.raw`Por hipótese, $m \mid c(a - b)$. Escreva $m = d m'$ e $c = d c'$, com $\mathrm{mdc}(m', c') = 1$ (ao dividir dois números pelo seu mdc, eles ficam primos entre si).

Então $dm' \mid dc'(a - b)$, ou seja, $m' \mid c'(a - b)$.

Como $m'$ e $c'$ são primos entre si, pelo **Lema de Euclides** (se $x \mid yz$ e $\mathrm{mdc}(x,y) = 1$, então $x \mid z$) concluímos $m' \mid a - b$, isto é, $a \equiv b \pmod{m/d}$. $\blacksquare$

No exemplo do alerta: $\mathrm{mdc}(6,10) = 2$, então de $6\cdot 2 \equiv 6 \cdot 7 \pmod{10}$ só podemos concluir $2 \equiv 7 \pmod 5$ — o que é verdade.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Sabendo que $15x \equiv 15y \pmod{35}$, o que podemos concluir com certeza?`,
      opcoes: [String.raw`$x \equiv y \pmod{35}$`, String.raw`$x \equiv y \pmod 7$`, String.raw`$x \equiv y \pmod 5$`, String.raw`Nada sobre $x$ e $y$`],
      correta: 1,
      explicacao: String.raw`$\mathrm{mdc}(15, 35) = 5$, então o cancelamento dá $x \equiv y \pmod{35/5}$, ou seja, módulo $7$. Contraexemplo para a primeira opção: $x = 7, y = 0$ satisfaz $105 \equiv 0 \pmod{35}$, mas $7 \not\equiv 0 \pmod{35}$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Classes residuais e o conjunto Z_m',
      md: String.raw`A **classe residual** de $a$ módulo $m$ é o conjunto de todos os inteiros congruentes a $a$:
$$\overline{a} = \{ x \in \mathbb{Z} : x \equiv a \pmod m \} = \{ \dots, a - 2m, a - m, a, a + m, a + 2m, \dots \}.$$
Como todo inteiro deixa um dos restos $0, 1, \dots, m - 1$, existem **exatamente $m$ classes**, e o conjunto delas é
$$\mathbb{Z}_m = \{ \overline{0}, \overline{1}, \dots, \overline{m-1} \}.$$
Em $\mathbb{Z}_m$ definimos $\overline{a} + \overline{b} = \overline{a + b}$ e $\overline{a} \cdot \overline{b} = \overline{ab}$; o teorema das operações garante que o resultado não depende do representante escolhido.

Um **sistema completo de resíduos** módulo $m$ é qualquer conjunto de $m$ inteiros, um de cada classe (por exemplo, $\{0,1,\dots,m-1\}$ ou, para $m = 5$, $\{-2,-1,0,1,2\}$).`,
    },
    {
      tipo: 'definicao',
      titulo: 'Inverso multiplicativo módulo m',
      md: String.raw`Um inteiro $a'$ é **inverso de $a$ módulo $m$** se $a a' \equiv 1 \pmod m$.

Exemplos: $3 \cdot 5 = 15 \equiv 1 \pmod 7$, logo $5$ é inverso de $3$ módulo $7$. Já o $2$ não tem inverso módulo $6$: os produtos $2 \cdot 0, 2\cdot 1, \dots, 2 \cdot 5$ deixam restos $0, 2, 4, 0, 2, 4$ — o $1$ nunca aparece.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Quem tem inverso módulo m',
      md: String.raw`$a$ possui inverso módulo $m$ se, e somente se, $\mathrm{mdc}(a, m) = 1$. Nesse caso o inverso é único módulo $m$. Consequência: **se $p$ é primo, todo elemento não nulo de $\mathbb{Z}_p$ tem inverso.**`,
      prova: String.raw`($\Rightarrow$) Se $aa' \equiv 1 \pmod m$, então $aa' - 1 = km$, ou seja, $aa' - km = 1$. Todo divisor comum de $a$ e $m$ divide o lado esquerdo, logo divide 1. Assim $\mathrm{mdc}(a, m) = 1$.

($\Leftarrow$) Se $\mathrm{mdc}(a, m) = 1$, pelo **Teorema de Bézout** existem inteiros $x, y$ com $ax + my = 1$. Lendo isso módulo $m$: $ax \equiv 1 \pmod m$. O inverso é $x$.

Unicidade: se $aa' \equiv 1$ e $aa'' \equiv 1$, então $aa' \equiv aa''$; como $\mathrm{mdc}(a,m)=1$, cancelamos $a$: $a' \equiv a''$. $\blacksquare$

**Como achar o inverso na prática:** para $m$ pequeno, teste; para $m$ grande, use o algoritmo de Euclides estendido.`,
    },
    {
      tipo: 'widget',
      widget: 'TabelaModular',
      props: { m: 12, op: 'mult' },
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — achando um inverso com Euclides',
      md: String.raw`Encontre o inverso de $17$ módulo $43$.`,
      solucao: String.raw`**Passo 1 — Euclides:** $43 = 2 \cdot 17 + 9$; $17 = 1 \cdot 9 + 8$; $9 = 1 \cdot 8 + 1$.

**Passo 2 — volte substituindo:**
$$1 = 9 - 8 = 9 - (17 - 9) = 2 \cdot 9 - 17 = 2(43 - 2\cdot 17) - 17 = 2 \cdot 43 - 5 \cdot 17.$$

**Passo 3 — leia módulo 43:** $-5 \cdot 17 \equiv 1 \pmod{43}$, logo o inverso é $-5 \equiv 38$.

**Conferência:** $17 \cdot 38 = 646 = 15 \cdot 43 + 1$. (confere)`,
    },
    {
      tipo: 'texto',
      titulo: 'Restos de potências: a caça aos ciclos',
      md: String.raw`Por que as potências $a^1, a^2, a^3, \dots$ módulo $m$ sempre acabam se repetindo? Porque só existem $m$ restos possíveis: mais cedo ou mais tarde um resto reaparece, e a partir daí, como cada termo é o anterior vezes $a$, **tudo se repete em ciclo**.

Exemplo, módulo 10 (ou seja, o último algarismo) das potências de 3:
$$3^1 \to 3,\quad 3^2 \to 9,\quad 3^3 \to 27 \to 7,\quad 3^4 \to 81 \to 1,\quad 3^5 \to 3, \dots$$
O ciclo é $3, 9, 7, 1$, de tamanho 4. Para saber o último algarismo de $3^{2024}$ basta olhar $2024$ módulo $4$: $2024 = 4 \cdot 506$, resto $0$, que corresponde à 4ª posição do ciclo. **Resposta: 1.**

A estratégia geral é sempre a mesma: (1) calcule potências até encontrar $a^k \equiv 1$ (ou $\equiv -1$); (2) escreva o expoente como $kq + r$; (3) conclua $a^{kq + r} \equiv a^r$. No próximo módulo, os teoremas de Fermat e Euler vão nos dizer de antemão um $k$ que funciona.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — divisibilidade com potências',
      md: String.raw`Mostre que $7 \mid 3^{2n+1} + 2^{n+2}$ para todo natural $n$.`,
      solucao: String.raw`**Ideia:** reescrever tudo em termos de uma mesma potência $x^n$.

**Passo 1:** $3^{2n+1} = 3 \cdot (3^2)^n = 3 \cdot 9^n$. Como $9 \equiv 2 \pmod 7$, temos $3^{2n+1} \equiv 3 \cdot 2^n \pmod 7$.

**Passo 2:** $2^{n+2} = 4 \cdot 2^n$.

**Passo 3 — some:** $3^{2n+1} + 2^{n+2} \equiv 3\cdot 2^n + 4 \cdot 2^n = 7 \cdot 2^n \equiv 0 \pmod 7$. $\blacksquare$

Compare com a prova por indução: aqui não há passo indutivo, só a troca $9 \to 2$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual é o último algarismo de $7^{2025}$?`,
      opcoes: ['1', '3', '7', '9'],
      correta: 2,
      explicacao: String.raw`Módulo 10, as potências de 7 ciclam: $7, 9, 3, 1$ (tamanho 4). Como $2025 = 4\cdot 506 + 1$, o último algarismo é o 1º do ciclo: $7$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Critérios de divisibilidade, agora com uma linha',
      md: String.raw`As congruências explicam de uma vez os critérios da escola. Escreva $N = a_k 10^k + \dots + a_1 10 + a_0$.

- **Por 9 (e por 3):** $10 \equiv 1 \pmod 9$, logo $10^j \equiv 1$ e $N \equiv a_k + \dots + a_1 + a_0 \pmod 9$. Um número e a soma de seus algarismos deixam **o mesmo resto** na divisão por 9 (e por 3).
- **Por 11:** $10 \equiv -1 \pmod{11}$, logo $10^j \equiv (-1)^j$ e $N \equiv a_0 - a_1 + a_2 - \dots \pmod{11}$ (soma alternada, começando pela unidade).
- **Por 2, 5, 10:** $10 \equiv 0$, logo $N \equiv a_0$.
- **Por 4 (ou 25):** $100 \equiv 0$, logo $N$ é congruente ao número formado pelos dois últimos algarismos.

Exemplo: $N = 918\,082$. Soma alternada a partir da unidade: $2 - 8 + 0 - 8 + 1 - 9 = -22 \equiv 0 \pmod{11}$. Logo $11 \mid 918\,082$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — quadrados módulo 4 e módulo 8 (nível ENQ)',
      md: String.raw`(a) Mostre que todo quadrado perfeito é congruente a $0$ ou $1$ módulo $4$. (b) Conclua que nenhum número da forma $4k + 3$ é soma de dois quadrados. (c) Mostre que todo ímpar ao quadrado é $\equiv 1 \pmod 8$.`,
      solucao: String.raw`**(a)** Todo inteiro é congruente a $0, 1, 2$ ou $3$ módulo 4. Elevando ao quadrado: $0^2 = 0$, $1^2 = 1$, $2^2 = 4 \equiv 0$, $3^2 = 9 \equiv 1$. Só aparecem $0$ e $1$.

**(b)** Se $n = x^2 + y^2$, então $n \equiv$ (0 ou 1) + (0 ou 1), ou seja, $n \equiv 0, 1$ ou $2 \pmod 4$. Nunca $3$. Portanto, por exemplo, $2023 = 4\cdot 505 + 3$ não é soma de dois quadrados.

**(c)** Um ímpar é $2t + 1$; $(2t+1)^2 = 4t^2 + 4t + 1 = 4t(t + 1) + 1$. Como $t(t+1)$ é produto de consecutivos, é par, e $4t(t+1)$ é múltiplo de 8. Logo $(2t+1)^2 \equiv 1 \pmod 8$.

**Moral:** para provar que algo *nunca* acontece, teste todos os restos de um módulo bem escolhido.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Escolha do módulo.** Quadrados: use 3, 4, 5 ou 8. Cubos: use 7 ou 9 (cubos módulo 9 só valem $0, 1, 8$). Quartas potências: use 5 ou 16. Fatoriais em somas: a partir de certo ponto todos os termos são $\equiv 0$ — por exemplo, $n! \equiv 0 \pmod{12}$ para $n \ge 4$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Definição: a ≡ b (mod m) quando m divide a − b, equivalente a deixar o mesmo resto na divisão por m', termos: ['congruente', 'm divide a - b', 'mesmo resto', 'a - b', 'modulo', 'multiplo de m'] },
    { ideia: 'Congruência é relação de equivalência (reflexiva, simétrica, transitiva)', termos: ['equivalencia', 'reflexiva', 'simetrica', 'transitiva'] },
    { ideia: 'Congruências podem ser somadas, multiplicadas e elevadas a potências', termos: ['somar', 'multiplicar', 'potencia', 'a^n', 'soma', 'produto'] },
    { ideia: 'Cancelamento só vale quando mdc(c, m) = 1; em geral o módulo vira m/mdc(c, m)', termos: ['cancelamento', 'cancelar', 'mdc(c', 'm/d', 'primos entre si'] },
    { ideia: 'a tem inverso módulo m se e só se mdc(a, m) = 1 (Bézout)', termos: ['inverso', 'invertivel', 'bezout', 'mdc(a,m) = 1', 'mdc = 1'] },
    { ideia: 'Classes residuais: Z_m tem exatamente m classes; sistema completo de resíduos', termos: ['classe', 'residual', 'z_m', 'sistema completo', 'residuos'] },
    { ideia: 'Restos de potências se repetem em ciclos: ache a^k ≡ 1 e reduza o expoente módulo k', termos: ['ciclo', 'periodo', 'potencia', 'reduzir o expoente', 'a^k ≡ 1', 'repete'] },
    { ideia: 'Critérios de divisibilidade vêm de 10 ≡ 1 (mod 9) e 10 ≡ −1 (mod 11)', termos: ['criterio', '10 ≡ 1', '10 ≡ -1', 'soma dos algarismos', 'alternada'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Congruência', md: String.raw`$a \equiv b \pmod m \iff m \mid a - b \iff a = b + km$ para algum $k \in \mathbb{Z}$ $\iff$ mesmo resto na divisão por $m$.` },
      { nome: 'Classe residual', md: String.raw`$\overline{a} = \{ a + km : k \in \mathbb{Z} \}$; há exatamente $m$ classes módulo $m$.` },
      { nome: 'Z_m', md: String.raw`$\mathbb{Z}_m = \{ \overline{0}, \dots, \overline{m-1} \}$ com $\overline{a} + \overline{b} = \overline{a+b}$, $\overline{a}\,\overline{b} = \overline{ab}$.` },
      { nome: 'Sistema completo de resíduos', md: String.raw`$m$ inteiros dois a dois incongruentes módulo $m$ (um de cada classe).` },
      { nome: 'Inverso módulo m', md: String.raw`$a'$ com $aa' \equiv 1 \pmod m$.` },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Equivalência', md: String.raw`$\equiv \pmod m$ é reflexiva, simétrica e transitiva.` },
      { tipo: 'Propriedade', nome: 'Operações', md: String.raw`$a \equiv b,\ c \equiv d \Rightarrow a \pm c \equiv b \pm d,\ ac \equiv bd,\ a^n \equiv b^n \pmod m$.` },
      { tipo: 'Teorema', nome: 'Cancelamento', md: String.raw`$ac \equiv bc \pmod m \Rightarrow a \equiv b \pmod{m/\mathrm{mdc}(c,m)}$. Se $\mathrm{mdc}(c,m)=1$, cancela direto.` },
      { tipo: 'Teorema', nome: 'Existência de inverso', md: String.raw`$a$ é invertível módulo $m \iff \mathrm{mdc}(a, m) = 1$; o inverso é único módulo $m$.` },
      { tipo: 'Corolário', nome: 'Módulo primo', md: String.raw`Se $p$ é primo, todo $a \not\equiv 0 \pmod p$ tem inverso; em $\mathbb{Z}_p$, $ab \equiv 0 \Rightarrow a \equiv 0$ ou $b \equiv 0$.` },
      { tipo: 'Propriedade', nome: 'Redução do expoente', md: String.raw`Se $a^k \equiv 1 \pmod m$ e $n = kq + r$, então $a^n \equiv a^r \pmod m$.` },
      { tipo: 'Propriedade', nome: 'Módulos que dividem', md: String.raw`Se $a \equiv b \pmod m$ e $d \mid m$, então $a \equiv b \pmod d$.` },
      { tipo: 'Critério', nome: 'Por 9 e por 11', md: String.raw`$N \equiv \sum a_j \pmod 9$ e $N \equiv \sum (-1)^j a_j \pmod{11}$, pois $10 \equiv 1 \pmod 9$ e $10 \equiv -1 \pmod{11}$.` },
      { tipo: 'Fórmula', nome: 'Quadrados e cubos', md: String.raw`$x^2 \equiv 0,1 \pmod 4$; $x$ ímpar $\Rightarrow x^2 \equiv 1 \pmod 8$; $x^2 \equiv 0, 1 \pmod 3$; $x^3 \equiv 0, \pm 1 \pmod 9$.` },
    ],
    dicas: [
      String.raw`Troque números por restos pequenos — inclusive negativos: $10 \equiv -1 \pmod{11}$, $2^5 \equiv -1 \pmod{11}$.`,
      String.raw`Para restos de potências: procure $a^k \equiv \pm 1$ e reduza o expoente.`,
      String.raw`Para provar que algo nunca ocorre, teste todos os restos de um módulo conveniente (4, 8, 9, 3, 7).`,
      String.raw`Para achar inverso: Euclides estendido e leia a identidade de Bézout módulo $m$.`,
    ],
    erros: [
      String.raw`Cancelar sem checar o mdc: $6\cdot 2 \equiv 6 \cdot 7 \pmod{10}$ mas $2 \not\equiv 7 \pmod{10}$.`,
      String.raw`Reduzir o **expoente** módulo $m$: não vale $2^{10} \equiv 2^{3} \pmod 7$ só porque $10 \equiv 3 \pmod 7$; o expoente se reduz módulo o tamanho do ciclo.`,
      String.raw`Em $\mathbb{Z}_m$ com $m$ composto, $ab \equiv 0$ não implica $a \equiv 0$ ou $b \equiv 0$ ($2\cdot 3 \equiv 0 \pmod 6$).`,
    ],
  },
  questoes: [
    {
      id: 'ar-con-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das afirmações equivale a $a \equiv b \pmod m$?`,
      opcoes: [String.raw`$m \mid a + b$`, String.raw`$a \mid b - m$`, String.raw`$a$ e $b$ deixam o mesmo resto na divisão por $m$`, String.raw`$a = bm$`, String.raw`$a$ e $b$ têm o mesmo quociente na divisão por $m$`],
      correta: 2,
      solucao: String.raw`Por definição $a \equiv b \pmod m \iff m \mid a - b$, o que equivale a $a$ e $b$ deixarem o mesmo resto na divisão por $m$.`,
    },
    {
      id: 'ar-con-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é o resto da divisão de $2^{50}$ por $7$?`,
      resposta: 4,
      solucao: String.raw`$2^3 = 8 \equiv 1 \pmod 7$. Como $50 = 3\cdot 16 + 2$, $2^{50} = (2^3)^{16}\cdot 2^2 \equiv 4 \pmod 7$.`,
    },
    {
      id: 'ar-con-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sabe-se que $12x \equiv 12y \pmod{18}$. Então, necessariamente:`,
      opcoes: [String.raw`$x \equiv y \pmod{18}$`, String.raw`$x \equiv y \pmod{6}$`, String.raw`$x \equiv y \pmod{3}$`, String.raw`$x \equiv y \pmod{9}$`, String.raw`$x = y$`],
      correta: 2,
      solucao: String.raw`$\mathrm{mdc}(12, 18) = 6$, logo $x \equiv y \pmod{18/6}$, isto é, módulo $3$. Não se garante módulo 6: $x = 3, y = 0$ dá $36 \equiv 0 \pmod{18}$, mas $3 \not\equiv 0 \pmod 6$.`,
    },
    {
      id: 'ar-con-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é o resto da divisão de $3^{100}$ por $8$?`,
      resposta: 1,
      solucao: String.raw`$3^2 = 9 \equiv 1 \pmod 8$, logo $3^{100} = (3^2)^{50} \equiv 1 \pmod 8$.`,
    },
    {
      id: 'ar-con-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é o algarismo das unidades de $7^{2025}$?`,
      resposta: 7,
      solucao: String.raw`Módulo 10: $7, 49 \to 9, 63 \to 3, 21 \to 1$ — ciclo de tamanho 4. $2025 \equiv 1 \pmod 4$, então $7^{2025} \equiv 7 \pmod{10}$.`,
    },
    {
      id: 'ar-con-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Determine o inverso de $7$ módulo $11$, isto é, o inteiro $x \in \{0, 1, \dots, 10\}$ com $7x \equiv 1 \pmod{11}$.`,
      resposta: 8,
      solucao: String.raw`$7 \cdot 8 = 56 = 5\cdot 11 + 1$. Logo $x = 8$. (Por Euclides: $11 = 7 + 4$, $7 = 4 + 3$, $4 = 3 + 1$; $1 = 4 - 3 = 2\cdot 4 - 7 = 2\cdot 11 - 3 \cdot 7$, e $-3 \equiv 8$.)`,
    },
    {
      id: 'ar-con-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O resto da divisão de $1! + 2! + 3! + \dots + 100!$ por $12$ é:`,
      opcoes: ['0', '3', '6', '9', '11'],
      correta: 3,
      solucao: String.raw`Para $n \ge 4$, $n!$ contém os fatores $3$ e $4$, logo $12 \mid n!$. Sobra $1! + 2! + 3! = 1 + 2 + 6 = 9$.`,
    },
    {
      id: 'ar-con-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o resto da divisão de $5^{100} + 7^{100}$ por $6$?`,
      resposta: 2,
      solucao: String.raw`$5 \equiv -1$ e $7 \equiv 1 \pmod 6$. Logo $5^{100} + 7^{100} \equiv (-1)^{100} + 1^{100} = 2 \pmod 6$.`,
    },
    {
      id: 'ar-con-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Quantos elementos de $\mathbb{Z}_{12}$ possuem inverso multiplicativo?`,
      opcoes: ['2', '4', '6', '11', '12'],
      correta: 1,
      solucao: String.raw`São invertíveis as classes $\overline{a}$ com $\mathrm{mdc}(a, 12) = 1$: $\overline{1}, \overline{5}, \overline{7}, \overline{11}$. Total: 4. (Curiosidade: cada um é seu próprio inverso, pois $1, 25, 49, 121 \equiv 1 \pmod{12}$.)`,
    },
    {
      id: 'ar-con-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual é o resto da divisão de $10^{100}$ por $7$?`,
      resposta: 4,
      solucao: String.raw`$10 \equiv 3 \pmod 7$. Potências de 3: $3, 2, 6, 4, 5, 1$ — então $3^6 \equiv 1$. Como $100 = 6\cdot 16 + 4$, $10^{100} \equiv 3^4 = 81 \equiv 4 \pmod 7$.`,
    },
    {
      id: 'ar-con-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Os possíveis restos de $n^3$ na divisão por $9$, para $n$ inteiro, são:`,
      opcoes: [String.raw`$0, 1, 8$`, String.raw`$0, 1, 3, 8$`, String.raw`$0, 1, 4, 7$`, String.raw`$1, 8$`, String.raw`todos de $0$ a $8$`],
      correta: 0,
      solucao: String.raw`Basta testar $n \equiv 0, \pm1, \pm2, \pm3, \pm 4$: $0^3 = 0$; $(\pm 1)^3 = \pm 1$; $(\pm 2)^3 = \pm 8 \equiv \mp 1$; $(\pm 3)^3 = \pm 27 \equiv 0$; $(\pm 4)^3 = \pm 64 \equiv \pm 1$. Restos: $0, 1, 8$.`,
    },
    {
      id: 'ar-con-q12', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Qual é o resto da divisão de $2^{2025}$ por $13$?`,
      resposta: 5,
      solucao: String.raw`Potências de 2 módulo 13: $2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7, 1$ — ciclo de tamanho 12. $2025 = 12 \cdot 168 + 9$, logo $2^{2025} \equiv 2^9 = 512 = 39\cdot 13 + 5 \equiv 5$. (Atalho: $2^6 = 64 \equiv -1$, então $2^{12}\equiv 1$.)`,
    },
    {
      id: 'ar-con-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Mostre que, se $a \equiv b \pmod m$, então $a^n \equiv b^n \pmod m$ para todo inteiro $n \ge 1$.`,
      valor: 1,
      solucao: String.raw`**Prova 1 (fatoração).** Temos a identidade $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \dots + ab^{n-2} + b^{n-1})$. Como $m \mid a - b$, $m$ divide o produto, ou seja, $m \mid a^n - b^n$.

**Prova 2 (indução).** Para $n = 1$ é a hipótese. Suponha $a^n \equiv b^n$. Então $a^{n+1} - b^{n+1} = a^n(a - b) + b(a^n - b^n)$, soma de dois múltiplos de $m$. Logo $a^{n+1} \equiv b^{n+1} \pmod m$. $\blacksquare$`,
      rubrica: ['0,25: traduz a hipótese como m | a − b (ou a = b + km)', '0,5: apresenta fatoração de a^n − b^n ou passo indutivo correto', '0,25: conclui m | a^n − b^n com justificativa'],
    },
    {
      id: 'ar-con-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Mostre que $7$ divide $3^{2n+1} + 2^{n+2}$ para todo natural $n \ge 0$.`,
      valor: 1,
      solucao: String.raw`$3^{2n+1} = 3\cdot 9^n$ e $9 \equiv 2 \pmod 7$, logo $3^{2n+1} \equiv 3 \cdot 2^n$. Também $2^{n+2} = 4\cdot 2^n$. Somando: $3\cdot 2^n + 4\cdot 2^n = 7\cdot 2^n \equiv 0 \pmod 7$. $\blacksquare$`,
      rubrica: ['0,25: reescreve 3^{2n+1} = 3·9^n', '0,5: usa 9 ≡ 2 (mod 7) e potência de congruência', '0,25: soma e conclui 7·2^n ≡ 0'],
    },
    {
      id: 'ar-con-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $m \ge 2$. Mostre que $a$ possui inverso módulo $m$ se, e somente se, $\mathrm{mdc}(a, m) = 1$.`,
      valor: 1.25,
      solucao: String.raw`($\Rightarrow$) Se $aa' \equiv 1 \pmod m$, existe $k$ com $aa' - 1 = km$, isto é, $aa' - km = 1$. Se $d = \mathrm{mdc}(a, m)$, então $d \mid a$ e $d \mid m$, logo $d \mid aa' - km = 1$, e $d = 1$.

($\Leftarrow$) Se $\mathrm{mdc}(a, m) = 1$, o Teorema de Bézout fornece $x, y \in \mathbb{Z}$ com $ax + my = 1$. Então $ax - 1 = -my$ é múltiplo de $m$, ou seja, $ax \equiv 1 \pmod m$, e $x$ é inverso de $a$. $\blacksquare$`,
      rubrica: ["0,25: escreve aa' − km = 1 a partir da congruência", '0,375: conclui que o mdc divide 1', '0,375: invoca Bézout corretamente na recíproca', '0,25: lê ax + my = 1 módulo m e conclui'],
    },
    {
      id: 'ar-con-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`(a) Mostre que o quadrado de qualquer inteiro é congruente a $0$ ou $1$ módulo $4$. (b) Conclua que nenhum inteiro da forma $4k + 3$ é soma de dois quadrados. (c) O número $1\,000\,003$ é soma de dois quadrados?`,
      valor: 1.25,
      itens: [
        { enunciado: '(a) Quadrados módulo 4.', valor: 0.5, solucao: String.raw`Todo inteiro é $\equiv 0,1,2,3 \pmod 4$; os quadrados são $0, 1, 4\equiv 0, 9 \equiv 1$. Só $0$ ou $1$.` },
        { enunciado: '(b) Números 4k + 3.', valor: 0.5, solucao: String.raw`Se $n = x^2 + y^2$, então $n \equiv 0+0, 0+1$ ou $1+1$, isto é, $n \equiv 0, 1, 2 \pmod 4$, nunca $3$.` },
        { enunciado: '(c) O caso 1 000 003.', valor: 0.25, solucao: String.raw`$1\,000\,003 = 1\,000\,000 + 3$ e $4 \mid 1\,000\,000$, logo $1\,000\,003 \equiv 3 \pmod 4$. Não é soma de dois quadrados.` },
      ],
      solucao: String.raw`Ver itens: análise de todos os restos módulo 4.`,
      rubrica: ['(a) 0,5: testa os 4 restos e conclui', '(b) 0,5: soma as possibilidades e exclui o resto 3', '(c) 0,25: calcula o resto 3 e conclui que não'],
    },
  ],
};
