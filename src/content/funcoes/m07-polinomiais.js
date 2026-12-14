// Módulo 7 — Funções polinomiais
const curva = (f, a, b, X, Y, n = 48) => {
  let s = '';
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; s += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1) + ' '; }
  return s.trim();
};
const X7 = (x) => 40 + (x + 3) * 45, Y7 = (y) => 120 - y * 12;
const figCubica = '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">'
  + '<line x1="20" y1="120" x2="385" y2="120" stroke="var(--muted)" stroke-width="1.5"/>'
  + '<line x1="175" y1="10" x2="175" y2="230" stroke="var(--muted)" stroke-width="1.5"/>'
  + '<path d="' + curva((x) => ((x + 2) * (x - 1) * (x - 3)) / 2, -2.5, 3.6, X7, Y7) + '" fill="none" stroke="var(--accent)" stroke-width="3"/>'
  + [-2, 1, 3].map((r) => '<circle cx="' + X7(r) + '" cy="120" r="5" fill="var(--accent-2)" stroke="var(--card)" stroke-width="2"/>'
    + '<text x="' + (X7(r) - 4) + '" y="140" font-size="13" fill="currentColor">' + r + '</text>').join('')
  + '<text x="70" y="200" font-size="13" fill="var(--ink-2)">sinal −</text>'
  + '<text x="100" y="60" font-size="13" fill="var(--ink-2)">sinal +</text>'
  + '<text x="235" y="165" font-size="13" fill="var(--ink-2)">sinal −</text>'
  + '<text x="330" y="60" font-size="13" fill="var(--ink-2)">sinal +</text>'
  + '<text x="200" y="28" font-size="13" fill="currentColor">p(x) = ½(x+2)(x−1)(x−3)</text>'
  + '</svg>';

export default {
  id: 'polinomiais',
  titulo: 'Funções polinomiais',
  nivel: 3,
  duracao: 55,
  resumo: 'Polinômios do zero ao ENQ: grau, divisão, Briot-Ruffini, Teorema do Resto, raízes, multiplicidade, raízes racionais, relações de Girard e gráficos.',
  objetivos: [
    'Reconhecer polinômios, calcular grau e decidir quando dois polinômios são iguais.',
    'Dividir polinômios (algoritmo da divisão e Briot-Ruffini) e usar o Teorema do Resto.',
    "Fatorar a partir de raízes conhecidas (Teorema de D'Alembert) e entender multiplicidade.",
    'Encontrar raízes racionais de polinômios com coeficientes inteiros.',
    'Usar as relações de Girard e esboçar gráficos a partir do sinal e do comportamento no infinito.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Para começar: o que é um polinômio?',
      md: String.raw`Você já conhece vários polinômios sem saber: $f(x) = 3x + 1$ (afim), $g(x) = x^2 - 5x + 6$ (quadrática). Um **polinômio** é só isso, crescido: uma soma de potências naturais de $x$, cada uma multiplicada por um número.

$$p(x) = a_n x^n + a_{n-1}x^{n-1} + \cdots + a_1 x + a_0.$$

Os números $a_0, a_1, \dots, a_n$ são os **coeficientes**; $a_0$ é o **termo independente**. Se $a_n \neq 0$, dizemos que $p$ tem **grau** $n$ e que $a_n$ é o **coeficiente líder**.

Exemplos rápidos:
- $p(x) = 2x^3 - x + 7$ tem grau $3$, líder $2$, termo independente $7$.
- $q(x) = 5$ tem grau $0$ (é uma constante não nula).
- $x^{1/2} + 1$ **não** é polinômio (expoente não natural), nem $\frac{1}{x}$.

Por que estudar isso? Porque polinômios são as funções mais "fáceis de calcular": só usam somas e produtos. Calculadoras, computadores e boa parte da matemática aproximam funções complicadas por polinômios.`,
    },
    {
      tipo: 'definicao', titulo: 'Grau e polinômio nulo',
      md: String.raw`O **polinômio nulo** é aquele com todos os coeficientes iguais a zero; a ele **não** se atribui grau. Para polinômios não nulos $p$ e $q$:

- $\operatorname{gr}(p \cdot q) = \operatorname{gr}(p) + \operatorname{gr}(q)$ (os líderes se multiplicam e $a_n b_m \neq 0$);
- $\operatorname{gr}(p + q) \le \max\{\operatorname{gr}(p), \operatorname{gr}(q)\}$ (pode cair, se os líderes se cancelarem).

Exemplo: $(x^2 + 1)^3 (x - 2)$ tem grau $3 \cdot 2 + 1 = 7$. Já $(x^3 + x) + (-x^3 + 2)$ tem grau $1$: os termos de grau 3 se cancelaram.`,
    },
    {
      tipo: 'teorema', titulo: 'Identidade de polinômios',
      md: String.raw`Dois polinômios $p$ e $q$ com coeficientes reais definem a **mesma função** em $\mathbb{R}$ se, e somente se, têm **os mesmos coeficientes**, termo a termo. Em particular, se $p(x) = 0$ para todo $x$ real, então todos os coeficientes de $p$ são nulos.`,
      prova: String.raw`Basta mostrar a segunda parte (aplicada a $p - q$). Suponha que $p$ não seja o polinômio nulo e tenha grau $n$. Vamos ver (mais adiante neste módulo) que um polinômio não nulo de grau $n$ tem **no máximo $n$ raízes**. Mas se $p(x) = 0$ para todo $x$, então $p$ tem infinitas raízes — contradição. Logo $p$ é o polinômio nulo, isto é, todos os coeficientes são zero.

**Por que importa:** é isso que justifica o famoso "método de comparar coeficientes". Se $ax^2 + (a+b)x + c = 3x^2 + 5x - 1$ para todo $x$, podemos concluir $a = 3$, $a + b = 5$, $c = -1$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — comparando coeficientes',
      md: String.raw`Determine $a$, $b$, $c$ tais que $(x - 1)(ax^2 + bx + c) = 2x^3 - x^2 - 4x + 3$ para todo $x$ real.`,
      solucao: String.raw`**Passo 1 — expandir o lado esquerdo.**
$$(x-1)(ax^2+bx+c) = ax^3 + (b - a)x^2 + (c - b)x - c.$$
**Passo 2 — comparar coeficiente a coeficiente** (identidade de polinômios):
- $x^3$: $a = 2$;
- $x^2$: $b - a = -1 \Rightarrow b = 1$;
- $x^1$: $c - b = -4 \Rightarrow c = -3$;
- $x^0$: $-c = 3 \Rightarrow c = -3$. ✓ (confere!)

**Resposta:** $a = 2$, $b = 1$, $c = -3$. Note que a última equação serviu de **conferência** — se não batesse, a igualdade seria impossível.`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`Qual é o grau de $p(x) = (x^2 + 1)^3 (x - 2)$?`,
      opcoes: ['$3$', '$4$', '$6$', '$7$', '$8$'], correta: 3,
      explicacao: String.raw`O grau de um produto é a soma dos graus: $(x^2+1)^3$ tem grau $6$ e $(x-2)$ tem grau $1$; total $7$.`,
    },
    {
      tipo: 'teorema', titulo: 'Algoritmo da divisão de polinômios',
      md: String.raw`Dados polinômios $p$ e $d$, com $d$ não nulo, existem **únicos** polinômios $q$ (quociente) e $r$ (resto) tais que
$$p(x) = d(x)\,q(x) + r(x), \qquad r = 0 \ \text{ou} \ \operatorname{gr}(r) < \operatorname{gr}(d).$$`,
      prova: String.raw`**Ideia da existência (é a "chave" que você faz no papel):** se $\operatorname{gr}(p) < \operatorname{gr}(d)$, tome $q = 0$, $r = p$. Senão, sejam $a x^n$ e $b x^m$ os termos líderes de $p$ e $d$ ($n \ge m$). O polinômio
$$p_1(x) = p(x) - \tfrac{a}{b}x^{n-m} d(x)$$
tem grau menor que $n$ (o termo líder foi cancelado de propósito). Repetimos o processo com $p_1$; como o grau cai a cada passo, em algum momento fica menor que $m$ e paramos. Somando os pedaços $\frac{a}{b}x^{n-m}$ obtemos $q$; o que sobrou é $r$.

**Unicidade:** se $dq + r = dq' + r'$, então $d(q - q') = r' - r$. Se $q \neq q'$, o lado esquerdo tem grau $\ge \operatorname{gr}(d)$, mas o direito tem grau $< \operatorname{gr}(d)$ (ou é nulo) — impossível. Logo $q = q'$ e, daí, $r = r'$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — divisão pelo método da chave',
      md: String.raw`Divida $p(x) = 2x^3 - 3x^2 + 4x - 5$ por $d(x) = x^2 + 1$.`,
      solucao: String.raw`**Passo 1:** $2x^3 \div x^2 = 2x$. Subtraia $2x(x^2+1) = 2x^3 + 2x$:
$$p - 2x\,d = -3x^2 + 2x - 5.$$
**Passo 2:** $-3x^2 \div x^2 = -3$. Subtraia $-3(x^2 + 1) = -3x^2 - 3$:
$$(-3x^2 + 2x - 5) - (-3x^2 - 3) = 2x - 2.$$
**Passo 3:** o grau de $2x - 2$ é $1 < 2$: paramos.

**Resposta:** $q(x) = 2x - 3$, $r(x) = 2x - 2$. Conferência: $(x^2+1)(2x-3) + 2x - 2 = 2x^3 - 3x^2 + 2x - 3 + 2x - 2 = 2x^3 - 3x^2 + 4x - 5$. ✓`,
    },
    {
      tipo: 'texto', titulo: 'Dividir por $x - a$: o dispositivo de Briot-Ruffini',
      md: String.raw`O caso mais frequente é dividir por um polinômio do 1º grau $x - a$. Aí o resto é um **número** (grau $< 1$) e existe um atalho elegante: o **dispositivo de Briot-Ruffini**.

Para dividir $p(x) = 2x^3 - 3x^2 + 4x - 5$ por $x - 2$:
1. Escreva os coeficientes $2, -3, 4, -5$ e, à esquerda, o número $a = 2$.
2. **Baixe** o primeiro coeficiente: $2$.
3. Multiplique por $a$ e some ao próximo: $2 \cdot 2 + (-3) = 1$.
4. Repita: $1 \cdot 2 + 4 = 6$; depois $6 \cdot 2 + (-5) = 7$.

Os números $2, 1, 6$ são os coeficientes do quociente $q(x) = 2x^2 + x + 6$ e o último, $7$, é o resto.

**Por que funciona?** Cada passo é exatamente o método da chave, só que guardando apenas os coeficientes. Teste no widget abaixo: escolha os coeficientes e o valor de $a$ e avance passo a passo. Observe que o último número sempre coincide com $p(a)$ — isso é o Teorema do Resto, logo a seguir.`,
    },
    { tipo: 'widget', widget: 'BriotRuffini' },
    {
      tipo: 'teorema', titulo: "Teorema do Resto e Teorema de D'Alembert",
      md: String.raw`**Teorema do Resto.** O resto da divisão de $p(x)$ por $x - a$ é $p(a)$.

**Teorema de D'Alembert (do fator).** $a$ é raiz de $p$ (isto é, $p(a) = 0$) se, e somente se, $p(x)$ é divisível por $x - a$, ou seja, $p(x) = (x - a)\,q(x)$ para algum polinômio $q$ com $\operatorname{gr}(q) = \operatorname{gr}(p) - 1$.`,
      prova: String.raw`Pelo algoritmo da divisão, $p(x) = (x - a)q(x) + r$, em que $r$ é constante (o resto tem grau menor que $1$, ou é nulo). Essa igualdade vale **para todo** $x$; em particular, para $x = a$:
$$p(a) = (a - a)q(a) + r = 0 + r = r.$$
Isso prova o Teorema do Resto.

Para D'Alembert: $p$ é divisível por $x - a$ $\iff$ o resto é $0$ $\iff$ $p(a) = 0$ (pelo que acabamos de provar). O grau de $q$ sai da soma de graus: $\operatorname{gr}(p) = 1 + \operatorname{gr}(q)$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — resto sem dividir',
      md: String.raw`(a) Qual o resto da divisão de $p(x) = x^{100} - 3x + 1$ por $x + 1$?
(b) Um polinômio $p$ deixa resto $3$ na divisão por $x - 1$ e resto $5$ na divisão por $x - 2$. Qual o resto da divisão de $p$ por $(x-1)(x-2)$?`,
      solucao: String.raw`**(a)** $x + 1 = x - (-1)$, então o resto é $p(-1) = (-1)^{100} - 3(-1) + 1 = 1 + 3 + 1 = 5$.

**(b)** O divisor tem grau 2, então o resto tem grau $\le 1$: $r(x) = mx + n$. Escreva $p(x) = (x-1)(x-2)q(x) + mx + n$.
- Em $x = 1$: $p(1) = m + n$. Pelo Teorema do Resto, $p(1) = 3$.
- Em $x = 2$: $p(2) = 2m + n = 5$.

Subtraindo: $m = 2$, e então $n = 1$. **Resto:** $r(x) = 2x + 1$.

**Moral:** o truque é sempre "escrever a divisão e substituir as raízes do divisor".`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`Para qual valor de $k$ o polinômio $x^3 - kx + 6$ é divisível por $x - 2$?`,
      opcoes: ['$k = 3$', '$k = 5$', '$k = 7$', '$k = -7$', '$k = 9$'], correta: 2,
      explicacao: String.raw`Divisível por $x - 2$ $\iff$ $p(2) = 0$: $8 - 2k + 6 = 0 \Rightarrow k = 7$.`,
    },
    {
      tipo: 'teorema', titulo: 'Um polinômio de grau $n$ tem no máximo $n$ raízes',
      md: String.raw`Se $p$ é um polinômio não nulo de grau $n$, então $p$ tem **no máximo $n$ raízes** reais distintas. Além disso, se $r_1, \dots, r_k$ são raízes distintas de $p$, então
$$p(x) = (x - r_1)(x - r_2)\cdots(x - r_k)\, q(x).$$`,
      prova: String.raw`Por indução em $n$. Se $n = 0$, $p$ é constante não nula e não tem raízes. Suponha o resultado para grau $n - 1$ e seja $p$ de grau $n$. Se $p$ não tem raízes, ok. Se $r_1$ é raiz, por D'Alembert $p(x) = (x - r_1)q(x)$ com $\operatorname{gr}(q) = n - 1$.

Agora, se $s \neq r_1$ é outra raiz de $p$: $0 = p(s) = (s - r_1)q(s)$, e como $s - r_1 \neq 0$, temos $q(s) = 0$. Ou seja, **toda outra raiz de $p$ é raiz de $q$**. Por hipótese de indução, $q$ tem no máximo $n - 1$ raízes; logo $p$ tem no máximo $1 + (n - 1) = n$. A fatoração sai aplicando o mesmo argumento repetidamente.`,
    },
    {
      tipo: 'definicao', titulo: 'Multiplicidade de uma raiz',
      md: String.raw`Dizemos que $a$ é raiz de **multiplicidade $m$** de $p$ se
$$p(x) = (x - a)^m q(x) \quad \text{com} \quad q(a) \neq 0.$$
Se $m = 1$, a raiz é **simples**; se $m = 2$, **dupla**; e assim por diante.

**O que se vê no gráfico:** numa raiz de multiplicidade **ímpar** o gráfico **atravessa** o eixo $x$ (o sinal troca); numa de multiplicidade **par**, ele **toca e volta** (o sinal não troca), porque $(x - a)^m \ge 0$ dos dois lados.

Exemplo: $x^4 - x^3 - 3x^2 + 5x - 2 = (x - 1)^3 (x + 2)$. A raiz $1$ tem multiplicidade $3$ e $-2$ é simples.`,
    },
    {
      tipo: 'texto', titulo: 'Montando polinômios a partir das raízes',
      md: String.raw`No widget abaixo você escolhe as raízes e o coeficiente líder, e vê o polinômio $p(x) = a(x - r_1)(x - r_2)\cdots$ expandido, seu gráfico e as somas de Girard. Experimente:
- coloque duas raízes iguais e veja o gráfico "tocar" o eixo;
- troque o sinal de $a$ e veja o comportamento nas pontas inverter;
- compare a soma das raízes com $-a_{n-1}/a_n$.`,
    },
    { tipo: 'widget', widget: 'PolinomioRaizes' },
    {
      tipo: 'teorema', titulo: 'Teste das raízes racionais',
      md: String.raw`Seja $p(x) = a_n x^n + \cdots + a_1 x + a_0$ com coeficientes **inteiros**, $a_n \neq 0$, $a_0 \neq 0$. Se a fração irredutível $\frac{u}{v}$ (com $v > 0$) é raiz de $p$, então
$$u \mid a_0 \qquad \text{e} \qquad v \mid a_n.$$`,
      prova: String.raw`Substituindo $x = u/v$ e multiplicando tudo por $v^n$:
$$a_n u^n + a_{n-1}u^{n-1}v + \cdots + a_1 u v^{n-1} + a_0 v^n = 0.$$
**$u$ divide $a_0$:** isole o último termo: $a_0 v^n = -u\,(a_n u^{n-1} + \cdots + a_1 v^{n-1})$. Logo $u \mid a_0 v^n$. Como $\operatorname{mdc}(u, v) = 1$, também $\operatorname{mdc}(u, v^n) = 1$, e portanto $u \mid a_0$.

**$v$ divide $a_n$:** isole o primeiro: $a_n u^n = -v\,(a_{n-1}u^{n-1} + \cdots + a_0 v^{n-1})$. Logo $v \mid a_n u^n$ e, como $\operatorname{mdc}(v, u^n) = 1$, $v \mid a_n$.

**Atenção:** o teorema dá uma lista finita de **candidatos**; ele não garante que algum deles seja raiz.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — achando todas as raízes',
      md: String.raw`Resolva $2x^3 + 3x^2 - 8x + 3 = 0$.`,
      solucao: String.raw`**Passo 1 — candidatos racionais:** $u \mid 3$ e $v \mid 2$: $\pm 1, \pm 3, \pm \tfrac12, \pm \tfrac32$.

**Passo 2 — testar:** $p(1) = 2 + 3 - 8 + 3 = 0$. Achamos a raiz $1$!

**Passo 3 — baixar o grau (Briot-Ruffini com $a = 1$):** coeficientes $2, 3, -8, 3$ → $2,\ 5,\ -3,\ 0$. Logo
$$p(x) = (x - 1)(2x^2 + 5x - 3).$$
**Passo 4 — resolver a quadrática:** $\Delta = 25 + 24 = 49$, $x = \frac{-5 \pm 7}{4}$, ou seja, $x = \tfrac12$ ou $x = -3$.

**Resposta:** $S = \{-3, \tfrac12, 1\}$. (Repare que $\tfrac12$ e $-3$ estavam na lista de candidatos, como o teorema prevê.)`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`Qual das frações abaixo **não pode** ser raiz de $3x^4 - 5x^2 + 2x - 4$, pelo teste das raízes racionais?`,
      opcoes: [String.raw`$\tfrac{4}{3}$`, String.raw`$-\tfrac{2}{3}$`, String.raw`$\tfrac{1}{3}$`, String.raw`$\tfrac{3}{2}$`, String.raw`$-4$`], correta: 3,
      explicacao: String.raw`O numerador deve dividir $-4$ e o denominador deve dividir $3$. Em $\tfrac32$, o denominador $2$ não divide $3$ (e o numerador $3$ não divide $4$). As demais são candidatas (podem ou não ser raízes).`,
    },
    {
      tipo: 'teorema', titulo: 'Relações de Girard',
      md: String.raw`Se $p(x) = a_n x^n + a_{n-1}x^{n-1} + \cdots + a_0$ tem raízes $r_1, \dots, r_n$ (contadas com multiplicidade, eventualmente complexas), então
$$p(x) = a_n (x - r_1)\cdots(x - r_n)$$
e, comparando coeficientes:
$$\sigma_1 = \sum r_i = -\frac{a_{n-1}}{a_n}, \quad \sigma_2 = \sum_{i<j} r_i r_j = \frac{a_{n-2}}{a_n}, \quad \dots, \quad \sigma_n = r_1 \cdots r_n = (-1)^n \frac{a_0}{a_n}.$$
Para o grau 3, $ax^3 + bx^2 + cx + d$: $\ r_1 + r_2 + r_3 = -\frac{b}{a}$, $\ r_1r_2 + r_1r_3 + r_2r_3 = \frac{c}{a}$, $\ r_1r_2r_3 = -\frac{d}{a}$.`,
      prova: String.raw`Faça o caso $n = 3$ (os outros são iguais). Expanda:
$$a(x - r_1)(x - r_2)(x - r_3) = a\big[x^3 - (r_1 + r_2 + r_3)x^2 + (r_1r_2 + r_1r_3 + r_2r_3)x - r_1r_2r_3\big].$$
Pela identidade de polinômios, os coeficientes devem coincidir com $a, b, c, d$:
$-a\sigma_1 = b$, $a\sigma_2 = c$, $-a\sigma_3 = d$. Isolando, saem as fórmulas. Os sinais alternam porque cada fator traz um "$-r_i$".`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — raízes em progressão aritmética',
      md: String.raw`As raízes de $x^3 - 9x^2 + 23x - 15 = 0$ estão em PA. Encontre-as.`,
      solucao: String.raw`**Passo 1 — a "variável esperta":** escreva as raízes como $m - d$, $m$, $m + d$.

**Passo 2 — Girard (soma):** $(m - d) + m + (m + d) = 3m = 9$, então $m = 3$.

**Passo 3 — conferir que 3 é raiz:** $27 - 81 + 69 - 15 = 0$. ✓

**Passo 4 — Girard (produto):** $(3 - d)\cdot 3 \cdot (3 + d) = 15 \Rightarrow 9 - d^2 = 5 \Rightarrow d = \pm 2$.

**Resposta:** as raízes são $1, 3, 5$. Conferência com $\sigma_2$: $1\cdot3 + 1\cdot5 + 3\cdot5 = 23$. ✓`,
    },
    {
      tipo: 'dica',
      md: String.raw`Expressões **simétricas** nas raízes quase sempre saem de Girard, sem achar as raízes:
- $r_1^2 + r_2^2 + r_3^2 = \sigma_1^2 - 2\sigma_2$;
- $\frac{1}{r_1} + \frac{1}{r_2} + \frac{1}{r_3} = \frac{\sigma_2}{\sigma_3}$;
- $(r_1 + 1)(r_2 + 1)(r_3 + 1) = -p(-1)/a$ para $p$ de grau 3 com líder $a$ (pois $p(x) = a\prod(x - r_i)$).`,
    },
    {
      tipo: 'texto', titulo: 'Gráficos: sinal e comportamento no infinito',
      md: String.raw`Para esboçar $p(x) = a_n x^n + \cdots$ não precisamos de cálculo; bastam duas ideias:

1. **Nas pontas manda o líder.** Para $|x|$ grande, $p(x) = a_n x^n\left(1 + \frac{a_{n-1}}{a_n x} + \cdots\right)$, e o parêntese vai para $1$. Então $p$ se comporta como $a_n x^n$: se $n$ é par, as duas pontas vão para o mesmo lado (para cima se $a_n > 0$); se $n$ é ímpar, vão para lados opostos.
2. **O sinal só troca nas raízes de multiplicidade ímpar.** Entre duas raízes consecutivas o sinal é constante (pelo Teorema do Valor Intermediário: uma função contínua que troca de sinal precisa se anular).

Com isso, fazemos o **estudo do sinal** e esboçamos a curva, como na figura abaixo.`,
    },
    {
      tipo: 'figura', svg: figCubica,
      legenda: 'Esboço de p(x) = ½(x+2)(x−1)(x−3): grau ímpar com líder positivo (desce à esquerda, sobe à direita); o sinal troca em cada raiz simples.',
    },
    {
      tipo: 'teorema', titulo: 'Todo polinômio real de grau ímpar tem raiz real',
      md: String.raw`Se $p$ tem coeficientes reais e grau ímpar, então existe $c \in \mathbb{R}$ com $p(c) = 0$.`,
      prova: String.raw`Suponha $a_n > 0$ (senão troque $p$ por $-p$). Como $n$ é ímpar, pelo comportamento no infinito, $p(x) \to +\infty$ quando $x \to +\infty$ e $p(x) \to -\infty$ quando $x \to -\infty$. Então existem $\alpha < \beta$ com $p(\alpha) < 0 < p(\beta)$. Como $p$ é contínua, o **Teorema do Valor Intermediário** garante um $c \in (\alpha, \beta)$ com $p(c) = 0$.

**Comentário:** para grau par isso é falso: $x^2 + 1$ não tem raiz real.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — inequação polinomial',
      md: String.raw`Resolva $(x + 2)(x - 1)^2 (x - 3) \le 0$.`,
      solucao: String.raw`**Passo 1 — raízes e multiplicidades:** $-2$ (simples), $1$ (dupla), $3$ (simples).

**Passo 2 — sinal à direita de tudo:** para $x > 3$ todos os fatores são positivos: sinal $+$.

**Passo 3 — andar para a esquerda:** ao passar por $3$ (simples) o sinal troca: $-$ em $(1, 3)$. Ao passar por $1$ (dupla), **não troca**: $-$ em $(-2, 1)$. Ao passar por $-2$ (simples), troca: $+$ em $(-\infty, -2)$.

**Passo 4 — juntar** os trechos negativos e os zeros: $S = [-2, 3]$. (O ponto $x = 1$ já está dentro.)`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Pegadinhas clássicas do ENQ em polinômios:
- Esquecer que o resto da divisão por um polinômio de grau 2 é do tipo $mx + n$ (e não um número).
- Usar Girard com o sinal errado: a soma é $-\frac{a_{n-1}}{a_n}$, com **menos**.
- Achar que o teste das raízes racionais "garante" uma raiz racional. Ele só restringe os candidatos.
- Em inequações, esquecer que raiz de multiplicidade par **não** troca o sinal.`,
    },
  ],
  pontosChave: [
    { ideia: 'Grau do produto é a soma dos graus; polinômios iguais têm coeficientes iguais', termos: ['grau', 'soma dos graus', 'coeficientes iguais', 'identidade'] },
    { ideia: 'Algoritmo da divisão: p = d·q + r com gr(r) < gr(d)', termos: ['divisao', 'quociente', 'resto', 'p = dq + r'] },
    { ideia: 'Teorema do Resto: o resto de p por x − a é p(a)', termos: ['teorema do resto', 'p(a)', 'resto'] },
    { ideia: "D'Alembert: a é raiz se e só se x − a divide p", termos: ['dalembert', "d'alembert", 'fator', 'divisivel por x - a', 'raiz'] },
    { ideia: 'Grau n implica no máximo n raízes; multiplicidade e efeito no gráfico', termos: ['no maximo n raizes', 'multiplicidade', 'atravessa', 'toca'] },
    { ideia: 'Raízes racionais u/v: u divide a0 e v divide an', termos: ['raizes racionais', 'divide a0', 'divide an', 'candidatos'] },
    { ideia: 'Relações de Girard entre coeficientes e raízes', termos: ['girard', 'soma das raizes', 'produto das raizes', '-b/a'] },
    { ideia: 'Comportamento no infinito dado pelo termo líder; grau ímpar tem raiz real', termos: ['termo lider', 'infinito', 'grau impar', 'valor intermediario'] },
  ],
  questoes: [
    {
      id: 'fn-po-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das expressões abaixo define um polinômio em $x$?`,
      opcoes: [String.raw`$x^2 + \sqrt{x}$`, String.raw`$\frac{1}{x} + 3$`, String.raw`$\sqrt{2}\,x^3 - \pi x + 1$`, String.raw`$2^x + x$`, String.raw`$|x| + x^2$`],
      correta: 2,
      solucao: String.raw`Polinômio só tem potências **naturais** de $x$; os coeficientes podem ser quaisquer reais, como $\sqrt 2$ e $\pi$. As outras têm $x^{1/2}$, $x^{-1}$, $2^x$ ou $|x|$.`,
    },
    {
      id: 'fn-po-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é o resto da divisão de $p(x) = x^3 - 2x^2 + 5x - 1$ por $x - 2$?`,
      resposta: 9,
      solucao: String.raw`Pelo Teorema do Resto, o resto é $p(2) = 8 - 8 + 10 - 1 = 9$.`,
    },
    {
      id: 'fn-po-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Determine $k$ para que $x^3 - kx + 6$ seja divisível por $x - 2$.`,
      resposta: 7,
      solucao: String.raw`Divisibilidade por $x - 2$ equivale a $p(2) = 0$: $8 - 2k + 6 = 0$, logo $k = 7$.`,
    },
    {
      id: 'fn-po-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual é a soma das raízes (com multiplicidade) de $2x^3 - 6x^2 + 5x - 7$?`,
      resposta: 3,
      solucao: String.raw`Por Girard, $\sigma_1 = -\frac{a_2}{a_3} = -\frac{-6}{2} = 3$.`,
    },
    {
      id: 'fn-po-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O polinômio $p(x) = x^3 + ax + b$ é divisível por $(x - 1)(x + 2)$. O valor de $a \cdot b$ é:`,
      opcoes: ['$-6$', '$6$', '$-1$', '$2$', '$-3$'], correta: 0,
      solucao: String.raw`$p(1) = 1 + a + b = 0$ e $p(-2) = -8 - 2a + b = 0$. Subtraindo a segunda da primeira: $9 + 3a = 0$, $a = -3$; então $b = 2$. Logo $ab = -6$.`,
    },
    {
      id: 'fn-po-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Sejam $r_1, r_2, r_3$ as raízes de $x^3 - 6x^2 + 11x - 6$. Calcule $r_1^2 + r_2^2 + r_3^2$.`,
      resposta: 14,
      solucao: String.raw`$\sigma_1 = 6$, $\sigma_2 = 11$. Então $\sum r_i^2 = \sigma_1^2 - 2\sigma_2 = 36 - 22 = 14$. (De fato, as raízes são $1, 2, 3$ e $1 + 4 + 9 = 14$.)`,
    },
    {
      id: 'fn-po-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um polinômio $p$ deixa resto $3$ na divisão por $x - 1$ e resto $5$ na divisão por $x - 2$. O resto da divisão de $p$ por $(x - 1)(x - 2)$ é:`,
      opcoes: [String.raw`$8$`, String.raw`$2x + 1$`, String.raw`$x + 2$`, String.raw`$3x + 5$`, String.raw`$2x - 1$`], correta: 1,
      solucao: String.raw`O resto é $mx + n$. Com $p(x) = (x-1)(x-2)q(x) + mx + n$: $p(1) = m + n = 3$ e $p(2) = 2m + n = 5$. Daí $m = 2$, $n = 1$.`,
    },
    {
      id: 'fn-po-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual a multiplicidade da raiz $x = 1$ do polinômio $x^4 - x^3 - 3x^2 + 5x - 2$?`,
      resposta: 3,
      solucao: String.raw`Briot-Ruffini com $1$: $1,-1,-3,5,-2 \to 1,0,-3,2,0$; de novo: $1,1,-2,0$; de novo: $1,2,0$; de novo: $1,3$ (resto $3 \ne 0$). Três divisões exatas: $p(x) = (x - 1)^3(x + 2)$. Multiplicidade $3$.`,
    },
    {
      id: 'fn-po-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Se $r, s, t$ são as raízes de $x^3 - 2x^2 + 3x - 4$, então $\frac{1}{r} + \frac{1}{s} + \frac{1}{t}$ vale:`,
      opcoes: [String.raw`$\frac{3}{4}$`, String.raw`$-\frac{3}{4}$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{4}{3}$`, String.raw`$2$`], correta: 0,
      solucao: String.raw`$\frac1r + \frac1s + \frac1t = \frac{rs + rt + st}{rst} = \frac{\sigma_2}{\sigma_3}$. Por Girard, $\sigma_2 = 3$ e $\sigma_3 = -\frac{-4}{1} = 4$. Resultado $\frac34$.`,
    },
    {
      id: 'fn-po-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O conjunto solução de $(x + 2)(x - 1)^2(x - 3) < 0$ é:`,
      opcoes: [String.raw`$(-2, 3)$`, String.raw`$(-2, 1) \cup (1, 3)$`, String.raw`$(-\infty, -2) \cup (3, +\infty)$`, String.raw`$(1, 3)$`, String.raw`$[-2, 3]$`], correta: 1,
      solucao: String.raw`Sinal: $+$ em $(-\infty,-2)$, $-$ em $(-2,1)$, $-$ em $(1,3)$ (raiz dupla não troca o sinal), $+$ em $(3,\infty)$. Como a desigualdade é estrita, $x = 1$ (onde vale $0$) fica de fora.`,
    },
    {
      id: 'fn-po-q11', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual o resto da divisão de $x^{100}$ por $x + 1$?`,
      resposta: 1,
      solucao: String.raw`Resto $= p(-1) = (-1)^{100} = 1$.`,
    },
    {
      id: 'fn-po-q12', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sobre um polinômio $p$ de coeficientes reais e grau $5$, é correto afirmar que:`,
      opcoes: [
        'tem exatamente 5 raízes reais distintas',
        'tem pelo menos uma raiz real',
        'pode não ter nenhuma raiz real',
        'tem um número par de raízes reais',
        'tem todas as raízes racionais se os coeficientes forem inteiros',
      ],
      correta: 1,
      solucao: String.raw`Grau ímpar: $p(x)$ tende a $\pm\infty$ com sinais opostos nas duas pontas e, pelo Teorema do Valor Intermediário, se anula em algum ponto. Exemplo de que não precisa ter 5 raízes reais: $x^5 + x$ tem só a raiz $0$.`,
    },
    {
      id: 'fn-po-q13', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`As raízes de $x^3 - 9x^2 + 23x - 15 = 0$ estão em progressão aritmética. Qual é a maior delas?`,
      resposta: 5,
      solucao: String.raw`Raízes $m - d, m, m + d$: soma $3m = 9 \Rightarrow m = 3$. Produto $3(9 - d^2) = 15 \Rightarrow d^2 = 4$. Raízes $1, 3, 5$; a maior é $5$.`,
    },
    {
      id: 'fn-po-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Sejam $a, b, c$ as raízes de $x^3 - 3x^2 + 4x - 5$. O valor de $(a + 1)(b + 1)(c + 1)$ é:`,
      opcoes: ['$13$', '$-13$', '$3$', '$5$', '$-3$'], correta: 0,
      solucao: String.raw`Como $p(x) = (x - a)(x - b)(x - c)$, temos $p(-1) = (-1-a)(-1-b)(-1-c) = -(a+1)(b+1)(c+1)$. E $p(-1) = -1 - 3 - 4 - 5 = -13$. Logo o produto pedido é $13$.`,
    },
    {
      id: 'fn-po-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Enuncie e demonstre o Teorema do Resto: o resto da divisão de um polinômio $p(x)$ por $x - a$ é $p(a)$. Em seguida, use-o para provar que $x - a$ divide $p(x)$ se, e somente se, $p(a) = 0$.`,
      solucao: String.raw`Pelo algoritmo da divisão, existem $q$ e $r$ com $p(x) = (x - a)q(x) + r(x)$, em que $r = 0$ ou $\operatorname{gr}(r) < 1$; em ambos os casos $r$ é uma constante $r_0$. A igualdade vale para todo $x$, em particular $x = a$: $p(a) = 0 \cdot q(a) + r_0 = r_0$.

Consequência: $x - a \mid p(x)$ $\iff$ o resto é zero $\iff$ $p(a) = 0$.`,
      rubrica: [
        '0,25: escreve corretamente o algoritmo da divisão com resto de grau menor que 1 (constante).',
        '0,5: substitui x = a e conclui que o resto é p(a), justificando que a igualdade vale para todo x.',
        '0,5: prova as duas implicações do critério de divisibilidade.',
      ],
    },
    {
      id: 'fn-po-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $p(x) = a_n x^n + \cdots + a_1 x + a_0$ um polinômio com coeficientes inteiros, $a_n a_0 \neq 0$. Prove que se a fração irredutível $\frac{u}{v}$ ($v > 0$) é raiz de $p$, então $u \mid a_0$ e $v \mid a_n$.`,
      solucao: String.raw`Substituindo e multiplicando por $v^n$: $a_n u^n + a_{n-1}u^{n-1}v + \cdots + a_1 u v^{n-1} + a_0 v^n = 0$.

(i) $a_0 v^n = -u(a_n u^{n-1} + \cdots + a_1 v^{n-1})$, logo $u \mid a_0 v^n$. Como $\operatorname{mdc}(u, v) = 1$, temos $\operatorname{mdc}(u, v^n) = 1$ e, pelo Lema de Euclides (Gauss), $u \mid a_0$.

(ii) $a_n u^n = -v(a_{n-1}u^{n-1} + \cdots + a_0 v^{n-1})$, logo $v \mid a_n u^n$ e, como $\operatorname{mdc}(v, u^n) = 1$, $v \mid a_n$.`,
      rubrica: [
        '0,25: substitui u/v e multiplica por v^n obtendo a igualdade inteira.',
        '0,5: isola a_0 v^n e conclui u | a_0 usando mdc(u, v^n) = 1.',
        '0,5: isola a_n u^n e conclui v | a_n de modo análogo.',
      ],
    },
    {
      id: 'fn-po-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Considere $p(x) = x^3 + x + 1$.
(a) Mostre que $p$ não tem raízes racionais.
(b) Mostre que $p$ tem exatamente uma raiz real e que ela está no intervalo $(-1, 0)$.`,
      itens: [
        { enunciado: '(a) Mostre que p não tem raízes racionais.', valor: 0.5, solucao: String.raw`Pelo teste das raízes racionais, os candidatos são $\pm 1$. Como $p(1) = 3$ e $p(-1) = -1$, nenhum é raiz. Logo não há raízes racionais.` },
        { enunciado: '(b) Mostre que p tem exatamente uma raiz real, situada em (−1, 0).', valor: 0.75, solucao: String.raw`$p(-1) = -1 < 0 < 1 = p(0)$; como $p$ é contínua, pelo TVI existe raiz em $(-1, 0)$. Unicidade: $x \mapsto x^3$ e $x \mapsto x$ são estritamente crescentes, então $p$ é estritamente crescente, logo injetora, e não pode se anular em dois pontos.` },
      ],
      solucao: String.raw`Candidatos racionais $\pm1$ falham; TVI em $[-1, 0]$ dá a existência; monotonicidade estrita dá a unicidade.`,
      rubrica: [
        '0,25: lista os candidatos ±1 pelo teste das raízes racionais.',
        '0,25: verifica que nenhum candidato é raiz.',
        '0,35: usa o TVI com p(−1) < 0 < p(0).',
        '0,4: prova a unicidade pela monotonicidade estrita.',
      ],
    },
    {
      id: 'fn-po-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que um polinômio não nulo $p$ de grau $n$ tem no máximo $n$ raízes reais distintas. Conclua que se dois polinômios de grau no máximo $n$ coincidem em $n + 1$ pontos distintos, então são iguais.`,
      solucao: String.raw`Indução em $n$. Grau $0$: constante não nula, sem raízes. Supondo para grau $n - 1$: se $p$ (grau $n$) tem uma raiz $r$, então $p(x) = (x - r)q(x)$ com $\operatorname{gr}(q) = n - 1$ (D'Alembert). Se $s \neq r$ é raiz de $p$, $0 = (s - r)q(s)$ força $q(s) = 0$. Pela hipótese, $q$ tem no máximo $n - 1$ raízes, então $p$ tem no máximo $n$.

Consequência: se $f, g$ têm grau $\le n$ e coincidem em $n + 1$ pontos, $h = f - g$ tem grau $\le n$ (ou é nulo) e $n + 1$ raízes; pelo resultado, $h$ não pode ser não nulo; logo $f = g$.`,
      rubrica: [
        '0,25: organiza a indução (base e hipótese).',
        "0,5: usa D'Alembert e mostra que as demais raízes de p são raízes de q.",
        '0,5: aplica o resultado a f − g para concluir a igualdade.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Polinômio e grau', md: String.raw`$p(x) = a_n x^n + \cdots + a_0$, $a_n \neq 0$: grau $n$, líder $a_n$. O polinômio nulo não tem grau.` },
      { nome: 'Raiz', md: String.raw`$a$ é raiz de $p$ se $p(a) = 0$.` },
      { nome: 'Multiplicidade', md: String.raw`$a$ tem multiplicidade $m$ se $p(x) = (x-a)^m q(x)$ com $q(a) \neq 0$.` },
      { nome: 'Divisibilidade', md: String.raw`$d \mid p$ se $p = d \cdot q$ para algum polinômio $q$ (resto nulo).` },
      { nome: 'Funções simétricas', md: String.raw`$\sigma_1 = \sum r_i$, $\sigma_2 = \sum_{i<j} r_ir_j$, ..., $\sigma_n = \prod r_i$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Grau', md: String.raw`$\operatorname{gr}(pq) = \operatorname{gr}p + \operatorname{gr}q$; $\operatorname{gr}(p+q) \le \max$.` },
      { tipo: 'Teorema', nome: 'Identidade', md: String.raw`$p(x) = q(x)\ \forall x \in \mathbb{R} \iff$ coeficientes iguais.` },
      { tipo: 'Teorema', nome: 'Divisão', md: String.raw`$p = dq + r$, com $r = 0$ ou $\operatorname{gr} r < \operatorname{gr} d$; $q, r$ únicos.` },
      { tipo: 'Teorema', nome: 'Resto', md: String.raw`Resto de $p$ por $x - a$ é $p(a)$.` },
      { tipo: 'Teorema', nome: "D'Alembert", md: String.raw`$p(a) = 0 \iff (x - a) \mid p(x)$.` },
      { tipo: 'Teorema', nome: 'Número de raízes', md: String.raw`Grau $n$ $\Rightarrow$ no máximo $n$ raízes distintas.` },
      { tipo: 'Critério', nome: 'Raízes racionais', md: String.raw`Coef. inteiros, $\frac{u}{v}$ irredutível raiz $\Rightarrow u \mid a_0$, $v \mid a_n$.` },
      { tipo: 'Fórmula', nome: 'Girard (grau 3)', md: String.raw`$ax^3+bx^2+cx+d$: $\sigma_1 = -\frac ba$, $\sigma_2 = \frac ca$, $\sigma_3 = -\frac da$.` },
      { tipo: 'Teorema', nome: 'Grau ímpar', md: String.raw`Polinômio real de grau ímpar tem ao menos uma raiz real (TVI).` },
      { tipo: 'Propriedade', nome: 'Sinal', md: String.raw`O sinal troca em raízes de multiplicidade ímpar e se mantém nas de multiplicidade par.` },
    ],
    dicas: [
      String.raw`Resto por divisor de grau 2: escreva $r = mx + n$ e substitua as raízes do divisor.`,
      String.raw`Raízes em PA: use $m - d, m, m + d$; em PG: $\frac{m}{q}, m, mq$.`,
      String.raw`$\sum r_i^2 = \sigma_1^2 - 2\sigma_2$ e $\sum \frac{1}{r_i} = \frac{\sigma_{n-1}}{\sigma_n}$.`,
      String.raw`Achou uma raiz? Briot-Ruffini baixa o grau e o resto deve dar $0$ (conferência).`,
    ],
    erros: [
      String.raw`Sinal em Girard: soma das raízes é $-\frac{a_{n-1}}{a_n}$.`,
      String.raw`O teste das raízes racionais dá só candidatos; não garante raiz racional.`,
      String.raw`Raiz dupla não troca o sinal: cuidado no estudo do sinal.`,
    ],
  },
};
