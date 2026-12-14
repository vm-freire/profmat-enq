// Módulo 11 — Volumes e áreas de sólidos
// Figuras (SVG) reaproveitadas na leitura e nas questões.

const FIG_CUBO = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="70" y="80" width="110" height="110"/>
    <polyline points="70,80 125,40 235,40 180,80"/>
    <polyline points="235,40 235,150 180,190"/>
    <g stroke-dasharray="6 5" stroke-width="1.6">
      <line x1="125" y1="150" x2="125" y2="40"/>
      <line x1="125" y1="150" x2="235" y2="150"/>
      <line x1="125" y1="150" x2="70" y2="190"/>
    </g>
    <line x1="70" y1="190" x2="235" y2="150" stroke="var(--accent-2)" stroke-dasharray="6 5" stroke-width="2.2"/>
    <line x1="70" y1="190" x2="235" y2="40" stroke="var(--accent)" stroke-width="3"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="118" y="208">a</text>
    <text x="214" y="182">a</text>
    <text x="242" y="100">a</text>
    <text x="150" y="98" fill="var(--accent)">D</text>
    <text x="150" y="168" fill="var(--accent-2)">d</text>
  </g>
  <g fill="currentColor" font-size="13">
    <text x="262" y="70">d = a√2 (diagonal da face)</text>
    <text x="262" y="95" fill="var(--accent)">D = a√3 (diagonal do cubo)</text>
    <text x="262" y="125">Bloco a × b × c:</text>
    <text x="262" y="145">D = √(a² + b² + c²)</text>
  </g>
</svg>`;

const FIG_CAVALIERI = `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="1.4">
    <line x1="10" y1="180" x2="390" y2="180"/>
    <line x1="10" y1="40" x2="390" y2="40"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="2">
    <rect x="50" y="40" width="100" height="140"/>
    <polygon points="230,180 330,180 380,40 280,40"/>
  </g>
  <line x1="10" y1="115" x2="390" y2="115" stroke="var(--ink-2)" stroke-dasharray="6 5" stroke-width="1.4"/>
  <line x1="50" y1="115" x2="150" y2="115" stroke="var(--accent)" stroke-width="4"/>
  <line x1="253" y1="115" x2="353" y2="115" stroke="var(--accent)" stroke-width="4"/>
  <g fill="currentColor" font-size="14">
    <text x="14" y="34">plano α</text>
    <text x="14" y="198">plano β</text>
    <text x="160" y="109">plano secante</text>
    <text x="88" y="108" fill="var(--accent)">A₁</text>
    <text x="296" y="108" fill="var(--accent)">A₂</text>
    <text x="150" y="205">A₁ = A₂ em toda altura ⟹ V₁ = V₂</text>
  </g>
</svg>`;

const FIG_PRISMA_DECOMP = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <polygon points="70,70 210,70 150,30"/>
    <line x1="70" y1="70" x2="70" y2="190"/>
    <line x1="210" y1="70" x2="210" y2="190"/>
    <line x1="70" y1="190" x2="210" y2="190"/>
    <g stroke-dasharray="6 5" stroke-width="1.5">
      <line x1="70" y1="190" x2="150" y2="150"/>
      <line x1="210" y1="190" x2="150" y2="150"/>
      <line x1="150" y1="150" x2="150" y2="30"/>
    </g>
    <line x1="70" y1="190" x2="210" y2="70" stroke="var(--accent)" stroke-width="2.6"/>
    <line x1="70" y1="190" x2="150" y2="30" stroke="var(--accent-2)" stroke-width="2.6" stroke-dasharray="7 4"/>
    <line x1="150" y1="150" x2="210" y2="70" stroke="var(--accent)" stroke-width="2.6" stroke-dasharray="7 4"/>
  </g>
  <g fill="currentColor" font-size="14">
    <text x="56" y="205">A</text><text x="212" y="205">B</text><text x="156" y="162">C</text>
    <text x="54" y="70">D</text><text x="214" y="70">E</text><text x="146" y="22">F</text>
  </g>
  <g fill="currentColor" font-size="13">
    <text x="240" y="60">T₁ = E·ABC</text>
    <text x="240" y="85">T₂ = E·ACF</text>
    <text x="240" y="110">T₃ = A·DEF</text>
    <text x="240" y="145">V(T₁)=V(T₂)=V(T₃)</text>
    <text x="240" y="170">V(pirâmide) = V(prisma)/3</text>
  </g>
</svg>`;

const FIG_PIRAMIDE = `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <line x1="60" y1="180" x2="220" y2="180"/>
    <line x1="220" y1="180" x2="280" y2="140"/>
    <line x1="170" y1="40" x2="60" y2="180"/>
    <line x1="170" y1="40" x2="220" y2="180"/>
    <line x1="170" y1="40" x2="280" y2="140"/>
    <g stroke-dasharray="6 5" stroke-width="1.5">
      <line x1="280" y1="140" x2="120" y2="140"/>
      <line x1="120" y1="140" x2="60" y2="180"/>
      <line x1="170" y1="40" x2="120" y2="140"/>
      <line x1="170" y1="160" x2="250" y2="160"/>
    </g>
    <line x1="170" y1="40" x2="170" y2="160" stroke="var(--accent)" stroke-width="2.4" stroke-dasharray="6 4"/>
    <line x1="170" y1="40" x2="250" y2="160" stroke="var(--accent-2)" stroke-width="2.6"/>
  </g>
  <circle cx="170" cy="160" r="3" fill="currentColor"/>
  <circle cx="250" cy="160" r="3" fill="currentColor"/>
  <g fill="currentColor" font-size="14">
    <text x="164" y="32">V</text>
    <text x="156" y="176">O</text>
    <text x="255" y="174">M</text>
    <text x="176" y="110" fill="var(--accent)">h</text>
    <text x="216" y="100" fill="var(--accent-2)">g</text>
    <text x="206" y="155">m</text>
    <text x="135" y="198">ℓ</text>
  </g>
  <g fill="currentColor" font-size="13">
    <text x="292" y="60">h: altura</text>
    <text x="292" y="80">m: apótema da base</text>
    <text x="292" y="100" fill="var(--accent-2)">g: apótema da pirâmide</text>
    <text x="292" y="130">g² = h² + m²</text>
  </g>
</svg>`;

const FIG_CIL_CONE = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2">
    <ellipse cx="100" cy="45" rx="55" ry="14"/>
    <line x1="45" y1="45" x2="45" y2="175"/>
    <line x1="155" y1="45" x2="155" y2="175"/>
    <path d="M45 175 A55 14 0 0 0 155 175"/>
    <path d="M45 175 A55 14 0 0 1 155 175" stroke-dasharray="6 5" stroke-width="1.4"/>
    <line x1="290" y1="40" x2="230" y2="175"/>
    <line x1="290" y1="40" x2="350" y2="175"/>
    <path d="M230 175 A60 16 0 0 0 350 175"/>
    <path d="M230 175 A60 16 0 0 1 350 175" stroke-dasharray="6 5" stroke-width="1.4"/>
  </g>
  <line x1="100" y1="45" x2="100" y2="175" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="2"/>
  <line x1="100" y1="175" x2="155" y2="175" stroke="var(--accent-2)" stroke-width="2.6"/>
  <line x1="290" y1="40" x2="290" y2="175" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="2"/>
  <line x1="290" y1="175" x2="350" y2="175" stroke="var(--accent-2)" stroke-width="2.6"/>
  <g fill="currentColor" font-size="15">
    <text x="106" y="115" fill="var(--accent)">h</text>
    <text x="120" y="170" fill="var(--accent-2)">r</text>
    <text x="296" y="115" fill="var(--accent)">h</text>
    <text x="314" y="170" fill="var(--accent-2)">r</text>
    <text x="326" y="100">g</text>
    <text x="40" y="212">cilindro: V = πr²h</text>
    <text x="222" y="212">cone: V = πr²h/3</text>
  </g>
</svg>`;

const FIG_PLANIF_CONE = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M120 100 L200 100 A80 80 0 1 1 55.3 53 Z" fill="color-mix(in srgb, var(--accent) 15%, transparent)" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="320" cy="120" r="40" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="320" y1="120" x2="360" y2="120" stroke="var(--accent-2)" stroke-width="2.4"/>
  <g fill="currentColor" font-size="14">
    <text x="156" y="94">g</text>
    <text x="126" y="122">θ</text>
    <text x="336" y="114" fill="var(--accent-2)">r</text>
    <text x="30" y="196">setor: raio g, arco 2πr</text>
    <text x="262" y="186">base: círculo de raio r</text>
    <text x="250" y="40">θ = 360°·r/g</text>
    <text x="250" y="62">A_lat = πrg</text>
  </g>
</svg>`;

const FIG_ANTICLEPSIDRA = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2">
    <path d="M30 180 A70 70 0 0 1 170 180 Z"/>
    <rect x="230" y="110" width="140" height="70"/>
    <polyline points="230,110 300,180 370,110" stroke-dasharray="6 4"/>
  </g>
  <line x1="10" y1="140" x2="390" y2="140" stroke="var(--ink-2)" stroke-dasharray="5 5" stroke-width="1.3"/>
  <line x1="42.6" y1="140" x2="157.4" y2="140" stroke="var(--accent)" stroke-width="4"/>
  <line x1="230" y1="140" x2="260" y2="140" stroke="var(--accent)" stroke-width="4"/>
  <line x1="340" y1="140" x2="370" y2="140" stroke="var(--accent)" stroke-width="4"/>
  <line x1="100" y1="180" x2="100" y2="140" stroke="var(--accent-2)" stroke-width="2"/>
  <line x1="100" y1="180" x2="157.4" y2="140" stroke="currentColor" stroke-width="1.4"/>
  <g fill="currentColor" font-size="14">
    <text x="86" y="166" fill="var(--accent-2)">h</text>
    <text x="132" y="172">R</text>
    <text x="30" y="205">semiesfera: π(R² − h²)</text>
    <text x="222" y="205">cilindro − cone: πR² − πh²</text>
    <text x="250" y="100">raio R, altura R</text>
  </g>
</svg>`;

const FIG_TRONCO = `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2">
    <line x1="110" y1="190" x2="155" y2="110"/>
    <line x1="290" y1="190" x2="245" y2="110"/>
    <ellipse cx="200" cy="110" rx="45" ry="10"/>
    <path d="M110 190 A90 20 0 0 0 290 190"/>
    <path d="M110 190 A90 20 0 0 1 290 190" stroke-dasharray="6 5" stroke-width="1.4"/>
    <g stroke-dasharray="5 5" stroke-width="1.4" stroke="var(--ink-2)">
      <line x1="155" y1="110" x2="200" y2="30"/>
      <line x1="245" y1="110" x2="200" y2="30"/>
    </g>
  </g>
  <line x1="200" y1="110" x2="200" y2="190" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="2"/>
  <line x1="200" y1="190" x2="290" y2="190" stroke="var(--accent-2)" stroke-width="2.6"/>
  <line x1="200" y1="110" x2="245" y2="110" stroke="var(--accent-2)" stroke-width="2.6"/>
  <g fill="currentColor" font-size="15">
    <text x="206" y="155" fill="var(--accent)">h</text>
    <text x="240" y="210" fill="var(--accent-2)">R</text>
    <text x="216" y="104" fill="var(--accent-2)">r</text>
    <text x="275" y="150">g</text>
    <text x="210" y="45">cone retirado</text>
  </g>
  <g fill="currentColor" font-size="13">
    <text x="305" y="70">razão de semelhança k</text>
    <text x="305" y="90">áreas: k²</text>
    <text x="305" y="110">volumes: k³</text>
  </g>
</svg>`;

const FIG_CONE_ESFERA = `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="currentColor" stroke-width="2">
    <polygon points="200,20 110,180 290,180"/>
    <circle cx="200" cy="129" r="51"/>
  </g>
  <line x1="200" y1="20" x2="200" y2="180" stroke="var(--accent)" stroke-dasharray="6 4" stroke-width="2"/>
  <line x1="200" y1="129" x2="251" y2="129" stroke="var(--accent-2)" stroke-width="2.4"/>
  <circle cx="200" cy="129" r="3" fill="currentColor"/>
  <g fill="currentColor" font-size="14">
    <text x="206" y="70" fill="var(--accent)">h</text>
    <text x="218" y="123" fill="var(--accent-2)">ρ</text>
    <text x="150" y="198">r</text>
    <text x="256" y="96">g</text>
    <text x="10" y="40">seção meridiana:</text>
    <text x="10" y="60">triângulo isósceles</text>
    <text x="10" y="80">com círculo inscrito</text>
  </g>
</svg>`;

export default {
  id: 'volumes',
  titulo: 'Volumes e áreas de sólidos',
  nivel: 5,
  duracao: 70,
  resumo: 'Do cubinho unitário ao Princípio de Cavalieri: prismas, pirâmides, cilindros, cones, esferas e troncos, com as provas das fórmulas e problemas de nível ENQ.',
  objetivos: [
    'Entender volume como "quantos cubos unitários cabem" e calcular o volume do bloco retangular.',
    'Usar o Princípio de Cavalieri para justificar as fórmulas de prismas, cilindros, pirâmides, cones e esfera.',
    'Calcular diagonais, apótemas, alturas e áreas laterais/totais com Pitágoras.',
    'Demonstrar que a pirâmide tem um terço do volume do prisma de mesma base e altura.',
    'Usar semelhança (razão k, áreas k², volumes k³) para troncos de pirâmide e de cone.',
    'Resolver problemas de sólidos inscritos e circunscritos no nível do ENQ.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'O que é volume, afinal?',
      md: String.raw`Pense numa caixa de sapatos. Se você quisesse enchê-la de **cubinhos de 1 cm de aresta**, quantos caberiam? Esse número é o **volume** da caixa, medido em $\text{cm}^3$.

Volume é isso: uma medida de "quanto espaço o sólido ocupa", comparada com uma unidade — o **cubo unitário**, que por definição tem volume $1$.

Comece pelo caso mais simples. Uma caixa com dimensões $3$, $4$ e $2$ (em cm):

- no fundo cabe uma camada de $3 \times 4 = 12$ cubinhos;
- empilhamos $2$ camadas;
- total: $12 \times 2 = 24$ cubinhos, ou seja, $24\ \text{cm}^3$.

Repare no padrão: **(área da base) × (altura)**. Essa ideia vai nos acompanhar no módulo inteiro — e o grande trunfo será um princípio que transforma ela numa ferramenta para sólidos muito mais estranhos que caixas.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Volume do paralelepípedo retângulo',
      md: String.raw`O **paralelepípedo retângulo** (o "bloco") de dimensões $a$, $b$, $c$ tem volume
$$V = a\cdot b\cdot c.$$
Em particular, o **cubo** de aresta $a$ tem $V = a^3$.

Para $a, b, c$ inteiros isso é pura contagem de cubinhos. Para medidas racionais, basta trocar a unidade (cubinhos de aresta $\tfrac1n$), e para medidas reais aproximamos por racionais — a fórmula continua valendo. É assim que o livro do PROFMAT constrói a teoria: o volume do bloco é o ponto de partida, e tudo o mais sai dele.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — A diagonal do bloco',
      md: String.raw`Calcule a diagonal de um bloco de dimensões $a$, $b$, $c$ (o segmento que liga dois vértices opostos, atravessando o sólido). Aplique ao bloco $3 \times 4 \times 12$ e ao cubo de aresta $a$.`,
      solucao: String.raw`**Passo 1 — diagonal do chão.** A base é um retângulo $a \times b$. Sua diagonal $d$ satisfaz, por Pitágoras, $d^2 = a^2 + b^2$.

**Passo 2 — subir.** A diagonal do bloco $D$, a diagonal da base $d$ e a aresta vertical $c$ formam um triângulo retângulo (a aresta vertical é perpendicular ao chão, logo a qualquer reta do chão). Então
$$D^2 = d^2 + c^2 = a^2 + b^2 + c^2 \quad\Rightarrow\quad D = \sqrt{a^2+b^2+c^2}.$$

**Passo 3 — aplicar.** Bloco $3 \times 4 \times 12$: $D = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.

Cubo de aresta $a$: $D = \sqrt{3a^2} = a\sqrt3$ (e a diagonal de uma face é $a\sqrt2$).`,
    },
    { tipo: 'figura', svg: FIG_CUBO, legenda: 'No cubo, a diagonal da face (tracejada) e uma aresta formam um triângulo retângulo cuja hipotenusa é a diagonal do cubo.' },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se dobrarmos a aresta de um cubo, o volume fica multiplicado por:`,
      opcoes: ['$2$', '$4$', '$6$', '$8$'],
      correta: 3,
      explicacao: String.raw`$V = (2a)^3 = 8a^3$. Cada uma das três dimensões dobra, então o volume é multiplicado por $2 \cdot 2 \cdot 2 = 8$. (A área de cada face é multiplicada por $4$.)`,
    },
    {
      tipo: 'texto',
      titulo: 'A grande ideia: o Princípio de Cavalieri',
      md: String.raw`Pegue uma pilha de moedas bem arrumada. Agora empurre a pilha de lado, deixando-a inclinada, toda torta. O volume mudou? **Não!** São as mesmas moedas.

O que se manteve? Em **cada altura**, a "fatia" (a moeda) tem a mesma área nas duas pilhas. Bonaventura Cavalieri (século XVII) transformou essa observação num princípio.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Princípio de Cavalieri',
      md: String.raw`Sejam dois sólidos apoiados num mesmo plano $\beta$ e contidos entre $\beta$ e um plano paralelo $\alpha$. Se **todo** plano paralelo a $\beta$ que corta os sólidos determina neles seções de **áreas iguais**, então os dois sólidos têm **volumes iguais**.`,
      prova: String.raw`No tratamento elementar (e no livro-texto do PROFMAT), o Princípio de Cavalieri é aceito como **axioma** do volume — ele não é demonstrado. Com cálculo integral ele vira um teorema: se $A(x)$ é a área da seção na altura $x$, então $V = \int_0^h A(x)\,dx$; seções iguais dão integrais iguais.

A intuição é a das moedas: fatie os dois sólidos em lâminas finíssimas de mesma espessura. Lâminas correspondentes têm (quase) o mesmo volume, área × espessura. Somando, os volumes coincidem.`,
    },
    { tipo: 'figura', svg: FIG_CAVALIERI, legenda: 'Um prisma reto e um oblíquo com a mesma altura e seções de mesma área em toda altura: pelo Princípio de Cavalieri, têm o mesmo volume.' },
    {
      tipo: 'teorema',
      titulo: 'Volume do prisma',
      md: String.raw`Todo prisma (reto ou oblíquo) com base de área $A_b$ e altura $h$ tem volume
$$V = A_b \cdot h.$$`,
      prova: String.raw`**Ideia:** comparar o prisma com um bloco retangular que já sabemos medir.

1. Tome um paralelepípedo retângulo de base com a **mesma área** $A_b$ (por exemplo, um retângulo $A_b \times 1$) e a **mesma altura** $h$, apoiado no mesmo plano.
2. Num prisma, toda seção paralela à base é uma cópia da base (é obtida transladando a base). Logo, em qualquer altura, a seção do prisma tem área $A_b$.
3. A seção do bloco também tem área $A_b$ em qualquer altura.
4. Pelo Princípio de Cavalieri, os volumes são iguais: $V_{\text{prisma}} = V_{\text{bloco}} = A_b \cdot h$. $\blacksquare$

**Áreas.** A área lateral é a soma das áreas das faces laterais (no prisma reto: perímetro da base × altura); a área total é a lateral mais duas bases.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — Prisma hexagonal regular',
      md: String.raw`Um prisma hexagonal regular reto tem aresta da base $4$ e altura $10$. Calcule volume, área lateral e área total.`,
      solucao: String.raw`**Base.** O hexágono regular de lado $4$ se divide em $6$ triângulos equiláteros de lado $4$, cada um de área $\frac{\sqrt3}{4}\cdot 4^2 = 4\sqrt3$. Logo $A_b = 6 \cdot 4\sqrt3 = 24\sqrt3$.

**Volume.** $V = A_b \cdot h = 24\sqrt3 \cdot 10 = 240\sqrt3$.

**Área lateral.** São $6$ retângulos $4 \times 10$: $A_\ell = 6 \cdot 40 = 240$.

**Área total.** $A_t = A_\ell + 2A_b = 240 + 48\sqrt3$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Um prisma reto e um prisma oblíquo têm bases congruentes e a mesma altura. Então:`,
      opcoes: [
        'o oblíquo tem volume maior, pois suas arestas laterais são mais longas',
        'o reto tem volume maior',
        'os volumes são iguais',
        'não dá para comparar sem conhecer a inclinação',
      ],
      correta: 2,
      explicacao: String.raw`Em toda altura as seções são cópias da base, com a mesma área. Pelo Princípio de Cavalieri, os volumes são iguais: $V = A_b h$ nos dois. O comprimento da aresta lateral é irrelevante; o que conta é a **altura**.`,
    },
    {
      tipo: 'texto',
      titulo: 'Pirâmides: de onde vem o "um terço"?',
      md: String.raw`Todo mundo decora "volume da pirâmide é base vezes altura sobre três". Mas **por que três**? A prova tem dois atos:

1. **Lema:** pirâmides com bases de mesma área e mesma altura têm o mesmo volume (Cavalieri + semelhança).
2. **Decomposição:** um prisma triangular se corta em **três** pirâmides, que pelo lema têm volumes iguais.

O primeiro ato usa um fato de semelhança: cortando uma pirâmide de altura $h$ por um plano paralelo à base, a uma distância $d$ do vértice, a seção é **semelhante à base** com razão $\frac{d}{h}$ — portanto sua área é $\left(\frac{d}{h}\right)^2 A_b$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Volume da pirâmide',
      md: String.raw`Toda pirâmide de base com área $A_b$ e altura $h$ tem volume
$$V = \frac{1}{3}\,A_b \cdot h.$$`,
      prova: String.raw`**Ato 1 (lema).** Sejam duas pirâmides com bases de área $A_b$ no mesmo plano e alturas iguais a $h$. Um plano paralelo à base, a distância $d$ dos vértices, corta cada uma numa seção semelhante à sua base com razão $\frac dh$ (homotetia de centro no vértice). Áreas de figuras semelhantes estão na razão do quadrado da razão de semelhança, então ambas as seções têm área $\left(\frac dh\right)^2 A_b$. Seções iguais em toda altura: pelo Cavalieri, **volumes iguais**.

**Ato 2 (decomposição).** Seja um prisma triangular $ABC\,DEF$ (base $ABC$, topo $DEF$, com $AD$, $BE$, $CF$ arestas laterais). Corte-o pelos planos $ACE$ e $AEF$, obtendo três pirâmides (tetraedros):
- $T_1 = E\text{-}ABC$ e $T_3 = A\text{-}DEF$: bases congruentes ($ABC \cong DEF$) e mesma altura (a do prisma). Pelo lema, $V(T_1) = V(T_3)$.
- $T_2 = E\text{-}ACF$ e $T_3 = E\text{-}ADF$ (o mesmo tetraedro $T_3$, olhado com vértice $E$): as bases $ACF$ e $ADF$ são as duas metades do paralelogramo $ACFD$ (cortado pela diagonal $AF$), logo têm a mesma área; e a altura é a mesma (distância de $E$ ao plano $ACFD$). Pelo lema, $V(T_2) = V(T_3)$.

Assim, $V(T_1) = V(T_2) = V(T_3) = \frac13 V_{\text{prisma}} = \frac13 A_b h$.

**Ato 3 (qualquer pirâmide).** Uma pirâmide qualquer de base com área $A_b$ e altura $h$ tem, pelo lema, o mesmo volume que uma pirâmide **triangular** com base de área $A_b$ e altura $h$ — que acabamos de calcular. $\blacksquare$`,
    },
    { tipo: 'figura', svg: FIG_PRISMA_DECOMP, legenda: 'O prisma triangular ABCDEF cortado em três tetraedros de mesmo volume. Por isso a pirâmide tem um terço do volume do prisma.' },
    {
      tipo: 'texto',
      titulo: 'Pirâmides regulares: o triângulo que resolve tudo',
      md: String.raw`Uma pirâmide é **regular** quando a base é um polígono regular e o pé da altura é o centro $O$ da base. Aparecem três "personagens":

- $h$: a **altura** ($VO$);
- $m$: o **apótema da base** (distância de $O$ ao ponto médio $M$ de um lado);
- $g$: o **apótema da pirâmide** ($VM$, altura de uma face lateral).

O triângulo $VOM$ é retângulo em $O$, logo
$$g^2 = h^2 + m^2.$$
Analogamente, com o raio $R$ da base (de $O$ a um vértice) e a aresta lateral $a_\ell$: $a_\ell^2 = h^2 + R^2$. A área lateral é a soma das faces: $A_\ell = n \cdot \frac{\ell\, g}{2}$ (perímetro da base × $g$ / 2).`,
    },
    { tipo: 'figura', svg: FIG_PIRAMIDE, legenda: 'Pirâmide quadrangular regular: o triângulo retângulo VOM liga altura h, apótema da base m e apótema da pirâmide g.' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — O tetraedro regular',
      md: String.raw`Calcule a altura e o volume de um tetraedro regular de aresta $a$.`,
      solucao: String.raw`**Passo 1 — onde cai a altura.** Por simetria, o pé $O$ da altura é o centro da face oposta, um triângulo equilátero de lado $a$. O centro está a $\frac23$ da altura do triângulo a partir do vértice: $OA = \frac23 \cdot \frac{a\sqrt3}{2} = \frac{a\sqrt3}{3}$.

**Passo 2 — Pitágoras.** No triângulo $VOA$ (retângulo em $O$), $VA = a$:
$$h^2 = a^2 - \frac{a^2}{3} = \frac{2a^2}{3} \quad\Rightarrow\quad h = \frac{a\sqrt6}{3}.$$

**Passo 3 — volume.** $V = \frac13 \cdot \frac{\sqrt3}{4}a^2 \cdot \frac{a\sqrt6}{3} = \frac{\sqrt{18}}{36}a^3 = \frac{3\sqrt2}{36}a^3 = \frac{a^3\sqrt2}{12}$.

Para $a = 6$: $h = 2\sqrt6$ e $V = \frac{216\sqrt2}{12} = 18\sqrt2$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Cilindros e cones: os "primos redondos"',
      md: String.raw`Troque o polígono da base por um **círculo** e o raciocínio é idêntico:

- **Cilindro** de raio $r$ e altura $h$: todas as seções paralelas à base são círculos de raio $r$. Comparando com um prisma de base de área $\pi r^2$ (Cavalieri): $V = \pi r^2 h$.
- **Cone** de raio $r$ e altura $h$: a seção a distância $d$ do vértice é um círculo de raio $\frac{d}{h}r$, com área $\left(\frac dh\right)^2\pi r^2$ — exatamente como numa pirâmide de base com área $\pi r^2$. Pelo Cavalieri: $V = \frac13\pi r^2 h$.

No cone circular reto aparece a **geratriz** $g$ (do vértice a um ponto da circunferência da base): $g^2 = h^2 + r^2$.

**Áreas.** A lateral do cilindro reto, aberta, é um retângulo $2\pi r \times h$: $A_\ell = 2\pi r h$. A lateral do cone, aberta, é um **setor circular** de raio $g$ cujo arco mede $2\pi r$.`,
    },
    { tipo: 'figura', svg: FIG_CIL_CONE, legenda: 'Cilindro e cone circulares retos de mesmo raio e mesma altura: o cone tem um terço do volume do cilindro.' },
    {
      tipo: 'teorema',
      titulo: 'Área lateral do cone',
      md: String.raw`A planificação da superfície lateral de um cone reto de raio $r$ e geratriz $g$ é um setor de raio $g$ e ângulo central $\theta = 360^\circ \cdot \frac{r}{g}$ (ou $2\pi\frac rg$ radianos). Sua área é
$$A_\ell = \pi r g.$$`,
      prova: String.raw`O arco do setor é o contorno da base: mede $2\pi r$. Num círculo de raio $g$, o comprimento do arco é proporcional ao ângulo central: $\frac{\theta}{360^\circ} = \frac{2\pi r}{2\pi g} = \frac rg$.

A área do setor também é proporcional ao ângulo: $A_\ell = \frac{\theta}{360^\circ}\cdot \pi g^2 = \frac rg \cdot \pi g^2 = \pi r g$. $\blacksquare$

Outra forma de lembrar: o setor "funciona como um triângulo" de base $2\pi r$ (o arco) e altura $g$: área $\frac{2\pi r \cdot g}{2} = \pi r g$.`,
    },
    { tipo: 'figura', svg: FIG_PLANIF_CONE, legenda: 'Planificação do cone: um setor de raio g (a geratriz) cujo arco tem o comprimento da circunferência da base, 2πr.' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — Cone de papel',
      md: String.raw`Um cone reto tem raio da base $6$ e altura $8$. Calcule seu volume, sua área lateral e o ângulo do setor da planificação.`,
      solucao: String.raw`**Geratriz:** $g = \sqrt{6^2 + 8^2} = 10$.

**Volume:** $V = \frac13 \pi \cdot 36 \cdot 8 = 96\pi$.

**Área lateral:** $A_\ell = \pi r g = \pi \cdot 6 \cdot 10 = 60\pi$.

**Ângulo do setor:** $\theta = 360^\circ \cdot \frac{6}{10} = 216^\circ$.

Conferência: o setor de $216^\circ$ e raio $10$ tem área $\frac{216}{360}\cdot 100\pi = 60\pi$. ✓`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Um cone e um cilindro têm o mesmo raio e a mesma altura. O cilindro está vazio. Quantos cones cheios de água são necessários para enchê-lo?`,
      opcoes: ['$2$', '$3$', '$4$', '$\\pi$'],
      correta: 1,
      explicacao: String.raw`$V_{\text{cone}} = \frac13 \pi r^2 h = \frac13 V_{\text{cilindro}}$. Exatamente três cones enchem o cilindro.`,
    },
    {
      tipo: 'texto',
      titulo: 'A esfera: o golpe de mestre de Arquimedes',
      md: String.raw`A esfera não tem base, então "base × altura" não serve. O truque é achar **outro sólido**, fácil de medir, com seções de mesma área que a semiesfera em toda altura.

Corte uma semiesfera de raio $R$ (apoiada na base plana) a uma altura $h$. A seção é um círculo; seu raio $\rho$ forma, com $h$ e $R$, um triângulo retângulo: $\rho^2 = R^2 - h^2$. Área da seção:
$$\pi(R^2 - h^2) = \pi R^2 - \pi h^2.$$
Leia essa expressão com calma: **um círculo de raio $R$ menos um círculo de raio $h$**. Isso é uma coroa circular! Que sólido tem, na altura $h$, uma coroa de raios $R$ e $h$? Um **cilindro** de raio $R$ e altura $R$ do qual se retira um **cone** com vértice no centro da base de baixo e base coincidindo com a tampa de cima (na altura $h$ o cone tem raio $h$). Esse sólido se chama **anticlepsidra**.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Volume da esfera',
      md: String.raw`A esfera de raio $R$ tem volume
$$V = \frac43 \pi R^3.$$`,
      prova: String.raw`1. **Seção da semiesfera** na altura $h$ ($0 \le h \le R$): círculo de raio $\sqrt{R^2-h^2}$, área $\pi(R^2-h^2)$.
2. **Seção da anticlepsidra** (cilindro de raio $R$ e altura $R$ menos o cone de vértice no centro da base inferior e base na tampa superior): o cone, de raio $R$ e altura $R$, tem na altura $h$ raio $h$ (semelhança: $\frac{\text{raio}}{h} = \frac RR$). A seção é a coroa entre os raios $R$ e $h$: área $\pi R^2 - \pi h^2$.
3. As áreas coincidem em toda altura. Pelo Cavalieri, $V_{\text{semiesfera}} = V_{\text{anticlepsidra}}$.
4. $V_{\text{anticlepsidra}} = \pi R^2\cdot R - \frac13\pi R^2 \cdot R = \frac23 \pi R^3$.
5. Logo $V_{\text{esfera}} = 2\cdot\frac23\pi R^3 = \frac43\pi R^3$. $\blacksquare$`,
    },
    { tipo: 'figura', svg: FIG_ANTICLEPSIDRA, legenda: 'Na mesma altura h, a seção da semiesfera (disco) e a da anticlepsidra (coroa) têm a mesma área π(R² − h²).' },
    { tipo: 'widget', widget: 'Cavalieri' },
    {
      tipo: 'texto',
      titulo: 'Área da esfera e a lápide de Arquimedes',
      md: String.raw`**Área da superfície esférica:** $A = 4\pi R^2$. Um argumento intuitivo (que pode ser tornado rigoroso): divida a superfície em pedacinhos minúsculos e ligue cada um ao centro, formando "pirâmides" de altura $R$. Somando os volumes,
$$\frac43\pi R^3 = \frac13 \cdot A \cdot R \quad\Rightarrow\quad A = 4\pi R^2.$$

**O orgulho de Arquimedes.** Considere o cilindro circunscrito à esfera (raio $R$, altura $2R$):
- volumes: $\dfrac{\frac43\pi R^3}{\pi R^2 \cdot 2R} = \dfrac23$;
- áreas totais: $\dfrac{4\pi R^2}{2\pi R^2 + 2\pi R\cdot 2R} = \dfrac{4\pi R^2}{6\pi R^2} = \dfrac23$.

As duas razões valem $\frac23$! Arquimedes gostou tanto que pediu esse desenho no seu túmulo.

**Partes da esfera.** Um plano a distância $d < R$ do centro corta a esfera num círculo de raio $\sqrt{R^2-d^2}$. Um **fuso** de ângulo $\alpha$ tem área $\frac{\alpha}{360^\circ}\cdot 4\pi R^2$ e a **cunha** correspondente tem volume $\frac{\alpha}{360^\circ}\cdot\frac43\pi R^3$ (pura proporcionalidade).`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — A bolinha no copo',
      md: String.raw`Um recipiente cilíndrico de raio $6$ cm contém água. Mergulha-se completamente uma esfera de raio $3$ cm. Quanto sobe o nível da água?`,
      solucao: String.raw`**Ideia (princípio de Arquimedes, versão geométrica):** o volume de água "deslocado" é o volume da esfera, e ele ocupa um cilindro de raio $6$ e altura $x$ (a subida).

$V_{\text{esfera}} = \frac43\pi\cdot 27 = 36\pi$.

$\pi \cdot 6^2 \cdot x = 36\pi \Rightarrow 36x = 36 \Rightarrow x = 1$ cm.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se o raio de uma esfera triplica, sua área e seu volume ficam multiplicados, respectivamente, por:`,
      opcoes: ['$3$ e $9$', '$9$ e $27$', '$9$ e $9$', '$6$ e $27$'],
      correta: 1,
      explicacao: String.raw`$A = 4\pi R^2$ é multiplicada por $3^2 = 9$; $V = \frac43\pi R^3$ por $3^3 = 27$. É a regra geral da semelhança: comprimentos $\times k$, áreas $\times k^2$, volumes $\times k^3$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Sólidos semelhantes e troncos',
      md: String.raw`Se dois sólidos são semelhantes com razão $k$, a razão entre suas áreas é $k^2$ e entre seus volumes é $k^3$.

Cortando uma pirâmide (ou cone) de altura $H$ por um plano paralelo à base, a distância $H'$ do vértice, a pirâmide pequena é semelhante à original com razão $k = \frac{H'}{H}$. A parte que sobra é o **tronco**. Com bases de áreas $B$ (maior) e $b$ (menor) e altura $h$ do tronco:
$$V_{\text{tronco de pirâmide}} = \frac h3\left(B + \sqrt{Bb} + b\right), \qquad V_{\text{tronco de cone}} = \frac{\pi h}{3}\left(R^2 + Rr + r^2\right).$$
A área lateral do tronco de cone de geratriz $g$ é $\pi(R + r)g$.`,
      prova: String.raw`Faremos o tronco de cone (o de pirâmide é idêntico trocando $\pi R^2, \pi r^2$ por $B, b$).

Seja $H$ a altura do cone grande e $H - h$ a do cone pequeno retirado. Por semelhança, $\frac rR = \frac{H-h}{H}$, de onde $rH = RH - Rh$, isto é,
$$H = \frac{Rh}{R - r} \quad (R > r).$$
O volume do tronco é a diferença:
$$V = \frac\pi3\left[R^2H - r^2(H-h)\right] = \frac\pi3\left[(R^2 - r^2)H + r^2 h\right].$$
Substituindo $H$: $(R^2-r^2)\cdot\frac{Rh}{R-r} = (R+r)Rh$. Então
$$V = \frac\pi3\left[R^2h + Rrh + r^2h\right] = \frac{\pi h}{3}(R^2 + Rr + r^2). \ \blacksquare$$

**Atalho por $k^3$:** se o corte é feito a uma fração $k$ da altura **a partir do vértice**, o cone pequeno tem $k^3$ do volume, e o tronco tem $(1 - k^3)$ do volume total.`,
    },
    { tipo: 'figura', svg: FIG_TRONCO, legenda: 'Tronco de cone = cone grande − cone pequeno (tracejado). O cone pequeno é semelhante ao grande.' },
    { tipo: 'widget', widget: 'TroncoCone' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 6 — Tronco de pirâmide',
      md: String.raw`Um tronco de pirâmide quadrangular regular tem arestas das bases $6$ e $3$ e altura $4$. Calcule seu volume de duas maneiras.`,
      solucao: String.raw`**Pela fórmula:** $B = 36$, $b = 9$, $\sqrt{Bb} = 18$:
$$V = \frac43(36 + 18 + 9) = \frac43 \cdot 63 = 84.$$

**Pela diferença:** a razão entre as arestas das bases é $\frac36 = \frac12$, então a pirâmide pequena tem metade da altura da grande: o tronco ($4$) é a outra metade, e $H = 8$.
$V_{\text{grande}} = \frac13\cdot 36\cdot 8 = 96$, $V_{\text{pequena}} = \frac13\cdot 9 \cdot 4 = 12$, $V = 96 - 12 = 84$. ✓

Pelo atalho: $k = \frac12$, então o tronco é $1 - \frac18 = \frac78$ de $96$, que dá $84$. ✓`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma taça em forma de cone (vértice para baixo) está cheia até a metade da altura. Que fração do volume da taça contém líquido?`,
      opcoes: ['$\\frac12$', '$\\frac14$', '$\\frac18$', '$\\frac78$'],
      correta: 2,
      explicacao: String.raw`O líquido forma um cone semelhante à taça com razão $k = \frac12$ (o vértice está embaixo). Volume: $k^3 = \frac18$. Contraintuitivo: "meia altura" é só um oitavo do volume!`,
    },
    {
      tipo: 'texto',
      titulo: 'Sólidos inscritos e circunscritos',
      md: String.raw`No ENQ, é muito comum um sólido "dentro" de outro. A regra de ouro: **faça um corte plano que contenha o eixo de simetria** (a seção meridiana). O problema espacial vira um problema de geometria plana.

- **Esfera inscrita no cubo** de aresta $a$: toca as faces; $R = \frac a2$.
- **Esfera circunscrita ao cubo**: passa pelos vértices; o diâmetro é a diagonal, $R = \frac{a\sqrt3}{2}$.
- **Esfera tangente às arestas do cubo**: diâmetro é a diagonal da face, $R = \frac{a\sqrt2}{2}$.
- **Cone inscrito na esfera** de raio $R$: na seção meridiana, um triângulo isósceles inscrito num círculo. Se a altura do cone é $h$, o centro está a $|h - R|$ da base e $r^2 = R^2 - (h-R)^2$.
- **Esfera inscrita no cone**: na seção meridiana, o círculo inscrito no triângulo isósceles; use $\rho = \frac{\text{área}}{\text{semiperímetro}}$.`,
    },
    { tipo: 'figura', svg: FIG_CONE_ESFERA, legenda: 'Esfera inscrita no cone: na seção meridiana, é o círculo inscrito no triângulo isósceles de base 2r, altura h e lados g.' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 7 — Cone dentro da esfera',
      md: String.raw`Um cone reto de altura $8$ está inscrito numa esfera de raio $5$ (vértice e circunferência da base sobre a esfera). Calcule o volume do cone.`,
      solucao: String.raw`**Seção meridiana:** círculo de raio $5$ e um triângulo isósceles inscrito, de altura $8$.

O vértice está num polo; a base está a $8$ do vértice, ou seja, a $8 - 5 = 3$ do centro.

O raio da base, o segmento de $3$ (centro até o centro da base) e o raio $5$ da esfera formam um triângulo retângulo: $r^2 = 5^2 - 3^2 = 16$, $r = 4$.

$V = \frac13\pi\cdot 16\cdot 8 = \frac{128\pi}{3}$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas clássicas:**
- A **altura** de um sólido oblíquo não é a aresta lateral. Volume usa a altura (distância entre os planos das bases).
- No cone, não confunda **geratriz** $g$ com **altura** $h$: $A_\ell = \pi r g$, mas $V = \frac13\pi r^2 h$.
- Apótema da **pirâmide** ($g$) $\neq$ apótema da **base** ($m$) $\neq$ aresta lateral.
- "Cortar na metade da altura" deixa a parte de cima com $\frac18$ do volume, **não** $\frac12$.
- Diâmetro da esfera circunscrita ao cubo é a diagonal **do cubo** ($a\sqrt3$), não a da face.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro para problemas de sólidos no ENQ:**
1. Desenhe e identifique o **triângulo retângulo** escondido (altura, apótema, raio, geratriz, diagonal).
2. Em sólidos de revolução ou inscritos, use a **seção meridiana**.
3. Em cortes paralelos à base, pense em **semelhança**: $k$, $k^2$, $k^3$.
4. Para justificar fórmulas, o argumento esperado é o **Princípio de Cavalieri** (escreva as áreas das seções explicitamente e compare).
5. Deixe resultados exatos: $\pi$ e radicais, sem aproximar.`,
    },
  ],
  pontosChave: [
    { ideia: 'Volume do bloco retangular é o produto das dimensões; cubo de aresta a tem volume a³ e diagonal a√3', termos: ['abc', 'a^3', 'a³', 'bloco', 'paralelepipedo', 'cubo', 'diagonal', 'a√3', 'raiz de 3'] },
    { ideia: 'Princípio de Cavalieri: seções de áreas iguais em toda altura implicam volumes iguais', termos: ['cavalieri', 'secoes', 'seções', 'mesma area', 'mesma área', 'mesmo volume'] },
    { ideia: 'Prisma e cilindro: volume = área da base × altura', termos: ['area da base', 'área da base', 'base vezes altura', 'prisma', 'cilindro', 'pi r^2 h', 'πr²h'] },
    { ideia: 'Pirâmide e cone: volume = um terço da área da base × altura, por decomposição do prisma em três pirâmides', termos: ['um terco', 'um terço', '1/3', 'tres piramides', 'três pirâmides', 'piramide', 'pirâmide', 'cone'] },
    { ideia: 'Esfera: volume 4πR³/3 (via anticlepsidra e Cavalieri) e área 4πR²', termos: ['4/3', 'esfera', 'anticlepsidra', '4pir^2', '4πr²', 'semiesfera'] },
    { ideia: 'Cone: geratriz g² = h² + r², área lateral πrg, planificação é setor de ângulo 360°·r/g', termos: ['geratriz', 'pi r g', 'πrg', 'setor', 'planificacao', 'planificação'] },
    { ideia: 'Semelhança: razão k nos comprimentos, k² nas áreas e k³ nos volumes; troncos como diferença de sólidos', termos: ['k^3', 'k³', 'k^2', 'k²', 'tronco', 'semelhanca', 'semelhança', 'razao', 'razão'] },
    { ideia: 'Sólidos inscritos/circunscritos se resolvem pela seção meridiana (geometria plana)', termos: ['secao meridiana', 'seção meridiana', 'inscrit', 'circunscrit', 'corte'] },
  ],
  questoes: [
    {
      id: 'ge-vol-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A diagonal de um cubo de aresta $4$ mede:`,
      figura: FIG_CUBO,
      opcoes: ['$4\\sqrt2$', '$4\\sqrt3$', '$8$', '$12$', '$16\\sqrt3$'],
      correta: 1,
      solucao: String.raw`$D = \sqrt{4^2 + 4^2 + 4^2} = \sqrt{48} = 4\sqrt3$. ($4\sqrt2$ é a diagonal de uma face.)`,
    },
    {
      id: 'ge-vol-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule a diagonal de um paralelepípedo retângulo de dimensões $3$, $4$ e $12$.`,
      resposta: 13,
      solucao: String.raw`$D = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.`,
    },
    {
      id: 'ge-vol-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O volume de um cilindro circular reto de raio $3$ e altura $5$ é:`,
      opcoes: ['$15\\pi$', '$45\\pi$', '$30\\pi$', '$90\\pi$', '$75\\pi$'],
      correta: 1,
      solucao: String.raw`$V = \pi r^2 h = \pi \cdot 9 \cdot 5 = 45\pi$.`,
    },
    {
      id: 'ge-vol-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um cone circular reto tem raio da base $6$ e geratriz $10$. Seu volume é $V = k\pi$. Determine $k$.`,
      resposta: 96,
      solucao: String.raw`$h = \sqrt{10^2 - 6^2} = 8$. $V = \frac13\pi\cdot 36 \cdot 8 = 96\pi$, logo $k = 96$.`,
    },
    {
      id: 'ge-vol-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A superfície lateral de um cone reto de raio $3$ e geratriz $5$ é planificada. O ângulo central do setor obtido mede:`,
      figura: FIG_PLANIF_CONE,
      opcoes: ['$108^\\circ$', '$216^\\circ$', '$180^\\circ$', '$270^\\circ$', '$144^\\circ$'],
      correta: 1,
      solucao: String.raw`O arco do setor mede $2\pi\cdot 3 = 6\pi$, num círculo de raio $5$ (comprimento total $10\pi$). Fração: $\frac{6\pi}{10\pi} = \frac35$, logo $\theta = \frac35 \cdot 360^\circ = 216^\circ$.`,
    },
    {
      id: 'ge-vol-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Para qual raio $R$ o volume de uma esfera e a área de sua superfície são expressos pelo mesmo número (nas unidades correspondentes)?`,
      opcoes: ['$1$', '$2$', '$3$', '$4$', '$6$'],
      correta: 2,
      solucao: String.raw`$\frac43\pi R^3 = 4\pi R^2 \iff \frac R3 = 1 \iff R = 3$ (com $R > 0$).`,
    },
    {
      id: 'ge-vol-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma pirâmide quadrangular regular tem aresta da base $6$ e altura $4$. Calcule sua área total.`,
      figura: FIG_PIRAMIDE,
      resposta: 96,
      solucao: String.raw`Apótema da base $m = 3$. Apótema da pirâmide: $g = \sqrt{4^2 + 3^2} = 5$.

Área lateral: $4 \cdot \frac{6\cdot 5}{2} = 60$. Base: $36$. Total: $60 + 36 = 96$.`,
    },
    {
      id: 'ge-vol-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O volume de um tetraedro regular de aresta $6$ é:`,
      opcoes: ['$18\\sqrt2$', '$36\\sqrt2$', '$18\\sqrt3$', '$72\\sqrt2$', '$54$'],
      correta: 0,
      solucao: String.raw`$V = \frac{a^3\sqrt2}{12} = \frac{216\sqrt2}{12} = 18\sqrt2$. (Altura $h = \frac{6\sqrt6}{3} = 2\sqrt6$, base $9\sqrt3$, $V = \frac13\cdot 9\sqrt3\cdot 2\sqrt6 = 6\sqrt{18} = 18\sqrt2$.)`,
    },
    {
      id: 'ge-vol-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Uma pirâmide é cortada por um plano paralelo à base que passa pelo ponto médio da altura. A razão entre o volume do tronco obtido e o volume da pirâmide original é:`,
      opcoes: ['$\\frac12$', '$\\frac18$', '$\\frac78$', '$\\frac34$', '$\\frac14$'],
      correta: 2,
      solucao: String.raw`A pirâmide pequena é semelhante à original com razão $\frac12$, logo tem $\left(\frac12\right)^3 = \frac18$ do volume. O tronco tem $1 - \frac18 = \frac78$.`,
    },
    {
      id: 'ge-vol-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um tronco de cone reto tem raios das bases $4$ e $2$ e altura $3$. Seu volume é $k\pi$. Determine $k$.`,
      figura: FIG_TRONCO,
      resposta: 28,
      solucao: String.raw`$V = \frac{\pi h}{3}(R^2 + Rr + r^2) = \frac{3\pi}{3}(16 + 8 + 4) = 28\pi$. Conferência: o cone grande tem altura $6$ (pois $r/R = 1/2$), $V = \frac13\pi \cdot 16\cdot 6 = 32\pi$; o pequeno, $\frac13\pi\cdot 4\cdot 3 = 4\pi$; diferença $28\pi$.`,
    },
    {
      id: 'ge-vol-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Num cubo de aresta $6$ consideram-se a esfera inscrita e a esfera circunscrita. A razão entre o volume da circunscrita e o da inscrita é:`,
      opcoes: ['$3$', '$\\sqrt3$', '$3\\sqrt3$', '$9$', '$2\\sqrt2$'],
      correta: 2,
      solucao: String.raw`Inscrita: $r = 3$. Circunscrita: $R = \frac{6\sqrt3}{2} = 3\sqrt3$. As esferas são semelhantes com razão $\frac Rr = \sqrt3$, logo a razão dos volumes é $(\sqrt3)^3 = 3\sqrt3$.`,
    },
    {
      id: 'ge-vol-q12', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Uma esfera está inscrita num cilindro circular reto (tangente às duas bases e à superfície lateral). A razão entre o volume da esfera e o volume do cilindro é:`,
      opcoes: ['$\\frac12$', '$\\frac23$', '$\\frac34$', '$\\frac13$', '$\\frac43$'],
      correta: 1,
      solucao: String.raw`O cilindro tem raio $R$ e altura $2R$: $V_c = 2\pi R^3$. Esfera: $\frac43\pi R^3$. Razão: $\frac{4/3}{2} = \frac23$ (resultado de Arquimedes).`,
    },
    {
      id: 'ge-vol-q13', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Um recipiente cilíndrico de raio interno $4$ cm contém água. Uma esfera maciça de raio $3$ cm é totalmente mergulhada, sem transbordar. Em quantos centímetros sobe o nível da água? (Responda como fração ou decimal.)`,
      resposta: '9/4',
      solucao: String.raw`Volume deslocado: $\frac43\pi\cdot 27 = 36\pi$. Ele ocupa um cilindro de raio $4$ e altura $x$: $16\pi x = 36\pi$, $x = \frac94 = 2{,}25$ cm.`,
    },
    {
      id: 'ge-vol-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um prisma hexagonal regular reto tem aresta da base $2$ e altura $5$. Seu volume é:`,
      opcoes: ['$30\\sqrt3$', '$15\\sqrt3$', '$10\\sqrt3$', '$60\\sqrt3$', '$30$'],
      correta: 0,
      solucao: String.raw`Base: $6$ triângulos equiláteros de lado $2$: $A_b = 6\cdot\frac{\sqrt3}{4}\cdot 4 = 6\sqrt3$. $V = 6\sqrt3 \cdot 5 = 30\sqrt3$.`,
    },
    {
      id: 'ge-vol-q15', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Uma esfera de raio $5$ é cortada por um plano a distância $3$ do centro. A área da seção obtida é:`,
      opcoes: ['$9\\pi$', '$16\\pi$', '$25\\pi$', '$4\\pi$', '$8\\pi$'],
      correta: 1,
      solucao: String.raw`A seção é um círculo de raio $\rho$ com $\rho^2 = 5^2 - 3^2 = 16$. Área: $16\pi$.`,
    },
    {
      id: 'ge-vol-q16', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`O volume de um octaedro regular de aresta $3$ é:`,
      opcoes: ['$9\\sqrt2$', '$18\\sqrt2$', '$9\\sqrt3$', '$\\frac{27\\sqrt2}{4}$', '$6\\sqrt2$'],
      correta: 0,
      solucao: String.raw`O octaedro regular é formado por duas pirâmides quadrangulares regulares de base $3\times3$ coladas pela base. Cada aresta lateral mede $3$; o raio da base (meia diagonal) é $\frac{3\sqrt2}{2}$, logo a altura de cada pirâmide é $h = \sqrt{9 - \frac92} = \frac{3\sqrt2}{2}$.

$V = 2\cdot\frac13\cdot 9\cdot\frac{3\sqrt2}{2} = 9\sqrt2$. (Em geral, $V = \frac{a^3\sqrt2}{3}$.)`,
    },
    {
      id: 'ge-vol-q17', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Um cilindro equilátero (altura igual ao diâmetro da base) tem volume $54\pi$. Sua área total é $k\pi$. Determine $k$.`,
      resposta: 54,
      solucao: String.raw`$h = 2r$: $V = \pi r^2 \cdot 2r = 2\pi r^3 = 54\pi$, logo $r^3 = 27$, $r = 3$, $h = 6$.

$A_t = 2\pi r^2 + 2\pi r h = 18\pi + 36\pi = 54\pi$. Logo $k = 54$.`,
    },
    {
      id: 'ge-vol-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Admita o Princípio de Cavalieri e o volume do prisma ($V = A_b h$). Demonstre que o volume de uma pirâmide de base com área $A_b$ e altura $h$ é $\frac13 A_b h$.`,
      figura: FIG_PRISMA_DECOMP,
      itens: [
        {
          enunciado: String.raw`(a) Mostre que um plano paralelo à base, a distância $d$ do vértice, corta a pirâmide numa seção de área $\left(\frac dh\right)^2 A_b$, e conclua que pirâmides com bases de mesma área e mesma altura têm o mesmo volume.`,
          valor: 0.5,
          solucao: String.raw`A homotetia de centro no vértice $V$ e razão $\frac dh$ leva o plano da base no plano secante (que dista $d$ de $V$) e a base na seção. Logo seção e base são semelhantes com razão $\frac dh$, e áreas de figuras semelhantes estão na razão do quadrado: área da seção $= \left(\frac dh\right)^2 A_b$. Duas pirâmides com mesma $A_b$ e mesma $h$ (bases no mesmo plano) têm, em cada altura, seções de mesma área; pelo Cavalieri, têm volumes iguais.`,
        },
        {
          enunciado: String.raw`(b) Decomponha um prisma triangular em três pirâmides de mesmo volume e conclua a fórmula para pirâmides triangulares.`,
          valor: 0.5,
          solucao: String.raw`Prisma $ABC\,DEF$. Os planos $ACE$ e $AEF$ o dividem em $T_1 = E\text{-}ABC$, $T_2 = E\text{-}ACF$ e $T_3 = E\text{-}ADF$ (= $A\text{-}DEF$). $T_1$ e $A\text{-}DEF$ têm bases congruentes ($ABC$ e $DEF$) e a altura do prisma: volumes iguais por (a). $T_2$ e $T_3$, vistos com vértice $E$, têm bases $ACF$ e $ADF$, metades do paralelogramo $ACFD$, e a mesma altura (distância de $E$ ao plano $ACFD$): volumes iguais por (a). Logo cada um vale $\frac13 A_b h$.`,
        },
        {
          enunciado: String.raw`(c) Estenda para uma pirâmide de base qualquer.`,
          valor: 0.25,
          solucao: String.raw`Dada uma pirâmide qualquer de base com área $A_b$ e altura $h$, tome uma pirâmide triangular com base de mesma área e mesma altura. Por (a), têm o mesmo volume; por (b), ele vale $\frac13 A_b h$.`,
        },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens: (a) semelhança das seções + Cavalieri; (b) decomposição do prisma triangular em três tetraedros equivalentes; (c) redução ao caso triangular pelo lema.`,
      rubrica: [
        '0,25: justifica a semelhança da seção com a base (homotetia) e a razão k²',
        '0,25: aplica corretamente o Princípio de Cavalieri para concluir o lema',
        '0,25: descreve corretamente a decomposição do prisma triangular em três tetraedros',
        '0,25: justifica a igualdade dos três volumes (bases equivalentes e mesmas alturas)',
        '0,25: estende o resultado para pirâmide de base qualquer',
      ],
    },
    {
      id: 'ge-vol-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Usando o Princípio de Cavalieri, demonstre que o volume de uma esfera de raio $R$ é $\frac43\pi R^3$.`,
      figura: FIG_ANTICLEPSIDRA,
      itens: [
        { enunciado: String.raw`(a) Calcule a área da seção de uma semiesfera de raio $R$ por um plano paralelo à base, a altura $h$ ($0 \le h \le R$).`, valor: 0.25, solucao: String.raw`A seção é um círculo de raio $\rho$; o centro da esfera, o centro da seção e um ponto da borda formam triângulo retângulo com hipotenusa $R$ e catetos $h$ e $\rho$. Logo $\rho^2 = R^2 - h^2$ e a área é $\pi(R^2-h^2)$.` },
        { enunciado: String.raw`(b) Descreva um sólido de volume conhecido cujas seções, na mesma altura, têm a mesma área, e calcule essa área.`, valor: 0.5, solucao: String.raw`Anticlepsidra: cilindro de raio $R$ e altura $R$, apoiado no mesmo plano, do qual se retira o cone de vértice no centro da base inferior e base igual à tampa superior. Na altura $h$ o cone tem raio $h$ (semelhança, pois raio e altura do cone são ambos $R$). A seção é uma coroa de raios $R$ e $h$: área $\pi R^2 - \pi h^2 = \pi(R^2 - h^2)$.` },
        { enunciado: String.raw`(c) Conclua o volume da esfera.`, valor: 0.5, solucao: String.raw`Pelo Cavalieri, $V_{\text{semiesfera}} = V_{\text{cil}} - V_{\text{cone}} = \pi R^3 - \frac13\pi R^3 = \frac23\pi R^3$. Logo $V_{\text{esfera}} = \frac43\pi R^3$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Comparação da semiesfera com a anticlepsidra: seções de área $\pi(R^2-h^2)$ em ambas; volume da semiesfera $\frac23\pi R^3$.`,
      rubrica: [
        '0,25: área da seção da semiesfera via Pitágoras',
        '0,25: define corretamente a anticlepsidra (cilindro menos cone com vértice no centro da base)',
        '0,25: calcula a área da coroa e verifica a igualdade',
        '0,25: invoca o Princípio de Cavalieri com hipóteses (mesmo plano de apoio, mesma altura)',
        '0,25: calcula o volume da anticlepsidra e conclui 4πR³/3',
      ],
    },
    {
      id: 'ge-vol-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Um tronco de cone reto tem raios das bases $R > r$ e altura $h$.`,
      figura: FIG_TRONCO,
      itens: [
        { enunciado: String.raw`(a) Sendo $H$ a altura do cone do qual o tronco foi obtido, mostre que $H = \dfrac{Rh}{R - r}$.`, valor: 0.5, solucao: String.raw`O cone retirado (altura $H - h$, raio $r$) é semelhante ao cone inteiro (altura $H$, raio $R$), pois o corte é paralelo à base: $\frac{r}{R} = \frac{H-h}{H}$. Daí $rH = RH - Rh$, ou $H(R - r) = Rh$, e $H = \frac{Rh}{R-r}$.` },
        { enunciado: String.raw`(b) Demonstre que o volume do tronco é $\dfrac{\pi h}{3}(R^2 + Rr + r^2)$.`, valor: 0.75, solucao: String.raw`$V = \frac\pi3[R^2 H - r^2(H - h)] = \frac\pi3[(R^2-r^2)H + r^2h]$. Como $(R^2 - r^2)H = (R-r)(R+r)\frac{Rh}{R-r} = (R+r)Rh$, temos $V = \frac\pi3[R^2h + Rrh + r^2h] = \frac{\pi h}{3}(R^2+Rr+r^2)$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Tronco = cone grande − cone pequeno; semelhança fornece $H$ e a álgebra fornece a fórmula.`,
      rubrica: [
        '0,25: justifica a semelhança dos cones (corte paralelo à base)',
        '0,25: obtém H = Rh/(R − r)',
        '0,25: escreve o volume do tronco como diferença de volumes',
        '0,5: simplifica corretamente até πh(R² + Rr + r²)/3',
      ],
    },
    {
      id: 'ge-vol-q21', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja um tetraedro regular de aresta $a$.`,
      itens: [
        { enunciado: String.raw`(a) Mostre que sua altura é $h = \dfrac{a\sqrt6}{3}$.`, valor: 0.5, solucao: String.raw`Por simetria (as arestas laterais são iguais), o pé $O$ da altura equidista dos vértices da base: é o circuncentro do triângulo equilátero, que coincide com o baricentro. Logo $OA = \frac23\cdot\frac{a\sqrt3}{2} = \frac{a\sqrt3}{3}$. No triângulo $VOA$, retângulo em $O$: $h^2 = a^2 - \frac{a^2}{3} = \frac{2a^2}3$, $h = \frac{a\sqrt6}{3}$.` },
        { enunciado: String.raw`(b) Mostre que seu volume é $V = \dfrac{a^3\sqrt2}{12}$.`, valor: 0.25, solucao: String.raw`$V = \frac13\cdot\frac{\sqrt3}{4}a^2\cdot\frac{a\sqrt6}{3} = \frac{\sqrt{18}}{36}a^3 = \frac{a^3\sqrt2}{12}$.` },
        { enunciado: String.raw`(c) Calcule o raio da esfera inscrita no tetraedro.`, valor: 0.5, solucao: String.raw`Ligando o centro $I$ da esfera inscrita aos quatro vértices, o tetraedro se divide em quatro pirâmides de base igual a uma face e altura $\rho$: $V = 4\cdot\frac13\cdot\frac{\sqrt3}{4}a^2\cdot\rho = \frac{\sqrt3}{3}a^2\rho$. Igualando a $\frac{a^3\sqrt2}{12}$: $\rho = \frac{a\sqrt2}{4\sqrt3} = \frac{a\sqrt6}{12}$, ou seja, $\rho = \frac h4$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Altura por Pitágoras no triângulo VOA; volume pela fórmula da pirâmide; raio inscrito por decomposição em quatro pirâmides.`,
      rubrica: [
        '0,25: identifica o pé da altura como centro da face',
        '0,25: aplica Pitágoras e obtém a√6/3',
        '0,25: calcula o volume',
        '0,5: decompõe em 4 pirâmides e obtém ρ = a√6/12',
      ],
    },
    {
      id: 'ge-vol-q22', tipo: 'aberta', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Uma esfera está inscrita num cone circular reto de raio da base $3$ e altura $4$ (tangente à base e à superfície lateral).`,
      figura: FIG_CONE_ESFERA,
      itens: [
        { enunciado: String.raw`(a) Calcule o raio $\rho$ da esfera.`, valor: 0.75, solucao: String.raw`Seção meridiana: triângulo isósceles de base $6$, altura $4$ e lados iguais $g = \sqrt{9+16} = 5$. A esfera aparece como o círculo inscrito: $\rho = \frac{\text{área}}{\text{semiperímetro}} = \frac{\frac12\cdot 6\cdot 4}{(6+5+5)/2} = \frac{12}{8} = \frac32$.` },
        { enunciado: String.raw`(b) Calcule a razão entre o volume da esfera e o volume do cone.`, valor: 0.5, solucao: String.raw`$V_e = \frac43\pi\left(\frac32\right)^3 = \frac43\pi\cdot\frac{27}{8} = \frac92\pi$. $V_c = \frac13\pi\cdot 9\cdot 4 = 12\pi$. Razão: $\frac{9/2}{12} = \frac38$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Reduzir ao círculo inscrito no triângulo da seção meridiana: $\rho = 3/2$, razão $3/8$.`,
      rubrica: [
        '0,25: usa a seção meridiana e calcula g = 5',
        '0,5: obtém ρ = 3/2 (por área/semiperímetro ou semelhança)',
        '0,25: calcula os dois volumes',
        '0,25: razão 3/8',
      ],
    },
    {
      id: 'ge-vol-q23', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Considere um cubo de aresta $a$, um de seus vértices $A$ e os três vértices $B$, $D$, $E$ adjacentes a $A$ (ligados a $A$ por arestas).`,
      figura: FIG_CUBO,
      itens: [
        { enunciado: String.raw`(a) Mostre que a diagonal do cubo mede $a\sqrt3$.`, valor: 0.25, solucao: String.raw`A diagonal de uma face mede $a\sqrt2$ (Pitágoras). A aresta que parte da extremidade dessa diagonal e é perpendicular à face é perpendicular a ela; no triângulo retângulo formado: $D^2 = 2a^2 + a^2 = 3a^2$, $D = a\sqrt3$.` },
        { enunciado: String.raw`(b) Mostre que o triângulo $BDE$ é equilátero e calcule sua área.`, valor: 0.5, solucao: String.raw`$BD$, $DE$, $EB$ são diagonais de faces (cada par entre $B$, $D$, $E$ está numa face que contém $A$), todas de medida $a\sqrt2$: triângulo equilátero de lado $a\sqrt2$. Área: $\frac{\sqrt3}{4}\cdot 2a^2 = \frac{\sqrt3}{2}a^2$.` },
        { enunciado: String.raw`(c) Calcule o volume do tetraedro $ABDE$ e a distância de $A$ ao plano $BDE$.`, valor: 0.5, solucao: String.raw`Tome a base $ABD$ (triângulo retângulo de catetos $a$, área $\frac{a^2}{2}$) e altura $AE = a$ (perpendicular ao plano $ABD$): $V = \frac13\cdot\frac{a^2}{2}\cdot a = \frac{a^3}{6}$. Tomando agora $BDE$ como base: $\frac{a^3}{6} = \frac13\cdot\frac{\sqrt3}{2}a^2\cdot d$, logo $d = \frac{a}{\sqrt3} = \frac{a\sqrt3}{3}$ (um terço da diagonal).` },
      ],
      valor: 1.25,
      solucao: String.raw`Pitágoras duas vezes para a diagonal; diagonais de face formam o triângulo equilátero; volume calculado de duas maneiras dá a distância.`,
      rubrica: [
        '0,25: diagonal do cubo justificada',
        '0,25: justifica que BDE é equilátero de lado a√2',
        '0,25: área (√3/2)a²',
        '0,25: volume a³/6 do tetraedro',
        '0,25: distância a√3/3 pelo cálculo duplo do volume',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Volume', md: String.raw`Medida do espaço ocupado, comparada ao cubo unitário (volume $1$). Bloco $a\times b\times c$: $V = abc$.` },
      { nome: 'Prisma', md: String.raw`Sólido com duas bases poligonais congruentes em planos paralelos, unidas por paralelogramos. Reto se as arestas laterais são perpendiculares às bases.` },
      { nome: 'Pirâmide regular', md: String.raw`Base polígono regular e pé da altura no centro da base. Apótema da pirâmide $g$ = altura da face lateral.` },
      { nome: 'Cone circular reto', md: String.raw`Raio $r$, altura $h$, geratriz $g$ com $g^2 = h^2 + r^2$. Equilátero se $g = 2r$.` },
      { nome: 'Cilindro equilátero', md: String.raw`Cilindro reto com $h = 2r$ (seção meridiana é um quadrado).` },
      { nome: 'Tronco', md: String.raw`Parte de uma pirâmide (cone) entre a base e um plano secante paralelo a ela.` },
      { nome: 'Anticlepsidra', md: String.raw`Cilindro de raio $R$ e altura $R$ menos o cone de vértice no centro de uma base e base na outra.` },
      { nome: 'Fuso e cunha', md: String.raw`Partes da superfície esférica / da esfera entre dois semiplanos de mesma aresta (um diâmetro), formando ângulo $\alpha$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Princípio de Cavalieri', md: String.raw`Sólidos entre os mesmos planos paralelos com seções de áreas iguais em toda altura têm volumes iguais.` },
      { tipo: 'Fórmula', nome: 'Diagonais', md: String.raw`Bloco: $D = \sqrt{a^2+b^2+c^2}$. Cubo: $D = a\sqrt3$; face: $a\sqrt2$.` },
      { tipo: 'Fórmula', nome: 'Prisma e cilindro', md: String.raw`$V = A_b h$; cilindro $V = \pi r^2h$, $A_\ell = 2\pi rh$, $A_t = 2\pi r(r+h)$.` },
      { tipo: 'Teorema', nome: 'Pirâmide e cone', md: String.raw`$V = \frac13 A_b h$; cone: $V = \frac13\pi r^2h$.` },
      { tipo: 'Fórmula', nome: 'Pirâmide regular', md: String.raw`$g^2 = h^2 + m^2$, $a_\ell^2 = h^2 + R^2$, $A_\ell = \frac{(\text{perímetro da base})\cdot g}{2}$.` },
      { tipo: 'Fórmula', nome: 'Tetraedro regular', md: String.raw`$h = \frac{a\sqrt6}{3}$, $V = \frac{a^3\sqrt2}{12}$, raio inscrito $\frac h4$. Octaedro: $V = \frac{a^3\sqrt2}{3}$.` },
      { tipo: 'Fórmula', nome: 'Cone: área e planificação', md: String.raw`$A_\ell = \pi r g$; setor de raio $g$ e ângulo $\theta = 360^\circ\cdot\frac rg$.` },
      { tipo: 'Teorema', nome: 'Esfera', md: String.raw`$V = \frac43\pi R^3$, $A = 4\pi R^2$. Seção a distância $d$: raio $\sqrt{R^2-d^2}$.` },
      { tipo: 'Proposição', nome: 'Arquimedes', md: String.raw`Esfera / cilindro circunscrito: razão $\frac23$ nos volumes e nas áreas totais.` },
      { tipo: 'Propriedade', nome: 'Semelhança', md: String.raw`Razão $k$: áreas $k^2$, volumes $k^3$. Corte paralelo a fração $k$ da altura (a partir do vértice): tronco $= (1-k^3)V$.` },
      { tipo: 'Fórmula', nome: 'Troncos', md: String.raw`Pirâmide: $V = \frac h3(B+\sqrt{Bb}+b)$. Cone: $V = \frac{\pi h}{3}(R^2+Rr+r^2)$, $A_\ell = \pi(R+r)g$.` },
      { tipo: 'Fórmula', nome: 'Fuso e cunha', md: String.raw`$A_{\text{fuso}} = \frac{\alpha}{360^\circ}4\pi R^2$, $V_{\text{cunha}} = \frac{\alpha}{360^\circ}\cdot\frac43\pi R^3$.` },
      { tipo: 'Propriedade', nome: 'Esferas e cubo', md: String.raw`Inscrita $R = \frac a2$; tangente às arestas $R = \frac{a\sqrt2}2$; circunscrita $R = \frac{a\sqrt3}2$.` },
    ],
    dicas: [
      String.raw`Procure sempre o triângulo retângulo escondido: altura, apótema, raio, geratriz, diagonal.`,
      String.raw`Sólidos de revolução e inscritos: trabalhe na **seção meridiana** (vira geometria plana).`,
      String.raw`Esfera inscrita num poliedro: $V = \frac13\,\rho\,A_{\text{total}}$; no cone, $\rho = \frac{\text{área}}{\text{semiperímetro}}$ do triângulo meridiano.`,
      String.raw`Água deslocada = volume do objeto imerso; subida do nível $= V/A_{\text{base}}$.`,
      String.raw`Para provar fórmulas: escreva explicitamente as áreas das seções e cite o Cavalieri.`,
    ],
    erros: [
      String.raw`Usar a aresta lateral (ou a geratriz) no lugar da altura no volume.`,
      String.raw`Achar que cortar a meia altura dá metade do volume: a parte de cima tem $\frac18$.`,
      String.raw`Confundir apótema da pirâmide com apótema da base ou com a aresta lateral.`,
      String.raw`Esfera circunscrita ao cubo tem diâmetro $a\sqrt3$ (diagonal do cubo), não $a\sqrt2$.`,
    ],
  },
};
