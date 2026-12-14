// Módulo 9 — Áreas de figuras planas
const A = 'var(--accent)';
const A2 = 'var(--accent-2)';

const svgParalelogramo = `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,150 100,40 100,150" fill="${A}" fill-opacity="0.25" stroke="none"/>
  <polygon points="240,150 300,40 300,150" fill="${A2}" fill-opacity="0.25" stroke="${A2}" stroke-dasharray="5 4"/>
  <polygon points="40,150 240,150 300,40 100,40" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="100" y1="40" x2="100" y2="150" stroke="${A}" stroke-width="2" stroke-dasharray="5 4"/>
  <polyline points="100,138 112,138 112,150" fill="none" stroke="currentColor"/>
  <text x="140" y="170" fill="currentColor" font-size="14">b</text>
  <text x="84" y="100" fill="currentColor" font-size="14">h</text>
  <text x="250" y="100" fill="currentColor" font-size="12">triângulo</text>
  <text x="250" y="114" fill="currentColor" font-size="12">transportado</text>
  <text x="30" y="166" fill="currentColor" font-size="13">A</text>
  <text x="240" y="168" fill="currentColor" font-size="13">B</text>
  <text x="304" y="38" fill="currentColor" font-size="13">C</text>
  <text x="92" y="34" fill="currentColor" font-size="13">D</text>
  <text x="330" y="150" fill="currentColor" font-size="12">área = b · h</text>
</svg>`;

const svgTrapezio = `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,150 320,150 250,40" fill="${A}" fill-opacity="0.18" stroke="none"/>
  <polygon points="40,150 250,40 110,40" fill="${A2}" fill-opacity="0.22" stroke="none"/>
  <polygon points="40,150 320,150 250,40 110,40" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="40" y1="150" x2="250" y2="40" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
  <line x1="250" y1="40" x2="250" y2="150" stroke="${A}" stroke-dasharray="4 4"/>
  <text x="170" y="170" fill="currentColor" font-size="14">B (base maior)</text>
  <text x="140" y="32" fill="currentColor" font-size="14">b (base menor)</text>
  <text x="256" y="100" fill="currentColor" font-size="14">h</text>
  <text x="200" y="125" fill="currentColor" font-size="12">B·h/2</text>
  <text x="130" y="70" fill="currentColor" font-size="12">b·h/2</text>
</svg>`;

const svgMedianas = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
  <polygon points="200,20 40,180 360,180" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="200" y1="20" x2="200" y2="180" stroke="${A}" stroke-width="1.6"/>
  <line x1="40" y1="180" x2="280" y2="100" stroke="${A}" stroke-width="1.6"/>
  <line x1="360" y1="180" x2="120" y2="100" stroke="${A}" stroke-width="1.6"/>
  <circle cx="200" cy="126.7" r="4" fill="${A2}"/>
  <text x="206" y="122" fill="currentColor" font-size="12">G</text>
  <g fill="currentColor" font-size="13">
    <text x="141" y="167">S</text><text x="248" y="167">S</text><text x="274" y="140">S</text>
    <text x="221" y="88">S</text><text x="168" y="88">S</text><text x="114" y="140">S</text>
  </g>
  <text x="194" y="14" fill="currentColor" font-size="13">A</text>
  <text x="24" y="192" fill="currentColor" font-size="13">B</text>
  <text x="364" y="192" fill="currentColor" font-size="13">C</text>
  <text x="194" y="196" fill="currentColor" font-size="12">M</text>
  <text x="286" y="98" fill="currentColor" font-size="12">N</text>
  <text x="104" y="98" fill="currentColor" font-size="12">P</text>
</svg>`;

const svgCirculoFatias = `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
  <circle cx="90" cy="95" r="60" fill="${A}" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/>
  <g stroke="currentColor" stroke-width="1">
    <line x1="30" y1="95" x2="150" y2="95"/><line x1="90" y1="35" x2="90" y2="155"/>
    <line x1="47.6" y1="52.6" x2="132.4" y2="137.4"/><line x1="47.6" y1="137.4" x2="132.4" y2="52.6"/>
  </g>
  <text x="96" y="90" fill="currentColor" font-size="12">r</text>
  <text x="165" y="100" fill="currentColor" font-size="22">→</text>
  <polygon points="200,150 360,150 380,90 220,90" fill="${A}" fill-opacity="0.15" stroke="none"/>
  <polyline points="200,150 220,90 240,150 260,90 280,150 300,90 320,150 340,90 360,150 380,90" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <line x1="200" y1="150" x2="360" y2="150" stroke="currentColor" stroke-width="2"/>
  <line x1="220" y1="90" x2="380" y2="90" stroke="currentColor" stroke-width="2"/>
  <text x="262" y="172" fill="currentColor" font-size="14">≈ π r</text>
  <text x="190" y="124" fill="currentColor" font-size="14">r</text>
  <text x="215" y="40" fill="currentColor" font-size="12">mais fatias → retângulo π r × r</text>
</svg>`;

const svgSetorCoroa = `<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="120" cy="110" r="80" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M120 110 L200 110 A80 80 0 0 0 160 40.72 Z" fill="${A}" fill-opacity="0.3" stroke="${A}" stroke-width="2"/>
  <path d="M200 110 A80 80 0 0 0 160 40.72 Z" fill="${A2}" fill-opacity="0.45" stroke="none"/>
  <line x1="200" y1="110" x2="160" y2="40.72" stroke="${A2}" stroke-width="1.5"/>
  <circle cx="120" cy="110" r="3" fill="currentColor"/>
  <text x="104" y="126" fill="currentColor" font-size="13">O</text>
  <text x="150" y="104" fill="currentColor" font-size="12">θ</text>
  <text x="160" y="126" fill="currentColor" font-size="12">r</text>
  <text x="40" y="196" fill="currentColor" font-size="12">setor (claro) e segmento (escuro)</text>
  <path d="M320 40 A70 70 0 1 1 319.9 40 Z M320 70 A40 40 0 1 0 320.1 70 Z" fill="${A}" fill-opacity="0.3" fill-rule="evenodd" stroke="currentColor" stroke-width="2"/>
  <line x1="320" y1="110" x2="390" y2="110" stroke="currentColor"/>
  <line x1="320" y1="110" x2="320" y2="70" stroke="${A2}" stroke-width="1.5"/>
  <text x="352" y="106" fill="currentColor" font-size="12">R</text>
  <text x="324" y="94" fill="currentColor" font-size="12">r</text>
  <text x="282" y="196" fill="currentColor" font-size="12">coroa: π(R² − r²)</text>
</svg>`;

const svgLunulas = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
  <path d="M60 150 A70.71 70.71 0 0 1 160 50 A100 100 0 0 0 60 150 Z" fill="${A}" fill-opacity="0.35" stroke="none"/>
  <path d="M160 50 A70.71 70.71 0 0 1 260 150 A100 100 0 0 0 160 50 Z" fill="${A}" fill-opacity="0.35" stroke="none"/>
  <polygon points="60,150 260,150 160,50" fill="${A2}" fill-opacity="0.25" stroke="currentColor" stroke-width="2"/>
  <path d="M60 150 A100 100 0 0 1 260 150" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M60 150 A70.71 70.71 0 0 1 160 50" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M160 50 A70.71 70.71 0 0 1 260 150" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="46" y="164" fill="currentColor" font-size="13">A</text>
  <text x="262" y="164" fill="currentColor" font-size="13">B</text>
  <text x="155" y="44" fill="currentColor" font-size="13">C</text>
  <text x="60" y="80" fill="currentColor" font-size="12">L₁</text>
  <text x="248" y="80" fill="currentColor" font-size="12">L₂</text>
  <text x="150" y="128" fill="currentColor" font-size="12">T</text>
</svg>`;

const svgQuadradoCirculo = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="30" width="140" height="140" fill="${A}" fill-opacity="0.3" stroke="currentColor" stroke-width="2"/>
  <circle cx="100" cy="100" r="70" fill="var(--card)" stroke="currentColor" stroke-width="2"/>
  <text x="92" y="188" fill="currentColor" font-size="13">4</text>
</svg>`;

const svgCeviana = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
  <polygon points="120,20 30,150 290,150" fill="none" stroke="currentColor" stroke-width="2"/>
  <polygon points="120,20 30,150 134,150" fill="${A}" fill-opacity="0.25" stroke="none"/>
  <line x1="120" y1="20" x2="134" y2="150" stroke="${A}" stroke-width="2"/>
  <text x="114" y="14" fill="currentColor" font-size="13">A</text>
  <text x="16" y="164" fill="currentColor" font-size="13">B</text>
  <text x="292" y="164" fill="currentColor" font-size="13">C</text>
  <text x="130" y="166" fill="currentColor" font-size="13">D</text>
  <text x="70" y="164" fill="currentColor" font-size="11">2k</text>
  <text x="205" y="164" fill="currentColor" font-size="11">3k</text>
</svg>`;

export default {
  id: 'areas',
  titulo: 'Áreas de figuras planas',
  nivel: 3,
  duracao: 55,
  resumo: 'Do quadradinho unitário às fórmulas de Heron, do seno, de razão de áreas, polígonos regulares, círculo, setores e lúnulas.',
  objetivos: [
    'Entender área como medida aditiva baseada no quadrado unitário',
    'Deduzir as áreas de retângulo, paralelogramo, triângulo, trapézio e losango',
    'Usar as fórmulas do triângulo: base·altura/2, ½ab·sen C, Heron, p·r e abc/4R',
    'Comparar áreas por razões (mesma altura, semelhança, cevianas, medianas)',
    'Calcular áreas do círculo, setor, coroa e segmento circular',
    'Resolver e demonstrar problemas de áreas no nível do ENQ',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'O que é área, afinal?', md: String.raw`Quando dizemos que uma sala tem $20\ \text{m}^2$, estamos dizendo que **cabem nela 20 quadradinhos de 1 m de lado**. Essa é a ideia central: escolhemos um quadrado como unidade e perguntamos *quantas vezes ele cabe* na figura.

Ninguém precisa decorar isso — basta lembrar de três regras de bom senso que toda noção de área deve respeitar:

1. **Unidade:** o quadrado de lado 1 tem área 1.
2. **Congruência:** figuras congruentes (iguais, só que em outra posição) têm a mesma área.
3. **Aditividade:** se cortamos uma figura em pedaços que não se sobrepõem, a área do todo é a soma das áreas dos pedaços.

Parece pouco, mas **todas as fórmulas deste módulo saem dessas três regras**. A estratégia é sempre a mesma: *recortar e recolar* até cair numa figura cuja área já conhecemos.` },
    { tipo: 'definicao', titulo: 'Área de uma região poligonal', md: String.raw`A **área** é uma função que associa a cada região poligonal $R$ um número real positivo $\text{Área}(R)$ tal que:

- regiões congruentes têm áreas iguais;
- se $R = R_1 \cup R_2$, com $R_1$ e $R_2$ sem pontos interiores em comum, então $\text{Área}(R) = \text{Área}(R_1) + \text{Área}(R_2)$;
- o quadrado de lado $1$ tem área $1$.

Duas figuras com a mesma área são chamadas **equivalentes** (não precisam ser congruentes!).` },
    { tipo: 'teorema', titulo: 'Área do retângulo', md: String.raw`Um retângulo de base $b$ e altura $h$ tem área $$S = b \cdot h.$$`, prova: String.raw`**Caso inteiro.** Se $b = 5$ e $h = 3$, o retângulo se divide em $3$ fileiras de $5$ quadradinhos unitários: $15$ quadradinhos, área $15$ pela aditividade.

**Caso racional.** Se $b = \frac{m}{n}$ e $h = \frac{p}{q}$, dividimos o quadrado unitário em $nq$ retângulos congruentes de lados $\frac1n$ e $\frac1q$; cada um tem área $\frac{1}{nq}$. O nosso retângulo é formado por $m \cdot p$ deles, logo tem área $\frac{mp}{nq} = b\cdot h$.

**Caso real.** Para lados irracionais aproximamos $b$ e $h$ por racionais por falta e por excesso; a área fica "espremida" entre $b'h'$ e $b''h''$, que se aproximam de $bh$. Por isso a única possibilidade é $S = bh$. (Esse argumento de aproximação é a "passagem ao limite" que aparece nos livros do PROFMAT.)` },
    { tipo: 'figura', svg: svgParalelogramo, legenda: 'Recorte o triângulo da esquerda e cole-o à direita: o paralelogramo vira um retângulo de mesma base e mesma altura.' },
    { tipo: 'teorema', titulo: 'Área do paralelogramo', md: String.raw`Um paralelogramo de base $b$ e altura $h$ (distância entre os lados paralelos) tem área $$S = b\cdot h.$$`, prova: String.raw`Seja $ABCD$ o paralelogramo, com base $AB = b$. Baixe a perpendicular de $D$ à reta $AB$, com pé $D'$, e de $C$, com pé $C'$. Os triângulos retângulos $AD'D$ e $BC'C$ são **congruentes** (caso hipotenusa-cateto: $AD = BC$ e $DD' = CC' = h$).

Então: retire o triângulo $AD'D$ do paralelogramo e acrescente o triângulo $BC'C$. Pela regra da congruência, a área não muda; pela aditividade, o que sobrou é o retângulo $D'C'CD$, de base $D'C' = AB = b$ e altura $h$. Logo $S = bh$.` },
    { tipo: 'teorema', titulo: 'Área do triângulo', md: String.raw`Um triângulo de base $b$ e altura relativa $h$ tem área $$S = \frac{b\cdot h}{2}.$$`, prova: String.raw`Dado o triângulo $ABC$, tome uma cópia congruente e encaixe-a ao longo do lado $BC$, girada de $180^\circ$ em torno do ponto médio de $BC$. As duas cópias formam um **paralelogramo** de base $b$ e altura $h$ (os lados opostos ficam paralelos e iguais).

Como as duas metades são congruentes, cada uma tem metade da área: $S = \frac{bh}{2}$.

**Comentário:** qualquer lado pode ser a base — basta usar a altura correspondente. Por isso $a\,h_a = b\,h_b = c\,h_c = 2S$, uma igualdade que resolve muitos exercícios.` },
    { tipo: 'quiz', pergunta: String.raw`Um triângulo tem lados $AB = 10$ e $AC = 8$, e a altura relativa a $AB$ mede $6$. Quanto mede a altura relativa a $AC$?`, opcoes: [String.raw`$4{,}8$`, String.raw`$7{,}5$`, String.raw`$6$`, String.raw`$5$`], correta: 1, explicacao: String.raw`$2S = AB\cdot h_{AB} = 10\cdot 6 = 60$. Também $2S = AC \cdot h_{AC} = 8\,h_{AC}$, logo $h_{AC} = 60/8 = 7{,}5$.` },
    { tipo: 'figura', svg: svgTrapezio, legenda: 'A diagonal divide o trapézio em dois triângulos de mesma altura h: um com base B, outro com base b.' },
    { tipo: 'teorema', titulo: 'Trapézio e losango', md: String.raw`- **Trapézio** de bases $B$, $b$ e altura $h$: $$S = \frac{(B + b)\,h}{2}.$$
- **Losango** (ou qualquer quadrilátero de diagonais perpendiculares) com diagonais $D$ e $d$: $$S = \frac{D\cdot d}{2}.$$`, prova: String.raw`**Trapézio.** A diagonal $AC$ divide o trapézio $ABCD$ em dois triângulos: $ABC$, de base $AB = B$, e $ACD$, de base $CD = b$. Ambos têm a mesma altura $h$ (a distância entre as bases paralelas). Somando: $\frac{Bh}{2} + \frac{bh}{2} = \frac{(B+b)h}{2}$.

**Diagonais perpendiculares.** Se $AC \perp BD$ e se cortam em $P$ (quadrilátero convexo), a diagonal $AC$ divide o quadrilátero nos triângulos $ABC$ e $ACD$, de base comum $AC = D$ e alturas $BP$ e $PD$. Total: $\frac{D\cdot BP}{2} + \frac{D\cdot PD}{2} = \frac{D(BP + PD)}{2} = \frac{D\,d}{2}$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — Trapézio isósceles', md: String.raw`Um trapézio isósceles tem bases $10$ e $4$ e lados não paralelos medindo $5$. Calcule sua área.`, solucao: String.raw`**Passo 1 — achar a altura.** Baixando as alturas a partir dos vértices da base menor, a base maior fica dividida em $3 + 4 + 3$ (pois $\frac{10 - 4}{2} = 3$).

**Passo 2 — Pitágoras.** Em cada triângulo retângulo lateral: $h^2 + 3^2 = 5^2$, logo $h = 4$.

**Passo 3 — fórmula.** $S = \frac{(10 + 4)\cdot 4}{2} = 28$.` },
    { tipo: 'teorema', titulo: 'Área com dois lados e o ângulo entre eles', md: String.raw`Em um triângulo com lados $a$ e $b$ formando o ângulo $\hat C$: $$S = \frac{1}{2}\,a\,b\,\operatorname{sen}\hat C.$$
Em particular, o **triângulo equilátero** de lado $\ell$ tem área $$S = \frac{\ell^2\sqrt3}{4}.$$`, prova: String.raw`Tome $a = BC$ como base. A altura relativa a ela é a distância de $A$ à reta $BC$. No triângulo retângulo formado por $A$, $C$ e o pé da altura, a hipotenusa é $AC = b$ e o cateto oposto ao ângulo $\hat C$ é a altura: $h = b\,\operatorname{sen}\hat C$. (Se $\hat C$ for obtuso, use o suplemento: $\operatorname{sen}(180^\circ - C) = \operatorname{sen} C$, e a conta é a mesma.)

Logo $S = \frac{a\cdot h}{2} = \frac12 ab\operatorname{sen}\hat C$.

Para o equilátero: $a = b = \ell$ e $\hat C = 60^\circ$, $\operatorname{sen}60^\circ = \frac{\sqrt3}{2}$, então $S = \frac12\ell^2\frac{\sqrt3}{2} = \frac{\ell^2\sqrt3}{4}$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — Ângulo obtuso', md: String.raw`Calcule a área do triângulo com lados $8$ e $10$ formando um ângulo de $120^\circ$.`, solucao: String.raw`$S = \frac12\cdot 8\cdot 10\cdot \operatorname{sen}120^\circ = 40\cdot\frac{\sqrt3}{2} = 20\sqrt3$.

Repare: $\operatorname{sen}120^\circ = \operatorname{sen}60^\circ$. Um ângulo de $60^\circ$ entre os mesmos lados daria **a mesma área** — os triângulos são diferentes, mas equivalentes.` },
    { tipo: 'dica', md: String.raw`A fórmula $\frac12 ab\operatorname{sen}C$ mostra que, **com dois lados fixos, a área é máxima quando o ângulo entre eles é reto** (pois $\operatorname{sen}C \le 1$, com igualdade só em $90^\circ$). Esse fato aparece em muitas questões de otimização.` },
    { tipo: 'teorema', titulo: 'Fórmula de Heron', md: String.raw`Se o triângulo tem lados $a, b, c$ e semiperímetro $p = \frac{a+b+c}{2}$, então $$S = \sqrt{p\,(p-a)\,(p-b)\,(p-c)}.$$`, prova: String.raw`Partimos de $S = \frac12 ab\operatorname{sen}C$, ou seja, $16S^2 = 4a^2b^2\operatorname{sen}^2 C = 4a^2b^2 - 4a^2b^2\cos^2 C$.

Pela lei dos cossenos, $2ab\cos C = a^2 + b^2 - c^2$. Então
$$16S^2 = (2ab)^2 - (a^2+b^2-c^2)^2.$$
É uma diferença de quadrados:
$$16S^2 = \big(2ab - a^2 - b^2 + c^2\big)\big(2ab + a^2 + b^2 - c^2\big) = \big(c^2 - (a-b)^2\big)\big((a+b)^2 - c^2\big).$$
Fatorando de novo cada parêntese:
$$16S^2 = (c - a + b)(c + a - b)(a + b - c)(a + b + c).$$
Agora use $a + b + c = 2p$, $b + c - a = 2(p-a)$, $a + c - b = 2(p-b)$, $a + b - c = 2(p-c)$:
$$16S^2 = 16\,p(p-a)(p-b)(p-c),$$ e basta tirar a raiz.` },
    { tipo: 'widget', widget: 'HeronArea' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — Heron na prática', md: String.raw`Calcule a área do triângulo de lados $7$, $8$ e $9$.`, solucao: String.raw`**Semiperímetro:** $p = \frac{7+8+9}{2} = 12$.

**Fatores:** $p - a = 5$, $p - b = 4$, $p - c = 3$.

**Heron:** $S = \sqrt{12\cdot5\cdot4\cdot3} = \sqrt{720} = \sqrt{144\cdot 5} = 12\sqrt5$.

Dica de conta: fatore antes de multiplicar tudo — $12\cdot5\cdot4\cdot3 = 2^4\cdot 3^2\cdot 5$.` },
    { tipo: 'teorema', titulo: 'Área com o inraio e com o circunraio', md: String.raw`Sejam $r$ o raio da circunferência inscrita, $R$ o da circunscrita e $p$ o semiperímetro. Então
$$S = p\cdot r \qquad\text{e}\qquad S = \frac{abc}{4R}.$$`, prova: String.raw`**$S = pr$.** Seja $I$ o incentro. Ligando $I$ aos vértices, o triângulo fica dividido em $IBC$, $ICA$ e $IAB$. Cada um tem como altura a distância de $I$ ao lado, que é exatamente $r$ (o círculo inscrito tangencia os três lados). Logo
$$S = \frac{a r}{2} + \frac{b r}{2} + \frac{c r}{2} = \frac{a+b+c}{2}\,r = p\,r.$$

**$S = \frac{abc}{4R}$.** Pela lei dos senos, $\frac{c}{\operatorname{sen}C} = 2R$, ou seja, $\operatorname{sen} C = \frac{c}{2R}$. Substituindo em $S = \frac12 ab\operatorname{sen}C$: $S = \frac12 ab\cdot\frac{c}{2R} = \frac{abc}{4R}$.` },
    { tipo: 'quiz', pergunta: String.raw`O triângulo de lados $5$, $12$ e $13$ é retângulo. Qual é o raio da sua circunferência inscrita?`, opcoes: [String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$6{,}5$`], correta: 1, explicacao: String.raw`Área $= \frac{5\cdot12}{2} = 30$ e $p = \frac{5+12+13}{2} = 15$. De $S = pr$: $r = 30/15 = 2$. (O valor $6{,}5$ é o circunraio: metade da hipotenusa.)` },
    { tipo: 'texto', titulo: 'Comparar áreas sem calcular: a arte das razões', md: String.raw`Muitas questões do ENQ não pedem "a área", e sim **a razão entre áreas**. Aí entram três princípios muito poderosos:

1. **Mesma altura → razão das bases.** Triângulos com a mesma altura têm áreas proporcionais às bases. Se $D$ está em $BC$, então $$\frac{\text{Área}(ABD)}{\text{Área}(ADC)} = \frac{BD}{DC}.$$
2. **Ângulo comum → produto dos lados.** Se dois triângulos têm um ângulo igual (ou suplementar), $\frac{S_1}{S_2} = \frac{a_1 b_1}{a_2 b_2}$, onde $a_i, b_i$ são os lados que formam esse ângulo (vem direto de $\frac12 ab\operatorname{sen}C$).
3. **Semelhança → quadrado da razão.** Figuras semelhantes na razão $k$ têm áreas na razão $k^2$.` },
    { tipo: 'figura', svg: svgCeviana, legenda: 'D divide BC na razão 2:3. Como ABD e ADC têm a mesma altura (relativa a BC), suas áreas estão também na razão 2:3.' },
    { tipo: 'teorema', titulo: 'As medianas dividem o triângulo em seis partes de mesma área', md: String.raw`As três medianas de um triângulo o dividem em **seis triângulos de áreas iguais**, cada um com $\frac16$ da área total. Em particular, $\text{Área}(GBC) = \text{Área}(GCA) = \text{Área}(GAB) = \frac{S}{3}$, onde $G$ é o baricentro.`, prova: String.raw`Sejam $M$, $N$, $P$ os pontos médios de $BC$, $CA$, $AB$ e $G$ o baricentro. Nomeie as áreas: $x = (GBM)$, $x' = (GMC)$, $y = (GCN)$, $y' = (GNA)$, $z = (GAP)$, $z' = (GPB)$.

**Passo 1.** $GBM$ e $GMC$ têm bases iguais ($BM = MC$) e a mesma altura (de $G$ a $BC$): $x = x'$. Do mesmo modo $y = y'$ e $z = z'$.

**Passo 2.** $ABM$ e $AMC$ também têm bases iguais e mesma altura: $(ABM) = (AMC)$, isto é, $2z + x = 2y + x$, logo $z = y$.

**Passo 3.** Com a mediana $BN$: $(BCN) = (BNA)$ dá $2x + y = 2z + y$, logo $x = z$.

Portanto $x = y = z$ e as seis áreas são iguais a $\frac{S}{6}$.` },
    { tipo: 'figura', svg: svgMedianas, legenda: 'As medianas AM, BN e CP se cortam no baricentro G e formam seis triângulos equivalentes, cada um com área S = (área de ABC)/6.' },
    { tipo: 'teorema', titulo: 'Razão de áreas de figuras semelhantes', md: String.raw`Se dois triângulos (ou polígonos) são semelhantes com razão de semelhança $k$, então a razão entre suas áreas é $k^2$.`, prova: String.raw`Para triângulos: se $ABC \sim A'B'C'$ com razão $k$, então $a' = k a$ e as alturas correspondentes também estão na razão $k$: $h' = k h$ (as alturas formam triângulos retângulos semelhantes). Logo
$$\frac{S'}{S} = \frac{\frac12 a' h'}{\frac12 a h} = \frac{k a\cdot k h}{a h} = k^2.$$
Para polígonos, divida-os em triângulos correspondentes (por diagonais a partir de vértices correspondentes): cada par está na razão $k^2$, e a soma também.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — Ângulo comum', md: String.raw`No triângulo $ABC$, de área $60$, os pontos $D \in AB$ e $E \in AC$ satisfazem $AD = \frac13 AB$ e $AE = \frac12 AC$. Calcule a área do triângulo $ADE$ e do quadrilátero $DBCE$.`, solucao: String.raw`Os triângulos $ADE$ e $ABC$ têm o ângulo $\hat A$ em comum. Usando $S = \frac12\cdot(\text{lado})\cdot(\text{lado})\cdot\operatorname{sen}\hat A$:
$$\frac{(ADE)}{(ABC)} = \frac{AD\cdot AE}{AB\cdot AC} = \frac13\cdot\frac12 = \frac16.$$
Logo $(ADE) = \frac{60}{6} = 10$ e $(DBCE) = 60 - 10 = 50$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — Quadrado, ponto médio e diagonal', md: String.raw`No quadrado $ABCD$ de lado $6$, $M$ é o ponto médio de $BC$. O segmento $AM$ corta a diagonal $BD$ em $P$. Calcule a área do triângulo $ABP$.`, solucao: String.raw`**Semelhança.** Os triângulos $PAD$ e $PMB$ são semelhantes ($AD \parallel BM$, ângulos alternos internos iguais), com razão $\frac{AD}{MB} = \frac{6}{3} = 2$. Logo $\frac{DP}{PB} = 2$, ou seja, $BP = \frac13 BD$.

**Altura.** A distância de $P$ ao lado $AB$ é, por Tales, $\frac13$ da distância de $D$ a $AB$: $\frac13\cdot 6 = 2$.

**Área.** $(ABP) = \frac{6\cdot2}{2} = 6$.

(Conferindo com coordenadas: $A = (0,0)$, $B = (6,0)$, $D = (0,6)$, $M = (6,3)$; $AM: y = x/2$ e $BD: x + y = 6$ dão $P = (4, 2)$. Altura $2$. ✓)` },
    { tipo: 'quiz', pergunta: String.raw`Dois triângulos semelhantes têm perímetros $12$ e $18$. Se o menor tem área $20$, qual a área do maior?`, opcoes: [String.raw`$30$`, String.raw`$40$`, String.raw`$45$`, String.raw`$60$`], correta: 2, explicacao: String.raw`A razão de semelhança é $k = \frac{18}{12} = \frac32$ (perímetros estão na razão $k$). As áreas estão na razão $k^2 = \frac94$: $20\cdot\frac94 = 45$.` },
    { tipo: 'teorema', titulo: 'Polígono regular: perímetro vezes apótema', md: String.raw`Um polígono regular de perímetro $2p$ e apótema $m$ (distância do centro a um lado) tem área $$S = p\cdot m = \frac{\text{perímetro}\cdot\text{apótema}}{2}.$$
Exemplo importante: o **hexágono regular** de lado $\ell$ é formado por 6 triângulos equiláteros, logo $S = 6\cdot\frac{\ell^2\sqrt3}{4} = \frac{3\ell^2\sqrt3}{2}$.`, prova: String.raw`Ligue o centro $O$ aos $n$ vértices: aparecem $n$ triângulos isósceles congruentes, cada um com base $\ell$ (o lado) e altura $m$ (o apótema). Logo $S = n\cdot\frac{\ell m}{2} = \frac{(n\ell) m}{2} = p\cdot m$, já que $n\ell = 2p$ é o perímetro. É a mesma ideia de $S = pr$ do triângulo: o apótema faz o papel do inraio.` },
    { tipo: 'figura', svg: svgCirculoFatias, legenda: 'Cortando o círculo em fatias cada vez mais finas e alternando-as, obtemos quase um retângulo de base πr (meia circunferência) e altura r.' },
    { tipo: 'teorema', titulo: 'Círculo, setor, coroa e segmento', md: String.raw`Para um círculo de raio $r$:
- **área do círculo:** $S = \pi r^2$; **comprimento da circunferência:** $C = 2\pi r$;
- **setor** de ângulo central $\theta$ (em radianos) ou $\alpha$ (em graus): $$S_{\text{setor}} = \frac{\theta r^2}{2} = \frac{\alpha}{360^\circ}\,\pi r^2, \qquad \text{arco} = \theta r;$$
- **coroa circular** entre raios $R > r$: $S = \pi(R^2 - r^2)$;
- **segmento circular** (entre a corda e o arco): $$S_{\text{seg}} = \frac{r^2}{2}(\theta - \operatorname{sen}\theta).$$`, prova: String.raw`**Círculo (ideia).** O polígono regular inscrito com $n$ lados tem área $p_n m_n$. Quando $n$ cresce, o semiperímetro $p_n$ tende à metade do comprimento, $\pi r$, e o apótema $m_n$ tende a $r$. Logo a área tende a $\pi r\cdot r = \pi r^2$ — é o que a figura das fatias mostra.

**Setor.** A área do setor é proporcional ao ângulo central: ângulo $2\pi$ corresponde a $\pi r^2$; ângulo $\theta$ corresponde a $\frac{\theta}{2\pi}\pi r^2 = \frac{\theta r^2}{2}$.

**Segmento.** É o setor menos o triângulo $OAB$, cuja área é $\frac12 r\cdot r\operatorname{sen}\theta$. Logo $S_{\text{seg}} = \frac{\theta r^2}{2} - \frac{r^2\operatorname{sen}\theta}{2}$.` },
    { tipo: 'figura', svg: svgSetorCoroa, legenda: 'À esquerda, setor de ângulo θ (claro + escuro) e segmento circular (escuro). À direita, coroa circular entre os raios R e r.' },
    { tipo: 'widget', widget: 'SetorCircular' },
    { tipo: 'exemplo', titulo: 'Exemplo 6 — Hexágono no círculo', md: String.raw`Um hexágono regular está inscrito num círculo de raio $2$. Qual é a área da região do círculo exterior ao hexágono?`, solucao: String.raw`No hexágono regular inscrito, o lado é igual ao raio: $\ell = 2$.

**Hexágono:** $\frac{3\ell^2\sqrt3}{2} = \frac{3\cdot4\sqrt3}{2} = 6\sqrt3$.

**Círculo:** $\pi\cdot 2^2 = 4\pi$.

**Resposta:** $4\pi - 6\sqrt3 \approx 12{,}566 - 10{,}392 \approx 2{,}17$.

Outra forma: são 6 segmentos circulares de ângulo $\frac{\pi}{3}$: $6\cdot\frac{4}{2}\left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right) = 4\pi - 6\sqrt3$. ✓` },
    { tipo: 'quiz', pergunta: String.raw`Uma corda de $10$ cm de uma circunferência é tangente a uma circunferência concêntrica menor. Qual a área da coroa entre elas?`, opcoes: [String.raw`$10\pi$`, String.raw`$25\pi$`, String.raw`$50\pi$`, String.raw`$100\pi$`, String.raw`Depende dos raios`], correta: 1, explicacao: String.raw`O raio menor $r$ vai ao ponto de tangência, que é o ponto médio da corda. Pitágoras: $R^2 = r^2 + 5^2$, logo $R^2 - r^2 = 25$ e a coroa tem área $\pi(R^2 - r^2) = 25\pi$, **qualquer que seja** o raio.` },
    { tipo: 'exemplo', titulo: 'Exemplo 7 — As lúnulas de Hipócrates', md: String.raw`O triângulo $ABC$ é retângulo em $C$ e está inscrito na semicircunferência de diâmetro $AB$. Sobre os catetos $AC$ e $BC$, para fora, constroem-se semicírculos. As regiões entre esses semicírculos e o arco grande são as **lúnulas** $L_1$ e $L_2$. Mostre que $L_1 + L_2 = \text{Área}(ABC)$.`, solucao: String.raw`**Ideia:** escrever a mesma região de dois jeitos.

A figura formada pelo triângulo mais os dois semicírculos pequenos é igual à figura formada pelas duas lúnulas mais o semicírculo grande. Logo
$$T + \frac{\pi}{8}AC^2 + \frac{\pi}{8}BC^2 = L_1 + L_2 + \frac{\pi}{8}AB^2,$$
pois um semicírculo de diâmetro $d$ tem área $\frac12\pi\left(\frac d2\right)^2 = \frac{\pi d^2}{8}$.

Por Pitágoras, $AC^2 + BC^2 = AB^2$, então os termos com $\pi$ se cancelam e sobra $L_1 + L_2 = T$.

**Curiosidade histórica:** foi uma das primeiras regiões limitadas por curvas cuja área se mostrou igual à de um polígono — sem $\pi$ no resultado!` },
    { tipo: 'figura', svg: svgLunulas, legenda: 'Lúnulas de Hipócrates: a soma das áreas das lúnulas L₁ e L₂ é igual à área do triângulo retângulo T.' },
    { tipo: 'atencao', md: String.raw`Pegadinhas frequentes:
- Em $S = \frac{bh}{2}$, a altura é **perpendicular à base escolhida** — não é um lado qualquer (exceto no triângulo retângulo, em que um cateto é altura do outro).
- Ampliar lados por $k$ multiplica a área por $k^2$, **não** por $k$. Dobrar o raio quadruplica a área do círculo.
- Na fórmula do setor $\frac{\theta r^2}{2}$, o ângulo está em **radianos**. Em graus use $\frac{\alpha}{360}\pi r^2$.
- Heron só funciona se $a, b, c$ satisfazem a desigualdade triangular; se algum fator $p - a$ der negativo ou zero, não há triângulo.` },
  ],
  pontosChave: [
    { ideia: 'Área como medida aditiva: unidade, congruência, soma de partes', termos: ['aditiv', 'quadrado unitario', 'congruen', 'recort', 'soma das areas'] },
    { ideia: 'Fórmulas básicas: retângulo bh, paralelogramo bh, triângulo bh/2, trapézio (B+b)h/2, losango Dd/2', termos: ['base vezes altura', 'bh/2', 'trapezio', 'losango', 'paralelogramo', 'diagonais'] },
    { ideia: 'Área do triângulo com seno: ½ ab sen C; equilátero l²√3/4', termos: ['seno', 'sen c', 'ab sen', 'equilatero', 'raiz de 3'] },
    { ideia: 'Fórmula de Heron com semiperímetro', termos: ['heron', 'semiperimetro', 'p(p-a)'] },
    { ideia: 'S = pr (inraio) e S = abc/4R (circunraio)', termos: ['inraio', 'pr', 'abc/4r', 'inscrit', 'circunscrit'] },
    { ideia: 'Razão de áreas: mesma altura → razão das bases; semelhança → k²; medianas formam 6 partes iguais', termos: ['razao', 'mesma altura', 'k^2', 'k²', 'quadrado da razao', 'medianas', 'seis'] },
    { ideia: 'Círculo πr², setor θr²/2, coroa π(R²−r²), segmento r²(θ − sen θ)/2', termos: ['pi r', 'setor', 'coroa', 'segmento circular', 'circulo'] },
  ],
  questoes: [
    { id: 'ge-area-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Qual é a área de um triângulo de base $10$ cm e altura relativa $6$ cm?`, opcoes: [String.raw`$30\ \text{cm}^2$`, String.raw`$60\ \text{cm}^2$`, String.raw`$16\ \text{cm}^2$`, String.raw`$15\ \text{cm}^2$`, String.raw`$36\ \text{cm}^2$`], correta: 0, solucao: String.raw`$S = \frac{bh}{2} = \frac{10\cdot6}{2} = 30\ \text{cm}^2$. A opção $60$ esquece de dividir por $2$.` },
    { id: 'ge-area-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Um trapézio tem bases $12$ e $8$ e altura $5$. Qual é a sua área?`, resposta: 50, solucao: String.raw`$S = \frac{(12+8)\cdot5}{2} = \frac{100}{2} = 50$.` },
    { id: 'ge-area-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Um losango tem diagonais $10$ e $24$. Qual é a sua área?`, opcoes: [String.raw`$120$`, String.raw`$240$`, String.raw`$60$`, String.raw`$34$`, String.raw`$130$`], correta: 0, solucao: String.raw`$S = \frac{D\,d}{2} = \frac{24\cdot10}{2} = 120$. (O lado seria $\sqrt{12^2+5^2} = 13$.)` },
    { id: 'ge-area-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Calcule a área do triângulo de lados $13$, $14$ e $15$.`, resposta: 84, solucao: String.raw`$p = \frac{13+14+15}{2} = 21$; $p-a = 8$, $p-b = 7$, $p-c = 6$. Heron: $S = \sqrt{21\cdot8\cdot7\cdot6} = \sqrt{7056} = 84$.` },
    { id: 'ge-area-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Dois lados de um triângulo medem $6$ e $8$ e formam um ângulo de $30^\circ$. A área do triângulo é:`, opcoes: [String.raw`$12$`, String.raw`$24$`, String.raw`$12\sqrt3$`, String.raw`$24\sqrt3$`, String.raw`$6$`], correta: 0, solucao: String.raw`$S = \frac12\cdot6\cdot8\cdot\operatorname{sen}30^\circ = 24\cdot\frac12 = 12$.` },
    { id: 'ge-area-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Qual é o raio da circunferência inscrita no triângulo de lados $5$, $12$ e $13$?`, resposta: 2, solucao: String.raw`O triângulo é retângulo ($25 + 144 = 169$), com área $\frac{5\cdot12}{2} = 30$; $p = 15$. De $S = pr$: $r = \frac{30}{15} = 2$.` },
    { id: 'ge-area-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`O raio da circunferência circunscrita ao triângulo de lados $13$, $14$ e $15$ é:`, opcoes: [String.raw`$\frac{65}{8}$`, String.raw`$\frac{65}{4}$`, String.raw`$7$`, String.raw`$8$`, String.raw`$\frac{21}{2}$`], correta: 0, solucao: String.raw`A área é $84$ (Heron). Então $R = \frac{abc}{4S} = \frac{13\cdot14\cdot15}{4\cdot84} = \frac{2730}{336} = \frac{65}{8}$.` },
    { id: 'ge-area-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: String.raw`O triângulo $ABC$ tem área $36$ e $G$ é seu baricentro. A área do triângulo $GBC$ é:`, opcoes: [String.raw`$12$`, String.raw`$18$`, String.raw`$6$`, String.raw`$9$`, String.raw`$24$`], correta: 0, solucao: String.raw`As medianas dividem o triângulo em 6 partes de área $\frac{36}{6} = 6$; $GBC$ é formado por duas delas: $12$. (Alternativa: a distância de $G$ a $BC$ é $\frac13$ da altura de $A$, logo $(GBC) = \frac13\cdot36$.)` },
    { id: 'ge-area-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Dois triângulos semelhantes têm lados homólogos na razão $3 : 5$. Se a área do menor é $18$, qual é a área do maior?`, resposta: 50, solucao: String.raw`Razão das áreas $= \left(\frac53\right)^2 = \frac{25}{9}$. Área maior $= 18\cdot\frac{25}{9} = 50$.` },
    { id: 'ge-area-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`A área de um hexágono regular de lado $4$ é:`, opcoes: [String.raw`$24\sqrt3$`, String.raw`$48\sqrt3$`, String.raw`$12\sqrt3$`, String.raw`$96$`, String.raw`$16\sqrt3$`], correta: 0, solucao: String.raw`São 6 triângulos equiláteros de lado $4$: $6\cdot\frac{16\sqrt3}{4} = 24\sqrt3$.` },
    { id: 'ge-area-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`A área de um setor circular de raio $6$ e ângulo central $60^\circ$ é:`, opcoes: [String.raw`$6\pi$`, String.raw`$12\pi$`, String.raw`$3\pi$`, String.raw`$36\pi$`, String.raw`$2\pi$`], correta: 0, solucao: String.raw`$\frac{60}{360}\cdot\pi\cdot 6^2 = \frac16\cdot36\pi = 6\pi$. (O arco mede $2\pi$ — cuidado para não confundir.)` },
    { id: 'ge-area-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Na figura, um círculo está inscrito em um quadrado de lado $4$. A área da região sombreada (dentro do quadrado e fora do círculo) é:`, figura: svgQuadradoCirculo, opcoes: [String.raw`$16 - 4\pi$`, String.raw`$16 - 2\pi$`, String.raw`$16 - 16\pi$`, String.raw`$4 - \pi$`, String.raw`$8 - 2\pi$`], correta: 0, solucao: String.raw`O raio do círculo é metade do lado: $r = 2$. Sombreado $= 4^2 - \pi\cdot2^2 = 16 - 4\pi$.` },
    { id: 'ge-area-q13', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: String.raw`No triângulo $ABC$ de área $40$, o ponto $D$ está em $BC$ com $BD : DC = 2 : 3$. A área de $ABD$ é:`, figura: svgCeviana, opcoes: [String.raw`$16$`, String.raw`$24$`, String.raw`$20$`, String.raw`$10$`, String.raw`$8$`], correta: 0, solucao: String.raw`$ABD$ e $ADC$ têm a mesma altura (de $A$ a $BC$), então suas áreas estão na razão $2:3$. Assim $(ABD) = \frac{2}{5}\cdot40 = 16$.` },
    { id: 'ge-area-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Uma corda $AB$ de uma circunferência de raio $R$ é tangente a uma circunferência concêntrica de raio $r$ e mede $10$. A área da coroa circular determinada pelas duas circunferências é:`, opcoes: [String.raw`$25\pi$`, String.raw`$100\pi$`, String.raw`$50\pi$`, String.raw`$10\pi$`, String.raw`$5\pi$`], correta: 0, solucao: String.raw`O raio menor que vai ao ponto de tangência é perpendicular à corda e a divide ao meio. Pitágoras: $R^2 = r^2 + 25$, logo a coroa mede $\pi(R^2 - r^2) = 25\pi$.` },
    { id: 'ge-area-q15', tipo: 'num', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`No quadrado $ABCD$ de lado $6$, $M$ é o ponto médio de $BC$ e $P$ é a interseção de $AM$ com a diagonal $BD$. Qual é a área do triângulo $ABP$?`, resposta: 6, solucao: String.raw`Os triângulos $PAD$ e $PMB$ são semelhantes na razão $AD/MB = 2$, logo $BP = \frac13 BD$ e a distância de $P$ a $AB$ é $\frac13\cdot6 = 2$. Área $= \frac{6\cdot2}{2} = 6$.` },
    { id: 'ge-area-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Seja $ABC$ um triângulo com $BC = a$, $AC = b$ e ângulo $\hat C$.`, itens: [
      { enunciado: String.raw`(a) Prove que a área do triângulo é $S = \frac12\,ab\operatorname{sen}\hat C$.`, valor: 0.75, solucao: String.raw`Tome $BC$ como base. Seja $H$ o pé da altura por $A$. No triângulo retângulo $AHC$, $AH = AC\operatorname{sen}\hat C = b\operatorname{sen}\hat C$ (se $\hat C$ é obtuso, $H$ cai no prolongamento e $AH = b\operatorname{sen}(180^\circ - \hat C) = b\operatorname{sen}\hat C$; se é reto, $AH = b$ e $\operatorname{sen}90^\circ = 1$). Logo $S = \frac{a\cdot AH}{2} = \frac12 ab\operatorname{sen}\hat C$.` },
      { enunciado: String.raw`(b) Conclua que, entre todos os triângulos com dois lados medindo $a$ e $b$, o de maior área é o retângulo cujos catetos são esses lados.`, valor: 0.5, solucao: String.raw`Como $0 < \operatorname{sen}\hat C \le 1$, temos $S \le \frac12 ab$, com igualdade se, e somente se, $\operatorname{sen}\hat C = 1$, isto é, $\hat C = 90^\circ$.` },
    ], valor: 1.25, solucao: String.raw`Ver itens. A chave é escrever a altura como $b\operatorname{sen}\hat C$, cuidando dos casos agudo, reto e obtuso.`, rubrica: ['0,25: escolhe a base e identifica a altura', '0,25: obtém AH = b·sen C', '0,25: trata o caso obtuso/reto', '0,5: conclui a maximização usando sen C ≤ 1 com igualdade só em 90°'] },
    { id: 'ge-area-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Prove que as três medianas de um triângulo o dividem em seis triângulos de mesma área.`, figura: svgMedianas, valor: 1.25, solucao: String.raw`Sejam $M, N, P$ os pontos médios de $BC, CA, AB$ e $G$ o baricentro (as medianas são concorrentes). Sejam $x = (GBM)$, $x' = (GMC)$, $y = (GCN)$, $y' = (GNA)$, $z = (GAP)$, $z' = (GPB)$.

1. $GBM$ e $GMC$ têm bases iguais ($BM = MC$) e mesma altura relativa a $BC$: $x = x'$. Analogamente $y = y'$, $z = z'$.
2. $ABM$ e $AMC$ têm bases iguais e mesma altura: $(ABM) = (AMC)$, isto é, $x + 2z = x + 2y$, logo $y = z$.
3. Com a mediana $BN$: $(BNC) = (BNA)$ dá $2x + y = 2z + y$, logo $x = z$.

Assim $x = x' = y = y' = z = z'$, e cada um vale $\frac{S}{6}$.`, rubrica: ['0,25: nomeia as seis áreas e usa a concorrência das medianas', "0,25: mostra x = x', y = y', z = z' (mesma base e altura)", '0,5: usa uma mediana inteira para obter y = z', '0,25: conclui x = z e as seis áreas iguais'] },
    { id: 'ge-area-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Seja $ABC$ um triângulo de lados $a, b, c$, semiperímetro $p$ e circunferência inscrita de raio $r$. Prove que a área de $ABC$ é $S = p\,r$ e use isso para calcular $r$ no triângulo de lados $13$, $14$, $15$.`, valor: 1.25, solucao: String.raw`Seja $I$ o incentro. Como a circunferência inscrita é tangente aos três lados, a distância de $I$ a cada lado é $r$. Os segmentos $IA$, $IB$, $IC$ dividem $ABC$ em $IBC$, $ICA$, $IAB$ (sem sobreposição, pois $I$ é interior). Logo
$$S = \frac{ar}{2} + \frac{br}{2} + \frac{cr}{2} = \frac{a+b+c}{2}\,r = pr.$$
Para $13, 14, 15$: $S = 84$ (Heron) e $p = 21$, logo $r = \frac{84}{21} = 4$.`, rubrica: ['0,25: observa que a distância de I a cada lado é r', '0,5: decompõe em três triângulos e soma as áreas', '0,25: conclui S = pr', '0,25: calcula r = 4'] },
    { id: 'ge-area-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`O triângulo $ABC$ é retângulo em $C$ e está inscrito numa semicircunferência de diâmetro $AB$. Sobre $AC$ e $BC$, exteriormente, constroem-se semicírculos. Prove que a soma das áreas das duas lúnulas (regiões dos semicírculos menores exteriores ao semicírculo maior) é igual à área do triângulo.`, figura: svgLunulas, valor: 1.25, solucao: String.raw`Um semicírculo de diâmetro $d$ tem área $\frac{\pi d^2}{8}$. A região formada pelo triângulo $T$ e pelos dois semicírculos menores coincide com a região formada pelas lúnulas $L_1, L_2$ e o semicírculo maior. Pela aditividade:
$$T + \frac{\pi AC^2}{8} + \frac{\pi BC^2}{8} = L_1 + L_2 + \frac{\pi AB^2}{8}.$$
Por Pitágoras, $AC^2 + BC^2 = AB^2$; os termos em $\pi$ se cancelam e $L_1 + L_2 = T$.`, rubrica: ['0,25: área do semicírculo πd²/8', '0,5: escreve a mesma região de duas formas (aditividade)', '0,25: aplica Pitágoras', '0,25: conclui a igualdade'] },
    { id: 'ge-area-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Seja $ABCD$ um paralelogramo de área $S$ e $P$ um ponto qualquer do seu interior.`, itens: [
      { enunciado: String.raw`(a) Prove que $\text{Área}(PAB) + \text{Área}(PCD) = \frac{S}{2}$.`, valor: 0.75, solucao: String.raw`Seja $h$ a distância entre as retas paralelas $AB$ e $CD$ e sejam $h_1$, $h_2$ as distâncias de $P$ a $AB$ e a $CD$. Como $P$ está entre as paralelas, $h_1 + h_2 = h$. Com $AB = CD = b$: $(PAB) + (PCD) = \frac{b h_1}{2} + \frac{b h_2}{2} = \frac{b h}{2} = \frac S2$.` },
      { enunciado: String.raw`(b) Conclua que $\text{Área}(PAB) + \text{Área}(PCD) = \text{Área}(PBC) + \text{Área}(PDA)$.`, valor: 0.5, solucao: String.raw`Pelo mesmo argumento com o outro par de lados, $(PBC) + (PDA) = \frac S2$. Os dois pares somam $\frac S2$, logo são iguais. (E as quatro áreas somam $S$, como deveriam.)` },
    ], valor: 1.25, solucao: String.raw`A observação central é $h_1 + h_2 = h$ para um ponto entre duas paralelas.`, rubrica: ['0,25: define as distâncias h₁, h₂ e observa h₁ + h₂ = h', '0,5: soma as áreas e obtém S/2', '0,5: repete com o outro par de lados e conclui'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Área', md: String.raw`Medida aditiva de regiões: congruentes têm a mesma área e o quadrado unitário tem área $1$.` },
      { nome: 'Figuras equivalentes', md: String.raw`Figuras de mesma área (não necessariamente congruentes).` },
      { nome: 'Semiperímetro', md: String.raw`$p = \frac{a+b+c}{2}$.` },
      { nome: 'Apótema', md: String.raw`Distância do centro de um polígono regular a um de seus lados.` },
      { nome: 'Setor circular', md: String.raw`Região entre dois raios e o arco que eles determinam.` },
      { nome: 'Segmento circular', md: String.raw`Região entre uma corda e o arco correspondente.` },
      { nome: 'Coroa circular', md: String.raw`Região entre duas circunferências concêntricas.` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Retângulo e paralelogramo', md: String.raw`$S = b\cdot h$.` },
      { tipo: 'Fórmula', nome: 'Triângulo', md: String.raw`$S = \frac{bh}{2} = \frac12 ab\operatorname{sen}C$; $a h_a = b h_b = c h_c = 2S$.` },
      { tipo: 'Fórmula', nome: 'Trapézio e losango', md: String.raw`$S = \frac{(B+b)h}{2}$; diagonais perpendiculares: $S = \frac{Dd}{2}$.` },
      { tipo: 'Fórmula', nome: 'Equilátero e hexágono regular', md: String.raw`$\frac{\ell^2\sqrt3}{4}$ e $\frac{3\ell^2\sqrt3}{2}$.` },
      { tipo: 'Teorema', nome: 'Heron', md: String.raw`$S = \sqrt{p(p-a)(p-b)(p-c)}$.` },
      { tipo: 'Fórmula', nome: 'Inraio e circunraio', md: String.raw`$S = pr = \frac{abc}{4R}$.` },
      { tipo: 'Propriedade', nome: 'Mesma altura', md: String.raw`$D \in BC \Rightarrow \frac{(ABD)}{(ADC)} = \frac{BD}{DC}$.` },
      { tipo: 'Propriedade', nome: 'Ângulo comum', md: String.raw`$\frac{(ADE)}{(ABC)} = \frac{AD\cdot AE}{AB\cdot AC}$ se $D \in AB$, $E \in AC$.` },
      { tipo: 'Teorema', nome: 'Semelhança', md: String.raw`Razão de semelhança $k \Rightarrow$ razão de áreas $k^2$.` },
      { tipo: 'Propriedade', nome: 'Medianas', md: String.raw`Dividem o triângulo em 6 partes de área $\frac S6$; $(GBC) = \frac S3$.` },
      { tipo: 'Fórmula', nome: 'Polígono regular', md: String.raw`$S = p\cdot m$ (semiperímetro × apótema).` },
      { tipo: 'Fórmula', nome: 'Círculo e partes', md: String.raw`$\pi r^2$; setor $\frac{\theta r^2}{2} = \frac{\alpha}{360^\circ}\pi r^2$; arco $\theta r$; coroa $\pi(R^2-r^2)$; segmento $\frac{r^2}{2}(\theta - \operatorname{sen}\theta)$.` },
      { tipo: 'Teorema', nome: 'Lúnulas de Hipócrates', md: String.raw`Soma das lúnulas sobre os catetos = área do triângulo retângulo.` },
    ],
    dicas: [
      String.raw`Para razão de áreas, procure triângulos com **mesma altura** ou com **ângulo comum** antes de calcular qualquer coisa.`,
      String.raw`Calcule a mesma área de duas maneiras (ex.: $\frac{bh}{2}$ e Heron) para achar alturas, inraio ou circunraio.`,
      String.raw`Regiões curvas: escreva-as como soma/diferença de setores, triângulos e círculos.`,
      String.raw`Em Heron, fatore os números antes de multiplicar: $\sqrt{21\cdot8\cdot7\cdot6} = \sqrt{2^4 3^2 7^2} = 84$.`,
    ],
    erros: [
      String.raw`Ampliar por $k$ multiplica a área por $k^2$, não por $k$.`,
      String.raw`A altura é perpendicular à base escolhida; lado inclinado não é altura.`,
      String.raw`Na fórmula $\frac{\theta r^2}{2}$ o ângulo é em radianos.`,
      String.raw`Confundir área do setor ($\frac{\theta r^2}{2}$) com comprimento do arco ($\theta r$).`,
    ],
  },
};
