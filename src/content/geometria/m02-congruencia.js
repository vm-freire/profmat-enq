// Módulo 2 — Congruência de triângulos e desigualdade triangular
const FIG_LAL = `<svg viewBox="0 0 440 180" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="30,150 170,150 70,40"/>
    <polygon points="250,150 390,150 290,40"/>
    <line x1="96" y1="144" x2="96" y2="156" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="104" y1="144" x2="104" y2="156" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="316" y1="144" x2="316" y2="156" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="324" y1="144" x2="324" y2="156" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="44" y1="98" x2="56" y2="92" stroke="var(--accent-2)" stroke-width="2.5"/>
    <line x1="264" y1="98" x2="276" y2="92" stroke="var(--accent-2)" stroke-width="2.5"/>
    <path d="M 58 150 A 28 28 0 0 0 40 125" stroke="var(--accent)" stroke-width="2.5"/>
    <path d="M 278 150 A 28 28 0 0 0 260 125" stroke="var(--accent)" stroke-width="2.5"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="64" y="32">A</text><text x="14" y="166">B</text><text x="172" y="166">C</text>
    <text x="284" y="32">A'</text><text x="234" y="166">B'</text><text x="392" y="166">C'</text>
  </g>
</svg>`;

const FIG_LLA = `<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="30" y1="180" x2="400" y2="180"/>
    <path d="M 64 168 A 134.2 134.2 0 0 0 216 168" stroke-dasharray="5 5" opacity="0.6"/>
    <line x1="30" y1="180" x2="140" y2="60"/>
    <line x1="140" y1="60" x2="80" y2="180" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="140" y1="60" x2="200" y2="180" stroke="var(--accent-2)" stroke-width="2.5"/>
    <path d="M 62 180 A 32 32 0 0 0 52 156" stroke="currentColor" stroke-width="2.5"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="16" y="198">A</text><text x="134" y="50">B</text>
    <text x="72" y="200" fill="var(--accent)">C₁</text><text x="194" y="200" fill="var(--accent-2)">C₂</text>
    <text x="70" y="172" font-size="13">α</text>
    <text x="250" y="110" font-size="13">BC₁ = BC₂</text>
  </g>
</svg>`;

const FIG_ISOS = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="150,20 50,190 250,190"/>
    <line x1="150" y1="20" x2="150" y2="190" stroke="var(--accent)" stroke-dasharray="6 4"/>
    <polyline points="150,176 164,176 164,190" stroke="var(--accent)"/>
    <line x1="94" y1="100" x2="106" y2="108" stroke="var(--accent-2)" stroke-width="2.5"/>
    <line x1="206" y1="100" x2="194" y2="108" stroke="var(--accent-2)" stroke-width="2.5"/>
    <line x1="100" y1="184" x2="100" y2="196"/><line x1="200" y1="184" x2="200" y2="196"/>
    <path d="M 78 190 A 28 28 0 0 0 64 166" stroke="var(--accent-2)" stroke-width="2.5"/>
    <path d="M 222 190 A 28 28 0 0 1 236 166" stroke="var(--accent-2)" stroke-width="2.5"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="144" y="14">A</text><text x="32" y="206">B</text><text x="254" y="206">C</text><text x="144" y="210">M</text>
  </g>
</svg>`;

const FIG_MEDIATRIZ = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="70" y1="170" x2="290" y2="170"/>
    <line x1="180" y1="20" x2="180" y2="205" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="70" y1="170" x2="180" y2="60" stroke="var(--accent-2)"/>
    <line x1="290" y1="170" x2="180" y2="60" stroke="var(--accent-2)"/>
    <polyline points="180,156 194,156 194,170"/>
    <line x1="125" y1="164" x2="125" y2="176"/><line x1="235" y1="164" x2="235" y2="176"/>
  </g>
  <g fill="currentColor" font-size="15">
    <circle cx="70" cy="170" r="4"/><circle cx="290" cy="170" r="4"/><circle cx="180" cy="60" r="4"/>
    <text x="52" y="188">A</text><text x="294" y="188">B</text><text x="186" y="188">M</text>
    <text x="188" y="56">P</text><text x="188" y="30" fill="var(--accent)" font-style="italic">m</text>
    <text x="96" y="110" font-size="13">PA</text><text x="240" y="110" font-size="13">PB</text>
  </g>
</svg>`;

const FIG_BISS = `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="30" y1="190" x2="360" y2="190"/>
    <line x1="30" y1="190" x2="330" y2="30"/>
    <line x1="30" y1="190" x2="360" y2="105" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="7 4"/>
    <line x1="240" y1="136" x2="240" y2="190" stroke="var(--accent-2)"/>
    <line x1="240" y1="136" x2="215" y2="89" stroke="var(--accent-2)"/>
    <polyline points="240,178 252,178 252,190"/>
  </g>
  <g fill="currentColor" font-size="15">
    <circle cx="240" cy="136" r="4"/>
    <text x="12" y="200">O</text><text x="246" y="132">P</text>
    <text x="234" y="208">D</text><text x="200" y="84">E</text>
    <text x="320" y="100" fill="var(--accent)" font-size="13">bissetriz</text>
  </g>
</svg>`;

const FIG_EXT_DESIG = `<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="120,40 40,180 250,180"/>
    <line x1="250" y1="180" x2="400" y2="180" stroke-dasharray="6 4"/>
    <line x1="40" y1="180" x2="330" y2="40" stroke="var(--accent)" stroke-width="2"/>
    <line x1="250" y1="180" x2="330" y2="40" stroke="var(--accent-2)" stroke-width="2"/>
    <line x1="160" y1="116" x2="174" y2="112" /><line x1="214" y1="102" x2="226" y2="100"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="112" y="32">A</text><text x="22" y="198">B</text><text x="244" y="200">C</text>
    <text x="392" y="200">D</text><text x="334" y="36">E</text><text x="182" y="100">M</text>
  </g>
</svg>`;

const FIG_DESIG = `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="140,110 50,200 320,200"/>
    <line x1="140" y1="110" x2="200" y2="50" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"/>
    <line x1="200" y1="50" x2="320" y2="200" stroke="var(--accent-2)"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="120" y="108">A</text><text x="32" y="216">B</text><text x="324" y="216">C</text><text x="198" y="42">D</text>
    <text x="178" y="90" font-size="12" fill="var(--accent)">AD = AC</text>
  </g>
</svg>`;

const FIG_Q_PIPA = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="150,20 230,90 150,200 70,90"/>
    <line x1="150" y1="20" x2="150" y2="200" stroke-dasharray="6 4"/>
    <line x1="104" y1="50" x2="114" y2="60" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="196" y1="50" x2="186" y2="60" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="104" y1="142" x2="116" y2="148" stroke="var(--accent-2)" stroke-width="2.5"/>
    <line x1="108" y1="138" x2="120" y2="144" stroke="var(--accent-2)" stroke-width="2.5"/>
    <line x1="196" y1="142" x2="184" y2="148" stroke="var(--accent-2)" stroke-width="2.5"/>
    <line x1="192" y1="138" x2="180" y2="144" stroke="var(--accent-2)" stroke-width="2.5"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="144" y="14">A</text><text x="236" y="94">B</text><text x="144" y="216">C</text><text x="52" y="94">D</text>
  </g>
</svg>`;

export default {
  id: 'congruencia',
  titulo: 'Congruência de triângulos e desigualdade triangular',
  nivel: 1,
  duracao: 50,
  resumo: 'Quando dois triângulos são "o mesmo triângulo em lugares diferentes": os casos de congruência, o triângulo isósceles, lugares geométricos e as desigualdades no triângulo.',
  objetivos: [
    'Entender a definição de congruência e por que bastam três informações para garanti-la',
    'Aplicar os casos LAL, ALA, LLL, LAAo e hipotenusa-cateto, e saber por que LLA falha',
    'Demonstrar o teorema do triângulo isósceles e sua recíproca',
    'Caracterizar mediatriz e bissetriz como lugares geométricos',
    'Provar o teorema do ângulo externo (desigualdade), "maior lado opõe-se ao maior ângulo" e a desigualdade triangular',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'A ideia: mesmo formato, mesmo tamanho', md: String.raw`Pegue um triângulo de papel e deslize-o, gire-o ou vire-o do avesso. Ele mudou de lugar, mas **continua o mesmo triângulo**: os lados têm os mesmos comprimentos e os ângulos as mesmas medidas. Dois triângulos assim são chamados **congruentes**.

Congruência é a ferramenta número 1 da geometria plana. Quase toda demonstração do tipo "prove que estes dois segmentos são iguais" ou "prove que estes dois ângulos são iguais" segue o roteiro:
1. encontre dois triângulos que contenham esses elementos;
2. prove que eles são congruentes;
3. conclua que os elementos correspondentes são iguais.` },
    { tipo: 'definicao', titulo: 'Triângulos congruentes', md: String.raw`Os triângulos $ABC$ e $A'B'C'$ são **congruentes**, e escrevemos $\triangle ABC \equiv \triangle A'B'C'$, quando existe uma correspondência entre os vértices $A \leftrightarrow A'$, $B \leftrightarrow B'$, $C \leftrightarrow C'$ tal que
$$AB = A'B',\ BC = B'C',\ CA = C'A' \quad\text{e}\quad \hat{A} = \hat{A}',\ \hat{B} = \hat{B}',\ \hat{C} = \hat{C}'.$$
São **seis** igualdades. A ordem das letras importa: ela diz quem corresponde a quem!` },
    { tipo: 'texto', titulo: 'Seis igualdades? Três bastam!', md: String.raw`Seria cansativo verificar seis igualdades toda vez. A boa notícia: **três informações bem escolhidas já determinam o triângulo**. Pense em construir um triângulo com régua e transferidor: se eu te der dois lados e o ângulo entre eles, só existe um jeito de fechar o triângulo. Os "jeitos" que funcionam são os **casos de congruência**.

Na construção axiomática (Hilbert, e o livro do PROFMAT), um desses casos precisa ser **aceito como axioma** — normalmente o **LAL**. Os demais são **demonstrados** a partir dele.` },
    { tipo: 'definicao', titulo: 'Axioma LAL (lado-ângulo-lado)', md: String.raw`Se $AB = A'B'$, $\hat{A} = \hat{A}'$ e $AC = A'C'$ (dois lados e o ângulo **compreendido entre eles**), então $\triangle ABC \equiv \triangle A'B'C'$.` },
    { tipo: 'figura', svg: FIG_LAL, legenda: 'Caso LAL: os traços duplos e simples indicam lados iguais; o arco indica o ângulo entre eles.' },
    { tipo: 'teorema', titulo: 'Caso ALA (ângulo-lado-ângulo)', md: String.raw`Se $\hat{A} = \hat{A}'$, $AB = A'B'$ e $\hat{B} = \hat{B}'$ (um lado e os **dois ângulos adjacentes** a ele), então $\triangle ABC \equiv \triangle A'B'C'$.`, prova: String.raw`**Estratégia:** fabricar um triângulo congruente a $ABC$ por LAL e mostrar que ele coincide com $A'B'C'$.

1. Na semirreta $A'C'$, marque o ponto $D$ com $A'D = AC$.
2. Os triângulos $ABC$ e $A'B'D$ têm $AB = A'B'$, $\hat{A} = \hat{A}'$, $AC = A'D$. Por **LAL**, são congruentes. Em particular, $A'\hat{B}'D = \hat{B}$.
3. Mas, por hipótese, $\hat{B} = A'\hat{B}'C'$. Logo as semirretas $B'D$ e $B'C'$ formam o mesmo ângulo com $B'A'$, do mesmo lado: **são a mesma semirreta**.
4. $D$ e $C'$ estão ambos na semirreta $A'C'$ e na semirreta $B'C'$; duas retas distintas se cortam em no máximo um ponto, então $D = C'$.

Portanto $\triangle ABC \equiv \triangle A'B'D = \triangle A'B'C'$. $\blacksquare$` },
    { tipo: 'teorema', titulo: 'Triângulo isósceles: ângulos da base', md: String.raw`Se $AB = AC$, então $\hat{B} = \hat{C}$. **Recíproca:** se $\hat{B} = \hat{C}$, então $AB = AC$.

Em palavras: num triângulo, **lados iguais se opõem a ângulos iguais**, e vice-versa.`, prova: String.raw`**Ida (prova de Papus, elegante!).** Compare o triângulo $ABC$ com **ele mesmo**, lido como $ACB$:
- $AB = AC$ (hipótese), $\hat{A} = \hat{A}$ (o mesmo ângulo), $AC = AB$ (hipótese).

Por **LAL**, $\triangle ABC \equiv \triangle ACB$. Pela correspondência $B \leftrightarrow C$, o ângulo em $B$ do primeiro é igual ao ângulo em $C$ do segundo: $\hat{B} = \hat{C}$.

**Recíproca.** Agora use **ALA** com a mesma comparação: $\hat{B} = \hat{C}$, $BC = CB$, $\hat{C} = \hat{B}$. Então $\triangle ABC \equiv \triangle ACB$ e, portanto, $AB = AC$. $\blacksquare$

**Comentário:** a ideia de comparar uma figura com sua "imagem espelhada" é poderosa e aparece em várias provas de simetria.` },
    { tipo: 'figura', svg: FIG_ISOS, legenda: 'Isósceles ABC (AB = AC): os ângulos da base são iguais e a mediana AM é também altura e bissetriz.' },
    { tipo: 'quiz', pergunta: String.raw`Num triângulo isósceles, o ângulo do vértice (entre os lados iguais) mede $40^\circ$. Cada ângulo da base mede:`, opcoes: [String.raw`$40^\circ$`, String.raw`$50^\circ$`, String.raw`$70^\circ$`, String.raw`$140^\circ$`], correta: 2, explicacao: String.raw`Os ângulos da base são iguais: $2x + 40 = 180 \Rightarrow x = 70^\circ$.` },
    { tipo: 'teorema', titulo: 'Caso LLL (lado-lado-lado)', md: String.raw`Se os três lados de um triângulo são respectivamente iguais aos três lados de outro, os triângulos são congruentes.`, prova: String.raw`Sejam $AB = A'B'$, $BC = B'C'$, $CA = C'A'$.

1. Do lado de $AB$ oposto a $C$, construa o ponto $D$ tal que $B\hat{A}D = \hat{A}'$ e $AD = A'C'$. Por **LAL**, $\triangle ABD \equiv \triangle A'B'C'$; logo $BD = B'C' = BC$ e $AD = A'C' = AC$.
2. Ligue $C$ a $D$. Os triângulos $ACD$ e $BCD$ são **isósceles** ($AC = AD$ e $BC = BD$). Pelo teorema do isósceles: $A\hat{C}D = A\hat{D}C$ e $B\hat{C}D = B\hat{D}C$.
3. Somando (ou subtraindo, conforme a posição de $CD$ em relação a $A$ e $B$): $A\hat{C}B = A\hat{D}B$.
4. Agora $ABC$ e $ABD$ têm $AC = AD$, $\hat{C} = \hat{D}$, $BC = BD$: por **LAL**, $\triangle ABC \equiv \triangle ABD \equiv \triangle A'B'C'$. $\blacksquare$

**Comentário:** a prova tem casos (o segmento $CD$ pode passar dentro, fora ou por um vértice do lado $AB$), mas todos se resolvem com a mesma ideia dos dois isósceles.` },
    { tipo: 'teorema', titulo: 'Caso LAAo (lado, ângulo adjacente e ângulo oposto)', md: String.raw`Se $BC = B'C'$, $\hat{B} = \hat{B}'$ e $\hat{A} = \hat{A}'$ (o ângulo **oposto** ao lado), então os triângulos são congruentes.`, prova: String.raw`Pela soma dos ângulos internos, $\hat{C} = 180^\circ - \hat{A} - \hat{B} = 180^\circ - \hat{A}' - \hat{B}' = \hat{C}'$. Agora temos $\hat{B} = \hat{B}'$, $BC = B'C'$ e $\hat{C} = \hat{C}'$: caso **ALA**. $\blacksquare$

(Também dá para provar sem a soma $180^\circ$, usando a desigualdade do ângulo externo — por isso o caso vale até em geometria neutra.)` },
    { tipo: 'teorema', titulo: 'Caso especial do triângulo retângulo: hipotenusa-cateto', md: String.raw`Se dois triângulos retângulos têm **hipotenusas iguais** e **um cateto igual**, eles são congruentes.`, prova: String.raw`Sejam $ABC$ e $A'B'C'$ retos em $C$ e $C'$, com $AB = A'B'$ e $AC = A'C'$.

1. Prolongue $BC$ além de $C$ até $D$ com $CD = C'B'$. Os triângulos $ACD$ e $A'C'B'$ têm $AC = A'C'$, ângulo reto, $CD = C'B'$: por **LAL**, são congruentes. Logo $AD = A'B' = AB$.
2. Então $ABD$ é isósceles ($AB = AD$), e $\hat{B} = \hat{D}$.
3. Os triângulos $ACB$ e $ACD$ têm $\hat{B} = \hat{D}$, ângulos retos em $C$ e $AB = AD$ oposto ao ângulo reto: por **LAAo**, são congruentes. Logo $BC = CD = B'C'$, e por LLL $\triangle ABC \equiv \triangle A'B'C'$. $\blacksquare$` },
    { tipo: 'widget', widget: 'CasosCongruencia' },
    { tipo: 'atencao', titulo: 'LLA não é caso de congruência!', md: String.raw`Dois lados e um ângulo **não compreendido** entre eles podem gerar **dois triângulos diferentes**. Na figura: o ângulo $\alpha$ em $A$ e o lado $AB$ estão fixos; o lado $BC$ tem comprimento fixo, mas o círculo de centro $B$ corta a reta em **dois** pontos $C_1$ e $C_2$. Os triângulos $ABC_1$ e $ABC_2$ têm dois lados e um ângulo iguais, mas **não** são congruentes.

Exceção: se o ângulo dado for reto (ou obtuso), o LLA funciona — é exatamente o caso hipotenusa-cateto.` },
    { tipo: 'figura', svg: FIG_LLA, legenda: 'Ambiguidade do LLA: mesmo ângulo α, mesmo lado AB, mesmo comprimento BC₁ = BC₂, triângulos diferentes.' },
    { tipo: 'quiz', pergunta: 'Qual das combinações abaixo NÃO garante a congruência de dois triângulos?', opcoes: ['Três lados respectivamente iguais', 'Dois lados e o ângulo entre eles', 'Dois lados e um ângulo oposto a um deles (agudo)', 'Um lado, um ângulo adjacente e o ângulo oposto'], correta: 2, explicacao: String.raw`É o LLA com ângulo agudo, que pode gerar dois triângulos distintos. Os outros são LLL, LAL e LAAo.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — a mediana do isósceles', md: String.raw`Seja $ABC$ isósceles com $AB = AC$ e $M$ o ponto médio de $BC$. Prove que $AM$ é bissetriz de $\hat{A}$ e perpendicular a $BC$.`, solucao: String.raw`**Passo 1 — escolher triângulos.** Compare $ABM$ e $ACM$.

**Passo 2 — listar o que é igual.** $AB = AC$ (hipótese), $BM = CM$ ($M$ é ponto médio), $AM = AM$ (lado comum).

**Passo 3 — caso.** Por **LLL**, $\triangle ABM \equiv \triangle ACM$.

**Passo 4 — colher os frutos.**
- $B\hat{A}M = C\hat{A}M$: $AM$ é bissetriz.
- $A\hat{M}B = A\hat{M}C$, e esses ângulos são suplementares (somam um raso). Dois ângulos iguais que somam $180^\circ$ medem $90^\circ$ cada: $AM \perp BC$. $\blacksquare$

**Moral:** no isósceles, a mediana relativa à base também é **altura** e **bissetriz**.` },
    { tipo: 'teorema', titulo: 'Mediatriz como lugar geométrico', md: String.raw`A **mediatriz** de $AB$ é a reta perpendicular a $AB$ pelo seu ponto médio $M$. Então:
$$P \text{ está na mediatriz de } AB \iff PA = PB.$$`, prova: String.raw`**($\Rightarrow$)** Se $P$ está na mediatriz (e $P \neq M$), os triângulos $PMA$ e $PMB$ têm $MA = MB$, ângulos retos em $M$ e $PM$ comum. Por **LAL**, são congruentes; logo $PA = PB$. (Se $P = M$, é imediato.)

**($\Leftarrow$)** Se $PA = PB$ (e $P \notin AB$), o triângulo $PAB$ é isósceles. Pelo Exemplo 1, a mediana $PM$ é perpendicular a $AB$; logo $P$ está na perpendicular a $AB$ por $M$, que é a mediatriz. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_MEDIATRIZ, legenda: 'Todo ponto P da mediatriz m de AB está à mesma distância de A e de B.' },
    { tipo: 'teorema', titulo: 'Bissetriz como lugar geométrico', md: String.raw`Um ponto $P$ interior a um ângulo $A\hat{O}B$ está na **bissetriz** desse ângulo se, e somente se, é **equidistante dos lados** (a distância de um ponto a uma reta é medida pela perpendicular).`, prova: String.raw`Sejam $D$ e $E$ os pés das perpendiculares de $P$ aos lados.

**($\Rightarrow$)** Se $P$ está na bissetriz, os triângulos retângulos $OPD$ e $OPE$ têm $OP$ comum (hipotenusa), $P\hat{O}D = P\hat{O}E$ e ângulos retos em $D$, $E$. Por **LAAo**, são congruentes: $PD = PE$.

**($\Leftarrow$)** Se $PD = PE$, os triângulos retângulos $OPD$ e $OPE$ têm hipotenusa comum e catetos $PD = PE$. Pelo caso **hipotenusa-cateto**, são congruentes: $P\hat{O}D = P\hat{O}E$. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_BISS, legenda: 'P na bissetriz do ângulo O ⟺ PD = PE (distâncias aos lados).' },
    { tipo: 'texto', titulo: 'Agora, as desigualdades', md: String.raw`Até aqui comparamos coisas **iguais**. A segunda metade do módulo compara coisas **diferentes**: qual ângulo é maior, qual lado é maior, quando três segmentos formam um triângulo. A ferramenta-chave é uma versão "fraca" do teorema do ângulo externo, que **não usa** o postulado das paralelas.` },
    { tipo: 'teorema', titulo: 'Desigualdade do ângulo externo', md: String.raw`Todo ângulo externo de um triângulo é **maior** que cada um dos ângulos internos não adjacentes a ele.`, prova: String.raw`Seja $ABC$ e $D$ no prolongamento de $BC$ além de $C$. Vamos mostrar que $A\hat{C}D > \hat{A}$.

1. Seja $M$ o ponto médio de $AC$. Prolongue $BM$ até $E$ com $ME = BM$.
2. Os triângulos $AMB$ e $CME$ têm $AM = CM$, $A\hat{M}B = C\hat{M}E$ (o.p.v.) e $BM = EM$. Por **LAL**, são congruentes; logo $M\hat{C}E = B\hat{A}M = \hat{A}$.
3. O ponto $E$ está no interior do ângulo $A\hat{C}D$ (ele fica do mesmo lado de $BC$ que $A$ e do mesmo lado de $AC$ que $D$). Portanto $A\hat{C}D > A\hat{C}E = \hat{A}$.

Para comparar com $\hat{B}$, repita o argumento usando o ponto médio de $BC$ e o ângulo oposto pelo vértice a $A\hat{C}D$. $\blacksquare$

**Comentário:** não usamos a soma $180^\circ$! Por isso esse resultado vale também na geometria hiperbólica — e foi ele que usamos no módulo 1 para provar a recíproca das paralelas.` },
    { tipo: 'figura', svg: FIG_EXT_DESIG, legenda: 'Construção da prova: M ponto médio de AC, ME = BM. O ângulo ∠MCE copia ∠A e cabe dentro do externo ∠ACD.' },
    { tipo: 'teorema', titulo: 'Maior lado opõe-se ao maior ângulo', md: String.raw`Num triângulo $ABC$: $\;AC > AB \iff \hat{B} > \hat{C}$.`, prova: String.raw`**($\Rightarrow$)** Se $AC > AB$, marque $D$ no lado $AC$ com $AD = AB$. O triângulo $ABD$ é isósceles: $A\hat{B}D = A\hat{D}B$.
- $A\hat{D}B$ é externo ao triângulo $BDC$, logo $A\hat{D}B > \hat{C}$ (desigualdade do ângulo externo).
- $D$ está entre $A$ e $C$, logo $\hat{B} = A\hat{B}C > A\hat{B}D$.

Encadeando: $\hat{B} > A\hat{B}D = A\hat{D}B > \hat{C}$.

**($\Leftarrow$)** Se $\hat{B} > \hat{C}$, não pode ser $AC = AB$ (o isósceles daria $\hat{B} = \hat{C}$) nem $AC < AB$ (a ida daria $\hat{B} < \hat{C}$). Sobra $AC > AB$. $\blacksquare$` },
    { tipo: 'quiz', pergunta: String.raw`No triângulo $ABC$, $\hat{A} = 50^\circ$ e $\hat{B} = 70^\circ$. O maior lado é:`, opcoes: [String.raw`$AB$`, String.raw`$BC$`, String.raw`$AC$`, 'os três são iguais'], correta: 2, explicacao: String.raw`$\hat{C} = 60^\circ$. O maior ângulo é $\hat{B} = 70^\circ$, e o maior lado é o oposto a ele: $AC$.` },
    { tipo: 'teorema', titulo: 'Desigualdade triangular', md: String.raw`Em todo triângulo, cada lado é **menor que a soma** dos outros dois:
$$BC < AB + AC.$$
Consequência: cada lado é **maior que a diferença** dos outros dois, $|AB - AC| < BC$.`, prova: String.raw`1. Prolongue $BA$ além de $A$ até o ponto $D$ com $AD = AC$. Então $BD = BA + AD = AB + AC$.
2. O triângulo $ACD$ é isósceles: $A\hat{C}D = A\hat{D}C$.
3. Como $A$ está entre $B$ e $D$, a semirreta $CA$ fica dentro do ângulo $B\hat{C}D$, logo $B\hat{C}D > A\hat{C}D = B\hat{D}C$.
4. No triângulo $BCD$, o maior ângulo se opõe ao maior lado: $B\hat{C}D > B\hat{D}C \Rightarrow BD > BC$.

Portanto $BC < AB + AC$. $\blacksquare$

**Diferença:** de $AB < AC + BC$ vem $AB - AC < BC$; trocando os papéis, $AC - AB < BC$. Logo $|AB - AC| < BC$.` },
    { tipo: 'figura', svg: FIG_DESIG, legenda: 'Prova da desigualdade triangular: AD = AC "estica" o caminho B → A → C numa linha reta BD.' },
    { tipo: 'widget', widget: 'DesigualdadeTriangular' },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — quantos triângulos?', md: String.raw`Dois lados de um triângulo medem $4$ e $10$. Quantos valores inteiros pode ter o terceiro lado? E se o triângulo for isósceles, qual o seu perímetro?`, solucao: String.raw`**Passo 1.** Pela desigualdade triangular, $10 - 4 < x < 10 + 4$, isto é, $6 < x < 14$.

**Passo 2.** Inteiros: $7, 8, \dots, 13$ — são $13 - 7 + 1 = 7$ valores.

**Passo 3 (isósceles).** O terceiro lado teria que ser $4$ ou $10$. Mas $4$ não satisfaz $6 < x$ (o triângulo $4, 4, 10$ não fecha, pois $4 + 4 < 10$). Logo é $10$, e o perímetro é $4 + 10 + 10 = 24$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — nível ENQ: o ângulo de 36°', md: String.raw`No triângulo $ABC$, $AB = AC$. Um ponto $D$ do lado $AC$ satisfaz $AD = BD = BC$. Calcule $\hat{A}$.`, solucao: String.raw`**Passo 1.** Seja $\hat{A} = x$. Como $AD = BD$, o triângulo $ABD$ é isósceles: $A\hat{B}D = x$.

**Passo 2.** $B\hat{D}C$ é externo ao triângulo $ABD$: $B\hat{D}C = x + x = 2x$.

**Passo 3.** Como $BD = BC$, o triângulo $BDC$ é isósceles: $\hat{C} = B\hat{D}C = 2x$.

**Passo 4.** Como $AB = AC$: $\hat{B} = \hat{C} = 2x$.

**Passo 5.** Soma em $ABC$: $x + 2x + 2x = 180^\circ \Rightarrow x = 36^\circ$.

(Esse é o "triângulo áureo", com ângulos $36^\circ, 72^\circ, 72^\circ$, que aparece no pentágono regular.)` },
    { tipo: 'dica', md: String.raw`Roteiro para provas de congruência no ENQ:
1. Nomeie explicitamente os dois triângulos, **na ordem correta dos vértices**.
2. Liste as três igualdades, justificando cada uma (hipótese, lado comum, o.p.v., ponto médio...).
3. Cite o caso (LAL, ALA, LLL, LAAo, cateto-hipotenusa).
4. Conclua a igualdade pedida como "elementos correspondentes de triângulos congruentes".

A banca desconta quando o caso não é citado ou quando se usa LLA.` },
    { tipo: 'quiz', pergunta: String.raw`Quantos triângulos não congruentes, com lados de medidas inteiras, têm perímetro $12$?`, opcoes: ['1', '2', '3', '4'], correta: 2, explicacao: String.raw`Com $a \le b \le c$, $a + b + c = 12$ e $a + b > c$, temos $c < 6$ e $c \ge 4$. Para $c = 4$: $(4,4,4)$. Para $c = 5$: $(2,5,5)$ e $(3,4,5)$. Total: $3$.` },
  ],
  pontosChave: [
    { ideia: 'Congruência: correspondência de vértices com lados e ângulos correspondentes iguais', termos: ['congruente', 'correspondente', 'mesmo tamanho', 'seis'] },
    { ideia: 'Casos de congruência: LAL (axioma), ALA, LLL, LAAo', termos: ['lal', 'ala', 'lll', 'laao', 'caso'] },
    { ideia: 'LLA não garante congruência, exceto no triângulo retângulo (hipotenusa-cateto)', termos: ['lla', 'hipotenusa', 'cateto', 'ambiguo'] },
    { ideia: 'Isósceles: lados iguais se opõem a ângulos iguais (e reciprocamente)', termos: ['isosceles', 'angulos da base', 'base'] },
    { ideia: 'Mediatriz: pontos equidistantes dos extremos; bissetriz: pontos equidistantes dos lados', termos: ['mediatriz', 'bissetriz', 'equidistante', 'lugar geometrico'] },
    { ideia: 'Ângulo externo é maior que cada interno não adjacente', termos: ['angulo externo', 'maior que', 'nao adjacente'] },
    { ideia: 'Maior lado opõe-se ao maior ângulo', termos: ['maior lado', 'maior angulo', 'oposto'] },
    { ideia: 'Desigualdade triangular: cada lado é menor que a soma e maior que a diferença dos outros', termos: ['desigualdade triangular', 'soma dos outros', 'diferenca', 'menor que a soma'] },
  ],
  questoes: [
    { id: 'ge-cong-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: 'Qual das opções a seguir NÃO é um caso de congruência de triângulos?',
      opcoes: ['LAL', 'ALA', 'LLL', 'LAAo', 'LLA'], correta: 4,
      solucao: String.raw`LLA (dois lados e um ângulo não compreendido) pode gerar dois triângulos distintos. Só funciona quando o ângulo é reto (caso hipotenusa-cateto).` },
    { id: 'ge-cong-q02', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Num triângulo isósceles, o ângulo oposto à base mede $40^\circ$. Cada ângulo da base mede:`,
      opcoes: [String.raw`$40^\circ$`, String.raw`$50^\circ$`, String.raw`$70^\circ$`, String.raw`$80^\circ$`, String.raw`$140^\circ$`], correta: 2,
      solucao: String.raw`$2x + 40 = 180 \Rightarrow x = 70^\circ$.` },
    { id: 'ge-cong-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Num triângulo isósceles, cada ângulo da base mede $52^\circ$. Quantos graus mede o ângulo do vértice?`,
      resposta: 76,
      solucao: String.raw`$180 - 2\cdot 52 = 76^\circ$.` },
    { id: 'ge-cong-q04', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Dois lados de um triângulo medem $5$ e $9$. Quantos valores inteiros são possíveis para o terceiro lado?`,
      opcoes: ['7', '8', '9', '10', '13'], correta: 2,
      solucao: String.raw`$9 - 5 < x < 9 + 5 \Rightarrow 4 < x < 14$, logo $x \in \{5, 6, \dots, 13\}$: $9$ valores.` },
    { id: 'ge-cong-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um triângulo isósceles tem dois de seus lados medindo $4$ e $9$. Qual é o seu perímetro?`,
      resposta: 22,
      solucao: String.raw`Os lados seriam $4, 4, 9$ ou $4, 9, 9$. O primeiro não existe ($4 + 4 < 9$). Logo os lados são $4, 9, 9$ e o perímetro é $22$.` },
    { id: 'ge-cong-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`No triângulo $ABC$, $\hat{A} = 50^\circ$ e $\hat{B} = 70^\circ$. Qual é o **menor** lado?`,
      opcoes: [String.raw`$AB$`, String.raw`$BC$`, String.raw`$AC$`, 'Há dois lados menores iguais', 'Não é possível determinar'], correta: 1,
      solucao: String.raw`$\hat{C} = 60^\circ$. O menor ângulo é $\hat{A} = 50^\circ$; o menor lado é o oposto a $A$, que é $BC$.` },
    { id: 'ge-cong-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`No triângulo $ABC$, $AC = 8$ e $BC = 11$. A mediatriz do lado $AB$ corta o lado $BC$ no ponto $D$. Calcule o perímetro do triângulo $ADC$.`,
      resposta: 19,
      solucao: String.raw`Como $D$ está na mediatriz de $AB$, $DA = DB$. Perímetro de $ADC$: $AD + DC + CA = DB + DC + CA = BC + CA = 11 + 8 = 19$.` },
    { id: 'ge-cong-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O lugar geométrico dos pontos de um plano equidistantes de dois pontos distintos $A$ e $B$ é:`,
      opcoes: [String.raw`a reta $AB$`, String.raw`a circunferência de diâmetro $AB$`, String.raw`a mediatriz de $AB$`, String.raw`a bissetriz de um ângulo de vértice $A$`, String.raw`o ponto médio de $AB$`], correta: 2,
      solucao: String.raw`$PA = PB \iff P$ está na mediatriz de $AB$.` },
    { id: 'ge-cong-q09', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Quantos triângulos não congruentes entre si têm lados de medidas inteiras e perímetro $12$?`,
      resposta: 3,
      solucao: String.raw`Com $a \le b \le c$: $a + b > c$ e $a + b + c = 12$ dão $c < 6$; e $c \ge 12/3 = 4$. $c = 4$: $(4,4,4)$. $c = 5$: $a + b = 7$, $b \le 5$: $(2,5,5)$, $(3,4,5)$. Total $3$.` },
    { id: 'ge-cong-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`No triângulo $ABC$, $AB = AC$, e o ponto $D$ do lado $AC$ é tal que $AD = BD = BC$. A medida de $\hat{A}$ é:`,
      opcoes: [String.raw`$30^\circ$`, String.raw`$36^\circ$`, String.raw`$45^\circ$`, String.raw`$54^\circ$`, String.raw`$72^\circ$`], correta: 1,
      solucao: String.raw`Seja $\hat{A} = x$. $AD = BD \Rightarrow A\hat{B}D = x$. $B\hat{D}C = 2x$ (externo de $ABD$). $BD = BC \Rightarrow \hat{C} = 2x$. $AB = AC \Rightarrow \hat{B} = 2x$. Soma: $5x = 180 \Rightarrow x = 36^\circ$.` },
    { id: 'ge-cong-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`No quadrilátero $ABCD$ da figura, $AB = AD$ e $CB = CD$. Os triângulos $ABC$ e $ADC$ são congruentes pelo caso:`,
      figura: FIG_Q_PIPA,
      opcoes: ['LAL', 'ALA', 'LLL', 'LAAo', 'Não são necessariamente congruentes'], correta: 2,
      solucao: String.raw`$AB = AD$, $CB = CD$ e $AC$ é lado comum: caso LLL. Consequência: $AC$ é bissetriz de $\hat{A}$ e de $\hat{C}$ na "pipa".` },
    { id: 'ge-cong-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`No triângulo $ABC$, $AB = AC$ e o ângulo externo em $B$ mede $115^\circ$. Quantos graus mede $\hat{A}$?`,
      resposta: 50,
      solucao: String.raw`$\hat{B} = 180 - 115 = 65^\circ = \hat{C}$. Logo $\hat{A} = 180 - 130 = 50^\circ$.` },
    { id: 'ge-cong-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 1, valor: 1,
      enunciado: String.raw`Seja $ABC$ um triângulo com $AB = AC$.
(a) Usando o caso LAL, prove que $\hat{B} = \hat{C}$.
(b) Seja $M$ o ponto médio de $BC$. Prove que $AM \perp BC$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\hat{B} = \hat{C}$.`, valor: 0.5, solucao: String.raw`Compare $\triangle ABC$ com $\triangle ACB$: $AB = AC$, $\hat{A}$ comum, $AC = AB$. Por LAL, $\triangle ABC \equiv \triangle ACB$, e a correspondência $B \leftrightarrow C$ dá $\hat{B} = \hat{C}$. (Alternativa: traçar a bissetriz de $\hat{A}$ e usar LAL nos dois triângulos formados.)` },
        { enunciado: String.raw`(b) Prove que $AM \perp BC$.`, valor: 0.5, solucao: String.raw`$\triangle ABM \equiv \triangle ACM$ por LLL ($AB = AC$, $BM = CM$, $AM$ comum). Logo $A\hat{M}B = A\hat{M}C$; como somam $180^\circ$, cada um mede $90^\circ$.` },
      ],
      solucao: String.raw`Ver itens.`,
      rubrica: ['(a) 0,25: estabelece a correspondência adequada e as três igualdades', '(a) 0,25: cita LAL e conclui', '(b) 0,25: prova a congruência ABM ≡ ACM citando o caso', '(b) 0,25: conclui que os ângulos em M são retos (iguais e suplementares)'] },
    { id: 'ge-cong-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove que um ponto $P$ do plano está na mediatriz do segmento $AB$ se, e somente se, $PA = PB$.`,
      solucao: String.raw`Seja $M$ o ponto médio de $AB$ e $m$ a mediatriz.

($\Rightarrow$) Se $P \in m$ e $P \neq M$: em $\triangle PMA$ e $\triangle PMB$, $MA = MB$, $P\hat{M}A = P\hat{M}B = 90^\circ$, $PM$ comum. Por LAL, são congruentes, logo $PA = PB$. Se $P = M$, $PA = PB$ por definição de ponto médio.

($\Leftarrow$) Se $PA = PB$ e $P \notin AB$: $\triangle PMA \equiv \triangle PMB$ por LLL ($PA = PB$, $MA = MB$, $PM$ comum). Então $P\hat{M}A = P\hat{M}B$, e como são suplementares, ambos são retos: $PM \perp AB$, isto é, $P \in m$. Se $P \in AB$ com $PA = PB$, então $P = M \in m$.`,
      rubrica: ['0,25: ida com caso de congruência correto', '0,25: trata o caso P = M (ou P na reta AB)', '0,25: volta com LLL', '0,25: conclui perpendicularidade a partir de ângulos iguais e suplementares'] },
    { id: 'ge-cong-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`(a) Prove que, num triângulo $ABC$, se $AC > AB$ então $\hat{B} > \hat{C}$. Você pode usar a desigualdade do ângulo externo.
(b) Use (a) para provar a desigualdade triangular $BC < AB + AC$.`,
      itens: [
        { enunciado: String.raw`(a) Se $AC > AB$, então $\hat{B} > \hat{C}$.`, valor: 0.5, solucao: String.raw`Tome $D$ em $AC$ com $AD = AB$ (possível pois $AC > AB$). $\triangle ABD$ é isósceles: $A\hat{B}D = A\hat{D}B$. $A\hat{D}B$ é externo ao $\triangle BDC$, logo $A\hat{D}B > \hat{C}$. Como $D$ está no interior do ângulo $\hat{B}$, $\hat{B} > A\hat{B}D$. Logo $\hat{B} > A\hat{B}D = A\hat{D}B > \hat{C}$.` },
        { enunciado: String.raw`(b) Prove que $BC < AB + AC$.`, valor: 0.75, solucao: String.raw`Prolongue $BA$ até $D$ com $AD = AC$; então $BD = AB + AC$. $\triangle ACD$ é isósceles, logo $A\hat{C}D = A\hat{D}C$. Como $A$ está entre $B$ e $D$, $B\hat{C}D > A\hat{C}D = B\hat{D}C$. Pela recíproca de (a) (maior ângulo opõe-se a maior lado — que segue de (a) e do teorema do isósceles por exclusão), no $\triangle BCD$: $BD > BC$. Logo $BC < AB + AC$.` },
      ],
      solucao: String.raw`A desigualdade triangular decorre de "maior ângulo ↔ maior lado", que por sua vez decorre da desigualdade do ângulo externo.`,
      rubrica: ['(a) 0,25: construção de D com AD = AB e isósceles', '(a) 0,25: uso correto do ângulo externo e encadeamento', '(b) 0,25: construção de D com AD = AC no prolongamento', '(b) 0,25: comparação dos ângulos em C e D', '(b) 0,25: aplica a recíproca de (a) (justificada) e conclui'] },
    { id: 'ge-cong-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Seja $P$ um ponto interior ao ângulo $A\hat{O}B$, e sejam $D$ e $E$ os pés das perpendiculares de $P$ às retas $OA$ e $OB$. Prove que $P$ pertence à bissetriz de $A\hat{O}B$ se, e somente se, $PD = PE$.`,
      solucao: String.raw`($\Rightarrow$) Se $P$ está na bissetriz: $\triangle ODP$ e $\triangle OEP$ têm hipotenusa $OP$ comum, $D\hat{O}P = E\hat{O}P$ e ângulos retos em $D$ e $E$. Por LAAo (lado $OP$, ângulo adjacente em $O$ e ângulo reto oposto), são congruentes: $PD = PE$.

($\Leftarrow$) Se $PD = PE$: os triângulos retângulos $ODP$ e $OEP$ têm hipotenusa comum $OP$ e catetos $PD = PE$. Pelo caso hipotenusa-cateto, são congruentes, logo $D\hat{O}P = E\hat{O}P$ e $OP$ é a bissetriz.`,
      rubrica: ['0,25: identifica os triângulos retângulos ODP e OEP', '0,25: ida por LAAo citado corretamente', '0,25: volta por hipotenusa-cateto (e não LLA genérico)', '0,25: conclusão clara em ambos os sentidos'] },
    { id: 'ge-cong-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1,
      enunciado: String.raw`Prove o caso ALA de congruência a partir do axioma LAL: se $\hat{A} = \hat{A}'$, $AB = A'B'$ e $\hat{B} = \hat{B}'$, então $\triangle ABC \equiv \triangle A'B'C'$.`,
      solucao: String.raw`Na semirreta $A'C'$, tome $D$ com $A'D = AC$. Por LAL ($AB = A'B'$, $\hat{A} = \hat{A}'$, $AC = A'D$), $\triangle ABC \equiv \triangle A'B'D$, donde $A'\hat{B}'D = \hat{B} = A'\hat{B}'C'$. Como $D$ e $C'$ estão no mesmo semiplano em relação à reta $A'B'$, as semirretas $B'D$ e $B'C'$ coincidem (axioma de transporte de ângulos). Então $D$ e $C'$ são ambos a interseção da semirreta $A'C'$ com a semirreta $B'C'$; como duas retas distintas têm no máximo um ponto comum, $D = C'$. Logo $\triangle ABC \equiv \triangle A'B'C'$.`,
      rubrica: ['0,25: constrói D na semirreta A\'C\' com A\'D = AC', '0,25: aplica LAL corretamente', '0,25: conclui que as semirretas B\'D e B\'C\' coincidem', '0,25: conclui D = C\' e a congruência'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Triângulos congruentes', md: String.raw`$\triangle ABC \equiv \triangle A'B'C'$: lados e ângulos correspondentes iguais (6 igualdades), na ordem dos vértices.` },
      { nome: 'Triângulo isósceles', md: String.raw`Dois lados iguais (os laterais); o terceiro é a base.` },
      { nome: 'Mediatriz de $AB$', md: String.raw`Reta perpendicular a $AB$ pelo ponto médio.` },
      { nome: 'Distância de ponto a reta', md: String.raw`Comprimento do segmento perpendicular do ponto à reta.` },
      { nome: 'Lugar geométrico', md: String.raw`Conjunto de **todos** os pontos com uma propriedade (e só eles).` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'LAL (axioma)', md: String.raw`Dois lados e o ângulo compreendido iguais $\Rightarrow$ congruentes.` },
      { tipo: 'Teorema', nome: 'ALA', md: String.raw`Um lado e os dois ângulos adjacentes iguais $\Rightarrow$ congruentes.` },
      { tipo: 'Teorema', nome: 'LLL', md: String.raw`Três lados iguais $\Rightarrow$ congruentes.` },
      { tipo: 'Teorema', nome: 'LAAo', md: String.raw`Lado, ângulo adjacente e ângulo oposto iguais $\Rightarrow$ congruentes.` },
      { tipo: 'Teorema', nome: 'Hipotenusa-cateto', md: String.raw`Triângulos retângulos com hipotenusa e um cateto iguais são congruentes.` },
      { tipo: 'Teorema', nome: 'Isósceles', md: String.raw`$AB = AC \iff \hat{B} = \hat{C}$; a mediana da base é altura e bissetriz.` },
      { tipo: 'Teorema', nome: 'Mediatriz', md: String.raw`$P \in$ mediatriz de $AB \iff PA = PB$.` },
      { tipo: 'Teorema', nome: 'Bissetriz', md: String.raw`$P \in$ bissetriz $\iff P$ equidista dos lados do ângulo.` },
      { tipo: 'Teorema', nome: 'Desigualdade do ângulo externo', md: String.raw`Externo $>$ cada interno não adjacente (não usa paralelas).` },
      { tipo: 'Teorema', nome: 'Lados × ângulos', md: String.raw`$AC > AB \iff \hat{B} > \hat{C}$.` },
      { tipo: 'Teorema', nome: 'Desigualdade triangular', md: String.raw`$|b - c| < a < b + c$ para cada lado.` },
    ],
    dicas: [
      String.raw`Para provar igualdade de segmentos/ângulos: ache dois triângulos que os contenham e prove a congruência.`,
      String.raw`Escreva a congruência respeitando a ordem dos vértices; isso evita trocar elementos correspondentes.`,
      String.raw`Ponto médio + prolongar a mediana até o dobro é a construção clássica (desigualdade do ângulo externo, base média).`,
      String.raw`Para checar se $a, b, c$ formam triângulo, basta testar o maior lado: $c_{\max} < $ soma dos outros dois.`,
    ],
    erros: [
      String.raw`Usar LLA (ou AAA, que dá semelhança, não congruência) como caso de congruência.`,
      String.raw`Em isósceles com lados $4$ e $9$, esquecer de testar se $4, 4, 9$ forma triângulo.`,
      String.raw`Desigualdade triangular com $\le$: se $a = b + c$ os pontos são colineares (triângulo degenerado).`,
    ],
  },
};
