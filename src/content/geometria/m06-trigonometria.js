// Módulo 6 — Trigonometria no triângulo: razões, lei dos senos e lei dos cossenos

// Tag que troca \sen e \tg pelos operadores do KaTeX (que não conhece \sen).
const R = (s, ...v) => String.raw(s, ...v)
  .replace(/\\sen(?![a-zA-Z])/g, '\\operatorname{sen}')
  .replace(/\\tg(?![a-zA-Z])/g, '\\operatorname{tg}');

const FIG_RAZOES = `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,200 320,200 320,60" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <path d="M308,200 L308,188 L320,188" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M80,200 A40,40 0 0 0 75.8,182.1" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <text x="88" y="194" fill="var(--accent)" font-size="16" font-style="italic">α</text>
  <text x="24" y="212" fill="currentColor" font-size="15">A</text>
  <text x="326" y="214" fill="currentColor" font-size="15">C</text>
  <text x="326" y="58" fill="currentColor" font-size="15">B</text>
  <text x="120" y="112" fill="currentColor" font-size="14">hipotenusa</text>
  <text x="120" y="222" fill="currentColor" font-size="14">cateto adjacente a α</text>
  <text x="228" y="134" fill="var(--accent-2)" font-size="14">cateto</text>
  <text x="228" y="150" fill="var(--accent-2)" font-size="14">oposto a α</text>
  <line x1="320" y1="60" x2="320" y2="200" stroke="var(--accent-2)" stroke-width="3"/>
</svg>`;

const FIG_NOTAVEIS = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="40" width="120" height="120" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="30" y1="160" x2="150" y2="40" stroke="var(--accent)" stroke-width="2.5"/>
  <path d="M60,160 A30,30 0 0 0 51.2,138.8" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="62" y="150" fill="var(--accent)" font-size="13">45°</text>
  <text x="84" y="180" fill="currentColor" font-size="14" font-style="italic">ℓ</text>
  <text x="156" y="104" fill="currentColor" font-size="14" font-style="italic">ℓ</text>
  <text x="66" y="92" fill="var(--accent)" font-size="14">ℓ√2</text>
  <polygon points="220,190 380,190 300,51.4" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="300" y1="51.4" x2="300" y2="190" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M300,178 L312,178 L312,190" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="234" y="184" fill="currentColor" font-size="13">60°</text>
  <text x="284" y="88" fill="currentColor" font-size="13">30°</text>
  <text x="236" y="118" fill="currentColor" font-size="14" font-style="italic">ℓ</text>
  <text x="250" y="208" fill="currentColor" font-size="14" font-style="italic">ℓ/2</text>
  <text x="306" y="136" fill="var(--accent)" font-size="14">ℓ√3/2</text>
</svg>`;

const FIG_LEICOS = `<svg viewBox="0 0 410 225" xmlns="http://www.w3.org/2000/svg">
  <polygon points="30,190 190,190 80,60" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <line x1="80" y1="60" x2="80" y2="190" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M80,178 L92,178 L92,190" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="16" y="204" fill="currentColor" font-size="14">A</text>
  <text x="194" y="204" fill="currentColor" font-size="14">B</text>
  <text x="74" y="52" fill="currentColor" font-size="14">C</text>
  <text x="76" y="206" fill="var(--accent)" font-size="13">H</text>
  <text x="38" y="124" fill="currentColor" font-size="14" font-style="italic">b</text>
  <text x="140" y="120" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="86" y="130" fill="var(--accent)" font-size="14" font-style="italic">h</text>
  <text x="48" y="184" fill="var(--ink-2)" font-size="13" font-style="italic">x</text>
  <text x="124" y="184" fill="var(--ink-2)" font-size="13" font-style="italic">c − x</text>
  <text x="60" y="222" fill="currentColor" font-size="13">Â agudo</text>
  <line x1="250" y1="190" x2="300" y2="190" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 4"/>
  <polygon points="300,190 390,190 250,70" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <line x1="250" y1="70" x2="250" y2="190" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M250,178 L262,178 L262,190" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="296" y="206" fill="currentColor" font-size="14">A</text>
  <text x="392" y="204" fill="currentColor" font-size="14">B</text>
  <text x="244" y="62" fill="currentColor" font-size="14">C</text>
  <text x="246" y="206" fill="var(--accent)" font-size="13">H</text>
  <text x="280" y="136" fill="currentColor" font-size="14" font-style="italic">b</text>
  <text x="330" y="118" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="256" y="130" fill="var(--accent)" font-size="14" font-style="italic">h</text>
  <text x="270" y="184" fill="var(--ink-2)" font-size="13" font-style="italic">x</text>
  <text x="340" y="184" fill="var(--ink-2)" font-size="13" font-style="italic">c</text>
  <text x="290" y="222" fill="currentColor" font-size="13">Â obtuso</text>
</svg>`;

const FIG_LEISENOS = `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
  <circle cx="200" cy="130" r="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="165.8,36 113.4,180 286.6,180" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <line x1="113.4" y1="180" x2="286.6" y2="80" stroke="var(--accent)" stroke-width="2" stroke-dasharray="7 4"/>
  <line x1="286.6" y1="80" x2="286.6" y2="180" stroke="var(--accent-2)" stroke-width="2"/>
  <path d="M274.6,180 L274.6,168 L286.6,168" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="200" cy="130" r="3" fill="currentColor"/>
  <text x="158" y="28" fill="currentColor" font-size="15">A</text>
  <text x="96" y="194" fill="currentColor" font-size="15">B</text>
  <text x="292" y="194" fill="currentColor" font-size="15">C</text>
  <text x="292" y="76" fill="var(--accent)" font-size="15">D</text>
  <text x="196" y="148" fill="currentColor" font-size="13">O</text>
  <text x="196" y="200" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="214" y="124" fill="var(--accent)" font-size="14">2R</text>
  <text x="166" y="62" fill="var(--accent)" font-size="13">Â</text>
  <text x="264" y="98" fill="var(--accent)" font-size="13">D̂ = Â</text>
</svg>`;

const FIG_AMBIGUO = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="40" y1="190" x2="380" y2="190" stroke="currentColor" stroke-width="1.5"/>
  <path d="M60,190 A65,65 0 0 1 99.3,140 M240,190 A125,125 0 0 0 110.6,190" fill="none" stroke="var(--ink-2)" stroke-width="1" stroke-dasharray="3 4"/>
  <polygon points="40,190 229.4,190 170,80" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <line x1="170" y1="80" x2="110.6" y2="190" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="40" y1="190" x2="170" y2="80" stroke="currentColor" stroke-width="2"/>
  <circle cx="110.6" cy="190" r="3.5" fill="var(--accent)"/><circle cx="229.4" cy="190" r="3.5" fill="currentColor"/>
  <text x="24" y="206" fill="currentColor" font-size="15">A</text>
  <text x="166" y="72" fill="currentColor" font-size="15">C</text>
  <text x="100" y="210" fill="var(--accent)" font-size="14">B₁</text>
  <text x="224" y="210" fill="currentColor" font-size="14">B₂</text>
  <text x="90" y="128" fill="currentColor" font-size="14" font-style="italic">b</text>
  <text x="124" y="142" fill="var(--accent)" font-size="14" font-style="italic">a</text>
  <text x="206" y="134" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="68" y="184" fill="currentColor" font-size="12">Â</text>
</svg>`;

const FIG_MEDIANA = `<svg viewBox="0 0 370 220" xmlns="http://www.w3.org/2000/svg">
  <polygon points="150,40 40,190 330,190" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <line x1="150" y1="40" x2="185" y2="190" stroke="var(--accent)" stroke-width="2.5"/>
  <circle cx="185" cy="190" r="3.5" fill="var(--accent)"/>
  <path d="M175.5,149.4 A42,42 0 0 0 143,190" fill="none" stroke="var(--ink-2)" stroke-width="1.3"/>
  <text x="140" y="32" fill="currentColor" font-size="15">A</text>
  <text x="24" y="204" fill="currentColor" font-size="15">B</text>
  <text x="336" y="204" fill="currentColor" font-size="15">C</text>
  <text x="180" y="210" fill="var(--accent)" font-size="15">M</text>
  <text x="82" y="110" fill="currentColor" font-size="14" font-style="italic">c</text>
  <text x="248" y="110" fill="currentColor" font-size="14" font-style="italic">b</text>
  <text x="100" y="208" fill="currentColor" font-size="13">a/2</text>
  <text x="250" y="208" fill="currentColor" font-size="13">a/2</text>
  <text x="174" y="118" fill="var(--accent)" font-size="14" font-style="italic">mₐ</text>
  <text x="146" y="180" fill="var(--ink-2)" font-size="12">θ</text>
</svg>`;

export default {
  id: 'trigonometria',
  titulo: 'Trigonometria no triângulo: lei dos senos e lei dos cossenos',
  nivel: 3,
  duracao: 55,
  resumo: 'Seno, cosseno e tangente nascem da semelhança de triângulos retângulos; estendidos a ângulos obtusos, produzem a lei dos cossenos, a lei dos senos (com o raio circunscrito) e a fórmula da área com seno, que resolvem qualquer triângulo.',
  objetivos: [
    'Definir seno, cosseno e tangente de um ângulo agudo e entender por que só dependem do ângulo.',
    'Deduzir geometricamente os valores para $30^\\circ$, $45^\\circ$ e $60^\\circ$.',
    'Estender seno e cosseno a ângulos obtusos.',
    'Demonstrar e aplicar a lei dos cossenos e a lei dos senos (com $2R$).',
    'Calcular áreas com $\\frac12 bc\\,\\mathrm{sen}\\,A$, medianas (Apolônio) e reconhecer o caso ambíguo LLA.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Da semelhança às razões trigonométricas',
      md: R`Imagine dois triângulos retângulos com o mesmo ângulo agudo $\alpha$ — um pequeno, desenhado no caderno, e um enorme, formado por um prédio, sua sombra e o raio de sol. Pelo caso **AA** eles são semelhantes. Então as **razões** entre lados correspondentes são iguais: "cateto oposto ÷ hipotenusa" dá o mesmo número nos dois.

Isso é extraordinário: essa razão **não depende do tamanho do triângulo, só do ângulo**. Dá para dar nome a ela e tabelá-la. É assim que nasce a trigonometria — "medida de triângulos" — e é por isso que ela permite medir alturas de prédios, larguras de rios e distâncias até estrelas sem sair do lugar.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Seno, cosseno e tangente de um ângulo agudo',
      md: R`Num triângulo retângulo com ângulo agudo $\alpha$:
$$\sen\alpha = \frac{\text{cateto oposto}}{\text{hipotenusa}}, \qquad \cos\alpha = \frac{\text{cateto adjacente}}{\text{hipotenusa}}, \qquad \tg\alpha = \frac{\text{cateto oposto}}{\text{cateto adjacente}}.$$
Como os catetos são menores que a hipotenusa, $0 < \sen\alpha < 1$ e $0 < \cos\alpha < 1$ para $\alpha$ agudo. A tangente pode ser qualquer número positivo.`,
    },
    { tipo: 'figura', svg: FIG_RAZOES, legenda: 'Os nomes dos lados dependem do ângulo de referência $\\alpha$: o cateto oposto "olha" para $\\alpha$; o adjacente "encosta" nele.' },
    {
      tipo: 'teorema',
      titulo: 'Relações básicas',
      md: R`Para todo ângulo agudo $\alpha$:
$$\sen^2\alpha + \cos^2\alpha = 1, \qquad \tg\alpha = \frac{\sen\alpha}{\cos\alpha}, \qquad \sen(90^\circ - \alpha) = \cos\alpha, \qquad \cos(90^\circ - \alpha) = \sen\alpha.$$`,
      prova: R`Tome o triângulo retângulo com hipotenusa $a$, cateto oposto $p$ e cateto adjacente $q$ a $\alpha$.

- **Relação fundamental:** $\sen^2\alpha + \cos^2\alpha = \dfrac{p^2}{a^2} + \dfrac{q^2}{a^2} = \dfrac{p^2 + q^2}{a^2} = 1$, por Pitágoras. Ou seja, *a relação fundamental é Pitágoras disfarçado*.
- **Tangente:** $\dfrac{\sen\alpha}{\cos\alpha} = \dfrac{p/a}{q/a} = \dfrac{p}{q} = \tg\alpha$.
- **Complementares:** o outro ângulo agudo é $90^\circ - \alpha$. Para ele, o cateto oposto é $q$ e o adjacente é $p$ (os papéis se trocam). Logo $\sen(90^\circ - \alpha) = \dfrac{q}{a} = \cos\alpha$, e analogamente para o cosseno. (Daí o nome: **co**-seno = seno do **co**mplementar.) $\blacksquare$`,
    },
    {
      tipo: 'texto',
      titulo: 'Os ângulos notáveis, sem decorar',
      md: R`Os valores para $30^\circ$, $45^\circ$ e $60^\circ$ saem de duas figuras simples.

**$45^\circ$ — metade de um quadrado.** A diagonal de um quadrado de lado $\ell$ mede $\ell\sqrt2$ e forma $45^\circ$ com os lados. Então
$$\sen 45^\circ = \cos 45^\circ = \frac{\ell}{\ell\sqrt2} = \frac{\sqrt2}{2}, \qquad \tg 45^\circ = 1.$$

**$30^\circ$ e $60^\circ$ — metade de um triângulo equilátero.** A altura de um equilátero de lado $\ell$ divide-o em dois triângulos retângulos com ângulos $30^\circ$ (no topo), $60^\circ$ (na base), hipotenusa $\ell$, cateto menor $\frac{\ell}{2}$ e altura $\frac{\ell\sqrt3}{2}$. Então
$$\sen 30^\circ = \cos 60^\circ = \frac12, \qquad \sen 60^\circ = \cos 30^\circ = \frac{\sqrt3}{2}, \qquad \tg 30^\circ = \frac{\sqrt3}{3}, \quad \tg 60^\circ = \sqrt3.$$

| | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sen$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ |
| $\cos$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ |
| $\tg$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ |

Macete: a linha do seno é $\frac{\sqrt1}{2}, \frac{\sqrt2}{2}, \frac{\sqrt3}{2}$; a do cosseno é a mesma, de trás para frente.`,
    },
    { tipo: 'figura', svg: FIG_NOTAVEIS, legenda: 'Metade do quadrado dá $45^\\circ$; metade do triângulo equilátero dá $30^\\circ$ e $60^\\circ$.' },
    {
      tipo: 'quiz',
      pergunta: R`Um poste projeta uma sombra de $6\,\text{m}$ quando os raios de sol fazem $60^\circ$ com o chão. A altura do poste é:`,
      opcoes: [R`$3\,\text{m}$`, R`$2\sqrt3\,\text{m}$`, R`$6\sqrt3\,\text{m}$`, R`$12\,\text{m}$`],
      correta: 2,
      explicacao: R`$\tg 60^\circ = \dfrac{h}{6}$, logo $h = 6\sqrt3\,\text{m}$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Seno e cosseno de ângulos obtusos (e do reto)',
      md: R`Num triângulo pode haver um ângulo obtuso, e lá não existe "cateto oposto". Para as fórmulas continuarem funcionando, **definimos**, para $0^\circ < \theta < 180^\circ$:
$$\sen(180^\circ - \theta) = \sen\theta, \qquad \cos(180^\circ - \theta) = -\cos\theta, \qquad \sen 90^\circ = 1, \quad \cos 90^\circ = 0.$$
Quem conhece o **círculo trigonométrico** reconhece aqui as coordenadas $(\cos\theta, \sen\theta)$ do ponto do círculo unitário: ao refletir o ponto no eixo vertical, a abscissa troca de sinal e a ordenada fica igual.

Consequências importantes:
- o seno de qualquer ângulo de um triângulo é **positivo**;
- o cosseno é **positivo** para ângulo agudo, **zero** para reto e **negativo** para obtuso. O **sinal do cosseno classifica o ângulo**.

Exemplos: $\sen 120^\circ = \frac{\sqrt3}{2}$, $\cos 120^\circ = -\frac12$, $\sen 135^\circ = \frac{\sqrt2}{2}$, $\cos 135^\circ = -\frac{\sqrt2}{2}$, $\sen 150^\circ = \frac12$, $\cos 150^\circ = -\frac{\sqrt3}{2}$.

Por que essa escolha? Veremos já: é exatamente a que faz a lei dos cossenos, a lei dos senos e a fórmula da área valerem **com um único enunciado** para todos os triângulos.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Lei dos cossenos',
      md: R`Em todo triângulo $ABC$, com $a = BC$, $b = CA$, $c = AB$:
$$a^2 = b^2 + c^2 - 2bc\cos A.$$
(E analogamente $b^2 = a^2 + c^2 - 2ac\cos B$, $c^2 = a^2 + b^2 - 2ab\cos C$.) É um "Pitágoras corrigido": o termo $-2bc\cos A$ mede o quanto o ângulo $A$ se afasta de $90^\circ$.`,
      prova: R`Seja $H$ o pé da perpendicular de $C$ sobre a reta $AB$, $h = CH$ e $x = AH$ (veja a figura).

**Caso 1: $A$ agudo.** No triângulo retângulo $AHC$: $x = b\cos A$ e $h^2 = b^2 - x^2$. O ponto $H$ está na semirreta $AB$, e $BH = |c - x|$. Pitágoras em $BHC$:
$$a^2 = h^2 + (c - x)^2 = b^2 - x^2 + c^2 - 2cx + x^2 = b^2 + c^2 - 2cx = b^2 + c^2 - 2bc\cos A.$$

**Caso 2: $A$ obtuso.** Agora $H$ cai no prolongamento de $BA$ além de $A$. No triângulo $AHC$, o ângulo em $A$ é $180^\circ - A$ (agudo), então $x = b\cos(180^\circ - A) = -b\cos A$. Como $BH = c + x$:
$$a^2 = h^2 + (c + x)^2 = b^2 + c^2 + 2cx = b^2 + c^2 - 2bc\cos A.$$
Repare: foi **justamente** a definição $\cos(180^\circ - A) = -\cos A$ que fez a fórmula sair igual!

**Caso 3: $A$ reto.** $\cos A = 0$ e a fórmula vira Pitágoras. $\blacksquare$`,
    },
    { tipo: 'figura', svg: FIG_LEICOS, legenda: 'Na prova da lei dos cossenos, o pé $H$ da altura cai dentro da semirreta $AB$ (ângulo agudo) ou no prolongamento (ângulo obtuso).' },
    { tipo: 'widget', widget: 'LeiCossenos' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — lado oposto a um ângulo conhecido',
      md: R`Num triângulo, $b = 5$, $c = 8$ e $A = 60^\circ$. Calcule $a$ e o cosseno do ângulo $B$.`,
      solucao: R`**Passo 1:** $a^2 = 5^2 + 8^2 - 2\cdot5\cdot8\cdot\cos60^\circ = 25 + 64 - 80\cdot\frac12 = 49$, logo $a = 7$.

**Passo 2:** isolando o cosseno na lei dos cossenos para o ângulo $B$:
$$\cos B = \frac{a^2 + c^2 - b^2}{2ac} = \frac{49 + 64 - 25}{2\cdot7\cdot8} = \frac{88}{112} = \frac{11}{14}.$$
Como $\cos B > 0$, $B$ é agudo.

**Lição:** a lei dos cossenos serve nos dois sentidos — dados dois lados e o ângulo entre eles, achamos o terceiro lado (LAL); dados os três lados, achamos qualquer ângulo (LLL).`,
    },
    {
      tipo: 'quiz',
      pergunta: R`Num triângulo de lados $4$, $5$ e $6$, o cosseno do maior ângulo vale:`,
      opcoes: [R`$\frac18$`, R`$-\frac18$`, R`$\frac34$`, R`$\frac{9}{16}$`],
      correta: 0,
      explicacao: R`O maior ângulo é oposto ao lado $6$: $\cos\theta = \dfrac{16 + 25 - 36}{2\cdot4\cdot5} = \dfrac{5}{40} = \dfrac18 > 0$. Logo o triângulo é acutângulo.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Lei dos senos',
      md: R`Em todo triângulo $ABC$ inscrito numa circunferência de raio $R$:
$$\frac{a}{\sen A} = \frac{b}{\sen B} = \frac{c}{\sen C} = 2R.$$
Ou seja, os lados são proporcionais aos senos dos ângulos opostos, e a constante de proporcionalidade é o **diâmetro** da circunferência circunscrita.`,
      prova: R`Basta provar $a = 2R\sen A$ (os outros lados são análogos). Seja $O$ o circuncentro e $D$ o ponto diametralmente oposto a $B$, de modo que $BD = 2R$. Como $BD$ é diâmetro, o ângulo inscrito $\angle BCD$ é **reto** (enxerga uma semicircunferência — módulo do círculo).

**Caso 1: $A$ agudo.** $A$ e $D$ ficam do mesmo lado da corda $BC$, então $\angle BDC = \angle BAC = A$ (ângulos inscritos que enxergam o mesmo arco $BC$). No triângulo retângulo $BCD$: $BC = BD\cdot\sen\angle BDC$, isto é, $a = 2R\sen A$.

**Caso 2: $A$ obtuso.** Agora $A$ e $D$ ficam em lados opostos de $BC$, e $ABDC$ é um quadrilátero inscrito: $\angle BDC = 180^\circ - A$. Então $a = 2R\sen(180^\circ - A) = 2R\sen A$ — de novo, graças à definição $\sen(180^\circ - A) = \sen A$.

**Caso 3: $A$ reto.** Então $BC$ é diâmetro: $a = 2R = 2R\sen 90^\circ$. $\blacksquare$`,
    },
    { tipo: 'figura', svg: FIG_LEISENOS, legenda: 'Prova da lei dos senos: $BD$ é diâmetro, o triângulo $BCD$ é retângulo em $C$ e $\\hat D = \\hat A$ (mesmo arco $BC$). Logo $a = 2R\\,\\mathrm{sen}\\,A$.' },
    { tipo: 'widget', widget: 'LeiSenos' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — resolvendo um triângulo (ALA)',
      md: R`Num triângulo, $a = 10$, $A = 30^\circ$ e $B = 45^\circ$. Calcule o raio $R$ da circunferência circunscrita e os lados $b$ e $c$.`,
      solucao: R`**Passo 1 (o diâmetro):** $2R = \dfrac{a}{\sen A} = \dfrac{10}{1/2} = 20$, logo $R = 10$.

**Passo 2 (lado $b$):** $b = 2R\sen B = 20\cdot\frac{\sqrt2}{2} = 10\sqrt2$.

**Passo 3 (ângulo $C$ e lado $c$):** $C = 180^\circ - 30^\circ - 45^\circ = 105^\circ$ e $\sen105^\circ = \sen75^\circ = \sen(45^\circ + 30^\circ) = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{\sqrt2}{2}\cdot\frac12 = \frac{\sqrt6 + \sqrt2}{4}$. Logo $c = 20\cdot\frac{\sqrt6 + \sqrt2}{4} = 5(\sqrt6 + \sqrt2)$.`,
    },
    {
      tipo: 'quiz',
      pergunta: R`Um triângulo tem um lado de medida $6$ oposto a um ângulo de $60^\circ$. O raio da circunferência circunscrita é:`,
      opcoes: [R`$3$`, R`$2\sqrt3$`, R`$4\sqrt3$`, R`$6$`],
      correta: 1,
      explicacao: R`$2R = \dfrac{6}{\sen60^\circ} = \dfrac{6}{\sqrt3/2} = \dfrac{12}{\sqrt3} = 4\sqrt3$, logo $R = 2\sqrt3$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Área com seno e a fórmula abc/4R',
      md: R`A área $S$ de um triângulo é metade do produto de dois lados pelo seno do ângulo entre eles:
$$S = \frac12\,bc\,\sen A = \frac12\,ac\,\sen B = \frac12\,ab\,\sen C.$$
Combinando com a lei dos senos: $\boxed{S = \dfrac{abc}{4R}}$.`,
      prova: R`Tome $AB = c$ como base. A altura correspondente é $h = CH$, com $H$ o pé da perpendicular de $C$ sobre a reta $AB$. No triângulo retângulo $AHC$: se $A$ é agudo, $h = b\sen A$; se $A$ é obtuso, o ângulo em $A$ desse triângulo é $180^\circ - A$ e $h = b\sen(180^\circ - A) = b\sen A$; se $A$ é reto, $h = b = b\sen A$. Em todos os casos, $S = \frac12\,c\,h = \frac12\,bc\sen A$.

Pela lei dos senos, $\sen A = \dfrac{a}{2R}$; substituindo, $S = \dfrac12\,bc\cdot\dfrac{a}{2R} = \dfrac{abc}{4R}$. $\blacksquare$`,
    },
    {
      tipo: 'atencao',
      titulo: 'O caso ambíguo (LLA)',
      md: R`Conhecer **dois lados e um ângulo que não está entre eles** pode não determinar o triângulo! Dados $b$, $a$ e o ângulo agudo $A$ (oposto a $a$), trace o lado $AC = b$ e uma circunferência de centro $C$ e raio $a$; o vértice $B$ é onde ela corta a reta suporte do outro lado. A distância de $C$ a essa reta é $b\sen A$. Assim:
- $a < b\sen A$: **nenhum** triângulo;
- $a = b\sen A$: **um** (retângulo em $B$);
- $b\sen A < a < b$: **dois** triângulos ($B_1$ e $B_2$ na figura, com ângulos $B$ suplementares);
- $a \ge b$: **um** triângulo.

Na lei dos senos isso aparece assim: $\sen B = \dfrac{b\sen A}{a}$ tem **duas** soluções em $(0^\circ, 180^\circ)$, $B$ e $180^\circ - B$. Sempre verifique se as duas cabem no triângulo (a soma dos ângulos tem de ser menor que $180^\circ$). É por isso que LLA **não** é caso de congruência.`,
    },
    { tipo: 'figura', svg: FIG_AMBIGUO, legenda: 'Caso ambíguo: com $b\\,\\mathrm{sen}\\,A < a < b$, a circunferência de centro $C$ e raio $a$ corta a reta em dois pontos, $B_1$ e $B_2$.' },
    {
      tipo: 'quiz',
      pergunta: R`Quantos triângulos $ABC$ existem com $b = 6$, $a = 3$ e $A = 30^\circ$?`,
      opcoes: ['nenhum', 'exatamente um', 'exatamente dois', 'infinitos'],
      correta: 1,
      explicacao: R`$b\sen A = 6\cdot\frac12 = 3 = a$: a circunferência é tangente à reta. Há um único triângulo, retângulo em $B$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — o comprimento da mediana (Apolônio)',
      md: R`Seja $M$ o ponto médio de $BC$ e $m_a = AM$ a mediana relativa ao lado $a$. Prove que
$$m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$$
e calcule $m_a$ para $a = 8$, $b = 7$, $c = 9$.`,
      solucao: R`**Passo 1 — dois triângulos com ângulos suplementares em $M$.** Seja $\theta = \angle AMB$. Então $\angle AMC = 180^\circ - \theta$ e $\cos\angle AMC = -\cos\theta$.

**Passo 2 — lei dos cossenos em cada um** (com $BM = MC = \frac a2$):
$$c^2 = m_a^2 + \frac{a^2}{4} - a\,m_a\cos\theta, \qquad b^2 = m_a^2 + \frac{a^2}{4} + a\,m_a\cos\theta.$$

**Passo 3 — somar** (os termos com $\cos\theta$ se cancelam):
$$b^2 + c^2 = 2m_a^2 + \frac{a^2}{2} \;\Longrightarrow\; m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}.$$

**Passo 4 — números:** $m_a^2 = \dfrac{2\cdot49 + 2\cdot81 - 64}{4} = \dfrac{196}{4} = 49$, logo $m_a = 7$.

*Bônus:* num paralelogramo de lados $b, c$ e diagonais $d_1, d_2$, as diagonais se cortam ao meio; aplicando Apolônio obtém-se a **lei do paralelogramo** $d_1^2 + d_2^2 = 2(b^2 + c^2)$.`,
    },
    { tipo: 'figura', svg: FIG_MEDIANA, legenda: 'Mediana $AM$: os ângulos $\\theta$ e $180^\\circ - \\theta$ em $M$ têm cossenos opostos, o que faz os termos se cancelarem.' },
    {
      tipo: 'dica',
      md: R`**Qual lei usar?**
- Conheço **dois lados e o ângulo entre eles** (LAL) ou **os três lados** (LLL): **lei dos cossenos**.
- Conheço **dois ângulos e um lado** (ALA, LAA), ou o problema fala em **circunferência circunscrita**: **lei dos senos**.
- Conheço **dois lados e um ângulo oposto a um deles** (LLA): lei dos senos, mas cuidado com o caso ambíguo (ou lei dos cossenos, que vira uma equação do $2^\circ$ grau no lado desconhecido — duas raízes positivas = dois triângulos).
- Pediram **área** com um ângulo: $\frac12 bc\sen A$. Pediram $R$ com os três lados: $R = \frac{abc}{4S}$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Seno, cosseno e tangente são razões entre lados do triângulo retângulo que dependem só do ângulo (semelhança)', termos: ['seno', 'cosseno', 'tangente', 'cateto oposto', 'hipotenusa', 'semelhanca'] },
    { ideia: 'Relação fundamental sen² + cos² = 1 (é Pitágoras) e valores notáveis de 30°, 45°, 60°', termos: ['sen^2', 'sen²', 'relacao fundamental', '30', '45', '60'] },
    { ideia: 'Para ângulo obtuso: sen(180° − x) = sen x e cos(180° − x) = −cos x; o sinal do cosseno classifica o ângulo', termos: ['obtuso', '180', 'suplementar', 'cosseno negativo'] },
    { ideia: 'Lei dos cossenos: a² = b² + c² − 2bc cos A (Pitágoras corrigido)', termos: ['lei dos cossenos', '2bc', 'cos a'] },
    { ideia: 'Lei dos senos: a/sen A = b/sen B = c/sen C = 2R (diâmetro da circunscrita)', termos: ['lei dos senos', '2r', 'circunscrita', 'diametro'] },
    { ideia: 'Área S = ½ bc sen A e S = abc/4R', termos: ['area', 'bc sen', 'abc/4r', 'metade'] },
    { ideia: 'Caso ambíguo LLA: dois lados e um ângulo oposto podem dar zero, um ou dois triângulos', termos: ['ambiguo', 'lla', 'dois triangulos'] },
    { ideia: 'Mediana (Apolônio): m² = (2b² + 2c² − a²)/4', termos: ['mediana', 'apolonio', '2b^2', '2b²'] },
  ],
  questoes: [
    {
      id: 'ge-trig-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: R`O valor de $\sen 30^\circ + \cos 60^\circ$ é:`,
      opcoes: ['$1$', R`$\frac12$`, R`$\sqrt3$`, R`$\frac{\sqrt3}{2}$`, R`$\frac{1 + \sqrt3}{2}$`], correta: 0,
      solucao: R`$\sen30^\circ = \frac12$ e $\cos60^\circ = \frac12$; soma $= 1$.`,
    },
    {
      id: 'ge-trig-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: R`Num triângulo retângulo como o da figura, a hipotenusa $AB$ mede $12$ e $\alpha = 30^\circ$. Quanto mede o cateto oposto a $\alpha$?`,
      figura: FIG_RAZOES, resposta: 6,
      solucao: R`$BC = AB\cdot\sen30^\circ = 12\cdot\frac12 = 6$.`,
    },
    {
      id: 'ge-trig-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: R`O valor de $\tg 60^\circ$ é:`,
      opcoes: [R`$\sqrt3$`, R`$\frac{\sqrt3}{3}$`, R`$\frac{\sqrt3}{2}$`, R`$\frac12$`, '$2$'], correta: 0,
      solucao: R`$\tg60^\circ = \dfrac{\sen60^\circ}{\cos60^\circ} = \dfrac{\sqrt3/2}{1/2} = \sqrt3$.`,
    },
    {
      id: 'ge-trig-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: R`Num triângulo $ABC$, $b = 3$, $c = 5$ e $A = 120^\circ$. Quanto mede $a$?`,
      resposta: 7,
      solucao: R`$a^2 = 9 + 25 - 2\cdot3\cdot5\cdot\cos120^\circ = 34 - 30\cdot\left(-\frac12\right) = 34 + 15 = 49$, logo $a = 7$.`,
    },
    {
      id: 'ge-trig-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: R`Num triângulo de lados $5$, $6$ e $7$, o cosseno do maior ângulo é:`,
      opcoes: [R`$\frac15$`, R`$-\frac15$`, R`$\frac27$`, R`$\frac{19}{35}$`, R`$\frac17$`], correta: 0,
      solucao: R`O maior ângulo é oposto ao lado $7$: $\cos\theta = \dfrac{25 + 36 - 49}{2\cdot5\cdot6} = \dfrac{12}{60} = \dfrac15$.`,
    },
    {
      id: 'ge-trig-q06', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: R`Num triângulo, o lado $a = 6$ é oposto ao ângulo $A = 30^\circ$. Quanto mede o raio da circunferência circunscrita?`,
      resposta: 6,
      solucao: R`$2R = \dfrac{a}{\sen A} = \dfrac{6}{1/2} = 12$, logo $R = 6$.`,
    },
    {
      id: 'ge-trig-q07', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: R`Dois lados de um triângulo medem $8$ e $10$ e formam um ângulo de $150^\circ$. Qual é a área do triângulo?`,
      resposta: 20,
      solucao: R`$S = \frac12\cdot8\cdot10\cdot\sen150^\circ = 40\cdot\frac12 = 20$.`,
    },
    {
      id: 'ge-trig-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: R`O raio da circunferência circunscrita a um triângulo de lados $13$, $14$ e $15$ é:`,
      opcoes: [R`$\frac{65}{8}$`, R`$\frac{65}{4}$`, '$7$', '$8$', R`$\frac{21}{2}$`], correta: 0,
      solucao: R`Por Heron, $p = 21$ e $S = \sqrt{21\cdot8\cdot7\cdot6} = \sqrt{7056} = 84$. Então $R = \dfrac{abc}{4S} = \dfrac{13\cdot14\cdot15}{336} = \dfrac{2730}{336} = \dfrac{65}{8}$.`,
    },
    {
      id: 'ge-trig-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: R`Quantos triângulos $ABC$ (não congruentes) existem com $a = 6$, $b = 8$ e $A = 30^\circ$?`,
      opcoes: ['nenhum', 'exatamente um', 'exatamente dois', 'infinitos', 'depende da unidade de medida'], correta: 2,
      solucao: R`$b\sen A = 8\cdot\frac12 = 4$ e $4 < a = 6 < b = 8$: caso ambíguo com duas soluções. De fato $\sen B = \frac{8\cdot(1/2)}{6} = \frac23$ admite $B$ agudo e $B' = 180^\circ - B$ obtuso; como $B' \approx 138{,}2^\circ$ e $A + B' < 180^\circ$, ambos servem.`,
    },
    {
      id: 'ge-trig-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: R`Num triângulo de lados $a = 6$, $b = 5$ e $c = 7$, a mediana relativa ao lado $a$ mede:`,
      opcoes: [R`$2\sqrt7$`, R`$\sqrt{19}$`, R`$2\sqrt6$`, '$5$', R`$\sqrt{37}$`], correta: 0,
      solucao: R`$m_a^2 = \dfrac{2\cdot25 + 2\cdot49 - 36}{4} = \dfrac{112}{4} = 28$, logo $m_a = 2\sqrt7$.`,
    },
    {
      id: 'ge-trig-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: R`O valor de $\sen120^\circ + \cos150^\circ$ é:`,
      opcoes: ['$0$', R`$\sqrt3$`, '$1$', R`$-\sqrt3$`, R`$\frac12$`], correta: 0,
      solucao: R`$\sen120^\circ = \sen60^\circ = \frac{\sqrt3}{2}$ e $\cos150^\circ = -\cos30^\circ = -\frac{\sqrt3}{2}$. Soma: $0$.`,
    },
    {
      id: 'ge-trig-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: R`Um paralelogramo tem lados de medidas $3$ e $5$, e um de seus ângulos mede $120^\circ$. Quanto mede a maior diagonal?`,
      resposta: 7,
      solucao: R`A maior diagonal é oposta ao ângulo obtuso: $d^2 = 9 + 25 - 2\cdot3\cdot5\cos120^\circ = 34 + 15 = 49$, logo $d = 7$. (A outra: $d'^2 = 34 - 15 = 19$.)`,
    },
    {
      id: 'ge-trig-q13', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: R`Do ponto $P$ no chão, vê-se o topo de uma torre sob ângulo de elevação de $30^\circ$. Andando $20\,\text{m}$ em direção à torre, o ângulo passa a $60^\circ$. Qual a altura da torre, em metros? (Responda com duas casas decimais.)`,
      resposta: 17.32, tolerancia: 0.05,
      solucao: R`Seja $d$ a distância final à torre e $h$ a altura. $h = d\tg60^\circ = d\sqrt3$ e $h = (d + 20)\tg30^\circ = \frac{d + 20}{\sqrt3}$. Igualando: $3d = d + 20$, $d = 10$ e $h = 10\sqrt3 \approx 17{,}32\,\text{m}$. (Outro olhar: o triângulo formado por $P$, o segundo ponto e o topo é isósceles, pois seus ângulos são $30^\circ$, $120^\circ$, $30^\circ$; logo a distância do segundo ponto ao topo é $20$, e $h = 20\sen60^\circ = 10\sqrt3$.)`,
    },
    {
      id: 'ge-trig-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: R`Num triângulo $ABC$, $AB = 2$, $AC = 3$ e $\angle A = 60^\circ$. O raio da circunferência circunscrita é:`,
      opcoes: [R`$\frac{\sqrt{21}}{3}$`, R`$\sqrt7$`, R`$\frac{\sqrt{21}}{6}$`, R`$\frac{2\sqrt7}{3}$`, R`$\sqrt3$`], correta: 0,
      solucao: R`Lei dos cossenos: $BC^2 = 4 + 9 - 2\cdot2\cdot3\cdot\frac12 = 7$, $BC = \sqrt7$. Lei dos senos: $2R = \dfrac{\sqrt7}{\sqrt3/2} = \dfrac{2\sqrt7}{\sqrt3}$, logo $R = \dfrac{\sqrt7}{\sqrt3} = \dfrac{\sqrt{21}}{3}$.`,
    },
    {
      id: 'ge-trig-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: R`Seja $ABC$ um triângulo com $a = BC$, $b = CA$, $c = AB$. Demonstre a lei dos cossenos $a^2 = b^2 + c^2 - 2bc\cos A$, tratando separadamente os casos em que o ângulo $A$ é agudo e obtuso (veja a figura).`,
      figura: FIG_LEICOS,
      valor: 1.25,
      solucao: R`Seja $H$ o pé da perpendicular de $C$ à reta $AB$, $h = CH$, $x = AH$.

**$A$ agudo:** $H$ está na semirreta $AB$; no triângulo $AHC$, $x = b\cos A$ e $h^2 = b^2 - x^2$. Como $BH = |c - x|$, Pitágoras em $BHC$ dá $a^2 = h^2 + (c - x)^2 = b^2 + c^2 - 2cx = b^2 + c^2 - 2bc\cos A$.

**$A$ obtuso:** $H$ está no prolongamento de $BA$ além de $A$; em $AHC$ o ângulo em $A$ é $180^\circ - A$, logo $x = b\cos(180^\circ - A) = -b\cos A$. Como $BH = c + x$: $a^2 = h^2 + (c + x)^2 = b^2 + c^2 + 2cx = b^2 + c^2 - 2bc\cos A$.

**$A$ reto:** $\cos A = 0$ e a fórmula é o Teorema de Pitágoras. $\blacksquare$`,
      rubrica: [
        '0,25: traça a altura e identifica a posição de H em cada caso',
        '0,5: caso agudo completo (x = b cos A, Pitágoras duas vezes)',
        '0,375: caso obtuso completo, usando cos(180° − A) = −cos A',
        '0,125: menciona o caso reto (Pitágoras)',
      ],
    },
    {
      id: 'ge-trig-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: R`Seja $ABC$ um triângulo inscrito numa circunferência de centro $O$ e raio $R$. Prove que $\dfrac{a}{\sen A} = 2R$, considerando os casos $A$ agudo, reto e obtuso.`,
      figura: FIG_LEISENOS,
      valor: 1.25,
      solucao: R`Seja $D$ o ponto diametralmente oposto a $B$; então $BD = 2R$ e $\angle BCD = 90^\circ$ (inscrito numa semicircunferência).

**$A$ agudo:** $A$ e $D$ estão no mesmo arco determinado por $BC$, logo $\angle BDC = \angle BAC = A$ (inscritos no mesmo arco). No triângulo retângulo $BCD$: $a = BC = BD\sen\angle BDC = 2R\sen A$.

**$A$ obtuso:** $A$ e $D$ estão em arcos opostos; $ABDC$ é inscritível, então $\angle BDC = 180^\circ - A$ e $a = 2R\sen(180^\circ - A) = 2R\sen A$.

**$A$ reto:** $BC$ é um diâmetro, $a = 2R = 2R\sen90^\circ$.

Em todos os casos $\dfrac{a}{\sen A} = 2R$. $\blacksquare$`,
      rubrica: [
        '0,25: constrói o diâmetro BD e justifica que BCD é retângulo em C',
        '0,5: caso agudo: ângulos inscritos no mesmo arco e razão seno no triângulo BCD',
        '0,375: caso obtuso via quadrilátero inscrito e sen(180° − A) = sen A',
        '0,125: caso reto',
      ],
    },
    {
      id: 'ge-trig-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: R`Seja $ABC$ um triângulo de área $S$, inscrito numa circunferência de raio $R$.`,
      itens: [
        { enunciado: R`(a) Prove que $S = \frac12\,bc\sen A$.`, valor: 0.625,
          solucao: R`Base $AB = c$ e altura $h = CH$ ($H$ pé da perpendicular de $C$ à reta $AB$). Se $A$ é agudo, no triângulo retângulo $AHC$ temos $h = b\sen A$. Se $A$ é obtuso, o ângulo em $A$ de $AHC$ é $180^\circ - A$ e $h = b\sen(180^\circ - A) = b\sen A$. Se $A$ é reto, $h = b$ e $\sen A = 1$. Logo $S = \frac12 c h = \frac12 bc\sen A$.` },
        { enunciado: R`(b) Usando a lei dos senos, conclua que $abc = 4RS$.`, valor: 0.375,
          solucao: R`Pela lei dos senos, $\sen A = \frac{a}{2R}$. Substituindo em (a): $S = \frac12 bc\cdot\frac{a}{2R} = \frac{abc}{4R}$, isto é, $abc = 4RS$.` },
        { enunciado: R`(c) Calcule $R$ para o triângulo de lados $6$, $8$ e $10$ e interprete o resultado.`, valor: 0.25,
          solucao: R`O triângulo é retângulo ($36 + 64 = 100$), com $S = \frac{6\cdot8}{2} = 24$. Então $R = \frac{6\cdot8\cdot10}{4\cdot24} = \frac{480}{96} = 5$: metade da hipotenusa, como esperado (a hipotenusa é diâmetro da circunscrita).` },
      ],
      valor: 1.25,
      solucao: R`Ver itens.`,
      rubrica: [
        '0,375: expressa a altura como b sen A no caso agudo',
        '0,25: trata o caso obtuso (e reto) usando sen(180° − A) = sen A',
        '0,375: substitui sen A = a/(2R) e conclui abc = 4RS',
        '0,25: calcula R = 5 e relaciona com a hipotenusa',
      ],
    },
    {
      id: 'ge-trig-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: R`Seja $ABC$ um triângulo e $M$ o ponto médio de $BC$ (veja a figura).`,
      figura: FIG_MEDIANA,
      itens: [
        { enunciado: R`(a) Prove que $AM^2 = \dfrac{2b^2 + 2c^2 - a^2}{4}$.`, valor: 0.75,
          solucao: R`Seja $\theta = \angle AMB$; então $\angle AMC = 180^\circ - \theta$. Lei dos cossenos em $ABM$ e $ACM$ (com $BM = MC = \frac a2$, $m = AM$): $c^2 = m^2 + \frac{a^2}{4} - am\cos\theta$ e $b^2 = m^2 + \frac{a^2}{4} + am\cos\theta$ (pois $\cos(180^\circ - \theta) = -\cos\theta$). Somando: $b^2 + c^2 = 2m^2 + \frac{a^2}{2}$, donde $m^2 = \frac{2b^2 + 2c^2 - a^2}{4}$.` },
        { enunciado: R`(b) Deduza que, num paralelogramo de lados $x$, $y$ e diagonais $d_1$, $d_2$, vale $d_1^2 + d_2^2 = 2(x^2 + y^2)$.`, valor: 0.5,
          solucao: R`Seja $PQRS$ o paralelogramo com $PQ = x$, $PS = y$, diagonais $PR = d_1$ e $QS = d_2$, que se cortam no ponto médio $O$ de ambas. No triângulo $PQS$ (lados $x$, $y$, $d_2$), $PO$ é a mediana relativa a $QS$ e mede $\frac{d_1}{2}$. Por (a): $\frac{d_1^2}{4} = \frac{2x^2 + 2y^2 - d_2^2}{4}$, isto é, $d_1^2 + d_2^2 = 2(x^2 + y^2)$.` },
      ],
      valor: 1.25,
      solucao: R`Ver itens. O truque central é usar os ângulos suplementares em $M$, cujos cossenos são opostos.`,
      rubrica: [
        '0,25: aplica a lei dos cossenos nos dois triângulos ABM e ACM',
        '0,25: usa cos(180° − θ) = −cos θ',
        '0,25: soma e isola AM²',
        '0,25: identifica a mediana no paralelogramo (diagonais se bissectam)',
        '0,25: conclui a lei do paralelogramo',
      ],
    },
    {
      id: 'ge-trig-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: R`Num triângulo $ABC$ sem ângulos retos, sabe-se que $\dfrac{a}{\cos A} = \dfrac{b}{\cos B}$. Prove que o triângulo é isósceles.`,
      valor: 1.0,
      solucao: R`Pela lei dos senos, $a = 2R\sen A$ e $b = 2R\sen B$. Substituindo: $\dfrac{2R\sen A}{\cos A} = \dfrac{2R\sen B}{\cos B}$, ou seja, $\tg A = \tg B$.

Como $A, B \in (0^\circ, 180^\circ)$ e nenhum é reto: se $\tg A = \tg B > 0$, ambos são agudos; se $\tg A = \tg B < 0$, ambos seriam obtusos, o que é impossível num triângulo. Logo ambos são agudos, e a tangente é injetora (crescente) em $(0^\circ, 90^\circ)$. Portanto $A = B$, e o triângulo é isósceles com $a = b$. $\blacksquare$`,
      rubrica: [
        '0,25: usa a lei dos senos para trocar lados por senos',
        '0,25: obtém tg A = tg B',
        '0,25: descarta o caso de dois ângulos obtusos',
        '0,25: usa a injetividade da tangente em (0°, 90°) para concluir A = B',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Razões trigonométricas', md: R`$\sen\alpha = \frac{\text{op}}{\text{hip}}$, $\cos\alpha = \frac{\text{adj}}{\text{hip}}$, $\tg\alpha = \frac{\text{op}}{\text{adj}}$ (ângulo agudo de triângulo retângulo).` },
      { nome: 'Ângulos obtusos', md: R`$\sen(180^\circ - \theta) = \sen\theta$, $\cos(180^\circ - \theta) = -\cos\theta$; $\sen90^\circ = 1$, $\cos90^\circ = 0$.` },
      { nome: 'Raio circunscrito', md: R`$R$ = raio da circunferência que passa pelos três vértices (centro no circuncentro).` },
      { nome: 'Mediana', md: R`$m_a$ = segmento do vértice $A$ ao ponto médio de $BC$.` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Notáveis', md: R`$\sen30^\circ = \frac12$, $\sen45^\circ = \frac{\sqrt2}{2}$, $\sen60^\circ = \frac{\sqrt3}{2}$; $\cos$ na ordem inversa; $\tg30^\circ = \frac{\sqrt3}{3}$, $\tg45^\circ = 1$, $\tg60^\circ = \sqrt3$.` },
      { tipo: 'Propriedade', nome: 'Relação fundamental', md: R`$\sen^2\alpha + \cos^2\alpha = 1$, $\tg\alpha = \frac{\sen\alpha}{\cos\alpha}$, $\sen(90^\circ - \alpha) = \cos\alpha$.` },
      { tipo: 'Teorema', nome: 'Lei dos cossenos', md: R`$a^2 = b^2 + c^2 - 2bc\cos A$; equivalentemente $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$.` },
      { tipo: 'Teorema', nome: 'Lei dos senos', md: R`$\frac{a}{\sen A} = \frac{b}{\sen B} = \frac{c}{\sen C} = 2R$.` },
      { tipo: 'Fórmula', nome: 'Área com seno', md: R`$S = \frac12 bc\sen A$.` },
      { tipo: 'Fórmula', nome: 'Área e raio', md: R`$S = \frac{abc}{4R}$.` },
      { tipo: 'Teorema', nome: 'Apolônio (mediana)', md: R`$m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$; paralelogramo: $d_1^2 + d_2^2 = 2(x^2 + y^2)$.` },
      { tipo: 'Critério', nome: 'Classificação pelo cosseno', md: R`$\cos A > 0 \iff A$ agudo; $= 0$ reto; $< 0$ obtuso.` },
      { tipo: 'Proposição', nome: 'Caso ambíguo', md: R`Dados $a$, $b$, $A$ agudo: $a < b\sen A$ nenhum; $a = b\sen A$ ou $a \ge b$ um; $b\sen A < a < b$ dois triângulos.` },
    ],
    dicas: [
      R`LAL ou LLL $\Rightarrow$ lei dos cossenos; ALA, LAA ou circunferência circunscrita $\Rightarrow$ lei dos senos.`,
      R`Para saber se um triângulo é obtusângulo, basta o sinal de $b^2 + c^2 - a^2$ para o maior lado $a$.`,
      R`$\sen75^\circ = \frac{\sqrt6 + \sqrt2}{4}$ e $\sen15^\circ = \frac{\sqrt6 - \sqrt2}{4}$ aparecem com frequência.`,
      R`Medianas: ângulos suplementares no ponto médio têm cossenos opostos — some as duas leis dos cossenos.`,
    ],
    erros: [
      R`Esquecer que $\sen B = k$ tem duas soluções em $(0^\circ, 180^\circ)$: $B$ e $180^\circ - B$ (caso ambíguo).`,
      R`Usar $\cos120^\circ = +\frac12$: o cosseno de ângulo obtuso é negativo.`,
      R`Na lei dos senos, a constante é $2R$ (o diâmetro), não $R$.`,
    ],
  },
};
