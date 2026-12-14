// Módulo 5 — Relações métricas no triângulo retângulo e Teorema de Pitágoras

const FIG_ALT = `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,200 360,200 136,53.4" fill="color-mix(in srgb, var(--accent) 8%, transparent)" stroke="currentColor" stroke-width="2"/>
  <line x1="136" y1="53.4" x2="136" y2="200" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M136,188 L148,188 L148,200" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M129.4,63.4 L139.4,70 L146,60" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="136" cy="53.4" r="3" fill="currentColor"/><circle cx="136" cy="200" r="3" fill="var(--accent)"/>
  <text x="128" y="44" fill="currentColor" font-size="15">A</text>
  <text x="24" y="212" fill="currentColor" font-size="15">B</text>
  <text x="366" y="212" fill="currentColor" font-size="15">C</text>
  <text x="131" y="220" fill="var(--accent)" font-size="15">H</text>
  <text x="74" y="122" fill="currentColor" font-size="15" font-style="italic">c</text>
  <text x="252" y="118" fill="currentColor" font-size="15" font-style="italic">b</text>
  <text x="142" y="135" fill="var(--accent)" font-size="15" font-style="italic">h</text>
  <text x="84" y="194" fill="var(--ink-2)" font-size="14" font-style="italic">n</text>
  <text x="246" y="194" fill="var(--ink-2)" font-size="14" font-style="italic">m</text>
  <text x="196" y="236" fill="currentColor" font-size="14" font-style="italic">a = m + n</text>
</svg>`;

const FIG_QUAD = `<svg viewBox="50 10 340 350" xmlns="http://www.w3.org/2000/svg">
  <polygon points="160,230 280,230 280,350 160,350" fill="color-mix(in srgb, var(--accent-2) 18%, transparent)" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="160,230 160,140 70,140 70,230" fill="color-mix(in srgb, var(--accent-2) 18%, transparent)" stroke="currentColor" stroke-width="1.5"/>
  <polygon points="160,140 280,230 370,110 250,20" fill="color-mix(in srgb, var(--accent) 18%, transparent)" stroke="var(--accent)" stroke-width="2"/>
  <polygon points="160,230 280,230 160,140" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <path d="M160,218 L172,218 L172,230" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="200" y="295" fill="currentColor" font-size="16">c² = 16</text>
  <text x="84" y="190" fill="currentColor" font-size="16">b² = 9</text>
  <text x="238" y="130" fill="var(--accent)" font-size="16">a² = 25</text>
  <text x="206" y="224" fill="currentColor" font-size="13" font-style="italic">c = 4</text>
  <text x="166" y="196" fill="currentColor" font-size="13" font-style="italic">b = 3</text>
</svg>`;

const FIG_REARR = `<svg viewBox="0 0 420 215" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="160" height="160" fill="none" stroke="currentColor" stroke-width="2"/>
  <polygon points="80,20 180,80 120,180 20,120" fill="color-mix(in srgb, var(--accent) 20%, transparent)" stroke="var(--accent)" stroke-width="2"/>
  <text x="92" y="106" fill="var(--accent)" font-size="18">a²</text>
  <text x="44" y="14" fill="currentColor" font-size="12" font-style="italic">b</text>
  <text x="124" y="14" fill="currentColor" font-size="12" font-style="italic">c</text>
  <rect x="240" y="20" width="160" height="160" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="240" y="20" width="60" height="60" fill="color-mix(in srgb, var(--accent-2) 22%, transparent)" stroke="currentColor" stroke-width="1.5"/>
  <rect x="300" y="80" width="100" height="100" fill="color-mix(in srgb, var(--accent-2) 22%, transparent)" stroke="currentColor" stroke-width="1.5"/>
  <line x1="300" y1="20" x2="400" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <line x1="240" y1="80" x2="300" y2="180" stroke="currentColor" stroke-width="1.5"/>
  <line x1="300" y1="20" x2="300" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <line x1="300" y1="80" x2="400" y2="80" stroke="currentColor" stroke-width="1.5"/>
  <text x="260" y="56" fill="currentColor" font-size="16">b²</text>
  <text x="340" y="136" fill="currentColor" font-size="18">c²</text>
  <text x="62" y="205" fill="currentColor" font-size="13">lado b + c</text>
  <text x="282" y="205" fill="currentColor" font-size="13">lado b + c</text>
</svg>`;

const FIG_GARFIELD = `<svg viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,220 40,140 260,80 260,220" fill="none" stroke="currentColor" stroke-width="2"/>
  <polygon points="40,140 180,220 260,80" fill="color-mix(in srgb, var(--accent) 18%, transparent)" stroke="var(--accent)" stroke-width="2"/>
  <line x1="40" y1="140" x2="180" y2="220" stroke="currentColor" stroke-width="2"/>
  <line x1="180" y1="220" x2="260" y2="80" stroke="currentColor" stroke-width="2"/>
  <path d="M40,208 L52,208 L52,220" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <path d="M260,208 L248,208 L248,220" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="24" y="185" fill="currentColor" font-size="14" font-style="italic">b</text>
  <text x="104" y="238" fill="currentColor" font-size="14" font-style="italic">c</text>
  <text x="214" y="238" fill="currentColor" font-size="14" font-style="italic">b</text>
  <text x="266" y="155" fill="currentColor" font-size="14" font-style="italic">c</text>
  <text x="100" y="170" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="228" y="146" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="166" y="150" fill="var(--accent)" font-size="13">½a²</text>
  <text x="186" y="216" fill="currentColor" font-size="13">M</text>
</svg>`;

const FIG_CUBO = `<svg viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg">
  <line x1="110" y1="160" x2="110" y2="40" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="110" y1="160" x2="230" y2="160" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="110" y1="160" x2="60" y2="200" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
  <polygon points="60,80 180,80 180,200 60,200" fill="none" stroke="currentColor" stroke-width="2"/>
  <polyline points="60,80 110,40 230,40 230,160 180,200" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="180" y1="80" x2="230" y2="40" stroke="currentColor" stroke-width="2"/>
  <line x1="60" y1="200" x2="230" y2="160" stroke="var(--accent-2)" stroke-width="2.5" stroke-dasharray="7 4"/>
  <line x1="60" y1="200" x2="230" y2="40" stroke="var(--accent)" stroke-width="3"/>
  <text x="110" y="222" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="238" y="104" fill="currentColor" font-size="14" font-style="italic">a</text>
  <text x="150" y="196" fill="var(--accent-2)" font-size="14">a√2</text>
  <text x="122" y="126" fill="var(--accent)" font-size="15">a√3</text>
</svg>`;

export default {
  id: 'triangulo-retangulo',
  titulo: 'Relações métricas no triângulo retângulo e Teorema de Pitágoras',
  nivel: 2,
  duracao: 50,
  resumo: 'A altura relativa à hipotenusa divide o triângulo retângulo em dois triângulos semelhantes a ele; daí saem as relações métricas, o Teorema de Pitágoras, sua recíproca e a classificação de triângulos pelos lados.',
  objetivos: [
    'Reconhecer catetos, hipotenusa, altura relativa à hipotenusa e projeções.',
    'Deduzir por semelhança as relações $h^2 = mn$, $b^2 = am$, $c^2 = an$ e $ah = bc$.',
    'Demonstrar o Teorema de Pitágoras de várias maneiras e sua recíproca.',
    'Classificar um triângulo em acutângulo, retângulo ou obtusângulo a partir dos lados.',
    'Gerar ternas pitagóricas pela fórmula de Euclides e calcular diagonais e alturas notáveis.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Por que o triângulo retângulo é tão importante?',
      md: String.raw`Pense numa escada encostada na parede, na diagonal da tela do seu celular ou na distância entre duas cidades num mapa quadriculado. Em todos esses casos aparece um **ângulo reto** — e, com ele, um triângulo retângulo.

O triângulo retângulo é uma espécie de "átomo" da geometria: qualquer triângulo pode ser cortado em dois triângulos retângulos traçando uma altura, e qualquer polígono pode ser cortado em triângulos. Por isso, entender bem o triângulo retângulo é entender metade da geometria plana.

Neste módulo vamos partir de uma única ideia — **semelhança de triângulos** (módulo anterior) — e dela tirar, quase de graça, um monte de fórmulas: as relações métricas e o famoso Teorema de Pitágoras.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Os elementos do triângulo retângulo',
      md: String.raw`Seja $ABC$ um triângulo **retângulo em $A$** (ou seja, $\angle A = 90^\circ$). Vamos usar sempre a mesma notação:

- **Hipotenusa**: o lado oposto ao ângulo reto, $a = BC$. É sempre o **maior** lado.
- **Catetos**: os lados que formam o ângulo reto, $b = AC$ e $c = AB$.
- **Altura relativa à hipotenusa**: $h = AH$, onde $H$ é o pé da perpendicular baixada de $A$ sobre $BC$.
- **Projeções dos catetos sobre a hipotenusa**: $m = HC$ (projeção de $b$) e $n = BH$ (projeção de $c$). Repare que $a = m + n$.

Dica de memória: a projeção de um cateto é o pedaço da hipotenusa **colado** nele.`,
    },
    { tipo: 'figura', svg: FIG_ALT, legenda: 'Triângulo retângulo em $A$: catetos $b$ e $c$, hipotenusa $a$, altura $h$ e projeções $m$ (de $b$) e $n$ (de $c$).' },
    {
      tipo: 'texto',
      titulo: 'A ideia-chave: três triângulos semelhantes',
      md: String.raw`Ao traçar a altura $AH$, o triângulo grande $ABC$ fica dividido em dois menores: $HBA$ e $HAC$. A mágica é que **os três são semelhantes entre si**. Vamos ver por quê, olhando só para ângulos.

Chame $\angle B = \beta$ e $\angle C = \gamma$. Como $\angle A = 90^\circ$, temos $\beta + \gamma = 90^\circ$.

- No triângulo $HBA$: tem ângulo reto em $H$ e ângulo $\beta$ em $B$. Então o ângulo em $A$ (isto é, $\angle BAH$) vale $90^\circ - \beta = \gamma$.
- No triângulo $HAC$: tem ângulo reto em $H$ e ângulo $\gamma$ em $C$. Então $\angle HAC = 90^\circ - \gamma = \beta$.

Resultado: os três triângulos têm ângulos $90^\circ$, $\beta$, $\gamma$. Pelo caso **AA** de semelhança,
$$\triangle ABC \sim \triangle HBA \sim \triangle HAC.$$

O cuidado está em **casar os vértices certos**: o ângulo reto com o ângulo reto, $\beta$ com $\beta$, $\gamma$ com $\gamma$. Na correspondência $A \leftrightarrow H$, $B \leftrightarrow B$, $C \leftrightarrow A$ temos $ABC \sim HBA$; e com $A \leftrightarrow H$, $B \leftrightarrow A$, $C \leftrightarrow C$ temos $ABC \sim HAC$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Relações métricas no triângulo retângulo',
      md: String.raw`Num triângulo retângulo em $A$, com a notação acima, valem:
$$b^2 = a\,m, \qquad c^2 = a\,n, \qquad h^2 = m\,n, \qquad a\,h = b\,c.$$
Em palavras: *cada cateto ao quadrado é a hipotenusa vezes sua projeção*; *a altura ao quadrado é o produto das projeções*; *hipotenusa vezes altura é o produto dos catetos*.`,
      prova: String.raw`Tudo sai das proporções entre lados correspondentes.

**1) $b^2 = am$.** De $\triangle ABC \sim \triangle HAC$ (correspondência $A\to H$, $B\to A$, $C\to C$), os lados correspondentes são $BC \leftrightarrow AC$ e $AC \leftrightarrow HC$. Logo
$$\frac{BC}{AC} = \frac{AC}{HC} \;\Longrightarrow\; \frac{a}{b} = \frac{b}{m} \;\Longrightarrow\; b^2 = am.$$

**2) $c^2 = an$.** De $\triangle ABC \sim \triangle HBA$ ($A\to H$, $B\to B$, $C\to A$): $BC \leftrightarrow BA$ e $AB \leftrightarrow HB$. Logo $\dfrac{a}{c} = \dfrac{c}{n}$, isto é, $c^2 = an$.

**3) $h^2 = mn$.** Compare os dois triângulos pequenos. Em $HBA$, o ângulo $\gamma$ está em $A$; o lado oposto a ele é $BH = n$ e o lado oposto a $\beta$ é $AH = h$. Em $HAC$, o ângulo $\gamma$ está em $C$; o lado oposto é $AH = h$ e o oposto a $\beta$ é $HC = m$. Como os triângulos são semelhantes, a razão "oposto a $\gamma$ sobre oposto a $\beta$" é a mesma nos dois:
$$\frac{n}{h} = \frac{h}{m} \;\Longrightarrow\; h^2 = mn.$$

**4) $ah = bc$.** De $\triangle ABC \sim \triangle HBA$: $\dfrac{BC}{BA} = \dfrac{AC}{HA}$, ou seja, $\dfrac{a}{c} = \dfrac{b}{h}$, donde $ah = bc$. (Outra forma: a área de $ABC$ é $\frac{bc}{2}$ usando os catetos como base e altura, e também $\frac{ah}{2}$ usando a hipotenusa como base. Igualando, $ah = bc$.) $\blacksquare$`,
    },
    { tipo: 'widget', widget: 'RelacoesMetricas' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — conhecendo as projeções',
      md: String.raw`A altura relativa à hipotenusa de um triângulo retângulo divide a hipotenusa em segmentos de medidas $m = 4$ e $n = 9$. Calcule $h$, $a$, $b$ e $c$.`,
      solucao: String.raw`**Passo 1 (altura):** $h^2 = mn = 4 \cdot 9 = 36$, logo $h = 6$.

**Passo 2 (hipotenusa):** $a = m + n = 13$.

**Passo 3 (catetos):** $b^2 = am = 13 \cdot 4 = 52$, logo $b = 2\sqrt{13}$. E $c^2 = an = 13 \cdot 9 = 117$, logo $c = 3\sqrt{13}$.

**Conferência:** $bc = 2\sqrt{13}\cdot 3\sqrt{13} = 6 \cdot 13 = 78$ e $ah = 13 \cdot 6 = 78$. ✔ E ainda $b^2 + c^2 = 52 + 117 = 169 = a^2$. ✔`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Num triângulo retângulo de catetos $6$ e $8$, quanto mede a altura relativa à hipotenusa?`,
      opcoes: [String.raw`$4$`, String.raw`$4{,}8$`, String.raw`$5$`, String.raw`$7$`],
      correta: 1,
      explicacao: String.raw`A hipotenusa é $a = 10$ e $ah = bc$ dá $10h = 48$, logo $h = 4{,}8$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema de Pitágoras',
      md: String.raw`Em todo triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos:
$$a^2 = b^2 + c^2.$$`,
      prova: String.raw`**Prova por semelhança** (a que acabamos de preparar). Some as duas primeiras relações métricas:
$$b^2 + c^2 = am + an = a(m + n).$$
Mas $m + n = a$, pois $H$ está entre $B$ e $C$ (os ângulos $B$ e $C$ são agudos, então o pé da altura cai dentro da hipotenusa). Logo
$$b^2 + c^2 = a \cdot a = a^2. \qquad \blacksquare$$

*Comentário:* repare que a prova inteira se apoia no caso AA de semelhança. Por isso Pitágoras vem **depois** de semelhança no curso.`,
    },
    { tipo: 'figura', svg: FIG_QUAD, legenda: 'A versão "das áreas": o quadrado construído sobre a hipotenusa tem área igual à soma das áreas dos quadrados sobre os catetos ($9 + 16 = 25$ no triângulo $3$-$4$-$5$).' },
    { tipo: 'widget', widget: 'PitagorasProva' },
    {
      tipo: 'texto',
      titulo: 'Outras provas: recortar e rearrumar',
      md: String.raw`Existem centenas de demonstrações de Pitágoras. Uma das mais bonitas não usa semelhança, só áreas.

Pegue um quadrado de lado $b + c$. Dá para preenchê-lo de **duas maneiras** com quatro cópias do triângulo retângulo de catetos $b$, $c$:

- **Maneira 1 (figura à esquerda):** os quatro triângulos nos cantos; sobra no meio um quadrilátero inclinado de lado $a$. (Ele é mesmo um quadrado: os quatro lados medem $a$, e cada ângulo vale $180^\circ - (\beta + \gamma) = 180^\circ - 90^\circ = 90^\circ$.)
- **Maneira 2 (figura à direita):** os quatro triângulos juntados dois a dois formando dois retângulos $b \times c$; sobram dois quadrados, de áreas $b^2$ e $c^2$.

O quadrado grande é o mesmo e os quatro triângulos também. Tirando-os das duas montagens, **o que sobra tem a mesma área**:
$$a^2 = b^2 + c^2.$$`,
    },
    { tipo: 'figura', svg: FIG_REARR, legenda: 'Mesmo quadrado de lado $b+c$, mesmos quatro triângulos: o que sobra à esquerda ($a^2$) tem a mesma área do que sobra à direita ($b^2 + c^2$).' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — a prova do presidente Garfield',
      md: String.raw`Em 1876, James Garfield (que depois seria presidente dos EUA) publicou uma prova usando um **trapézio**. Coloque dois triângulos retângulos congruentes de catetos $b$, $c$ e hipotenusa $a$ como na figura abaixo, formando com o triângulo do meio um trapézio retângulo de bases $b$ e $c$ e altura $b + c$. Mostre que $a^2 = b^2 + c^2$.`,
      solucao: String.raw`**Passo 1 — o triângulo do meio é retângulo.** No ponto $M$ chegam três ângulos que somam $180^\circ$: um ângulo agudo do triângulo da esquerda, o ângulo do meio e um ângulo agudo do triângulo da direita. Pela posição dos triângulos, esses dois ângulos agudos são $\gamma$ e $\beta$, que somam $90^\circ$. Logo o ângulo do meio é $90^\circ$. Ele tem dois lados iguais a $a$, então sua área é $\frac{a^2}{2}$.

**Passo 2 — área do trapézio de dois jeitos.** Pela fórmula: $\dfrac{(b + c)}{2}\cdot(b + c) = \dfrac{(b+c)^2}{2}$. Somando as três peças: $\dfrac{bc}{2} + \dfrac{bc}{2} + \dfrac{a^2}{2}$.

**Passo 3 — igualar.** $\dfrac{b^2 + 2bc + c^2}{2} = bc + \dfrac{a^2}{2}$. Multiplicando por $2$: $b^2 + 2bc + c^2 = 2bc + a^2$, isto é, $a^2 = b^2 + c^2$. $\blacksquare$

(É exatamente metade da figura do quadrado de lado $b+c$!)`,
    },
    { tipo: 'figura', svg: FIG_GARFIELD, legenda: 'Trapézio de Garfield: duas cópias do triângulo $(b, c, a)$ e um triângulo retângulo isósceles de catetos $a$ no meio.' },
    {
      tipo: 'teorema',
      titulo: 'Recíproca do Teorema de Pitágoras e classificação pelos lados',
      md: String.raw`Seja $ABC$ um triângulo de lados $a = BC$, $b = CA$, $c = AB$. Então:
- $a^2 = b^2 + c^2 \iff \angle A = 90^\circ$;
- $a^2 < b^2 + c^2 \iff \angle A$ é agudo;
- $a^2 > b^2 + c^2 \iff \angle A$ é obtuso.

Em particular, comparando o **maior lado** $a$: se $a^2 < b^2 + c^2$ o triângulo é **acutângulo**, se $a^2 = b^2 + c^2$ é **retângulo**, se $a^2 > b^2 + c^2$ é **obtusângulo**.`,
      prova: String.raw`Vamos provar primeiro as implicações "ângulo $\Rightarrow$ relação"; as recíprocas saem de graça no final.

Seja $H$ o pé da perpendicular baixada de $C$ sobre a reta $AB$, e seja $x = AH \ge 0$. No triângulo retângulo $AHC$: $CH^2 = b^2 - x^2$.

- **$\angle A$ reto:** é o próprio Pitágoras: $a^2 = b^2 + c^2$.
- **$\angle A$ agudo:** $H$ cai na semirreta $AB$, com $x > 0$, e $BH = |c - x|$. No triângulo retângulo $BHC$:
$$a^2 = CH^2 + BH^2 = (b^2 - x^2) + (c - x)^2 = b^2 + c^2 - 2cx < b^2 + c^2.$$
- **$\angle A$ obtuso:** $H$ cai no prolongamento de $BA$ além de $A$, e $BH = c + x$. Então
$$a^2 = (b^2 - x^2) + (c + x)^2 = b^2 + c^2 + 2cx > b^2 + c^2.$$

**Recíprocas.** O ângulo $A$ é exatamente uma de três coisas (agudo, reto, obtuso), e cada caso produz uma relação diferente ($<$, $=$, $>$). Então, por exemplo, se $a^2 = b^2 + c^2$, o ângulo não pode ser agudo (daria $<$) nem obtuso (daria $>$): é reto. Mesmo raciocínio para os outros dois. Isso prova a **recíproca de Pitágoras**. $\blacksquare$

*Comentário:* a fórmula $a^2 = b^2 + c^2 - 2cx$ é uma prévia da **lei dos cossenos** (próximo módulo), em que $x = b\cos A$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Um triângulo tem lados $6$, $7$ e $10$. Ele é:`,
      opcoes: ['acutângulo', 'retângulo', 'obtusângulo', 'impossível de existir'],
      correta: 2,
      explicacao: String.raw`O maior lado é $10$: $10^2 = 100 > 6^2 + 7^2 = 85$, logo o ângulo oposto a ele é obtuso. (O triângulo existe, pois $10 < 6 + 7$.)`,
    },
    {
      tipo: 'texto',
      titulo: 'Ternas pitagóricas e a fórmula de Euclides',
      md: String.raw`Uma **terna pitagórica** é um trio de inteiros positivos $(x, y, z)$ com $x^2 + y^2 = z^2$. A mais famosa é $(3, 4, 5)$; multiplicando por qualquer $k$ obtemos outras: $(6, 8, 10)$, $(9, 12, 15)$...

**Fórmula de Euclides.** Para inteiros $m > n \ge 1$,
$$x = m^2 - n^2, \qquad y = 2mn, \qquad z = m^2 + n^2$$
formam uma terna pitagórica. Verificação direta:
$$(m^2 - n^2)^2 + (2mn)^2 = m^4 - 2m^2n^2 + n^4 + 4m^2n^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2.$$

| $(m, n)$ | $(2,1)$ | $(3,2)$ | $(4,1)$ | $(4,3)$ | $(5,2)$ |
|---|---|---|---|---|---|
| terna | $(3,4,5)$ | $(5,12,13)$ | $(15,8,17)$ | $(7,24,25)$ | $(21,20,29)$ |

Fato (de Aritmética): toda terna **primitiva** (sem fator comum) aparece assim, com $m, n$ primos entre si e de paridades diferentes. Para provas é útil lembrar também: *numa terna pitagórica, pelo menos um cateto é par* — se ambos fossem ímpares, $x^2 + y^2$ deixaria resto $2$ na divisão por $4$, e nenhum quadrado deixa resto $2$ por $4$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — diagonais e alturas que caem sempre na prova',
      md: String.raw`Calcule: (a) a diagonal de um quadrado de lado $\ell$; (b) a altura de um triângulo equilátero de lado $\ell$; (c) a diagonal de um cubo de aresta $a$; (d) a diagonal de um paralelepípedo de dimensões $2$, $3$ e $6$.`,
      solucao: String.raw`**(a)** A diagonal divide o quadrado em dois triângulos retângulos isósceles de catetos $\ell$: $d^2 = \ell^2 + \ell^2 = 2\ell^2$, logo $d = \ell\sqrt{2}$.

**(b)** A altura cai no ponto médio da base (o triângulo é isósceles). Triângulo retângulo com hipotenusa $\ell$ e cateto $\frac{\ell}{2}$: $h^2 = \ell^2 - \frac{\ell^2}{4} = \frac{3\ell^2}{4}$, logo $h = \dfrac{\ell\sqrt{3}}{2}$.

**(c)** Primeiro a diagonal da base: $a\sqrt{2}$. Ela é perpendicular à aresta vertical que sai de sua extremidade, formando um triângulo retângulo de catetos $a\sqrt{2}$ e $a$: $D^2 = 2a^2 + a^2 = 3a^2$, logo $D = a\sqrt{3}$.

**(d)** Mesmo raciocínio, aplicando Pitágoras duas vezes: $D^2 = 2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49$, logo $D = 7$.`,
    },
    { tipo: 'figura', svg: FIG_CUBO, legenda: 'Diagonal do cubo: Pitágoras duas vezes — primeiro na face ($a\sqrt{2}$), depois no triângulo formado com a aresta vertical ($a\sqrt{3}$).' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — a escada que escorrega',
      md: String.raw`Uma escada de $5\,\text{m}$ está apoiada numa parede vertical, com o pé a $3\,\text{m}$ da parede. Se o topo escorregar $1\,\text{m}$ para baixo, quanto o pé da escada se afasta da parede?`,
      solucao: String.raw`**Antes:** a escada é a hipotenusa. Altura do topo: $\sqrt{5^2 - 3^2} = \sqrt{16} = 4\,\text{m}$.

**Depois:** o topo fica a $4 - 1 = 3\,\text{m}$ do chão. Distância do pé à parede: $\sqrt{5^2 - 3^2} = 4\,\text{m}$.

**Resposta:** o pé passa de $3\,\text{m}$ para $4\,\text{m}$, afastando-se $1\,\text{m}$. (Coincidência do triângulo $3$-$4$-$5$; em geral os deslocamentos são diferentes!)`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas clássicas.**
- Pitágoras só vale em triângulo **retângulo**, e $a$ tem de ser a **hipotenusa** (o lado oposto ao ângulo reto). Em $5$, $12$, $13$ a hipotenusa é $13$, não "o último número escrito".
- Não confunda: $h^2 = m\,n$ (produto das **projeções**), não $h^2 = bc$. O que vale com os catetos é $ah = bc$.
- Para classificar um triângulo pelos lados, compare o quadrado do **maior** lado com a soma dos quadrados dos outros dois. E confira antes se o triângulo existe (desigualdade triangular)!`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual é a diagonal de um paralelepípedo retângulo de dimensões $1$, $2$ e $2$?`,
      opcoes: [String.raw`$\sqrt{5}$`, String.raw`$3$`, String.raw`$5$`, String.raw`$2\sqrt{2}$`],
      correta: 1,
      explicacao: String.raw`$D = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{9} = 3$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Estratégia para problemas do ENQ.** Quando aparece um ângulo reto, procure logo: (1) qual é a hipotenusa; (2) se há uma altura relativa à hipotenusa (então use as quatro relações métricas); (3) se há distâncias "escondidas" — distância de ponto a reta, raio perpendicular à tangente, altura de triângulo isósceles — que formam triângulos retângulos. Em problemas espaciais, aplique Pitágoras "em camadas", um plano de cada vez.`,
    },
  ],
  pontosChave: [
    { ideia: 'A altura relativa à hipotenusa divide o triângulo retângulo em dois triângulos semelhantes a ele (caso AA)', termos: ['semelhantes', 'semelhanca', 'altura', 'aa', 'tres triangulos'] },
    { ideia: 'Cada cateto ao quadrado é a hipotenusa vezes sua projeção: b² = am, c² = an', termos: ['b^2 = am', 'b² = am', 'projecao', 'c^2 = an', 'c² = an'] },
    { ideia: 'A altura ao quadrado é o produto das projeções: h² = mn, e ah = bc', termos: ['h^2 = mn', 'h² = mn', 'ah = bc', 'produto das projecoes'] },
    { ideia: 'Teorema de Pitágoras: a² = b² + c², com várias provas (semelhança, rearranjo de áreas, trapézio)', termos: ['pitagoras', 'a^2 = b^2 + c^2', 'a² = b² + c²', 'hipotenusa', 'catetos'] },
    { ideia: 'Recíproca e classificação: comparar o quadrado do maior lado com a soma dos quadrados dos outros', termos: ['reciproca', 'acutangulo', 'obtusangulo', 'maior lado', 'classificacao'] },
    { ideia: 'Fórmula de Euclides para ternas pitagóricas: (m² − n², 2mn, m² + n²)', termos: ['terna', 'euclides', 'm^2 - n^2', '2mn', 'pitagorica'] },
    { ideia: 'Diagonal do quadrado ℓ√2, altura do equilátero ℓ√3/2, diagonal do cubo a√3', termos: ['diagonal', 'raiz de 2', 'raiz de 3', 'equilatero', 'cubo'] },
  ],
  questoes: [
    {
      id: 'ge-ret-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Os catetos de um triângulo retângulo medem $6$ e $8$. A hipotenusa mede:`,
      opcoes: ['$10$', '$14$', '$12$', String.raw`$2\sqrt{7}$`, '$9$'], correta: 0,
      solucao: String.raw`$a^2 = 6^2 + 8^2 = 36 + 64 = 100$, logo $a = 10$.`,
    },
    {
      id: 'ge-ret-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Na figura, $ABC$ é retângulo em $A$ e $AH$ é a altura relativa à hipotenusa. Se $BH = 3$ e $HC = 12$, quanto mede $AH$?`,
      figura: FIG_ALT, resposta: 6,
      solucao: String.raw`$h^2 = mn = 3 \cdot 12 = 36$, logo $h = 6$.`,
    },
    {
      id: 'ge-ret-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A hipotenusa de um triângulo retângulo mede $25$ e um cateto mede $7$. Quanto mede o outro cateto?`,
      resposta: 24,
      solucao: String.raw`$c^2 = 25^2 - 7^2 = 625 - 49 = 576$, logo $c = 24$.`,
    },
    {
      id: 'ge-ret-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Um triângulo tem lados de medidas $7$, $8$ e $11$. Esse triângulo é:`,
      opcoes: ['acutângulo', 'retângulo', 'obtusângulo', 'equilátero', 'inexistente'], correta: 2,
      solucao: String.raw`Existe, pois $11 < 7 + 8$. O maior lado é $11$: $11^2 = 121 > 7^2 + 8^2 = 113$. Logo o ângulo oposto ao lado $11$ é obtuso: o triângulo é obtusângulo.`,
    },
    {
      id: 'ge-ret-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Os catetos de um triângulo retângulo medem $15$ e $20$. Quanto mede a altura relativa à hipotenusa?`,
      resposta: 12,
      solucao: String.raw`$a = \sqrt{225 + 400} = 25$. De $ah = bc$: $25h = 300$, logo $h = 12$.`,
    },
    {
      id: 'ge-ret-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A diagonal de um cubo de aresta $4$ mede:`,
      opcoes: [String.raw`$4\sqrt{2}$`, String.raw`$4\sqrt{3}$`, '$12$', String.raw`$8\sqrt{3}$`, '$8$'], correta: 1,
      solucao: String.raw`$D = a\sqrt{3} = 4\sqrt{3}$ (Pitágoras: $D^2 = 4^2 + 4^2 + 4^2 = 48$).`,
    },
    {
      id: 'ge-ret-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma escada de $13\,\text{m}$ está apoiada numa parede vertical, com o pé a $5\,\text{m}$ da parede. O topo escorrega $7\,\text{m}$ para baixo. Quantos metros o pé da escada se afasta da parede?`,
      resposta: 7,
      solucao: String.raw`Antes: topo a $\sqrt{169 - 25} = 12\,\text{m}$. Depois: topo a $12 - 7 = 5\,\text{m}$, pé a $\sqrt{169 - 25} = 12\,\text{m}$. O pé se afasta $12 - 5 = 7\,\text{m}$.`,
    },
    {
      id: 'ge-ret-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual dos trios abaixo é uma terna pitagórica?`,
      opcoes: ['$(12, 16, 21)$', '$(10, 24, 27)$', '$(20, 21, 29)$', '$(9, 40, 42)$', '$(15, 36, 40)$'], correta: 2,
      solucao: String.raw`$20^2 + 21^2 = 400 + 441 = 841 = 29^2$. (É a terna de Euclides com $m = 5$, $n = 2$.) Nas outras: $400 \ne 441$, $676 \ne 729$, $1681 \ne 1764$, $1521 \ne 1600$.`,
    },
    {
      id: 'ge-ret-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Num triângulo retângulo de hipotenusa $10$, a projeção de um dos catetos sobre a hipotenusa mede $3{,}6$. Quanto mede esse cateto?`,
      resposta: 6,
      solucao: String.raw`Cateto ao quadrado = hipotenusa × projeção: $c^2 = 10 \cdot 3{,}6 = 36$, logo $c = 6$.`,
    },
    {
      id: 'ge-ret-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Num triângulo retângulo, a hipotenusa mede $25$ e a altura relativa a ela mede $12$. As projeções dos catetos sobre a hipotenusa medem:`,
      opcoes: ['$9$ e $16$', '$5$ e $20$', '$10$ e $15$', '$12$ e $13$', '$8$ e $17$'], correta: 0,
      solucao: String.raw`$m + n = 25$ e $mn = h^2 = 144$. Logo $m, n$ são raízes de $t^2 - 25t + 144 = 0$: $t = \frac{25 \pm \sqrt{625 - 576}}{2} = \frac{25 \pm 7}{2}$, isto é, $16$ e $9$.`,
    },
    {
      id: 'ge-ret-q11', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quanto mede a altura de um triângulo equilátero de lado $6\sqrt{3}$?`,
      resposta: 9,
      solucao: String.raw`$h = \frac{\ell\sqrt{3}}{2} = \frac{6\sqrt{3}\cdot\sqrt{3}}{2} = \frac{18}{2} = 9$.`,
    },
    {
      id: 'ge-ret-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um retângulo tem diagonal $13$ e perímetro $34$. Qual é a sua área?`,
      resposta: 60,
      solucao: String.raw`Lados $x, y$: $x + y = 17$ e $x^2 + y^2 = 169$. Como $(x+y)^2 = x^2 + y^2 + 2xy$: $289 = 169 + 2xy$, logo $xy = 60$. (Os lados são $5$ e $12$.)`,
    },
    {
      id: 'ge-ret-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Uma formiga está num vértice de um cubo de aresta $1$ e quer chegar ao vértice oposto (extremidade da diagonal do cubo) andando **apenas pela superfície**. O menor caminho possível mede:`,
      opcoes: [String.raw`$\sqrt{3}$`, String.raw`$1 + \sqrt{2}$`, String.raw`$\sqrt{5}$`, '$3$', String.raw`$2\sqrt{2}$`], correta: 2,
      solucao: String.raw`Planifique duas faces adjacentes: elas formam um retângulo $1 \times 2$, e os dois vértices ficam em cantos opostos desse retângulo. O caminho reto na planificação mede $\sqrt{1^2 + 2^2} = \sqrt{5} \approx 2{,}24$, menor que $1 + \sqrt{2} \approx 2{,}41$ (diagonal de uma face mais uma aresta). Note que $\sqrt{3}$ é a diagonal **interna**, que atravessa o cubo e não é permitida.`,
    },
    {
      id: 'ge-ret-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $ABC$ um triângulo retângulo em $A$, $H$ o pé da altura relativa à hipotenusa, $a = BC$, $b = AC$, $c = AB$, $h = AH$, $m = HC$ e $n = BH$ (veja a figura).`,
      figura: FIG_ALT,
      itens: [
        { enunciado: String.raw`(a) Prove que os triângulos $HBA$ e $HAC$ são semelhantes.`, valor: 0.5,
          solucao: String.raw`Seja $\beta = \angle B$. Como $\angle A = 90^\circ$, $\angle C = 90^\circ - \beta$. Em $HBA$ (reto em $H$): $\angle BAH = 90^\circ - \beta$. Em $HAC$ (reto em $H$): $\angle HAC = 90^\circ - \angle C = \beta$. Assim $HBA$ tem ângulos $90^\circ, \beta, 90^\circ - \beta$ (em $H, B, A$) e $HAC$ tem $90^\circ, \beta, 90^\circ - \beta$ (em $H, A, C$). Pelo caso AA, $\triangle HBA \sim \triangle HAC$ com $H \to H$, $B \to A$, $A \to C$.` },
        { enunciado: String.raw`(b) Conclua que $h^2 = mn$.`, valor: 0.375,
          solucao: String.raw`Da correspondência $H\to H$, $B \to A$, $A \to C$: $\frac{HB}{HA} = \frac{HA}{HC}$, isto é, $\frac{n}{h} = \frac{h}{m}$, donde $h^2 = mn$.` },
        { enunciado: String.raw`(c) Prove que $ah = bc$.`, valor: 0.375,
          solucao: String.raw`A área de $ABC$ calculada com base $AB$ e altura $AC$ é $\frac{bc}{2}$; com base $BC$ e altura $AH$ é $\frac{ah}{2}$. Igualando, $ah = bc$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. Ideia central: a altura relativa à hipotenusa gera triângulos semelhantes ao original (caso AA), e as proporções entre lados correspondentes dão as relações métricas.`,
      rubrica: [
        '0,25: identifica corretamente os ângulos agudos de cada triângulo menor',
        '0,25: conclui a semelhança pelo caso AA com correspondência correta dos vértices',
        '0,375: escreve a proporção correta e obtém h² = mn',
        '0,375: prova ah = bc (por áreas ou por semelhança)',
      ],
    },
    {
      id: 'ge-ret-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Considere um quadrado de lado $b + c$ dividido como na figura (à esquerda): quatro triângulos retângulos congruentes de catetos $b$ e $c$ e hipotenusa $a$ nos cantos, e um quadrilátero central. Prove que o quadrilátero central é um quadrado e use a figura para demonstrar o Teorema de Pitágoras.`,
      figura: FIG_REARR,
      valor: 1.25,
      solucao: String.raw`**O quadrilátero central é um quadrado.** Seus quatro lados são hipotenusas de triângulos congruentes, logo medem $a$. Em cada vértice dele, sobre um lado do quadrado grande, os ângulos somam $180^\circ$: o ângulo agudo $\beta$ de um triângulo, o ângulo $\theta$ do quadrilátero e o ângulo agudo $\gamma$ do triângulo vizinho. Como $\beta + \gamma = 90^\circ$ (ângulos agudos de um triângulo retângulo), $\theta = 90^\circ$. Um losango com ângulo reto é quadrado.

**Áreas.** A área do quadrado grande é $(b + c)^2$. Também é a soma das peças: $4 \cdot \frac{bc}{2} + a^2 = 2bc + a^2$. Igualando: $b^2 + 2bc + c^2 = 2bc + a^2$, logo $a^2 = b^2 + c^2$. $\blacksquare$`,
      rubrica: [
        '0,25: justifica que os quatro lados do quadrilátero central medem a',
        '0,5: prova que cada ângulo do quadrilátero central é reto (usando β + γ = 90°)',
        '0,25: escreve a área do quadrado grande de duas formas',
        '0,25: conclui a² = b² + c² algebricamente',
      ],
    },
    {
      id: 'ge-ret-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $ABC$ um triângulo com $a = BC$, $b = CA$, $c = AB$, e seja $H$ o pé da perpendicular baixada de $C$ sobre a reta $AB$.`,
      itens: [
        { enunciado: String.raw`(a) Supondo $\angle A$ agudo e $x = AH$, prove que $a^2 = b^2 + c^2 - 2cx$.`, valor: 0.5,
          solucao: String.raw`Como $\angle A$ é agudo, $H$ está na semirreta $AB$ e $BH = |c - x|$. Pitágoras em $AHC$: $CH^2 = b^2 - x^2$. Pitágoras em $BHC$: $a^2 = CH^2 + BH^2 = b^2 - x^2 + c^2 - 2cx + x^2 = b^2 + c^2 - 2cx$.` },
        { enunciado: String.raw`(b) Supondo $\angle A$ obtuso e $x = AH$, prove que $a^2 = b^2 + c^2 + 2cx$.`, valor: 0.25,
          solucao: String.raw`Agora $H$ está no prolongamento de $BA$ além de $A$, logo $BH = c + x$. Então $a^2 = b^2 - x^2 + (c + x)^2 = b^2 + c^2 + 2cx$.` },
        { enunciado: String.raw`(c) Conclua a recíproca do Teorema de Pitágoras: se $a^2 = b^2 + c^2$, então $\angle A = 90^\circ$.`, valor: 0.5,
          solucao: String.raw`Se $\angle A$ fosse agudo, por (a) teríamos $a^2 = b^2 + c^2 - 2cx < b^2 + c^2$ (pois $x > 0$); se fosse obtuso, por (b) $a^2 > b^2 + c^2$. Ambos contradizem $a^2 = b^2 + c^2$. Logo $\angle A = 90^\circ$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. A posição do pé da altura (dentro ou fora da semirreta $AB$) depende do ângulo ser agudo ou obtuso, e isso decide o sinal do termo $2cx$.`,
      rubrica: [
        '0,25: localiza corretamente H em cada caso (semirreta AB ou prolongamento)',
        '0,25: aplica Pitágoras em AHC e BHC no caso agudo',
        '0,25: conclui a fórmula do caso obtuso',
        '0,5: argumenta por exclusão (tricotomia) para obter a recíproca',
      ],
    },
    {
      id: 'ge-ret-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Sejam $m > n \ge 1$ inteiros.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $(m^2 - n^2,\; 2mn,\; m^2 + n^2)$ é uma terna pitagórica.`, valor: 0.375,
          solucao: String.raw`$(m^2 - n^2)^2 + (2mn)^2 = m^4 - 2m^2n^2 + n^4 + 4m^2n^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2$, e os três números são inteiros positivos (pois $m > n \ge 1$).` },
        { enunciado: String.raw`(b) Mostre que, se $m = n + 1$, a hipotenusa excede o maior cateto em exatamente $1$.`, valor: 0.375,
          solucao: String.raw`Com $m = n + 1$: $m^2 - n^2 = 2n + 1$ e $2mn = 2n^2 + 2n$. Como $2n^2 + 2n - (2n + 1) = 2n^2 - 1 > 0$ para $n \ge 1$, o maior cateto é $2mn$. E $(m^2 + n^2) - 2mn = (m - n)^2 = 1$.` },
        { enunciado: String.raw`(c) Prove que em qualquer terna pitagórica $(x, y, z)$ pelo menos um dos catetos $x, y$ é par.`, valor: 0.5,
          solucao: String.raw`Todo quadrado é $\equiv 0$ ou $1 \pmod 4$: $(2k)^2 = 4k^2$ e $(2k+1)^2 = 4(k^2 + k) + 1$. Se $x, y$ fossem ambos ímpares, $z^2 = x^2 + y^2 \equiv 1 + 1 = 2 \pmod 4$, impossível. Logo um deles é par.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. Ferramentas: identidade algébrica, comparação de expressões e análise de restos módulo $4$.`,
      rubrica: [
        '0,375: desenvolve corretamente a identidade de Euclides',
        '0,375: identifica o maior cateto e calcula a diferença (m − n)² = 1',
        '0,25: mostra que quadrados deixam resto 0 ou 1 por 4',
        '0,25: conclui por contradição que um cateto é par',
      ],
    },
    {
      id: 'ge-ret-q18', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um triângulo isósceles tem base $10$ e lados congruentes de medida $13$. Sua área é:`,
      opcoes: ['$60$', '$65$', '$120$', '$130$', '$30$'], correta: 0,
      solucao: String.raw`A altura relativa à base cai no ponto médio: $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$. Área $= \frac{10 \cdot 12}{2} = 60$.`,
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Triângulo retângulo', md: String.raw`Triângulo com um ângulo reto. Lado oposto ao ângulo reto: **hipotenusa** $a$ (o maior lado); os outros: **catetos** $b$, $c$.` },
      { nome: 'Altura relativa à hipotenusa', md: String.raw`$h = AH$, com $H$ o pé da perpendicular de $A$ (vértice do ângulo reto) sobre $BC$.` },
      { nome: 'Projeções', md: String.raw`$m = HC$ (projeção de $b$) e $n = BH$ (projeção de $c$); $a = m + n$.` },
      { nome: 'Terna pitagórica', md: String.raw`Inteiros positivos $(x, y, z)$ com $x^2 + y^2 = z^2$; **primitiva** se $\operatorname{mdc}(x,y,z) = 1$.` },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Semelhanças', md: String.raw`$\triangle ABC \sim \triangle HBA \sim \triangle HAC$ (caso AA).` },
      { tipo: 'Teorema', nome: 'Relações métricas', md: String.raw`$b^2 = am$, $\;c^2 = an$, $\;h^2 = mn$, $\;ah = bc$.` },
      { tipo: 'Teorema', nome: 'Pitágoras', md: String.raw`$a^2 = b^2 + c^2$ (soma de $b^2 = am$ e $c^2 = an$).` },
      { tipo: 'Teorema', nome: 'Recíproca de Pitágoras', md: String.raw`Se $a^2 = b^2 + c^2$, então o ângulo oposto a $a$ é reto.` },
      { tipo: 'Critério', nome: 'Classificação pelos lados', md: String.raw`Com $a$ o maior lado: $a^2 < b^2 + c^2$ acutângulo; $=$ retângulo; $>$ obtusângulo.` },
      { tipo: 'Proposição', nome: 'Projeção', md: String.raw`Com $x = AH$ ($H$ pé da altura de $C$): $a^2 = b^2 + c^2 \mp 2cx$ ($-$ se $\hat A$ agudo, $+$ se obtuso).` },
      { tipo: 'Fórmula', nome: 'Euclides', md: String.raw`$(m^2 - n^2,\ 2mn,\ m^2 + n^2)$, $m > n \ge 1$, é terna pitagórica.` },
      { tipo: 'Fórmula', nome: 'Diagonais e alturas', md: String.raw`Quadrado: $\ell\sqrt{2}$; equilátero: $h = \frac{\ell\sqrt{3}}{2}$; cubo: $a\sqrt{3}$; paralelepípedo: $\sqrt{a^2 + b^2 + c^2}$.` },
      { tipo: 'Propriedade', nome: 'Mediana da hipotenusa', md: String.raw`A mediana relativa à hipotenusa mede $\frac{a}{2}$ (o ponto médio da hipotenusa é o circuncentro).` },
    ],
    dicas: [
      String.raw`Dadas $m$ e $n$: $h = \sqrt{mn}$, $a = m + n$. Dados $a$ e $h$: $m, n$ são raízes de $t^2 - at + h^2 = 0$.`,
      String.raw`Para a altura relativa à hipotenusa, o caminho mais rápido é $h = \frac{bc}{a}$.`,
      String.raw`Ternas a decorar: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$, $(20,21,29)$ e múltiplos.`,
      String.raw`Em sólidos, aplique Pitágoras em etapas (primeiro numa face, depois no plano que contém a diagonal procurada).`,
    ],
    erros: [
      String.raw`Usar Pitágoras em triângulo que não é retângulo, ou tomar como hipotenusa um lado que não é o maior.`,
      String.raw`Trocar $h^2 = mn$ por $h^2 = bc$; o correto com catetos é $ah = bc$.`,
      String.raw`Trocar as projeções: $b^2 = am$ usa a projeção **colada** ao cateto $b$.`,
    ],
  },
};
