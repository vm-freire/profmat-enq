export default {
  id: 'quadratica',
  titulo: 'Função quadrática',
  nivel: 3,
  duracao: 55,
  resumo: 'Forma canônica, vértice, raízes e discriminante, sinal, gráfico, soma e produto, caracterização por progressões e problemas de otimização.',
  objetivos: [
    'Escrever qualquer quadrática na forma canônica e ler nela vértice, eixo e imagem.',
    'Deduzir a fórmula das raízes e interpretar o discriminante.',
    'Estudar o sinal e resolver inequações do 2º grau.',
    'Usar soma e produto das raízes e a caracterização por PA de 2ª ordem.',
    'Modelar e resolver problemas de máximo e mínimo.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Onde aparecem as parábolas',
      md: String.raw`Jogue uma bola para cima: a altura dela em função do tempo é algo como $h(t) = -5t^2 + 20t$. Tente cercar um terreno retangular com 40 m de tela: se um lado mede $x$, a área é $A(x) = x(20 - x) = -x^2 + 20x$. Uma loja que baixa o preço vende mais, mas ganha menos por unidade: a receita costuma ser $R(p) = p\,(q_0 - kp)$.

Em todos esses casos aparece uma expressão do tipo $ax^2 + bx + c$, e em todos eles a pergunta natural é: **qual o maior (ou menor) valor possível?** Altura máxima, maior área, receita máxima. A função quadrática é a ferramenta exata para isso, e a chave de tudo é uma única ideia: **completar quadrados**.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Função quadrática',
      md: String.raw`Uma função $f: \mathbb{R} \to \mathbb{R}$ é **quadrática** quando existem constantes reais $a, b, c$, com $a \ne 0$, tais que
$$f(x) = ax^2 + bx + c \quad \text{para todo } x.$$
O número $\Delta = b^2 - 4ac$ é o **discriminante**. Os coeficientes são determinados pela função: se $ax^2 + bx + c = a'x^2 + b'x + c'$ para todo $x$, então $a = a'$, $b = b'$, $c = c'$ (basta testar em $x = 0, 1, -1$).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Forma canônica',
      md: String.raw`Para todo $x$ real,
$$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a} = a(x - m)^2 + k,$$
em que $m = -\dfrac{b}{2a}$ e $k = -\dfrac{\Delta}{4a} = f(m)$.`,
      prova: String.raw`Coloque $a$ em evidência e complete o quadrado. Lembre que $\left(x + \frac{b}{2a}\right)^2 = x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}$:
$$ax^2 + bx + c = a\left[x^2 + \frac{b}{a}x + \frac{c}{a}\right] = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a}\right].$$
Juntando as frações dentro do colchete: $-\frac{b^2}{4a^2} + \frac{4ac}{4a^2} = -\frac{b^2 - 4ac}{4a^2} = -\frac{\Delta}{4a^2}$. Distribuindo o $a$:
$$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}.$$
**Comentário:** "completar quadrado" é só somar e subtrair o que falta para o trinômio virar um quadrado perfeito. Essa única conta vai nos dar raízes, vértice, imagem e máximo/mínimo.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — lendo tudo na forma canônica',
      md: String.raw`Escreva $f(x) = x^2 - 6x + 5$ na forma canônica e determine vértice, valor mínimo, imagem e raízes.`,
      solucao: String.raw`**Passo 1:** $x^2 - 6x = (x - 3)^2 - 9$. Logo $f(x) = (x - 3)^2 - 9 + 5 = (x - 3)^2 - 4$.

**Passo 2 (mínimo):** $(x - 3)^2 \ge 0$, com igualdade só em $x = 3$. Então $f(x) \ge -4$, e $f(3) = -4$. Vértice $V = (3, -4)$, valor mínimo $-4$.

**Passo 3 (imagem):** para $y \ge -4$, $x = 3 + \sqrt{y + 4}$ dá $f(x) = y$. Logo $\operatorname{Im}(f) = [-4, +\infty)$.

**Passo 4 (raízes):** $(x - 3)^2 = 4 \iff x - 3 = \pm 2 \iff x = 1$ ou $x = 5$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Raízes e discriminante',
      md: String.raw`A equação $ax^2 + bx + c = 0$ ($a \ne 0$):

- tem duas raízes reais distintas se $\Delta > 0$: $\;x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$;
- tem uma raiz real (dupla) se $\Delta = 0$: $\;x = -\dfrac{b}{2a}$;
- não tem raiz real se $\Delta < 0$.`,
      prova: String.raw`Pela forma canônica, $ax^2 + bx + c = 0 \iff a\left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a} \iff \left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}$.

O lado esquerdo é um quadrado, logo $\ge 0$; o direito tem o sinal de $\Delta$ (pois $4a^2 > 0$).

- Se $\Delta < 0$: um quadrado não pode ser negativo, não há solução.
- Se $\Delta = 0$: o quadrado é zero, $x = -\frac{b}{2a}$.
- Se $\Delta > 0$: $x + \frac{b}{2a} = \pm \frac{\sqrt{\Delta}}{2|a|}$. Como $\pm$ já cobre os dois sinais, podemos trocar $|a|$ por $a$: $x = \frac{-b \pm \sqrt{\Delta}}{2a}$. ∎`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Para quais valores de $m$ a equação $x^2 - 2mx + m + 6 = 0$ tem uma raiz dupla?`,
      opcoes: [String.raw`$m = 3$ ou $m = -2$`, String.raw`$m = -3$ ou $m = 2$`, String.raw`$m = 6$`, 'nenhum valor real'],
      correta: 0,
      explicacao: String.raw`$\Delta = 4m^2 - 4(m + 6) = 0 \iff m^2 - m - 6 = 0 \iff (m - 3)(m + 2) = 0$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Vértice, eixo de simetria e extremos',
      md: String.raw`Seja $f(x) = a(x - m)^2 + k$, com $m = -\frac{b}{2a}$ e $k = -\frac{\Delta}{4a}$.

1. **Simetria:** $f(m + h) = f(m - h)$ para todo $h$. O gráfico é simétrico em relação à reta $x = m$ (o **eixo**).
2. Se $a > 0$: $k$ é o **valor mínimo**, atingido só em $x = m$; $\operatorname{Im}(f) = [k, +\infty)$; $f$ decresce em $(-\infty, m]$ e cresce em $[m, +\infty)$.
3. Se $a < 0$: $k$ é o **valor máximo**, $\operatorname{Im}(f) = (-\infty, k]$, crescente em $(-\infty, m]$ e decrescente em $[m, +\infty)$.

O ponto $V = (m, k)$ é o **vértice** da parábola.`,
      prova: String.raw`(1) $f(m \pm h) = a(\pm h)^2 + k = ah^2 + k$: mesmo valor para $+h$ e $-h$.

(2) Como $(x - m)^2 \ge 0$ e $a > 0$, $f(x) = a(x - m)^2 + k \ge k$, com igualdade sse $x = m$. Para $y \ge k$, $x = m + \sqrt{(y - k)/a}$ satisfaz $f(x) = y$; logo a imagem é $[k, +\infty)$. Monotonia: se $m \le x_1 < x_2$, então $0 \le x_1 - m < x_2 - m$, logo $(x_1 - m)^2 < (x_2 - m)^2$ e $f(x_1) < f(x_2)$. À esquerda de $m$, é análogo (ou use a simetria).

(3) Aplique (2) a $-f$.`,
    },
    {
      tipo: 'texto',
      md: String.raw`Agora explore. Mexa em $a$, $b$ e $c$ e observe: o sinal de $a$ decide a concavidade; $c$ é onde a parábola corta o eixo $y$; o discriminante decide quantas vezes ela toca o eixo $x$; e o vértice "anda" quando você muda $b$. Uma curiosidade para investigar: mantendo $a$ e $c$ fixos e variando só $b$, o vértice descreve outra parábola!`,
    },
    { tipo: 'widget', widget: 'QuadraticaInterativa' },
    {
      tipo: 'figura',
      svg: '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.5"><line x1="20" y1="155" x2="390" y2="155"/><line x1="80" y1="250" x2="80" y2="10"/></g><path d="M 60 31.25 Q 200 398.75 340 31.25" fill="none" stroke="var(--accent)" stroke-width="3"/><line x1="200" y1="20" x2="200" y2="245" stroke="var(--accent-2)" stroke-width="2" stroke-dasharray="6 5"/><circle cx="120" cy="155" r="5" fill="currentColor"/><circle cx="280" cy="155" r="5" fill="currentColor"/><circle cx="200" cy="215" r="6" fill="var(--accent)"/><circle cx="80" cy="80" r="5" fill="currentColor"/><g fill="currentColor" font-size="13"><text x="100" y="175">x₁ = 1</text><text x="285" y="175">x₂ = 5</text><text x="208" y="235">V = (3, −4)</text><text x="206" y="30">eixo x = 3</text><text x="86" y="76">(0, 5)</text></g></svg>',
      legenda: 'Gráfico de f(x) = x² − 6x + 5 = (x − 3)² − 4: raízes 1 e 5, vértice (3, −4), eixo de simetria x = 3 (exatamente no ponto médio das raízes) e corte no eixo y em c = 5.',
    },
    {
      tipo: 'teorema',
      titulo: 'Soma e produto das raízes',
      md: String.raw`Se $x_1, x_2$ são as raízes (reais ou não, contadas com multiplicidade) de $ax^2 + bx + c = 0$, então
$$x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}, \qquad ax^2 + bx + c = a(x - x_1)(x - x_2).$$
Em particular, $m = \frac{x_1 + x_2}{2}$: **o eixo de simetria passa pelo ponto médio das raízes**.`,
      prova: String.raw`Com $\Delta \ge 0$, somando as fórmulas: $x_1 + x_2 = \frac{-b + \sqrt\Delta - b - \sqrt\Delta}{2a} = -\frac{b}{a}$. Multiplicando (diferença de quadrados): $x_1 x_2 = \frac{b^2 - \Delta}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}$.

Então $a(x - x_1)(x - x_2) = a[x^2 - (x_1 + x_2)x + x_1x_2] = a\left[x^2 + \frac{b}{a}x + \frac{c}{a}\right] = ax^2 + bx + c$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — sem resolver a equação',
      md: String.raw`Sejam $x_1, x_2$ as raízes de $x^2 - 7x + 3 = 0$. Calcule $x_1^2 + x_2^2$ e $\dfrac{1}{x_1} + \dfrac{1}{x_2}$.`,
      solucao: String.raw`Soma $S = 7$, produto $P = 3$ ($\Delta = 37 > 0$, então são reais).

$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = S^2 - 2P = 49 - 6 = 43$.

$\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \frac{S}{P} = \frac73$.

Note que nunca precisamos de $\sqrt{37}$!`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma parábola $y = x^2 + bx + c$ corta o eixo $x$ em dois pontos que distam 3 unidades entre si. Qual é o valor mínimo dessa função?`,
      opcoes: [String.raw`$-\frac94$`, String.raw`$-\frac32$`, String.raw`$-3$`, 'depende de $b$ e $c$'],
      correta: 0,
      explicacao: String.raw`Se as raízes são $r$ e $r + 3$, então $f(x) = (x - r)(x - r - 3)$ e o vértice fica no ponto médio $r + \frac32$: $f = \frac32 \cdot \left(-\frac32\right) = -\frac94$, qualquer que seja $r$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Estudo do sinal',
      md: String.raw`Pela forma $a(x - x_1)(x - x_2)$ (ou pela canônica, quando $\Delta \le 0$), o sinal de uma quadrática segue uma regra simples:

- $\Delta > 0$, raízes $x_1 < x_2$: $f$ tem o **sinal de $a$ fora** das raízes e o **sinal contrário entre** elas;
- $\Delta = 0$: $f$ tem o sinal de $a$ em todo ponto, exceto na raiz, onde vale zero;
- $\Delta < 0$: $f$ tem o sinal de $a$ em **todo** $x$ (pois $f(x) = a\left[(x - m)^2 + \frac{-\Delta}{4a^2}\right]$, e o colchete é positivo).

Memória visual: desenhe a parábola (concavidade pelo sinal de $a$), marque as raízes e leia onde ela está acima ou abaixo do eixo.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — inequações do 2º grau',
      md: String.raw`Resolva: (a) $x^2 - 5x + 6 < 0$; (b) $-x^2 + 2x - 3 < 0$.`,
      solucao: String.raw`**(a)** Raízes 2 e 3, $a = 1 > 0$: negativa **entre** as raízes. $S = (2, 3)$.

**(b)** $\Delta = 4 - 12 = -8 < 0$ e $a = -1 < 0$: a função é negativa para **todo** $x$. $S = \mathbb{R}$. (Confira: $-x^2 + 2x - 3 = -(x - 1)^2 - 2 \le -2$.)`,
    },
    {
      tipo: 'teorema',
      titulo: 'Caracterização: progressões aritméticas de 2ª ordem',
      md: String.raw`Seja $f(x) = ax^2 + bx + c$ e seja $x_0, x_1, x_2, \dots$ uma PA não constante de razão $r$. Então as diferenças $d_k = f(x_{k+1}) - f(x_k)$ formam uma PA de razão $2ar^2$. Ou seja, $(f(x_k))$ é uma **PA de segunda ordem** (não degenerada).

Vale a recíproca (Elon Lages Lima): se $f: \mathbb{R} \to \mathbb{R}$ é **contínua** e transforma toda PA não constante em uma PA de 2ª ordem não degenerada, então $f$ é quadrática.`,
      prova: String.raw`Provamos a parte direta. Como $x_{k+1} = x_k + r$:
$$d_k = a(x_k + r)^2 + b(x_k + r) + c - ax_k^2 - bx_k - c = 2ar\,x_k + (ar^2 + br).$$
Assim $d_k = g(x_k)$, onde $g(x) = 2ar\,x + (ar^2 + br)$ é **afim** com taxa $2ar$. Pelo módulo anterior, uma afim leva a PA $(x_k)$ de razão $r$ numa PA de razão $2ar \cdot r = 2ar^2 \ne 0$. ∎

**Consequência prática:** se uma tabela com $x$ em PA tem **segundas diferenças constantes** (e não nulas), o modelo é quadrático. Três pontos (com abscissas distintas) determinam a quadrática.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — descobrindo a lei a partir de uma tabela',
      md: String.raw`Uma função quadrática satisfaz $f(1) = 3$, $f(2) = 7$ e $f(3) = 13$. Determine $f$ e calcule $f(4)$.`,
      solucao: String.raw`**Diferenças:** $7 - 3 = 4$ e $13 - 7 = 6$; segunda diferença $= 2$. Com $r = 1$: $2a \cdot 1^2 = 2$, logo $a = 1$.

**Sistema para $b, c$:** $1 + b + c = 3$ e $4 + 2b + c = 7$. Subtraindo: $3 + b = 4$, $b = 1$, e então $c = 1$.

$f(x) = x^2 + x + 1$. Confira: $f(3) = 13$ ✔. Logo $f(4) = 21$ (ou, pelas diferenças: a próxima é $6 + 2 = 8$, e $13 + 8 = 21$).`,
    },
    {
      tipo: 'texto',
      titulo: 'Otimização: o vértice resolve',
      md: String.raw`Um roteiro que funciona em quase toda questão de máximo/mínimo:

1. Dê nome à variável (com unidade!) e escreva a grandeza a otimizar em função dela;
2. use as restrições do problema para eliminar as outras variáveis;
3. verifique que obteve uma quadrática e o sinal de $a$ (máximo se $a < 0$, mínimo se $a > 0$);
4. o ponto ótimo é $x_v = -\frac{b}{2a}$ (ou o ponto médio das raízes) e o valor ótimo é $f(x_v)$;
5. confira se $x_v$ está no **domínio permitido** pelo problema.

No widget, varie a largura de um retângulo de perímetro fixo e veja a área desenhar uma parábola — com o máximo exatamente no quadrado.`,
    },
    { tipo: 'widget', widget: 'OtimizacaoRetangulo' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — cercado junto a um muro',
      md: String.raw`Um fazendeiro tem 100 m de tela para cercar um terreno retangular encostado num muro reto (o lado do muro não precisa de tela). Quais as dimensões de área máxima?`,
      solucao: String.raw`**Passo 1:** seja $x$ (em metros) cada lado perpendicular ao muro. O lado paralelo mede $100 - 2x$, com $0 < x < 50$.

**Passo 2:** área $A(x) = x(100 - 2x) = -2x^2 + 100x$.

**Passo 3:** $a = -2 < 0$: há máximo, no vértice $x_v = -\frac{100}{2 \cdot (-2)} = 25$ (ponto médio das raízes 0 e 50), que está no domínio.

**Passo 4:** dimensões $25\text{ m} \times 50\text{ m}$, área máxima $A(25) = 1250\ \text{m}^2$.

Repare: aqui o ótimo **não** é um quadrado — o muro "economiza" um lado.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 6 — receita máxima',
      md: String.raw`Uma loja vende $q = 200 - 4p$ unidades por mês quando o preço é $p$ reais ($0 < p < 50$). Qual preço maximiza a receita?`,
      solucao: String.raw`$R(p) = p \cdot q = p(200 - 4p) = -4p^2 + 200p$. Raízes $0$ e $50$; o vértice está no ponto médio: $p = 25$. Receita máxima $R(25) = 25 \cdot 100 = 2500$ reais.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma bola é lançada verticalmente e sua altura (em metros) após $t$ segundos é $h(t) = -5t^2 + 30t$. Qual a altura máxima?`,
      opcoes: ['30 m', '45 m', '90 m', '3 m'],
      correta: 1,
      explicacao: String.raw`$t_v = -\frac{30}{2 \cdot (-5)} = 3$ s e $h(3) = -45 + 90 = 45$ m. Cuidado: 3 é o **instante** do máximo; 45 é o **valor** máximo.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas clássicas:**
- "Ponto de máximo" é $x_v$; "valor máximo" é $y_v = f(x_v)$. Leia com atenção o que a questão pede.
- $\Delta < 0$ significa que não há raízes reais, mas **o vértice sempre existe**.
- Ao completar quadrado com $a \ne 1$, coloque $a$ em evidência **antes**: $2x^2 + 8x = 2(x^2 + 4x) = 2[(x + 2)^2 - 4]$, e não $(x + 2)^2 - 4$.
- Em otimização, o vértice pode cair fora do domínio do problema; aí o extremo está numa extremidade do intervalo.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Atalhos que poupam tempo no ENQ:** (1) se você conhece as raízes, o vértice está no ponto médio delas; (2) $y_v = f(x_v)$ costuma ser mais rápido do que $-\Delta/4a$; (3) entre todos os pares com soma fixa $s$, o produto $xy$ é máximo quando $x = y = s/2$, pois $xy = \frac{s^2}{4} - \left(x - \frac{s}{2}\right)^2$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Forma canônica f(x) = a(x - m)² + k com m = -b/2a e k = -Δ/4a, obtida completando quadrados', termos: ['forma canonica', 'completar quadrado', '-b/2a', '-delta/4a'] },
    { ideia: 'Discriminante Δ = b² - 4ac decide o número de raízes reais; fórmula x = (-b ± √Δ)/2a', termos: ['discriminante', 'delta', 'bhaskara', 'b^2 - 4ac', 'raizes'] },
    { ideia: 'Vértice (m, k): mínimo se a > 0, máximo se a < 0; eixo de simetria x = m', termos: ['vertice', 'maximo', 'minimo', 'eixo de simetria', 'concavidade'] },
    { ideia: 'Soma -b/a e produto c/a das raízes; f(x) = a(x - x1)(x - x2)', termos: ['soma', 'produto', '-b/a', 'c/a'] },
    { ideia: 'Sinal: sinal de a fora das raízes, contrário entre elas; Δ < 0 tem sempre o sinal de a', termos: ['sinal', 'entre as raizes', 'fora das raizes', 'inequacao'] },
    { ideia: 'Quadrática transforma PA em PA de 2ª ordem (diferenças em PA de razão 2ar²)', termos: ['segunda ordem', 'segundas diferencas', '2ar', 'progressao'] },
    { ideia: 'Otimização: modelar, obter quadrática e usar o vértice, conferindo o domínio', termos: ['otimizacao', 'area maxima', 'modelar', 'dominio'] },
  ],
  questoes: [
    {
      id: 'fn-qd-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O vértice da parábola $y = 2x^2 - 8x + 3$ é:`,
      opcoes: ['$(2, -5)$', '$(-2, 27)$', '$(4, 3)$', '$(2, 3)$', '$(-2, -5)$'],
      correta: 0,
      solucao: String.raw`$x_v = -\frac{-8}{4} = 2$ e $y_v = 8 - 16 + 3 = -5$.`,
    },
    {
      id: 'fn-qd-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual o valor mínimo de $f(x) = x^2 - 6x + 13$?`,
      resposta: 4,
      solucao: String.raw`$f(x) = (x - 3)^2 + 4 \ge 4$, com igualdade em $x = 3$.`,
    },
    {
      id: 'fn-qd-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A imagem de $f(x) = -x^2 + 4x - 1$ é:`,
      opcoes: [String.raw`$(-\infty, 3]$`, String.raw`$[3, +\infty)$`, String.raw`$(-\infty, 2]$`, String.raw`$(-\infty, -1]$`, String.raw`$\mathbb{R}$`],
      correta: 0,
      solucao: String.raw`$a < 0$, vértice em $x = 2$, $f(2) = -4 + 8 - 1 = 3$. Imagem $(-\infty, 3]$.`,
    },
    {
      id: 'fn-qd-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Sendo $x_1$ e $x_2$ as raízes de $x^2 - 7x + 3 = 0$, calcule $x_1^2 + x_2^2$.`,
      resposta: 43,
      solucao: String.raw`$S = 7$, $P = 3$. $x_1^2 + x_2^2 = S^2 - 2P = 49 - 6 = 43$.`,
    },
    {
      id: 'fn-qd-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A equação $x^2 - 2mx + m + 6 = 0$ tem raiz dupla se, e somente se:`,
      opcoes: [String.raw`$m = 3$ ou $m = -2$`, String.raw`$m = -3$ ou $m = 2$`, String.raw`$m = 6$`, String.raw`$m = 0$`, String.raw`$m = 1$ ou $m = -6$`],
      correta: 0,
      solucao: String.raw`$\Delta = 4m^2 - 4m - 24 = 0 \iff m^2 - m - 6 = 0 \iff m \in \{3, -2\}$.`,
    },
    {
      id: 'fn-qd-q06', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A altura, em metros, de um projétil é $h(t) = -5t^2 + 30t$, $t$ em segundos. Qual a altura máxima atingida (em metros)?`,
      resposta: 45,
      solucao: String.raw`$t_v = 3$, $h(3) = 45$.`,
    },
    {
      id: 'fn-qd-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O conjunto solução de $x^2 - 5x + 6 \le 0$ é:`,
      opcoes: [String.raw`$[2, 3]$`, String.raw`$(2, 3)$`, String.raw`$(-\infty, 2] \cup [3, +\infty)$`, String.raw`$[-3, -2]$`, String.raw`$\mathbb{R}$`],
      correta: 0,
      solucao: String.raw`Raízes 2 e 3, $a > 0$: a função é $\le 0$ entre as raízes, incluindo-as.`,
    },
    {
      id: 'fn-qd-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Com 120 m de cerca, qual a maior área (em m²) de um terreno retangular que pode ser totalmente cercado?`,
      resposta: 900,
      solucao: String.raw`Lados $x$ e $60 - x$: $A(x) = x(60 - x)$, máxima em $x = 30$ (quadrado), $A = 900$.`,
    },
    {
      id: 'fn-qd-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma função quadrática satisfaz $f(1) = 2$, $f(2) = 5$ e $f(3) = 10$. Calcule $f(5)$.`,
      resposta: 26,
      solucao: String.raw`Diferenças: 3 e 5; segunda diferença 2, logo $a = 1$. De $1 + b + c = 2$ e $4 + 2b + c = 5$: $b = 0$, $c = 1$. $f(x) = x^2 + 1$, $f(5) = 26$.`,
    },
    {
      id: 'fn-qd-q10', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`O gráfico de $f(x) = ax^2 + bx + c$ tem concavidade para baixo, corta o eixo $y$ acima da origem e corta o eixo $x$ em dois pontos. Então:`,
      opcoes: [
        String.raw`$a < 0$, $c > 0$, $\Delta > 0$`,
        String.raw`$a > 0$, $c > 0$, $\Delta > 0$`,
        String.raw`$a < 0$, $c < 0$, $\Delta > 0$`,
        String.raw`$a < 0$, $c > 0$, $\Delta < 0$`,
        String.raw`$a > 0$, $c < 0$, $\Delta < 0$`,
      ],
      correta: 0,
      solucao: String.raw`Concavidade para baixo: $a < 0$. $f(0) = c > 0$. Duas raízes reais: $\Delta > 0$. (De fato, $c/a < 0$: raízes de sinais opostos, coerente.)`,
    },
    {
      id: 'fn-qd-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Uma função $f(x) = x^2 + bx + c$ tem duas raízes reais cuja diferença é 3. O valor mínimo de $f$ é:`,
      opcoes: [String.raw`$-\frac94$`, String.raw`$-\frac32$`, String.raw`$-3$`, String.raw`$-9$`, 'depende de $b$'],
      correta: 0,
      solucao: String.raw`Raízes $r$ e $r + 3$: $f(x) = (x - r)(x - r - 3)$. Mínimo no ponto médio $r + \frac32$: $f = \frac32 \cdot \left(-\frac32\right) = -\frac94$. Alternativamente, $(x_2 - x_1)^2 = \Delta = 9$ e $y_v = -\Delta/4 = -9/4$.`,
    },
    {
      id: 'fn-qd-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma loja vende $200 - 4p$ unidades por mês ao preço de $p$ reais cada ($0 < p < 50$). Qual a receita máxima mensal, em reais?`,
      resposta: 2500,
      solucao: String.raw`$R(p) = p(200 - 4p)$, raízes 0 e 50, máximo em $p = 25$: $R = 25 \cdot 100 = 2500$.`,
    },
    {
      id: 'fn-qd-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = ax^2 + bx + c$, $a \ne 0$, e $\Delta = b^2 - 4ac$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}$ para todo $x$.`, valor: 0.5, solucao: String.raw`$a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a} = a\left(x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}\right) - \frac{b^2 - 4ac}{4a} = ax^2 + bx + \frac{b^2}{4a} - \frac{b^2}{4a} + c = f(x)$.` },
        { enunciado: String.raw`(b) Deduza que, se $\Delta \ge 0$, as raízes são $\frac{-b \pm \sqrt\Delta}{2a}$, e que não há raízes reais se $\Delta < 0$.`, valor: 0.75, solucao: String.raw`$f(x) = 0 \iff \left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}$. Se $\Delta < 0$, o lado direito é negativo e o esquerdo é $\ge 0$: sem solução. Se $\Delta \ge 0$, $x + \frac{b}{2a} = \pm\frac{\sqrt\Delta}{2|a|} = \pm\frac{\sqrt\Delta}{2a}$ (o $\pm$ absorve o sinal de $a$), logo $x = \frac{-b \pm \sqrt\Delta}{2a}$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,5: verificação/dedução correta da forma canônica', '0,25: caso Δ < 0 justificado', '0,5: caso Δ ≥ 0, incluindo o tratamento de |a|'],
    },
    {
      id: 'fn-qd-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = ax^2 + bx + c$ com $a > 0$, e seja $m = -\frac{b}{2a}$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $f(m + h) = f(m - h)$ para todo $h$ real.`, valor: 0.5, solucao: String.raw`Pela forma canônica, $f(x) = a(x - m)^2 + k$. Então $f(m \pm h) = ah^2 + k$, iguais.` },
        { enunciado: String.raw`(b) Prove que $f(m) \le f(x)$ para todo $x$, com igualdade só em $x = m$, e que $f(m) = -\frac{\Delta}{4a}$.`, valor: 0.75, solucao: String.raw`$f(x) - f(m) = a(x - m)^2 \ge 0$ pois $a > 0$, com igualdade sse $x = m$. E $f(m) = k = -\frac{\Delta}{4a}$ pela forma canônica (ou calculando $am^2 + bm + c = \frac{b^2}{4a} - \frac{b^2}{2a} + c = \frac{4ac - b^2}{4a}$).` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,5: simetria provada', '0,5: desigualdade com caso de igualdade', '0,25: cálculo de f(m) = -Δ/4a'],
    },
    {
      id: 'fn-qd-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $f(x) = ax^2 + bx + c$, $a \ne 0$, e seja $(x_k)_{k \ge 0}$ uma progressão aritmética de razão $r \ne 0$. Prove que as diferenças $d_k = f(x_{k+1}) - f(x_k)$ formam uma progressão aritmética e determine sua razão. Use isso para encontrar a quadrática com $f(0) = 1$, $f(1) = 2$, $f(2) = 7$.`,
      valor: 1.25,
      solucao: String.raw`Com $x_{k+1} = x_k + r$: $d_k = a(2rx_k + r^2) + br = 2ar\,x_k + ar^2 + br$. Então $d_{k+1} - d_k = 2ar(x_{k+1} - x_k) = 2ar^2$, constante: as diferenças formam uma PA de razão $2ar^2$ (não nula).

Aplicação ($r = 1$): $d_0 = 1$, $d_1 = 5$, logo $2a = 4$, $a = 2$. $c = f(0) = 1$ e $f(1) = 2 + b + 1 = 2$, $b = -1$. Portanto $f(x) = 2x^2 - x + 1$ (confere: $f(2) = 8 - 2 + 1 = 7$).`,
      rubrica: ['0,5: cálculo correto de d_k', '0,25: conclusão de que (d_k) é PA de razão 2ar²', '0,5: determinação de a, b, c na aplicação, com verificação'],
    },
    {
      id: 'fn-qd-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Prove que, entre todos os retângulos de perímetro $2p$ ($p > 0$), o quadrado é o de maior área. Qual é essa área?`,
      valor: 1.25,
      solucao: String.raw`Se um lado mede $x$ ($0 < x < p$), o outro mede $p - x$ e a área é $A(x) = x(p - x) = -x^2 + px$. Completando quadrado: $A(x) = \frac{p^2}{4} - \left(x - \frac{p}{2}\right)^2 \le \frac{p^2}{4}$, com igualdade sse $x = \frac{p}{2}$, isto é, quando os dois lados medem $\frac{p}{2}$: o quadrado. Área máxima $\frac{p^2}{4}$.`,
      rubrica: ['0,25: modelagem A(x) = x(p − x) com domínio', '0,5: forma canônica ou vértice corretamente obtido', '0,25: caso de igualdade identifica o quadrado', '0,25: área máxima p²/4'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Quadrática', md: String.raw`$f(x) = ax^2 + bx + c$, $a \ne 0$.` },
      { nome: 'Discriminante', md: String.raw`$\Delta = b^2 - 4ac$.` },
      { nome: 'Vértice', md: String.raw`$V = (x_v, y_v) = \left(-\dfrac{b}{2a}, -\dfrac{\Delta}{4a}\right)$.` },
      { nome: 'Eixo de simetria', md: String.raw`Reta $x = -\dfrac{b}{2a}$.` },
      { nome: 'PA de 2ª ordem', md: String.raw`Sequência cujas diferenças consecutivas formam uma PA (não constante, se não degenerada).` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Forma canônica', md: String.raw`$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}$.` },
      { tipo: 'Fórmula', nome: 'Raízes', md: String.raw`$x = \dfrac{-b \pm \sqrt\Delta}{2a}$; $\Delta > 0$: duas; $\Delta = 0$: uma; $\Delta < 0$: nenhuma real.` },
      { tipo: 'Fórmula', nome: 'Soma e produto', md: String.raw`$x_1 + x_2 = -\frac{b}{a}$, $x_1x_2 = \frac{c}{a}$, $f(x) = a(x - x_1)(x - x_2)$.` },
      { tipo: 'Proposição', nome: 'Extremos e imagem', md: String.raw`$a > 0$: mínimo $y_v$, $\operatorname{Im} = [y_v, \infty)$; $a < 0$: máximo $y_v$, $\operatorname{Im} = (-\infty, y_v]$.` },
      { tipo: 'Propriedade', nome: 'Simetria', md: String.raw`$f(x_v + h) = f(x_v - h)$; $x_v = \frac{x_1 + x_2}{2}$.` },
      { tipo: 'Critério', nome: 'Sinal', md: String.raw`Sinal de $a$ fora das raízes, contrário entre elas; se $\Delta < 0$, sinal de $a$ em todo $\mathbb{R}$.` },
      { tipo: 'Teorema', nome: 'Caracterização', md: String.raw`Quadrática leva PA de razão $r$ em PA de 2ª ordem com diferenças em PA de razão $2ar^2$; recíproca vale para $f$ contínua.` },
      { tipo: 'Fórmula', nome: 'Distância entre raízes', md: String.raw`$|x_2 - x_1| = \dfrac{\sqrt\Delta}{|a|}$.` },
      { tipo: 'Corolário', nome: 'Soma fixa', md: String.raw`Se $x + y = s$, então $xy \le \frac{s^2}{4}$, com igualdade sse $x = y$.` },
    ],
    dicas: [
      String.raw`Conhecendo as raízes, o vértice está no ponto médio delas.`,
      String.raw`$y_v = f(x_v)$ costuma ser mais rápido que $-\Delta/4a$.`,
      String.raw`Expressões simétricas nas raízes: use $S$ e $P$ ($x_1^2 + x_2^2 = S^2 - 2P$, $\frac1{x_1} + \frac1{x_2} = \frac{S}{P}$).`,
      String.raw`Segundas diferenças constantes numa tabela com $x$ em PA indicam modelo quadrático.`,
      String.raw`Em otimização, confira se $x_v$ pertence ao domínio do problema.`,
    ],
    erros: [
      String.raw`Confundir ponto de máximo ($x_v$) com valor máximo ($y_v$).`,
      String.raw`Completar quadrado sem colocar $a$ em evidência quando $a \ne 1$.`,
      String.raw`$\Delta < 0$ não impede a existência do vértice nem do extremo.`,
      String.raw`Na inequação, esquecer de incluir/excluir as raízes conforme $\le$ ou $<$.`,
    ],
  },
};
