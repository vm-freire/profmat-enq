export default {
  id: 'funcoes-conceito',
  titulo: 'Funções: conceito, composição e inversa',
  nivel: 2,
  duracao: 50,
  resumo: 'O que é uma função, domínio e imagem, funções injetivas, sobrejetivas e bijetivas, composição, inversa e monotonia.',
  objetivos: [
    'Reconhecer quando uma correspondência é (ou não é) uma função.',
    'Determinar domínio, contradomínio e imagem, inclusive o domínio natural de uma fórmula.',
    'Classificar funções em injetivas, sobrejetivas e bijetivas e provar essas propriedades.',
    'Compor funções e calcular a inversa de uma bijeção.',
    'Relacionar monotonia estrita com injetividade e o gráfico da inversa com a reta y = x.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Uma máquina que nunca hesita',
      md: String.raw`Pense numa máquina de refrigerante. Você aperta o botão "B3" e sai **sempre** a mesma lata. Apertar o mesmo botão duas vezes nunca dá latas diferentes. Isso é, no fundo, o que é uma **função**: uma regra que, para cada entrada, devolve **uma única** saída.

Repare em duas coisas:

- Todo botão da máquina precisa funcionar (cada entrada tem saída).
- Um botão não pode "ficar em dúvida" entre duas latas (a saída é única).

Já o contrário pode acontecer sem problema: dois botões diferentes podem dar a mesma lata. E pode haver latas no estoque que nenhum botão entrega. Guarde essas duas observações: elas vão virar as ideias de **injetiva** e **sobrejetiva**.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Função',
      md: String.raw`Sejam $A$ e $B$ conjuntos não vazios. Uma **função** $f: A \to B$ é uma regra que associa a **cada** elemento $x \in A$ um **único** elemento $f(x) \in B$.

- $A$ é o **domínio** de $f$;
- $B$ é o **contradomínio** de $f$;
- $f(x)$ é a **imagem de $x$** (ou o valor de $f$ em $x$).

Uma função é composta por **três** dados: domínio, contradomínio e regra. Mudar qualquer um deles muda a função. Por exemplo, $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$ e $g: [0, +\infty) \to [0, +\infty)$, $g(x) = x^2$ têm a mesma fórmula, mas são funções **diferentes** (e, como veremos, com propriedades diferentes).`,
    },
    {
      tipo: 'figura',
      svg: '<svg viewBox="0 0 520 210" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="80" cy="105" rx="45" ry="80"/><ellipse cx="220" cy="105" rx="45" ry="80"/><ellipse cx="320" cy="105" rx="45" ry="80"/><ellipse cx="460" cy="105" rx="45" ry="80"/></g><g fill="currentColor"><text x="80" y="20" text-anchor="middle" font-size="14">A</text><text x="220" y="20" text-anchor="middle" font-size="14">B</text><text x="320" y="20" text-anchor="middle" font-size="14">A</text><text x="460" y="20" text-anchor="middle" font-size="14">B</text><text x="80" y="65" text-anchor="middle">1</text><text x="80" y="110" text-anchor="middle">2</text><text x="80" y="155" text-anchor="middle">3</text><text x="220" y="65" text-anchor="middle">a</text><text x="220" y="110" text-anchor="middle">b</text><text x="220" y="155" text-anchor="middle">c</text><text x="320" y="65" text-anchor="middle">1</text><text x="320" y="110" text-anchor="middle">2</text><text x="320" y="155" text-anchor="middle">3</text><text x="460" y="65" text-anchor="middle">a</text><text x="460" y="110" text-anchor="middle">b</text><text x="460" y="155" text-anchor="middle">c</text><text x="150" y="200" text-anchor="middle" font-size="13">é função</text><text x="390" y="200" text-anchor="middle" font-size="13">não é função</text></g><g stroke="var(--accent)" stroke-width="2" fill="none"><line x1="90" y1="60" x2="208" y2="60"/><line x1="90" y1="105" x2="208" y2="60"/><line x1="90" y1="150" x2="208" y2="150"/></g><g stroke="var(--accent-2)" stroke-width="2" fill="none"><line x1="330" y1="60" x2="448" y2="60"/><line x1="330" y1="60" x2="448" y2="105"/><line x1="330" y1="105" x2="448" y2="150"/></g></svg>',
      legenda: 'À esquerda, cada elemento de A tem exatamente uma flecha: é função (mesmo com b sem flecha chegando e com duas flechas chegando em a). À direita, 1 tem duas flechas e 3 não tem nenhuma: não é função.',
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Sejam $A = \{1, 2, 3\}$ e $B = \{a, b\}$. Qual das correspondências abaixo é uma função de $A$ em $B$?`,
      opcoes: [
        String.raw`$1 \mapsto a$, $2 \mapsto b$`,
        String.raw`$1 \mapsto a$, $1 \mapsto b$, $2 \mapsto a$, $3 \mapsto b$`,
        String.raw`$1 \mapsto a$, $2 \mapsto a$, $3 \mapsto a$`,
        String.raw`$a \mapsto 1$, $b \mapsto 2$`,
      ],
      correta: 2,
      explicacao: String.raw`Na primeira, o 3 ficou sem imagem. Na segunda, o 1 tem duas imagens. A quarta vai de $B$ em $A$. A terceira é uma função (constante): cada elemento de $A$ tem exatamente uma imagem — não importa que todos caiam em $a$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Imagem e domínio natural',
      md: String.raw`A **imagem** (ou conjunto imagem) de $f: A \to B$ é o conjunto dos valores efetivamente atingidos:
$$\operatorname{Im}(f) = f(A) = \{ f(x) : x \in A \} \subseteq B.$$

Quando alguém escreve só a fórmula, como "$f(x) = \sqrt{x - 2}$", sem dizer o domínio, combinamos que o domínio é o **domínio natural**: o maior subconjunto de $\mathbb{R}$ onde a fórmula faz sentido. As restrições mais comuns:

- denominador não pode ser zero;
- radicando de raiz de índice par não pode ser negativo;
- logaritmando deve ser positivo (veremos no módulo de logaritmos).`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — domínio natural',
      md: String.raw`Determine o domínio natural de $f(x) = \dfrac{\sqrt{x - 2}}{x - 5}$.`,
      solucao: String.raw`**Passo 1 (raiz):** precisamos de $x - 2 \ge 0$, isto é, $x \ge 2$.

**Passo 2 (denominador):** precisamos de $x - 5 \ne 0$, isto é, $x \ne 5$.

**Passo 3 (juntar as condições):** as duas devem valer ao mesmo tempo, então fazemos a interseção:
$$D(f) = \{ x \in \mathbb{R} : x \ge 2 \text{ e } x \ne 5 \} = [2, 5) \cup (5, +\infty).$$`,
    },
    {
      tipo: 'texto',
      titulo: 'Gráfico e o teste da reta vertical',
      md: String.raw`O **gráfico** de $f: A \to \mathbb{R}$ (com $A \subseteq \mathbb{R}$) é o conjunto de pontos do plano
$$G(f) = \{ (x, f(x)) : x \in A \}.$$

Como cada $x$ tem uma única imagem, **toda reta vertical** $x = x_0$ com $x_0 \in A$ corta o gráfico em **exatamente um** ponto. Se alguma reta vertical cortar uma curva em dois pontos, essa curva **não** é gráfico de função de $x$. Exemplo: a circunferência $x^2 + y^2 = 1$ não é gráfico de função, pois a reta $x = 0$ a corta em $(0, 1)$ e $(0, -1)$.

E a imagem? Ela é a "sombra" do gráfico projetada no eixo $y$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Injetiva, sobrejetiva, bijetiva',
      md: String.raw`Seja $f: A \to B$.

- $f$ é **injetiva** quando elementos diferentes têm imagens diferentes: $x_1 \ne x_2 \Rightarrow f(x_1) \ne f(x_2)$. Equivalentemente (contrapositiva, que é a forma usada nas provas): $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$.
- $f$ é **sobrejetiva** quando todo elemento do contradomínio é atingido: para todo $y \in B$ existe $x \in A$ com $f(x) = y$. Ou seja, $\operatorname{Im}(f) = B$.
- $f$ é **bijetiva** (ou uma **bijeção**) quando é injetiva e sobrejetiva: cada $y \in B$ é imagem de **exatamente um** $x \in A$.

No diagrama de flechas: injetiva = em cada elemento de $B$ chega **no máximo** uma flecha; sobrejetiva = em cada elemento de $B$ chega **pelo menos** uma flecha; bijetiva = chega **exatamente uma**.`,
    },
    {
      tipo: 'texto',
      md: String.raw`Hora de mexer. No diagrama abaixo, ligue os elementos do domínio ao contradomínio e observe a classificação mudar. Tente montar: (1) uma função injetiva que não é sobrejetiva; (2) uma sobrejetiva não injetiva; (3) uma bijeção. Repare que, com conjuntos finitos, uma bijeção só é possível quando os dois conjuntos têm a mesma quantidade de elementos.`,
    },
    { tipo: 'widget', widget: 'DiagramaFlechas' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — provando injetividade e sobrejetividade',
      md: String.raw`(a) Mostre que $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + 3$, é bijetiva.

(b) Mostre que $g: \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$, não é injetiva nem sobrejetiva. Que mudança de domínio e contradomínio a torna bijetiva?`,
      solucao: String.raw`**(a) Injetiva.** Suponha $f(x_1) = f(x_2)$. Então $2x_1 + 3 = 2x_2 + 3$; subtraindo 3 e dividindo por 2, $x_1 = x_2$. ✔

**Sobrejetiva.** Dado $y \in \mathbb{R}$ qualquer, procuramos $x$ com $2x + 3 = y$. Resolvendo, $x = \frac{y - 3}{2}$, que é um número real. Conferindo: $f\left(\frac{y-3}{2}\right) = (y - 3) + 3 = y$. ✔ Logo $f$ é bijetiva.

**(b)** Não é injetiva: $g(-1) = g(1) = 1$ com $-1 \ne 1$ (um contraexemplo basta!). Não é sobrejetiva: $y = -1$ não é imagem de ninguém, pois $x^2 \ge 0$ para todo real $x$.

Restringindo para $g: [0, +\infty) \to [0, +\infty)$: se $x_1^2 = x_2^2$ com $x_1, x_2 \ge 0$, então $x_1 = x_2$ (injetiva); e todo $y \ge 0$ é $g(\sqrt{y})$ (sobrejetiva). Agora sim, bijetiva.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro de prova.** Para provar injetividade, comece com "$f(x_1) = f(x_2)$" e chegue em "$x_1 = x_2$". Para provar sobrejetividade, comece com "seja $y \in B$" e **exiba** um $x$ (resolva $f(x) = y$ e confira que o $x$ encontrado está no domínio). Para provar que **não** vale, um único contraexemplo concreto basta.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`A função $f: \mathbb{N} \to \mathbb{N}$ dada por $f(n) = 2n$ é:`,
      opcoes: ['bijetiva', 'injetiva, mas não sobrejetiva', 'sobrejetiva, mas não injetiva', 'nem injetiva nem sobrejetiva'],
      correta: 1,
      explicacao: String.raw`Se $2n_1 = 2n_2$ então $n_1 = n_2$: injetiva. Mas números ímpares (como 3) não são da forma $2n$: não é sobrejetiva.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Composição',
      md: String.raw`Dadas $f: A \to B$ e $g: B \to C$, a **composta** $g \circ f: A \to C$ é definida por
$$(g \circ f)(x) = g(f(x)).$$
Lê-se "$g$ bola $f$" ou "$g$ após $f$": primeiro aplica-se $f$, depois $g$. Para a composta existir, a imagem de $f$ precisa estar contida no domínio de $g$.

A composição é **associativa**: $h \circ (g \circ f) = (h \circ g) \circ f$. Mas, em geral, **não é comutativa**.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — a ordem importa',
      md: String.raw`Sejam $f(x) = x + 1$ e $g(x) = x^2$, ambas de $\mathbb{R}$ em $\mathbb{R}$. Calcule $g \circ f$ e $f \circ g$.`,
      solucao: String.raw`$(g \circ f)(x) = g(x + 1) = (x + 1)^2 = x^2 + 2x + 1$.

$(f \circ g)(x) = f(x^2) = x^2 + 1$.

Em $x = 1$: $(g \circ f)(1) = 4$ e $(f \circ g)(1) = 2$. Logo $g \circ f \ne f \circ g$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Composição preserva injetividade e sobrejetividade',
      md: String.raw`Sejam $f: A \to B$ e $g: B \to C$.

1. Se $f$ e $g$ são injetivas, então $g \circ f$ é injetiva.
2. Se $f$ e $g$ são sobrejetivas, então $g \circ f$ é sobrejetiva.
3. Consequentemente, a composta de bijeções é bijeção.
4. (Recíprocas parciais) Se $g \circ f$ é injetiva, então $f$ é injetiva; se $g \circ f$ é sobrejetiva, então $g$ é sobrejetiva.`,
      prova: String.raw`**(1)** Suponha $(g \circ f)(x_1) = (g \circ f)(x_2)$, isto é, $g(f(x_1)) = g(f(x_2))$. Como $g$ é injetiva, os "argumentos" de $g$ são iguais: $f(x_1) = f(x_2)$. Como $f$ é injetiva, $x_1 = x_2$.

**(2)** Seja $z \in C$. Como $g$ é sobrejetiva, existe $y \in B$ com $g(y) = z$. Como $f$ é sobrejetiva, existe $x \in A$ com $f(x) = y$. Então $(g \circ f)(x) = g(y) = z$.

**(3)** Junte (1) e (2).

**(4)** Se $f(x_1) = f(x_2)$, aplicando $g$ dos dois lados obtemos $g(f(x_1)) = g(f(x_2))$; como $g \circ f$ é injetiva, $x_1 = x_2$. Para a outra: dado $z \in C$, existe $x$ com $g(f(x)) = z$; então o elemento $y = f(x) \in B$ satisfaz $g(y) = z$.

Atenção: em (4) **não** se conclui que $g$ seja injetiva nem que $f$ seja sobrejetiva. Exemplo: $f: \{1\} \to \{1, 2\}$, $f(1) = 1$ e $g: \{1, 2\} \to \{1\}$ constante; $g \circ f$ é bijetiva, mas $f$ não é sobrejetiva e $g$ não é injetiva.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Função inversa',
      md: String.raw`A **identidade** de $A$ é $\mathrm{id}_A: A \to A$, $\mathrm{id}_A(x) = x$.

Dizemos que $g: B \to A$ é a **inversa** de $f: A \to B$ quando
$$g \circ f = \mathrm{id}_A \quad \text{e} \quad f \circ g = \mathrm{id}_B,$$
isto é, $g(f(x)) = x$ para todo $x \in A$ e $f(g(y)) = y$ para todo $y \in B$. Escrevemos $g = f^{-1}$. Intuição: $f^{-1}$ "desfaz" o que $f$ fez.

⚠️ $f^{-1}(x)$ **não** é $\frac{1}{f(x)}$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Existência da inversa',
      md: String.raw`Uma função $f: A \to B$ possui inversa se, e somente se, $f$ é bijetiva. Nesse caso a inversa é única, e $f^{-1}(y)$ é o único $x \in A$ tal que $f(x) = y$.`,
      prova: String.raw`**($\Rightarrow$)** Suponha que exista $g$ com $g \circ f = \mathrm{id}_A$ e $f \circ g = \mathrm{id}_B$. A identidade é bijetiva. Pelo item (4) do teorema anterior: $g \circ f = \mathrm{id}_A$ injetiva implica $f$ injetiva; $f \circ g = \mathrm{id}_B$ sobrejetiva implica $f$ sobrejetiva. Logo $f$ é bijetiva.

**($\Leftarrow$)** Se $f$ é bijetiva, cada $y \in B$ é imagem de exatamente um $x \in A$ (existe por ser sobrejetiva, é único por ser injetiva). Defina $g(y) =$ esse $x$. Por construção, $f(g(y)) = y$. E, dado $x \in A$, $g(f(x))$ é o único elemento cuja imagem é $f(x)$ — que é o próprio $x$. Logo $g$ é inversa.

**Unicidade:** se $g$ e $h$ são inversas, então $g = g \circ \mathrm{id}_B = g \circ (f \circ h) = (g \circ f) \circ h = \mathrm{id}_A \circ h = h$. Note como a associatividade foi essencial.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — calculando uma inversa',
      md: String.raw`Mostre que $f: \mathbb{R} \setminus \{3\} \to \mathbb{R} \setminus \{2\}$, $f(x) = \dfrac{2x + 1}{x - 3}$, é bijetiva e encontre $f^{-1}$.`,
      solucao: String.raw`**Passo 1 (resolver $f(x) = y$ para $x$).** De $\frac{2x+1}{x-3} = y$:
$$2x + 1 = yx - 3y \;\Rightarrow\; 3y + 1 = yx - 2x = x(y - 2) \;\Rightarrow\; x = \frac{3y + 1}{y - 2}.$$
Isso só faz sentido se $y \ne 2$ — por isso o contradomínio exclui o 2.

**Passo 2 (o $x$ encontrado está no domínio?).** Se fosse $\frac{3y+1}{y-2} = 3$, teríamos $3y + 1 = 3y - 6$, ou seja, $1 = -6$: absurdo. Então $x \ne 3$. ✔

**Passo 3 (conclusão).** Para cada $y \ne 2$ existe exatamente um $x \ne 3$ com $f(x) = y$ (a conta mostrou que, se existir, ele é forçado a ser $\frac{3y+1}{y-2}$). Logo $f$ é bijetiva e
$$f^{-1}(x) = \frac{3x + 1}{x - 2}.$$
**Conferência:** $f(0) = -\frac{1}{3}$ e $f^{-1}\left(-\frac13\right) = \frac{-1 + 1}{-\frac13 - 2} = 0$. ✔`,
    },
    {
      tipo: 'texto',
      titulo: 'O gráfico da inversa: espelho na reta y = x',
      md: String.raw`Se $(a, b)$ está no gráfico de $f$, então $f(a) = b$, logo $f^{-1}(b) = a$, isto é, $(b, a)$ está no gráfico de $f^{-1}$. Trocar as coordenadas de um ponto é **refletir** esse ponto na reta $y = x$. Portanto:

> O gráfico de $f^{-1}$ é o simétrico do gráfico de $f$ em relação à reta $y = x$.

No explorador abaixo, escolha $f$ e $g$, veja o gráfico da composta e ative o espelho para comparar $f$ com $f^{-1}$. Observe que, quando $f$ não é injetiva, o "espelho" deixa de ser gráfico de função (falha no teste da reta vertical).`,
    },
    { tipo: 'widget', widget: 'ComposicaoInversa' },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $f: \mathbb{R} \to \mathbb{R}$ é bijetiva e o ponto $(2, 7)$ pertence ao gráfico de $f$, qual ponto certamente pertence ao gráfico de $f^{-1}$?`,
      opcoes: [String.raw`$(2, 7)$`, String.raw`$(7, 2)$`, String.raw`$\left(2, \frac17\right)$`, String.raw`$(-2, -7)$`],
      correta: 1,
      explicacao: String.raw`$f(2) = 7$ significa $f^{-1}(7) = 2$: o ponto $(7, 2)$, reflexo de $(2, 7)$ na reta $y = x$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Funções monótonas',
      md: String.raw`Seja $f: A \to \mathbb{R}$, $A \subseteq \mathbb{R}$. Dizemos que $f$ é

- **crescente** se $x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$;
- **decrescente** se $x_1 < x_2 \Rightarrow f(x_1) > f(x_2)$;
- **não decrescente** se $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$ (e, analogamente, não crescente).

Funções crescentes ou decrescentes são chamadas **(estritamente) monótonas**. (Alguns livros chamam de "crescente" o que aqui é "não decrescente": leia sempre a definição da prova!)`,
    },
    {
      tipo: 'teorema',
      titulo: 'Monotonia estrita implica injetividade',
      md: String.raw`Se $f: A \to \mathbb{R}$ é crescente (ou decrescente), então $f$ é injetiva. Além disso, a inversa $f^{-1}: f(A) \to A$ é crescente (respectivamente, decrescente).`,
      prova: String.raw`Sejam $x_1 \ne x_2$; podemos supor $x_1 < x_2$. Se $f$ é crescente, $f(x_1) < f(x_2)$, logo $f(x_1) \ne f(x_2)$. Assim $f$ é injetiva e, portanto, bijetiva sobre sua imagem $f(A)$.

Agora sejam $y_1 < y_2$ em $f(A)$, com $y_i = f(x_i)$. Se fosse $x_1 \ge x_2$, então (crescente, ou igualdade) teríamos $f(x_1) \ge f(x_2)$, isto é, $y_1 \ge y_2$ — contradição. Logo $x_1 < x_2$, ou seja, $f^{-1}(y_1) < f^{-1}(y_2)$. O caso decrescente é análogo.

A recíproca é falsa em geral: $f(x) = 1/x$ em $\mathbb{R} \setminus \{0\}$ é injetiva mas não é monótona (vale $-1 < 1$ e $f(-1) < f(1)$, mas $1 < 2$ e $f(1) > f(2)$).`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas frequentes no ENQ:**
- "Mostre que $f$ é injetiva" **não** se resolve com exemplos numéricos; é preciso o argumento geral.
- Verificar só $g \circ f = \mathrm{id}$ não basta, em geral, para garantir que $g$ é a inversa de $f$ — é preciso também $f \circ g = \mathrm{id}$ (ou saber de antemão que $f$ é bijetiva).
- Sobrejetividade depende do **contradomínio** declarado: a mesma fórmula pode ser sobrejetiva ou não.`,
    },
  ],
  pontosChave: [
    { ideia: 'Função associa a cada elemento do domínio uma única imagem no contradomínio', termos: ['cada', 'unica', 'dominio', 'contradominio', 'imagem'] },
    { ideia: 'Domínio natural: maior conjunto onde a fórmula faz sentido (denominador ≠ 0, radicando ≥ 0)', termos: ['dominio natural', 'denominador', 'radicando', 'raiz'] },
    { ideia: 'Injetiva: f(x1) = f(x2) implica x1 = x2', termos: ['injetiva', 'x1 = x2', 'imagens diferentes', 'f(x1) = f(x2)'] },
    { ideia: 'Sobrejetiva: imagem igual ao contradomínio; bijetiva = injetiva e sobrejetiva', termos: ['sobrejetiva', 'bijetiva', 'imagem igual', 'todo y'] },
    { ideia: 'Composição (g∘f)(x) = g(f(x)) não é comutativa; preserva injetividade e sobrejetividade', termos: ['composta', 'composicao', 'g(f(x))', 'nao comutativa'] },
    { ideia: 'f tem inversa se e somente se é bijetiva; f⁻¹∘f = id e f∘f⁻¹ = id', termos: ['inversa', 'bijetiva', 'identidade', 'desfaz'] },
    { ideia: 'Gráfico da inversa é simétrico ao de f em relação à reta y = x', termos: ['simetrico', 'y = x', 'reflexao', 'bissetriz'] },
    { ideia: 'Função estritamente monótona é injetiva', termos: ['monotona', 'crescente', 'decrescente', 'injetiva'] },
  ],
  questoes: [
    {
      id: 'fn-fc-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O domínio natural de $f(x) = \dfrac{\sqrt{4 - x}}{x + 1}$ é:`,
      opcoes: [
        String.raw`$\{x \in \mathbb{R} : x \le 4 \text{ e } x \ne -1\}$`,
        String.raw`$\{x \in \mathbb{R} : x \ge 4\}$`,
        String.raw`$\{x \in \mathbb{R} : x < 4\}$`,
        String.raw`$\{x \in \mathbb{R} : -1 < x \le 4\}$`,
        String.raw`$\{x \in \mathbb{R} : x \ne -1\}$`,
      ],
      correta: 0,
      solucao: String.raw`Radicando: $4 - x \ge 0 \iff x \le 4$. Denominador: $x \ne -1$. Domínio: $(-\infty, -1) \cup (-1, 4]$.`,
    },
    {
      id: 'fn-fc-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Sejam $f(x) = 3x - 1$ e $g(x) = x^2 + 1$. Calcule $(f \circ g)(2)$.`,
      resposta: 14,
      solucao: String.raw`$g(2) = 5$ e $f(5) = 14$.`,
    },
    {
      id: 'fn-fc-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Com $f(x) = 3x - 1$ e $g(x) = x^2 + 1$, a expressão de $(g \circ f)(x)$ é:`,
      opcoes: [String.raw`$3x^2 + 2$`, String.raw`$9x^2 - 6x + 2$`, String.raw`$9x^2 + 2$`, String.raw`$3x^2 - 1$`, String.raw`$9x^2 - 6x + 1$`],
      correta: 1,
      solucao: String.raw`$(g \circ f)(x) = (3x - 1)^2 + 1 = 9x^2 - 6x + 1 + 1 = 9x^2 - 6x + 2$.`,
    },
    {
      id: 'fn-fc-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das funções de $\mathbb{R}$ em $\mathbb{R}$ abaixo é injetiva?`,
      opcoes: [String.raw`$f(x) = x^2$`, String.raw`$f(x) = |x|$`, String.raw`$f(x) = x^3$`, String.raw`$f(x) = \cos x$`, String.raw`$f(x) = x^2 - x$`],
      correta: 2,
      solucao: String.raw`$x^3$ é crescente, logo injetiva. Contraexemplos para as outras: $(-1)^2 = 1^2$; $|-1| = |1|$; $\cos 0 = \cos 2\pi$; $0^2 - 0 = 1^2 - 1$.`,
    },
    {
      id: 'fn-fc-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A inversa de $f: \mathbb{R} \to \mathbb{R}$, $f(x) = \dfrac{x + 5}{2}$, é:`,
      opcoes: [String.raw`$f^{-1}(x) = \dfrac{2}{x + 5}$`, String.raw`$f^{-1}(x) = 2x + 5$`, String.raw`$f^{-1}(x) = 2x - 5$`, String.raw`$f^{-1}(x) = \dfrac{x - 5}{2}$`, String.raw`$f^{-1}(x) = 5 - 2x$`],
      correta: 2,
      solucao: String.raw`De $y = \frac{x + 5}{2}$ vem $x = 2y - 5$. Logo $f^{-1}(x) = 2x - 5$. Conferindo: $f(2x - 5) = \frac{2x}{2} = x$.`,
    },
    {
      id: 'fn-fc-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Seja $f: \mathbb{R} \setminus \{3\} \to \mathbb{R} \setminus \{2\}$, $f(x) = \dfrac{2x + 1}{x - 3}$. Calcule $f^{-1}(5)$ (resposta em fração, se necessário).`,
      resposta: '16/3',
      solucao: String.raw`Resolvendo $\frac{2x+1}{x-3} = 5$: $2x + 1 = 5x - 15$, logo $3x = 16$ e $x = \frac{16}{3}$. Conferindo: $f\left(\frac{16}{3}\right) = \frac{35/3}{7/3} = 5$.`,
    },
    {
      id: 'fn-fc-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantas funções injetivas existem de $A = \{1, 2, 3\}$ em $B = \{1, 2, 3, 4, 5\}$?`,
      resposta: 60,
      solucao: String.raw`A imagem de 1 tem 5 escolhas; a de 2, 4 escolhas (diferente da de 1); a de 3, 3 escolhas. Total $5 \cdot 4 \cdot 3 = 60$. (Nenhuma delas é sobrejetiva, pois a imagem tem no máximo 3 elementos.)`,
    },
    {
      id: 'fn-fc-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A imagem de $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2 - 4x + 7$, é:`,
      opcoes: [String.raw`$\mathbb{R}$`, String.raw`$[7, +\infty)$`, String.raw`$[3, +\infty)$`, String.raw`$[2, +\infty)$`, String.raw`$(-\infty, 3]$`],
      correta: 2,
      solucao: String.raw`$f(x) = (x - 2)^2 + 3 \ge 3$, com igualdade em $x = 2$. Para $y \ge 3$, $x = 2 + \sqrt{y - 3}$ satisfaz $f(x) = y$. Logo $\operatorname{Im}(f) = [3, +\infty)$.`,
    },
    {
      id: 'fn-fc-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = \dfrac{1}{1 - x}$, definida para $x \notin \{0, 1\}$. Então $f(f(f(x)))$ é igual a:`,
      opcoes: [String.raw`$x$`, String.raw`$\dfrac{1}{1 - x}$`, String.raw`$\dfrac{x - 1}{x}$`, String.raw`$1 - x$`, String.raw`$\dfrac{1}{x}$`],
      correta: 0,
      solucao: String.raw`$f(f(x)) = \dfrac{1}{1 - \frac{1}{1-x}} = \dfrac{1 - x}{(1 - x) - 1} = \dfrac{x - 1}{x}$. Então $f(f(f(x))) = \dfrac{1}{1 - \frac{x-1}{x}} = \dfrac{x}{x - (x - 1)} = x$.`,
    },
    {
      id: 'fn-fc-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma função $f: \mathbb{R} \to \mathbb{R}$ satisfaz $f(2x + 1) = 6x + 5$ para todo $x$ real. Calcule $f(7)$.`,
      resposta: 23,
      solucao: String.raw`Fazendo $2x + 1 = 7$, obtemos $x = 3$, logo $f(7) = 6 \cdot 3 + 5 = 23$. (Em geral, com $t = 2x + 1$, $f(t) = 3(t - 1) + 5 = 3t + 2$.)`,
    },
    {
      id: 'fn-fc-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Considere $f: \mathbb{R} \to \mathbb{R}$, $f(x) = 2x + |x|$. Então $f$ é:`,
      opcoes: ['bijetiva', 'injetiva, mas não sobrejetiva', 'sobrejetiva, mas não injetiva', 'nem injetiva nem sobrejetiva', String.raw`constante em $(-\infty, 0]$`],
      correta: 0,
      solucao: String.raw`Para $x \ge 0$, $f(x) = 3x$; para $x < 0$, $f(x) = x$. Nos dois trechos $f$ é crescente e $f(x) < 0 \le f(x')$ quando $x < 0 \le x'$; logo $f$ é crescente em $\mathbb{R}$, portanto injetiva. Sobrejetiva: dado $y \ge 0$, tome $x = y/3$; dado $y < 0$, tome $x = y$.`,
    },
    {
      id: 'fn-fc-q12', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Sejam $f: A \to B$ e $g: B \to C$ tais que $g \circ f$ é bijetiva. Pode-se afirmar com certeza que:`,
      opcoes: [String.raw`$f$ e $g$ são bijetivas`, String.raw`$f$ é sobrejetiva e $g$ é injetiva`, String.raw`$f$ é injetiva e $g$ é sobrejetiva`, String.raw`$f$ é bijetiva`, String.raw`$g$ é bijetiva`],
      correta: 2,
      solucao: String.raw`Se $g \circ f$ é injetiva, $f$ é injetiva; se $g \circ f$ é sobrejetiva, $g$ é sobrejetiva. O exemplo $A = C = \{1\}$, $B = \{1, 2\}$, $f(1) = 1$, $g$ constante mostra que nada mais pode ser garantido.`,
    },
    {
      id: 'fn-fc-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $f: A \to B$ e $g: B \to C$ bijeções.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $g \circ f$ é bijetiva.`, valor: 0.5, solucao: String.raw`Injetiva: se $g(f(x_1)) = g(f(x_2))$, pela injetividade de $g$, $f(x_1) = f(x_2)$, e pela de $f$, $x_1 = x_2$. Sobrejetiva: dado $z \in C$, existe $y \in B$ com $g(y) = z$ e existe $x \in A$ com $f(x) = y$; então $(g \circ f)(x) = z$.` },
        { enunciado: String.raw`(b) Prove que $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.`, valor: 0.75, solucao: String.raw`Seja $h = f^{-1} \circ g^{-1}: C \to A$. Usando associatividade: $h \circ (g \circ f) = f^{-1} \circ (g^{-1} \circ g) \circ f = f^{-1} \circ \mathrm{id}_B \circ f = f^{-1} \circ f = \mathrm{id}_A$, e $(g \circ f) \circ h = g \circ (f \circ f^{-1}) \circ g^{-1} = g \circ g^{-1} = \mathrm{id}_C$. Pela unicidade da inversa, $h = (g \circ f)^{-1}$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. A ideia de (b) é a do "calçar meias e sapatos": para desfazer, tira-se primeiro o sapato ($g^{-1}$) e depois a meia ($f^{-1}$).`,
      rubrica: [
        '0,25: prova a injetividade da composta corretamente',
        '0,25: prova a sobrejetividade da composta exibindo o elemento',
        '0,5: verifica as duas composições com a identidade em (b)',
        '0,25: invoca a unicidade da inversa (ou a definição) para concluir',
      ],
    },
    {
      id: 'fn-fc-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $f: A \to B$ e $g: B \to C$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, se $g \circ f$ é injetiva, então $f$ é injetiva.`, valor: 0.5, solucao: String.raw`Se $f(x_1) = f(x_2)$, aplicando $g$: $g(f(x_1)) = g(f(x_2))$. Como $g \circ f$ é injetiva, $x_1 = x_2$.` },
        { enunciado: String.raw`(b) Prove que, se $g \circ f$ é sobrejetiva, então $g$ é sobrejetiva.`, valor: 0.5, solucao: String.raw`Dado $z \in C$, existe $x \in A$ com $g(f(x)) = z$. Então $y = f(x) \in B$ cumpre $g(y) = z$.` },
        { enunciado: String.raw`(c) Dê um exemplo em que $g \circ f$ é injetiva, mas $g$ não é injetiva.`, valor: 0.25, solucao: String.raw`$f: [0, +\infty) \to \mathbb{R}$, $f(x) = x$, e $g: \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$. Então $(g \circ f)(x) = x^2$ em $[0, +\infty)$ é injetiva, mas $g(-1) = g(1)$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,5: item (a) completo', '0,5: item (b) completo, exibindo o elemento de B', '0,25: contraexemplo correto e verificado'],
    },
    {
      id: 'fn-fc-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Considere $f: \mathbb{R} \to (-1, 1)$ dada por $f(x) = \dfrac{x}{1 + |x|}$.`,
      itens: [
        { enunciado: String.raw`(a) Mostre que $f$ está bem definida, isto é, $f(x) \in (-1, 1)$ para todo $x$ real.`, valor: 0.25, solucao: String.raw`$|f(x)| = \frac{|x|}{1 + |x|} < 1$, pois $|x| < 1 + |x|$.` },
        { enunciado: String.raw`(b) Prove que $f$ é bijetiva.`, valor: 0.75, solucao: String.raw`Note que $f(x)$ tem o mesmo sinal de $x$ e $|f(x)| = \frac{|x|}{1+|x|}$. **Injetiva:** se $f(x_1) = f(x_2)$, então $x_1, x_2$ têm o mesmo sinal (ou ambos são 0) e $\frac{|x_1|}{1 + |x_1|} = \frac{|x_2|}{1 + |x_2|}$; desenvolvendo, $|x_1| + |x_1||x_2| = |x_2| + |x_1||x_2|$, logo $|x_1| = |x_2|$ e, com o mesmo sinal, $x_1 = x_2$. **Sobrejetiva:** dado $y \in (-1, 1)$, tome $x = \frac{y}{1 - |y|}$ (bem definido pois $|y| < 1$). Então $|x| = \frac{|y|}{1 - |y|}$, $1 + |x| = \frac{1}{1 - |y|}$ e $f(x) = \frac{y}{1 - |y|} \cdot (1 - |y|) = y$.` },
        { enunciado: String.raw`(c) Determine $f^{-1}$.`, valor: 0.25, solucao: String.raw`Pelo item (b), $f^{-1}: (-1, 1) \to \mathbb{R}$, $f^{-1}(y) = \dfrac{y}{1 - |y|}$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. A função mostra que $\mathbb{R}$ e o intervalo $(-1, 1)$ estão em bijeção.`,
      rubrica: ['0,25: limitação |f(x)| < 1', '0,25: injetividade (via sinal e módulo)', '0,5: sobrejetividade exibindo x e verificando f(x) = y', '0,25: fórmula da inversa com domínio correto'],
    },
    {
      id: 'fn-fc-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $f: A \to \mathbb{R}$, $A \subseteq \mathbb{R}$, uma função crescente. Prove que $f$ é injetiva e que $f^{-1}: f(A) \to A$ também é crescente. Em seguida, mostre com um exemplo que uma função injetiva não precisa ser monótona.`,
      valor: 1.25,
      solucao: String.raw`**Injetiva:** se $x_1 \ne x_2$, digamos $x_1 < x_2$, então $f(x_1) < f(x_2)$, logo $f(x_1) \ne f(x_2)$.

**Inversa crescente:** sejam $y_1 < y_2$ em $f(A)$, $y_i = f(x_i)$. Se $x_1 = x_2$ teríamos $y_1 = y_2$; se $x_1 > x_2$, teríamos $y_1 > y_2$. Ambos contradizem $y_1 < y_2$. Logo $x_1 < x_2$, isto é, $f^{-1}(y_1) < f^{-1}(y_2)$.

**Exemplo:** $f: \mathbb{R}\setminus\{0\} \to \mathbb{R}$, $f(x) = 1/x$, é injetiva ($1/x_1 = 1/x_2 \Rightarrow x_1 = x_2$) mas $-1 < 1$ com $f(-1) < f(1)$ e $1 < 2$ com $f(1) > f(2)$: não é crescente nem decrescente.`,
      rubrica: ['0,25: injetividade', '0,5: inversa crescente por contradição/tricotomia', '0,5: contraexemplo de injetiva não monótona, verificado'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Função', md: String.raw`$f: A \to B$ associa a **cada** $x \in A$ um **único** $f(x) \in B$. Domínio $A$, contradomínio $B$.` },
      { nome: 'Imagem', md: String.raw`$\operatorname{Im}(f) = \{ f(x) : x \in A \} \subseteq B$.` },
      { nome: 'Injetiva', md: String.raw`$f(x_1) = f(x_2) \Rightarrow x_1 = x_2$.` },
      { nome: 'Sobrejetiva', md: String.raw`$\forall y \in B, \exists x \in A: f(x) = y$ (isto é, $\operatorname{Im}(f) = B$).` },
      { nome: 'Bijetiva', md: String.raw`Injetiva e sobrejetiva: cada $y \in B$ tem exatamente uma pré-imagem.` },
      { nome: 'Composta', md: String.raw`$(g \circ f)(x) = g(f(x))$, exige $\operatorname{Im}(f) \subseteq D(g)$.` },
      { nome: 'Inversa', md: String.raw`$f^{-1}: B \to A$ com $f^{-1} \circ f = \mathrm{id}_A$ e $f \circ f^{-1} = \mathrm{id}_B$.` },
      { nome: 'Monótona', md: String.raw`Crescente: $x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$; decrescente: $\Rightarrow f(x_1) > f(x_2)$.` },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Composição', md: String.raw`Injetivas compostas são injetivas; sobrejetivas compostas são sobrejetivas; bijeções compostas são bijeções.` },
      { tipo: 'Proposição', nome: 'Recíprocas parciais', md: String.raw`$g \circ f$ injetiva $\Rightarrow f$ injetiva; $g \circ f$ sobrejetiva $\Rightarrow g$ sobrejetiva.` },
      { tipo: 'Teorema', nome: 'Existência da inversa', md: String.raw`$f$ tem inversa $\iff f$ é bijetiva; a inversa é única.` },
      { tipo: 'Propriedade', nome: 'Inversa da composta', md: String.raw`$(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.` },
      { tipo: 'Propriedade', nome: 'Gráfico da inversa', md: String.raw`$(a, b) \in G(f) \iff (b, a) \in G(f^{-1})$: simetria em relação a $y = x$.` },
      { tipo: 'Proposição', nome: 'Monotonia', md: String.raw`Estritamente monótona $\Rightarrow$ injetiva, e a inversa tem a mesma monotonia.` },
      { tipo: 'Critério', nome: 'Reta vertical', md: String.raw`Uma curva é gráfico de função de $x$ sse cada reta vertical a corta no máximo uma vez.` },
      { tipo: 'Propriedade', nome: 'Associatividade', md: String.raw`$h \circ (g \circ f) = (h \circ g) \circ f$; em geral $g \circ f \ne f \circ g$.` },
    ],
    dicas: [
      String.raw`Injetividade: parta de $f(x_1) = f(x_2)$ e chegue a $x_1 = x_2$.`,
      String.raw`Sobrejetividade: resolva $f(x) = y$, exiba $x$ e confira que $x$ está no domínio.`,
      String.raw`Para achar $f^{-1}$: escreva $y = f(x)$, isole $x$, troque os nomes das variáveis.`,
      String.raw`Para negar injetividade/sobrejetividade, um contraexemplo concreto basta.`,
      String.raw`Se $f(ax + b) = $ expressão, faça $t = ax + b$ para achar $f(t)$.`,
    ],
    erros: [
      String.raw`$f^{-1}(x) \ne \dfrac{1}{f(x)}$.`,
      String.raw`A mesma fórmula com domínio/contradomínio diferentes é outra função (ex.: $x^2$ em $\mathbb{R}$ vs. em $[0, \infty)$).`,
      String.raw`$g \circ f$ bijetiva não implica $f$ sobrejetiva nem $g$ injetiva.`,
      String.raw`Injetiva não implica monótona (ex.: $1/x$).`,
    ],
  },
};
