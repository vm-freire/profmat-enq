// Módulo 4� Teorema de Tales e semelhança de triângulos
const svgTales = '<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">'
  + '<line x1="20" y1="40" x2="380" y2="40" stroke="var(--accent)" stroke-width="2"/>'
  + '<line x1="20" y1="100" x2="380" y2="100" stroke="var(--accent)" stroke-width="2"/>'
  + '<line x1="20" y1="180" x2="380" y2="180" stroke="var(--accent)" stroke-width="2"/>'
  + '<line x1="60" y1="20" x2="140" y2="200" stroke="currentColor" stroke-width="2"/>'
  + '<line x1="220" y1="20" x2="360" y2="200" stroke="currentColor" stroke-width="2"/>'
  + '<circle cx="68.9" cy="40" r="4" fill="currentColor"/><circle cx="95.6" cy="100" r="4" fill="currentColor"/><circle cx="131.1" cy="180" r="4" fill="currentColor"/>'
  + '<circle cx="235.6" cy="40" r="4" fill="currentColor"/><circle cx="282.2" cy="100" r="4" fill="currentColor"/><circle cx="344.4" cy="180" r="4" fill="currentColor"/>'
  + '<text x="50" y="34" fill="currentColor" font-size="14">A</text><text x="76" y="96" fill="currentColor" font-size="14">B</text><text x="112" y="176" fill="currentColor" font-size="14">C</text>'
  + '<text x="244" y="34" fill="currentColor" font-size="14">A��</text><text x="290" y="96" fill="currentColor" font-size="14">B��</text><text x="352" y="176" fill="currentColor" font-size="14">C��</text>'
  + '<text x="30" y="205" fill="currentColor" font-size="13">r</text><text x="370" y="205" fill="currentColor" font-size="13">s</text>'
  + '<text x="384" y="44" fill="var(--accent)" font-size="12">a</text><text x="384" y="104" fill="var(--accent)" font-size="12">b</text><text x="384" y="184" fill="var(--accent)" font-size="12">c</text>'
  + '</svg>';

const svgSemelhantes = '<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="40,150 130,150 70,90" fill="color-mix(in srgb, var(--accent) 18%, transparent)" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<polygon points="170,190 350,190 230,70" fill="color-mix(in srgb, var(--accent-2) 14%, transparent)" stroke="var(--accent-2)" stroke-width="2.5"/>'
  + '<text x="28" y="166" fill="currentColor" font-size="14">A</text><text x="132" y="166" fill="currentColor" font-size="14">B</text><text x="64" y="84" fill="currentColor" font-size="14">C</text>'
  + '<text x="156" y="205" fill="currentColor" font-size="14">A��</text><text x="352" y="205" fill="currentColor" font-size="14">B��</text><text x="224" y="62" fill="currentColor" font-size="14">C��</text>'
  + '<text x="80" y="166" fill="currentColor" font-size="12">c</text><text x="255" y="205" fill="currentColor" font-size="12">k·c</text>'
  + '<text x="240" y="30" fill="currentColor" font-size="13">A��B��/AB = B��C��/BC = A��C��/AC = k</text>'
  + '</svg>';

const svgQuadradoInscrito = '<svg viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="130,30 30,190 330,190" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<polygon points="95.2,85.7 199.6,85.7 199.6,190 95.2,190" fill="color-mix(in srgb, var(--accent) 20%, transparent)" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<line x1="130" y1="30" x2="130" y2="190" stroke="var(--accent-2)" stroke-dasharray="5 4" stroke-width="1.8"/>'
  + '<text x="124" y="22" fill="currentColor" font-size="14">A</text><text x="16" y="204" fill="currentColor" font-size="14">B</text><text x="334" y="204" fill="currentColor" font-size="14">C</text>'
  + '<text x="136" y="60" fill="var(--accent-2)" font-size="12">h�� x</text>'
  + '<text x="205" y="140" fill="var(--accent)" font-size="13">x</text>'
  + '<text x="140" y="80" fill="var(--accent)" font-size="13">x</text>'
  + '<text x="170" y="208" fill="currentColor" font-size="13">a</text>'
  + '</svg>';

const svgTrapDiag = '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="30,170 330,170 280,50 100,50" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<line x1="30" y1="170" x2="280" y2="50" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<line x1="330" y1="170" x2="100" y2="50" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<line x1="73.75" y1="95" x2="298.75" y2="95" stroke="var(--accent)" stroke-width="3"/>'
  + '<circle cx="186.25" cy="95" r="4" fill="var(--accent)"/>'
  + '<text x="182" y="88" fill="currentColor" font-size="14">O</text>'
  + '<text x="16" y="186" fill="currentColor" font-size="14">A</text><text x="334" y="186" fill="currentColor" font-size="14">B</text>'
  + '<text x="284" y="44" fill="currentColor" font-size="14">C</text><text x="86" y="44" fill="currentColor" font-size="14">D</text>'
  + '<text x="56" y="99" fill="var(--accent)" font-size="13">E</text><text x="304" y="99" fill="var(--accent)" font-size="13">F</text>'
  + '<text x="170" y="190" fill="currentColor" font-size="13">B</text><text x="186" y="44" fill="currentColor" font-size="13">b</text>'
  + '</svg>';

const svgPostes = '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">'
  + '<line x1="20" y1="180" x2="340" y2="180" stroke="currentColor" stroke-width="1.5"/>'
  + '<line x1="60" y1="180" x2="60" y2="40" stroke="var(--accent)" stroke-width="4"/>'
  + '<line x1="300" y1="180" x2="300" y2="100" stroke="var(--accent)" stroke-width="4"/>'
  + '<line x1="60" y1="40" x2="300" y2="180" stroke="currentColor" stroke-width="1.8"/>'
  + '<line x1="300" y1="100" x2="60" y2="180" stroke="currentColor" stroke-width="1.8"/>'
  + '<line x1="212.7" y1="129.1" x2="212.7" y2="180" stroke="var(--accent-2)" stroke-width="2.5" stroke-dasharray="5 3"/>'
  + '<circle cx="212.7" cy="129.1" r="4" fill="var(--accent-2)"/>'
  + '<text x="40" y="115" fill="currentColor" font-size="14">a</text><text x="308" y="145" fill="currentColor" font-size="14">b</text>'
  + '<text x="218" y="162" fill="var(--accent-2)" font-size="14">h</text>'
  + '<text x="20" y="40" fill="currentColor" font-size="12">P</text><text x="306" y="96" fill="currentColor" font-size="12">Q</text>'
  + '</svg>';

const svgHomotetia = '<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">'
  + '<line x1="20" y1="180" x2="160" y2="120" stroke="currentColor" stroke-dasharray="4 4"/>'
  + '<line x1="20" y1="180" x2="240" y2="160" stroke="currentColor" stroke-dasharray="4 4"/>'
  + '<line x1="20" y1="180" x2="180" y2="40" stroke="currentColor" stroke-dasharray="4 4"/>'
  + '<polygon points="90,150 130,170 100,110" fill="color-mix(in srgb, var(--accent) 22%, transparent)" stroke="var(--accent)" stroke-width="2.2"/>'
  + '<polygon points="160,120 240,160 180,40" fill="color-mix(in srgb, var(--accent-2) 14%, transparent)" stroke="var(--accent-2)" stroke-width="2.2"/>'
  + '<circle cx="20" cy="180" r="4" fill="currentColor"/><text x="8" y="196" fill="currentColor" font-size="14">O</text>'
  + '<text x="84" y="144" fill="currentColor" font-size="12">P</text><text x="126" y="186" fill="currentColor" font-size="12">Q</text><text x="92" y="106" fill="currentColor" font-size="12">R</text>'
  + '<text x="146" y="116" fill="currentColor" font-size="12">P��</text><text x="244" y="172" fill="currentColor" font-size="12">Q��</text><text x="184" y="38" fill="currentColor" font-size="12">R��</text>'
  + '<text x="200" y="100" fill="currentColor" font-size="13">k = 2</text>'
  + '</svg>';

const svgParalelaLado = '<svg viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="120,20 30,170 270,170" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<line x1="86.25" y1="76.25" x2="210" y2="76.25" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<text x="114" y="14" fill="currentColor" font-size="14">A</text><text x="16" y="184" fill="currentColor" font-size="14">B</text><text x="274" y="184" fill="currentColor" font-size="14">C</text>'
  + '<text x="68" y="76" fill="currentColor" font-size="14">D</text><text x="216" y="76" fill="currentColor" font-size="14">E</text>'
  + '<text x="88" y="50" fill="currentColor" font-size="12">3</text><text x="44" y="128" fill="currentColor" font-size="12">5</text><text x="140" y="186" fill="currentColor" font-size="12">16</text>'
  + '</svg>';

export default {
  id: 'semelhanca',
  titulo: 'Teorema de Tales e semelhança de triângulos',
  nivel: 2,
  duracao: 50,
  resumo: 'Segmentos proporcionais, o teorema de Tales, os casos de semelhança AA, LAL e LLL, a razão k entre comprimentos e k² entre áreas, homotetias e os problemas clássicos (sombras, quadrado inscrito, trapézios, postes).',
  objetivos: [
    'Enunciar e demonstrar o teorema de Tales e sua recíproca.',
    'Reconhecer triângulos semelhantes pelos casos AA, LAL e LLL, com a correspondência correta de vértices.',
    'Usar que comprimentos correspondentes estão na razão k e áreas na razão k².',
    'Resolver os problemas clássicos de semelhança cobrados no ENQ.',
    'Entender a homotetia como a "máquina" que produz figuras semelhantes.',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Mesma forma, outro tamanho', md: String.raw`Quando você amplia uma foto no celular, tudo cresce **na mesma proporção**: se a largura dobra, a altura dobra, o nariz dobra... e os ângulos continuam iguais (um rosto ampliado não fica "torto"). Essa é a ideia de **semelhança**: mesma forma, tamanho possivelmente diferente.

Mapas, maquetes, plantas de casas� tudo é semelhança. Uma planta na escala $1:100$ diz que cada comprimento real é $100$ vezes o do desenho.

Para trabalhar com isso precisamos de uma linguagem precisa: **razão** e **proporção** de segmentos. E de um teorema-chave, atribuído a Tales de Mileto, que conta a história de ter medido a altura de uma pirâmide usando apenas a sombra de um bastão.` },
    { tipo: 'definicao', titulo: 'Razão e segmentos proporcionais', md: String.raw`- A **razão** entre os segmentos $AB$ e $CD$ é o número $\dfrac{AB}{CD}$ (quociente das medidas, na mesma unidade� portanto não depende da unidade escolhida).
- Os segmentos $AB, CD$ são **proporcionais** a $EF, GH$ quando $\dfrac{AB}{CD} = \dfrac{EF}{GH}$.

**Propriedades úteis das proporções** (com denominadores não nulos): se $\dfrac{a}{b} = \dfrac{c}{d}$, então
$$ad = bc, \qquad \frac{a}{c} = \frac{b}{d}, \qquad \frac{a+b}{b} = \frac{c+d}{d}, \qquad \frac{a}{b} = \frac{a+c}{b+d}.$$
A terceira ("compor") e a quarta ("somar numeradores e denominadores") aparecem o tempo todo nas contas de Tales.` },
    { tipo: 'texto', titulo: 'Um feixe de paralelas cortado por duas retas', md: String.raw`Desenhe três (ou mais) retas paralelas $a$, $b$, $c$� um **feixe de paralelas**� e duas retas quaisquer $r$ e $s$ cortando todas elas (as **transversais**). Na reta $r$ aparecem os pontos $A, B, C$; na reta $s$, os pontos $A', B', C'$.

Os segmentos $AB$ e $A'B'$ geralmente **não** são iguais (a transversal $s$ pode estar mais inclinada). Mas uma coisa é preservada: a **proporção**. Se $AB$ é o dobro de $BC$, então $A'B'$ é o dobro de $B'C'$. É isso que o teorema de Tales afirma.` },
    { tipo: 'figura', svg: svgTales, legenda: 'Feixe de paralelas a, b, c cortado pelas transversais r e s. Tales: AB/BC = A��B��/B��C��.' },
    { tipo: 'teorema', titulo: 'Teorema de Tales', md: String.raw`Se um feixe de retas paralelas é cortado por duas transversais, então os segmentos determinados numa transversal são proporcionais aos segmentos correspondentes na outra:
$$\frac{AB}{BC} = \frac{A'B'}{B'C'} \qquad \left(\text{e também } \frac{AB}{AC} = \frac{A'B'}{A'C'}\right).$$`, prova: String.raw`A prova é feita em degraus.

**Degrau 1� segmentos iguais vão em segmentos iguais.** Suponha $AB = BC$. Pelos pontos $A$ e $B$ trace paralelas a $s$, que cortam $b$ em $P$ e $c$ em $Q$. Os quadriláteros $AA'B'P$ e $BB'C'Q$ são paralelogramos, logo $AP = A'B'$ e $BQ = B'C'$. Os triângulos $ABP$ e $BCQ$ têm $AB = BC$, ângulos correspondentes iguais em $A$ e $B$ (paralelas $AP \parallel BQ$ cortadas por $r$) e em $B$ e $C$ (paralelas $b \parallel c$). Por ALA são congruentes: $AP = BQ$. Logo $A'B' = B'C'$.

**Degrau 2� caso comensurável.** Suponha que exista um segmento $u$ que cabe um número inteiro de vezes em $AB$ e em $BC$: $AB = p\,u$ e $BC = q\,u$. Divida $AB$ em $p$ partes iguais a $u$ e $BC$ em $q$ partes, e por cada ponto de divisão trace uma paralela ao feixe. Pelo Degrau 1, todas as $p + q$ partes correspondentes em $s$ são iguais entre si, digamos a $u'$. Então $A'B' = p\,u'$ e $B'C' = q\,u'$, e
$$\frac{AB}{BC} = \frac{p}{q} = \frac{A'B'}{B'C'}.$$

**Degrau 3� caso incomensurável (comentário).** Se não existe tal $u$ (por exemplo, $AB/BC = \sqrt2$), aproximamos: divida $BC$ em $n$ partes iguais e marque quantas delas cabem em $AB$, digamos $m$, com $m \le n\cdot\frac{AB}{BC} < m+1$. Transportando as divisões para $s$ pelo Degrau 1, obtemos a mesma desigualdade para $\frac{A'B'}{B'C'}$. Assim as duas razões estão no mesmo intervalo $\left[\frac{m}{n}, \frac{m+1}{n}\right)$ de comprimento $\frac1n$, para **todo** $n$. Dois números que distam menos que $\frac1n$ para todo $n$ são iguais. $\blacksquare$

*Outra prova (por áreas):* também é possível demonstrar Tales comparando áreas de triângulos com mesma altura� essa é a abordagem de Euclides e aparece no módulo de Áreas.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1� Tales direto', md: String.raw`Três paralelas determinam, numa transversal, os segmentos $AB = x$ e $BC = x + 3$, e, na outra, $A'B' = 4$ e $B'C' = 6$. Calcule $AC$.`, solucao: String.raw`**Passo 1� montar a proporção.** $\dfrac{x}{x+3} = \dfrac{4}{6}$.

**Passo 2� multiplicar cruzado.** $6x = 4(x+3) = 4x + 12 \Rightarrow 2x = 12 \Rightarrow x = 6$.

**Passo 3� responder o que foi pedido.** $AB = 6$, $BC = 9$, logo $AC = 15$.

*Checagem:* $6/9 = 2/3 = 4/6$.` },
    { tipo: 'quiz', pergunta: String.raw`Três paralelas cortam a transversal $r$ em segmentos de $5$ cm e $8$ cm. Na transversal $s$, o segmento correspondente ao de $5$ cm mede $7{,}5$ cm. Quanto mede o outro?`, opcoes: ['10 cm', '10,5 cm', '12 cm', '13 cm'], correta: 2, explicacao: String.raw`$\dfrac{5}{8} = \dfrac{7{,}5}{y} \Rightarrow y = \dfrac{8\cdot 7{,}5}{5} = 12$ cm.` },
    { tipo: 'teorema', titulo: 'Tales no triângulo (e a recíproca)', md: String.raw`Num triângulo $ABC$, seja $D \in AB$ e $E \in AC$.
1. Se $DE \parallel BC$, então $\dfrac{AD}{DB} = \dfrac{AE}{EC}$ (equivalentemente, $\dfrac{AD}{AB} = \dfrac{AE}{AC}$).
2. **Recíproca:** se $\dfrac{AD}{AB} = \dfrac{AE}{AC}$, então $DE \parallel BC$.`, prova: String.raw`**(1)** Trace por $A$ a paralela a $BC$. As três retas paralelas (essa, $DE$ e $BC$) formam um feixe cortado pelas transversais $AB$ e $AC$. Por Tales, $\dfrac{AD}{DB} = \dfrac{AE}{EC}$.

**(2)** Pela paralela a $BC$ passando por $D$, ela corta $AC$ num ponto $E'$. Pela parte (1), $\dfrac{AE'}{AC} = \dfrac{AD}{AB} = \dfrac{AE}{AC}$, logo $AE' = AE$. Como $E$ e $E'$ estão ambos no segmento $AC$, a mesma distância de $A$, temos $E' = E$. Portanto $DE$ é a paralela: $DE \parallel BC$. $\blacksquare$

*Note o truque da recíproca:* construímos o objeto que "deveria" ser (a paralela), e mostramos que ele coincide com o dado. Esse argumento de **unicidade** é muito usado no ENQ.` },
    { tipo: 'widget', widget: 'TalesExplorador' },
    { tipo: 'definicao', titulo: 'Triângulos semelhantes', md: String.raw`Os triângulos $ABC$ e $A'B'C'$ são **semelhantes**, e escrevemos $\triangle ABC \sim \triangle A'B'C'$, quando, **nessa correspondência de vértices** $A \leftrightarrow A'$, $B \leftrightarrow B'$, $C \leftrightarrow C'$:
- os ângulos correspondentes são congruentes: $\hat A = \hat A'$, $\hat B = \hat B'$, $\hat C = \hat C'$;
- os lados correspondentes são proporcionais:
$$\frac{A'B'}{AB} = \frac{B'C'}{BC} = \frac{A'C'}{AC} = k.$$

O número $k > 0$ é a **razão de semelhança**. Se $k = 1$, os triângulos são congruentes. A ordem das letras importa: ela diz quem corresponde a quem.` },
    { tipo: 'figura', svg: svgSemelhantes, legenda: 'Triângulos semelhantes com razão k = 2: cada lado de A��B��C�� é o dobro do lado correspondente de ABC, e os ângulos são os mesmos.' },
    { tipo: 'teorema', titulo: 'Teorema fundamental da semelhança', md: String.raw`Toda reta paralela a um lado de um triângulo, que corta os outros dois lados (ou seus prolongamentos), determina um triângulo semelhante ao primeiro: se $D \in AB$, $E \in AC$ e $DE \parallel BC$, então $\triangle ADE \sim \triangle ABC$.`, prova: String.raw`**Ângulos.** $\hat A$ é comum. Como $DE \parallel BC$, os ângulos $A\hat DE$ e $A\hat BC$ são correspondentes, logo iguais; idem $A\hat ED = A\hat CB$.

**Lados.** Por Tales no triângulo, $\dfrac{AD}{AB} = \dfrac{AE}{AC}$. Falta a terceira razão. Por $E$ trace a paralela a $AB$, cortando $BC$ em $F$. O quadrilátero $DEFB$ é paralelogramo, logo $DE = BF$. Aplicando Tales agora com a paralela $EF \parallel AB$ e as transversais $CA$ e $CB$: $\dfrac{BF}{BC} = \dfrac{AE}{AC}$. Logo
$$\frac{DE}{BC} = \frac{BF}{BC} = \frac{AE}{AC} = \frac{AD}{AB}.$$
Ângulos iguais e lados proporcionais: $\triangle ADE \sim \triangle ABC$. $\blacksquare$` },
    { tipo: 'teorema', titulo: 'Caso AA (ângulo-ângulo)', md: String.raw`Se dois triângulos têm **dois ângulos** respectivamente congruentes, então são semelhantes.`, prova: String.raw`Sejam $\hat A = \hat A'$ e $\hat B = \hat B'$. Pela soma dos ângulos, também $\hat C = \hat C'$.

**Se $AB = A'B'$**, os triângulos são congruentes por ALA (semelhantes com $k = 1$).

**Senão**, suponha $A'B' < AB$ (o outro caso é simétrico). Marque $D$ em $AB$ com $AD = A'B'$ e trace por $D$ a paralela a $BC$, cortando $AC$ em $E$.

- Pelo teorema fundamental, $\triangle ADE \sim \triangle ABC$, e em particular $A\hat DE = \hat B$.
- Agora compare $\triangle ADE$ com $\triangle A'B'C'$: $AD = A'B'$, $\hat A = \hat A'$ e $A\hat DE = \hat B = \hat B'$. Por **ALA**, $\triangle ADE \cong \triangle A'B'C'$.

Logo $\triangle A'B'C'$ é congruente a um triângulo semelhante a $ABC$, e portanto $\triangle A'B'C' \sim \triangle ABC$. $\blacksquare$

*Estratégia que se repete:* "copiar" o triângulo menor dentro do maior, encostado num vértice, usar a paralela e depois um caso de **congruência**. As provas de LAL e LLL seguem o mesmo roteiro.` },
    { tipo: 'teorema', titulo: 'Casos LAL e LLL', md: String.raw`- **LAL:** se $\hat A = \hat A'$ e $\dfrac{A'B'}{AB} = \dfrac{A'C'}{AC}$ (dois lados proporcionais e o ângulo **entre eles** igual), então $\triangle ABC \sim \triangle A'B'C'$.
- **LLL:** se $\dfrac{A'B'}{AB} = \dfrac{B'C'}{BC} = \dfrac{A'C'}{AC}$, então $\triangle ABC \sim \triangle A'B'C'$.`, prova: String.raw`Seja $k$ a razão comum e suponha $k < 1$ (se $k = 1$ é congruência; se $k > 1$, troque os papéis). Marque $D \in AB$ com $AD = A'B' = k\,AB$ e $E \in AC$ com $AE = k\,AC$.

**LAL.** Como $\dfrac{AD}{AB} = \dfrac{AE}{AC} = k$, a **recíproca de Tales** dá $DE \parallel BC$, e o teorema fundamental dá $\triangle ADE \sim \triangle ABC$. Além disso $AD = A'B'$, $AE = A'C'$ e $\hat A = \hat A'$: por **LAL** (congruência), $\triangle ADE \cong \triangle A'B'C'$. Logo $\triangle A'B'C' \sim \triangle ABC$.

**LLL.** Com o mesmo $D$ e $E$, novamente $DE \parallel BC$ e $\triangle ADE \sim \triangle ABC$ com razão $k$; então $DE = k\,BC = B'C'$. Agora $\triangle ADE$ e $\triangle A'B'C'$ têm os três lados iguais: por **LLL** (congruência) são congruentes, e segue $\triangle A'B'C' \sim \triangle ABC$. $\blacksquare$` },
    { tipo: 'atencao', md: String.raw`**Duas armadilhas clássicas:**
1. **Correspondência errada.** Num par de triângulos semelhantes, o lado oposto ao ângulo $\alpha$ corresponde ao lado oposto ao ângulo $\alpha$ no outro. Antes de montar a proporção, **identifique os ângulos iguais** e escreva a semelhança com os vértices na ordem certa.
2. **LLA não é caso de semelhança.** Dois lados proporcionais e um ângulo **não compreendido** entre eles não garantem semelhança (assim como LLA não garante congruência).` },
    { tipo: 'quiz', pergunta: 'Qual das condições abaixo NÃO garante que dois triângulos sejam semelhantes?', opcoes: ['Dois pares de ângulos congruentes', 'Os três pares de lados proporcionais', 'Dois pares de lados proporcionais e um ângulo não compreendido entre eles congruente', 'Dois pares de lados proporcionais e o ângulo compreendido congruente'], correta: 2, explicacao: 'Essa é a configuração LLA, que admite dois triângulos não semelhantes. As outras são, respectivamente, os casos AA, LLL e LAL.' },
    { tipo: 'exemplo', titulo: 'Exemplo 2� a sombra de Tales', md: String.raw`Num mesmo instante, um bastão vertical de $2$ m projeta uma sombra de $1{,}5$ m, e um prédio projeta uma sombra de $12$ m. Qual a altura do prédio?`, solucao: String.raw`**Modelo.** Os raios de sol são (praticamente) paralelos. Bastão e prédio são verticais, sombra no chão horizontal. Formam-se dois triângulos retângulos com o mesmo ângulo de inclinação do sol.

**Semelhança.** Ângulo reto igual e ângulo do sol igual: caso **AA**.

**Proporção.** altura/sombra é a mesma nos dois: $\dfrac{H}{12} = \dfrac{2}{1{,}5}$, logo $H = \dfrac{24}{1{,}5} = 16$ m.` },
    { tipo: 'teorema', titulo: 'Razão entre elementos e razão entre áreas', md: String.raw`Se $\triangle ABC \sim \triangle A'B'C'$ com razão $k$, então:
1. a razão entre **quaisquer** elementos lineares correspondentes (alturas, medianas, bissetrizes, perímetros, raios das circunferências inscrita e circunscrita) também é $k$;
2. a razão entre as **áreas** é $k^2$.`, prova: String.raw`**Alturas.** Sejam $H$ e $H'$ os pés das alturas por $C$ e $C'$. Os triângulos $AHC$ e $A'H'C'$ são retângulos em $H$ e $H'$ e têm $\hat A = \hat A'$: pelo caso **AA**, são semelhantes, logo $\dfrac{C'H'}{CH} = \dfrac{A'C'}{AC} = k$. (Medianas e bissetrizes saem de modo análogo, com LAL.)

**Perímetro.** $A'B' + B'C' + C'A' = k\,AB + k\,BC + k\,CA = k\,(AB + BC + CA)$.

**Áreas.** Usando base e altura correspondentes:
$$\frac{S'}{S} = \frac{\tfrac12\, A'B'\cdot C'H'}{\tfrac12\, AB \cdot CH} = \frac{A'B'}{AB}\cdot\frac{C'H'}{CH} = k \cdot k = k^2. \qquad \blacksquare$$

*Generalização:* para polígonos semelhantes (que se decompõem em triângulos semelhantes), as áreas também ficam na razão $k^2$; para sólidos semelhantes, os volumes ficam na razão $k^3$.` },
    { tipo: 'widget', widget: 'SemelhancaEscala' },
    { tipo: 'quiz', pergunta: String.raw`Dois triângulos semelhantes têm áreas $25$ e $49$. Se o perímetro do menor é $30$, o perímetro do maior é:`, opcoes: ['42', '45', '58,8', '70'], correta: 0, explicacao: String.raw`$k^2 = \dfrac{49}{25} \Rightarrow k = \dfrac{7}{5}$. Perímetro: $30 \cdot \dfrac75 = 42$. Cuidado: perímetro escala com $k$, não com $k^2$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 3� quadrado inscrito num triângulo', md: String.raw`Um triângulo tem base $BC = a$ e altura relativa $h$. Um quadrado tem um lado sobre $BC$ e os outros dois vértices sobre $AB$ e $AC$. Mostre que o lado do quadrado é $x = \dfrac{ah}{a+h}$ e calcule-o para $a = 12$, $h = 8$.`, solucao: String.raw`**Passo 1� o triângulo de cima.** O lado superior do quadrado é paralelo a $BC$, então ele recorta um triângulo pequeno com vértice $A$, **semelhante** ao triângulo $ABC$ (teorema fundamental).

**Passo 2� elementos correspondentes.** No triângulo pequeno, a "base" é o lado do quadrado, $x$, e a altura é $h - x$ (a altura total menos a altura do quadrado).

**Passo 3� proporção (razão entre base e altura é a mesma).**
$$\frac{x}{a} = \frac{h - x}{h} \;\Rightarrow\; xh = ah - ax \;\Rightarrow\; x(a + h) = ah \;\Rightarrow\; x = \frac{ah}{a+h}.$$

**Passo 4� números.** $x = \dfrac{12\cdot 8}{20} = \dfrac{96}{20} = 4{,}8$.

*Curiosidade:* $\dfrac{1}{x} = \dfrac1a + \dfrac1h$� uma "média harmônica" disfarçada.` },
    { tipo: 'figura', svg: svgQuadradoInscrito, legenda: 'Quadrado de lado x inscrito no triângulo: o triângulo acima do quadrado é semelhante a ABC, com base x e altura h�� x.' },
    { tipo: 'exemplo', titulo: 'Exemplo 4� as diagonais do trapézio', md: String.raw`No trapézio $ABCD$ de bases $AB = B$ e $CD = b$, as diagonais se cortam em $O$. Pela paralela às bases passando por $O$ obtém-se o segmento $EF$ (com $E \in AD$, $F \in BC$). Prove que $O$ divide cada diagonal na razão $B : b$ e que $EF = \dfrac{2Bb}{B+b}$.`, solucao: String.raw`**Passo 1� triângulos opostos.** $\triangle OAB \sim \triangle OCD$ por **AA**: os ângulos em $O$ são opostos pelo vértice, e $O\hat AB = O\hat CD$ (alternos internos, $AB \parallel CD$). A razão é $\dfrac{AB}{CD} = \dfrac{B}{b}$. Logo $\dfrac{OA}{OC} = \dfrac{OB}{OD} = \dfrac{B}{b}$.

**Passo 2� o pedaço $EO$.** No triângulo $DAB$, $EO \parallel AB$, então $\triangle DEO \sim \triangle DAB$ e
$$\frac{EO}{B} = \frac{DO}{DB} = \frac{b}{B+b}$$
(pois $DO : OB = b : B$, logo $DO$ é a fração $\frac{b}{B+b}$ de $DB$). Assim $EO = \dfrac{Bb}{B+b}$.

**Passo 3� o pedaço $OF$.** No triângulo $CAB$, $OF \parallel AB$: $\dfrac{OF}{B} = \dfrac{CO}{CA} = \dfrac{b}{B+b}$, logo $OF = \dfrac{Bb}{B+b}$ também. ($O$ é o ponto médio de $EF$!)

**Passo 4.** $EF = EO + OF = \dfrac{2Bb}{B+b}$, a **média harmônica** das bases. Para $B = 10$, $b = 6$: $EF = \dfrac{120}{16} = 7{,}5$.` },
    { tipo: 'figura', svg: svgTrapDiag, legenda: 'Pelo encontro O das diagonais, a paralela às bases determina EF = 2Bb/(B + b), e O é ponto médio de EF.' },
    { tipo: 'exemplo', titulo: 'Exemplo 5 (nível ENQ)� os postes e os fios', md: String.raw`Dois postes verticais de alturas $a$ e $b$ estão fincados num terreno plano. Um fio liga o topo de cada poste à base do outro. Mostre que a altura $h$ do cruzamento dos fios em relação ao chão satisfaz
$$\frac1h = \frac1a + \frac1b,$$
**independentemente da distância entre os postes**. Calcule $h$ para $a = 6$ m e $b = 3$ m.`, solucao: String.raw`Seja $d$ a distância entre os postes e $X$ o pé da perpendicular baixada do cruzamento ao chão; chame $u$ a distância de $X$ à base do poste de altura $a$, e $v = d - u$ a distância à base do outro.

**Semelhança 1.** O fio que sai do topo do poste $a$ vai até a base do poste $b$. O triângulo (cruzamento, $X$, base do poste $b$) é semelhante ao triângulo (topo de $a$, base de $a$, base de $b$) por AA (ângulo reto e ângulo comum na base de $b$):
$$\frac{h}{a} = \frac{v}{d}.$$

**Semelhança 2.** Do mesmo modo, com o outro fio:
$$\frac{h}{b} = \frac{u}{d}.$$

**Somando:** $\dfrac{h}{a} + \dfrac{h}{b} = \dfrac{u + v}{d} = 1$, isto é, $\dfrac1h = \dfrac1a + \dfrac1b$. A distância $d$ sumiu!

**Números:** $\dfrac1h = \dfrac16 + \dfrac13 = \dfrac12$, logo $h = 2$ m.` },
    { tipo: 'figura', svg: svgPostes, legenda: 'Postes de alturas a e b: o cruzamento dos fios fica à altura h com 1/h = 1/a + 1/b, seja qual for a distância entre os postes.' },
    { tipo: 'definicao', titulo: 'Homotetia: a máquina de fazer figuras semelhantes', md: String.raw`Fixe um ponto $O$ (o **centro**) e um número real $k \ne 0$ (a **razão**). A **homotetia** de centro $O$ e razão $k$ leva cada ponto $P$ ao ponto $P'$ da reta $OP$ tal que
$$\overrightarrow{OP'} = k\,\overrightarrow{OP}.$$
- Se $k > 0$, $P'$ fica do mesmo lado que $P$ em relação a $O$; se $k < 0$, do lado oposto.
- Toda homotetia leva retas em retas **paralelas**, preserva ângulos e multiplica comprimentos por $|k|$ (e áreas por $k^2$).

Por isso a imagem de uma figura por uma homotetia é **semelhante** a ela. Reciprocamente, dois triângulos semelhantes com lados correspondentes paralelos (e não congruentes por translação) são sempre homotéticos: as retas que ligam vértices correspondentes passam todas por um mesmo ponto� o centro.` },
    { tipo: 'figura', svg: svgHomotetia, legenda: 'Homotetia de centro O e razão 2: cada ponto é levado ao dobro da distância a O, sobre a mesma semirreta. O triângulo P��Q��R�� é semelhante a PQR, com lados paralelos.' },
    { tipo: 'dica', md: String.raw`**Roteiro para problemas de semelhança no ENQ:**
1. Procure **paralelas** (geram ângulos iguais) e **ângulos retos** ou **opostos pelo vértice**.
2. Ache dois ângulos iguais�� caso **AA** (o mais usado, de longe).
3. Escreva a semelhança com os vértices na ordem certa: $\triangle ABC \sim \triangle DEF$.
4. Só então monte a proporção, lado oposto a ângulo igual com lado oposto a ângulo igual.
5. Lembre: comprimentos $\times k$, áreas $\times k^2$, volumes $\times k^3$.` },
  ],
  pontosChave: [
    { ideia: 'Teorema de Tales: feixe de paralelas cortado por transversais determina segmentos proporcionais', termos: ['tales', 'feixe de paralelas', 'transversais', 'proporciona'] },
    { ideia: 'Paralela a um lado do triângulo divide os outros dois lados proporcionalmente, e vale a recíproca', termos: ['paralela a um lado', 'reciproca', 'ad/db', 'divide proporcionalmente'] },
    { ideia: 'Triângulos semelhantes: ângulos correspondentes iguais e lados correspondentes proporcionais com razão k', termos: ['semelhan', 'razao de semelhanca', 'lados proporcionais', 'angulos iguais'] },
    { ideia: 'Casos de semelhança AA, LAL e LLL (LLA não é caso)', termos: ['aa', 'lal', 'lll', 'angulo-angulo', 'casos de semelhanca'] },
    { ideia: 'Elementos lineares correspondentes (alturas, perímetros) estão na razão k e áreas na razão k²', termos: ['k^2', 'k²', 'razao das areas', 'quadrado da razao', 'perimetro'] },
    { ideia: 'Homotetia de centro O e razão k produz figuras semelhantes com lados paralelos', termos: ['homotetia', 'centro', 'razao k'] },
    { ideia: 'Problemas clássicos: quadrado inscrito x = ah/(a+h), segmento pelas diagonais do trapézio 2Bb/(B+b), postes 1/h = 1/a + 1/b', termos: ['quadrado inscrito', 'media harmonica', '2bb/(b+b)', '1/h', 'postes'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Segmentos proporcionais', md: String.raw`$AB, CD$ proporcionais a $EF, GH$ se $\frac{AB}{CD} = \frac{EF}{GH}$.` },
      { nome: 'Triângulos semelhantes', md: String.raw`$\triangle ABC \sim \triangle A'B'C'$: ângulos correspondentes iguais e $\frac{A'B'}{AB} = \frac{B'C'}{BC} = \frac{A'C'}{AC} = k$.` },
      { nome: 'Razão de semelhança', md: String.raw`O fator $k > 0$; $k = 1$ é congruência.` },
      { nome: 'Homotetia', md: String.raw`Centro $O$, razão $k \neq 0$: $P \mapsto P'$ com $\overrightarrow{OP'} = k\,\overrightarrow{OP}$.` },
      { nome: 'Média harmônica', md: String.raw`$H(a,b) = \dfrac{2ab}{a+b}$, isto é, $\dfrac{2}{H} = \dfrac1a + \dfrac1b$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Tales', md: String.raw`Feixe de paralelas cortado por $r$ e $s$: $\frac{AB}{BC} = \frac{A'B'}{B'C'}$.` },
      { tipo: 'Corolário', nome: 'Tales no triângulo', md: String.raw`$DE \parallel BC \iff \frac{AD}{AB} = \frac{AE}{AC}$ (com $D \in AB$, $E \in AC$).` },
      { tipo: 'Teorema', nome: 'Fundamental da semelhança', md: String.raw`Paralela a um lado corta um triângulo semelhante ao original.` },
      { tipo: 'Critério', nome: 'AA', md: String.raw`Dois ângulos iguais $\Rightarrow$ semelhantes.` },
      { tipo: 'Critério', nome: 'LAL', md: String.raw`$\hat A = \hat A'$ e $\frac{A'B'}{AB} = \frac{A'C'}{AC}$ $\Rightarrow$ semelhantes.` },
      { tipo: 'Critério', nome: 'LLL', md: String.raw`Três lados proporcionais $\Rightarrow$ semelhantes.` },
      { tipo: 'Propriedade', nome: 'Elementos lineares', md: String.raw`Alturas, medianas, bissetrizes, perímetros, raios: razão $k$.` },
      { tipo: 'Propriedade', nome: 'Áreas e volumes', md: String.raw`Áreas na razão $k^2$; volumes de sólidos semelhantes na razão $k^3$.` },
      { tipo: 'Fórmula', nome: 'Quadrado inscrito', md: String.raw`Lado sobre a base $a$, altura $h$: $x = \dfrac{ah}{a+h}$.` },
      { tipo: 'Fórmula', nome: 'Trapézio', md: String.raw`Diagonais se cortam na razão $B:b$; paralela pelo encontro: $EF = \dfrac{2Bb}{B+b}$.` },
      { tipo: 'Fórmula', nome: 'Postes cruzados', md: String.raw`$\dfrac1h = \dfrac1a + \dfrac1b$ (independe da distância).` },
    ],
    dicas: [
      String.raw`Paralelas, ângulos retos e opostos pelo vértice são as fontes de ângulos iguais: procure-os para usar AA.`,
      String.raw`Escreva a semelhança com a ordem certa de vértices antes de montar a proporção.`,
      String.raw`Recíproca de Tales: construa a paralela e use unicidade.`,
      String.raw`Dada razão de áreas, tire a raiz para obter $k$ antes de comparar comprimentos.`,
    ],
    erros: [
      String.raw`LLA não é caso de semelhança.`,
      String.raw`Perímetro escala com $k$, área com $k^2$: não confunda.`,
      String.raw`Em Tales, $\frac{AD}{DB} = \frac{AE}{EC}$, mas $\frac{AD}{DB} \neq \frac{DE}{BC}$; para $DE$ use $\frac{AD}{AB} = \frac{DE}{BC}$.`,
      String.raw`Trocar a correspondência de lados (comparar lado oposto a $\alpha$ com lado oposto a $\beta$).`,
    ],
  },
  questoes: [
    { id: 'ge-sem-q01', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Três retas paralelas cortam a transversal $r$ determinando segmentos de $4$ cm e $6$ cm, e a transversal $s$ determinando segmentos de $x$ cm e $9$ cm (nessa ordem). Calcule $x$.`, figura: svgTales, resposta: 6, solucao: String.raw`$\dfrac{4}{6} = \dfrac{x}{9} \Rightarrow x = 6$.` },
    { id: 'ge-sem-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Num mesmo instante, um poste de $2$ m projeta sombra de $1{,}5$ m e um edifício projeta sombra de $12$ m. Qual a altura do edifício, em metros?`, resposta: 16, solucao: String.raw`Triângulos semelhantes (AA): $\dfrac{H}{12} = \dfrac{2}{1{,}5} \Rightarrow H = 16$ m.` },
    { id: 'ge-sem-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`Dois triângulos são semelhantes com razão de semelhança $3$. A razão entre suas áreas é:`, opcoes: ['3', '6', '9', '27', String.raw`$\sqrt3$`], correta: 2, solucao: String.raw`Áreas na razão $k^2 = 9$.` },
    { id: 'ge-sem-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um triângulo tem base $12$ e altura relativa a essa base $8$. Um quadrado tem um lado sobre essa base e os outros dois vértices sobre os demais lados do triângulo. Qual a medida do lado do quadrado?`, figura: svgQuadradoInscrito, resposta: 4.8, tolerancia: 0.01, solucao: String.raw`$x = \dfrac{ah}{a+h} = \dfrac{96}{20} = 4{,}8$.` },
    { id: 'ge-sem-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um trapézio tem bases $10$ e $6$. Pelo ponto de encontro das diagonais traça-se a paralela às bases, limitada pelos lados não paralelos. Quanto mede esse segmento?`, figura: svgTrapDiag, resposta: 7.5, tolerancia: 0.01, solucao: String.raw`$EF = \dfrac{2\cdot10\cdot6}{16} = 7{,}5$.` },
    { id: 'ge-sem-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Um triângulo de lados $6$, $8$ e $10$ é semelhante a um triângulo de perímetro $60$. O maior lado deste último mede:`, opcoes: ['20', '24', '25', '30', '36'], correta: 2, solucao: String.raw`Perímetro original $24$, logo $k = 60/24 = 2{,}5$ e o maior lado é $10 \cdot 2{,}5 = 25$.` },
    { id: 'ge-sem-q07', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`No triângulo $ABC$ da figura, $DE \parallel BC$, $AD = 3$, $DB = 5$ e $BC = 16$. Calcule $DE$.`, figura: svgParalelaLado, resposta: 6, solucao: String.raw`$\triangle ADE \sim \triangle ABC$ com razão $\dfrac{AD}{AB} = \dfrac{3}{8}$. Logo $DE = \dfrac38\cdot16 = 6$.` },
    { id: 'ge-sem-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: 'Qual das condições abaixo NÃO é um caso de semelhança de triângulos?', opcoes: ['AA', 'LAL', 'LLL', 'LLA', 'dois ângulos iguais e um lado qualquer proporcional'], correta: 3, solucao: String.raw`LLA (dois lados proporcionais e ângulo não compreendido) não garante semelhança. A última opção contém AA, que já basta.` },
    { id: 'ge-sem-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Dois triângulos semelhantes têm áreas $25\ \text{cm}^2$ e $49\ \text{cm}^2$. O perímetro do menor é $30$ cm. Qual o perímetro do maior, em cm?`, resposta: 42, solucao: String.raw`$k = \sqrt{49/25} = 7/5$; perímetro $30 \cdot 7/5 = 42$ cm.` },
    { id: 'ge-sem-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Um triângulo tem altura $10$ relativa à base. Uma reta paralela à base divide o triângulo em duas regiões de mesma área. A distância dessa reta ao vértice oposto à base é:`, opcoes: [String.raw`$5$`, String.raw`$5\sqrt2$`, String.raw`$\dfrac{10}{3}$`, String.raw`$10 - 5\sqrt2$`, String.raw`$2\sqrt5$`], correta: 1, solucao: String.raw`O triângulo de cima é semelhante ao todo e tem metade da área: $k^2 = \tfrac12$, $k = \tfrac{1}{\sqrt2}$. Sua altura é $\dfrac{10}{\sqrt2} = 5\sqrt2 \approx 7{,}07$.` },
    { id: 'ge-sem-q11', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Dois postes verticais de $6$ m e $3$ m estão num terreno plano. Fios ligam o topo de cada um à base do outro. A que altura do chão, em metros, os fios se cruzam?`, figura: svgPostes, resposta: 2, solucao: String.raw`$\dfrac1h = \dfrac16 + \dfrac13 = \dfrac12 \Rightarrow h = 2$ m (independe da distância entre os postes).` },
    { id: 'ge-sem-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Os triângulos $ABC$ e $DEF$ têm $\hat A = \hat D$, $AB = 4$, $AC = 6$, $DE = 6$ e $DF = 9$. Sabendo que $BC = 5$, calcule $EF$.`, resposta: 7.5, tolerancia: 0.01, solucao: String.raw`$\dfrac{DE}{AB} = \dfrac{DF}{AC} = \dfrac32$ e $\hat A = \hat D$: caso LAL, $\triangle ABC \sim \triangle DEF$ com $k = 3/2$. Logo $EF = \tfrac32 \cdot 5 = 7{,}5$.` },
    { id: 'ge-sem-q13', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Três paralelas determinam numa transversal os segmentos $AB = x$ e $BC = x + 3$, e na outra $A'B' = 4$ e $B'C' = 6$. Calcule $AC$.`, resposta: 15, solucao: String.raw`$\dfrac{x}{x+3} = \dfrac46 \Rightarrow 6x = 4x + 12 \Rightarrow x = 6$; $AC = 6 + 9 = 15$.` },
    { id: 'ge-sem-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Uma figura plana de área $5$ é transformada por uma homotetia de razão $-3$. A área da figura obtida é:`, opcoes: ['-15', '15', '45', '-45', '135'], correta: 2, solucao: String.raw`Comprimentos multiplicam por $|k| = 3$, áreas por $k^2 = 9$: $5\cdot9 = 45$. O sinal de $k$ só indica o lado em relação ao centro.` },
    { id: 'ge-sem-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Prove o caso AA de semelhança: se $\hat A = \hat A'$ e $\hat B = \hat B'$, então $\triangle ABC \sim \triangle A'B'C'$. Você pode usar o teorema fundamental (paralela a um lado determina triângulo semelhante) e os casos de congruência.`, solucao: String.raw`Se $AB = A'B'$, ALA dá congruência. Senão, digamos $A'B' < AB$: marque $D \in AB$ com $AD = A'B'$ e trace por $D$ a paralela a $BC$, cortando $AC$ em $E$. Pelo teorema fundamental $\triangle ADE \sim \triangle ABC$ e $A\hat DE = \hat B$ (correspondentes). Então $\triangle ADE$ e $\triangle A'B'C'$ têm $AD = A'B'$, $\hat A = \hat A'$ e $A\hat DE = \hat B = \hat B'$: por ALA são congruentes. Logo $\triangle A'B'C' \cong \triangle ADE \sim \triangle ABC$, e $\triangle A'B'C' \sim \triangle ABC$.`, rubrica: ['0,25: trata o caso AB = A��B�� (ou supõe sem perda A��B�� < AB)', '0,25: constrói D e a paralela DE, obtendo ADE ~ ABC', '0,25: prova ADE�� A��B��C�� por ALA', '0,25: conclui a semelhança por transitividade'] },
    { id: 'ge-sem-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Sejam $\triangle ABC \sim \triangle A'B'C'$ com razão $k$. Prove que a razão entre as alturas relativas aos lados $AB$ e $A'B'$ é $k$ e que a razão entre as áreas é $k^2$.`, solucao: String.raw`Sejam $H, H'$ os pés das alturas por $C, C'$. Os triângulos $AHC$ e $A'H'C'$ são retângulos em $H, H'$ e têm $\hat A = \hat A'$ (se $\hat A$ for obtuso, use o suplemento, também igual); por AA são semelhantes, logo $\dfrac{C'H'}{CH} = \dfrac{A'C'}{AC} = k$. Então $\dfrac{S'}{S} = \dfrac{\frac12 A'B'\cdot C'H'}{\frac12 AB\cdot CH} = k\cdot k = k^2$.`, rubrica: ['0,25: identifica os triângulos retângulos AHC e A��H��C��', '0,25: justifica a semelhança por AA e conclui razão k das alturas', '0,5: calcula a razão das áreas e obtém k²'] },
    { id: 'ge-sem-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25, enunciado: String.raw`No trapézio $ABCD$, de bases $AB = B$ e $CD = b$, as diagonais se cortam em $O$. A paralela às bases por $O$ encontra $AD$ em $E$ e $BC$ em $F$.`, figura: svgTrapDiag, itens: [
      { enunciado: String.raw`(a) Prove que $\dfrac{OA}{OC} = \dfrac{OB}{OD} = \dfrac{B}{b}$.`, valor: 0.5, solucao: String.raw`$\triangle OAB \sim \triangle OCD$ por AA: ângulos opostos pelo vértice em $O$ e $O\hat AB = O\hat CD$ (alternos internos, $AB \parallel CD$). A razão é $AB/CD = B/b$.` },
      { enunciado: String.raw`(b) Prove que $EO = OF = \dfrac{Bb}{B+b}$ e conclua que $EF = \dfrac{2Bb}{B+b}$.`, valor: 0.75, solucao: String.raw`Por (a), $\dfrac{DO}{DB} = \dfrac{b}{B+b}$ e $\dfrac{CO}{CA} = \dfrac{b}{B+b}$. Como $EO \parallel AB$, $\triangle DEO \sim \triangle DAB$, logo $EO = B\cdot\dfrac{DO}{DB} = \dfrac{Bb}{B+b}$. Como $OF \parallel AB$, $\triangle COF \sim \triangle CAB$, logo $OF = B\cdot\dfrac{CO}{CA} = \dfrac{Bb}{B+b}$. Somando, $EF = \dfrac{2Bb}{B+b}$.` },
    ], solucao: String.raw`Semelhanças por AA geradas pelas paralelas; o segmento é a média harmônica das bases.`, rubrica: ['(a) 0,25: justifica a semelhança OAB ~ OCD; 0,25: conclui as razões', '(b) 0,25: obtém DO/DB = b/(B+b); 0,25: calcula EO por semelhança; 0,25: calcula OF e conclui EF'] },
    { id: 'ge-sem-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Um triângulo $ABC$ tem base $BC = a$ e altura relativa $h$. Um quadrado $PQRS$ tem o lado $RS$ sobre $BC$, $P \in AB$ e $Q \in AC$. Prove que o lado do quadrado mede $\dfrac{ah}{a+h}$.`, figura: svgQuadradoInscrito, solucao: String.raw`Seja $x$ o lado. Como $PQ \parallel BC$, $\triangle APQ \sim \triangle ABC$ (teorema fundamental). A altura de $APQ$ relativa a $PQ$ é $h - x$ (a altura de $ABC$ menos a do quadrado, ambas perpendiculares a $BC$). Razão entre altura e base é preservada: $\dfrac{x}{a} = \dfrac{h-x}{h}$, logo $xh = ah - ax$ e $x = \dfrac{ah}{a+h}$.`, rubrica: ['0,25: identifica APQ ~ ABC justificando pelo paralelismo', '0,25: determina a altura h�� x do triângulo menor', '0,25: monta a proporção correta', '0,25: resolve e obtém x = ah/(a+h)'] },
    { id: 'ge-sem-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Num triângulo $ABC$, $D \in AB$ e $E \in AC$ são tais que $\dfrac{AD}{AB} = \dfrac{AE}{AC}$. Prove que $DE \parallel BC$ (recíproca do teorema de Tales), usando apenas a forma direta do teorema.`, solucao: String.raw`Pela paralela a $BC$ passando por $D$; ela corta $AC$ num ponto $E'$ (entre $A$ e $C$). Pela forma direta, $\dfrac{AE'}{AC} = \dfrac{AD}{AB} = \dfrac{AE}{AC}$, então $AE' = AE$. Como $E$ e $E'$ estão no segmento $AC$ à mesma distância de $A$, $E = E'$. Logo $DE$ é a paralela a $BC$ por $D$.`, rubrica: ['0,25: constrói a paralela por D e o ponto E��', '0,25: aplica a forma direta de Tales', '0,25: conclui AE�� = AE', '0,25: usa a unicidade para concluir E = E�� e o paralelismo'] },
  ],
};
