// Banco de questões ESTILO ENQ — Aritmética (MA14).
// Todas as questões são INÉDITAS, elaboradas no formato, temas e nível do ENQ/PROFMAT.
// Não são questões de provas reais.
const R = String.raw;

export default [
  // ───────────────────────── INDUÇÃO ─────────────────────────
  {
    id: 'ar-enq-001', modulo: 'inducao', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Considere a afirmação $P(n)$: "$2^n > n^2$". Qual é o menor inteiro positivo $n_0$ tal que $P(n)$ é verdadeira para **todo** $n \ge n_0$?`,
    opcoes: [R`$n_0 = 1$`, R`$n_0 = 3$`, R`$n_0 = 4$`, R`$n_0 = 5$`, R`$n_0 = 6$`],
    correta: 3,
    solucao: R`Testando: $2^1=2>1$ (vale), $2^2=4 \not> 4$, $2^3=8 \not> 9$, $2^4 = 16 \not> 16$, $2^5 = 32 > 25$ (vale). Logo $n_0 \ge 5$.

Para ver que vale para todo $n \ge 5$, use indução: se $2^k > k^2$ com $k \ge 5$, então $2^{k+1} = 2\cdot 2^k > 2k^2$. Basta $2k^2 \ge (k+1)^2$, isto é, $k^2 - 2k - 1 \ge 0 \iff (k-1)^2 \ge 2$, verdadeiro para $k \ge 3$. Portanto $n_0 = 5$. (Note que $n_0 = 1$ não serve, pois $P(2)$ é falsa.)`,
  },
  {
    id: 'ar-enq-002', modulo: 'inducao', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Para todo inteiro $n \ge 1$, a soma $1\cdot 2 + 2 \cdot 3 + 3 \cdot 4 + \cdots + n(n+1)$ é igual a:`,
    opcoes: [R`$\dfrac{n(n+1)}{2}$`, R`$\dfrac{n(n+1)(2n+1)}{6}$`, R`$\dfrac{n(n+1)(n+2)}{3}$`, R`$\dfrac{n(n+1)(n+2)}{6}$`, R`$n^2(n+1)$`],
    correta: 2,
    solucao: R`Para $n=1$: soma $=2$ e $\frac{1\cdot 2 \cdot 3}{3} = 2$. Passo indutivo: supondo $S_k = \frac{k(k+1)(k+2)}{3}$,
$$S_{k+1} = \frac{k(k+1)(k+2)}{3} + (k+1)(k+2) = \frac{(k+1)(k+2)(k+3)}{3}.$$
As outras alternativas falham já em $n=1$ ou $n=2$ (para $n=2$ a soma é $2+6=8$ e $\frac{2\cdot3\cdot4}{3}=8$).`,
  },
  {
    id: 'ar-enq-003', modulo: 'inducao', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Qual é o **maior** inteiro positivo $d$ tal que $d$ divide $7^n - 1$ para todo inteiro $n \ge 1$?`,
    opcoes: [R`$3$`, R`$6$`, R`$12$`, R`$42$`, R`$48$`],
    correta: 1,
    solucao: R`Para $n=1$, $7^1 - 1 = 6$, logo $d \mid 6$, ou seja, $d \le 6$. Por outro lado, $7 \equiv 1 \pmod 6$ implica $7^n \equiv 1 \pmod 6$, isto é, $6 \mid 7^n - 1$ para todo $n$ (também se prova por indução: $7^{k+1}-1 = 7(7^k-1) + 6$). Portanto $d = 6$.`,
  },
  {
    id: 'ar-enq-004', modulo: 'inducao', tipo: 'mc', categoria: 'conceito', dificuldade: 3, valor: 1,
    enunciado: R`Um aluno quer provar por indução que $P(n)$: "$n^2 + n + 1$ é ímpar" vale para todo $n \in \mathbb{N}$. Ele mostra que, se $k^2+k+1$ é ímpar, então $(k+1)^2 + (k+1) + 1 = (k^2+k+1) + 2(k+1)$ também é ímpar, mas **não verifica** nenhum caso inicial. Sobre esse argumento, é correto afirmar que:`,
    opcoes: [
      R`a prova está completa, pois o passo indutivo é o que importa.`,
      R`a prova está incompleta, mas basta verificar $P(1)$, que é verdadeira, para concluir que $P(n)$ vale para todo $n \ge 1$.`,
      R`a prova está errada, pois $P(n)$ é falsa para algum $n$.`,
      R`o passo indutivo está errado, pois $2(k+1)$ pode ser ímpar.`,
      R`só seria possível provar $P(n)$ usando indução forte.`,
    ],
    correta: 1,
    solucao: R`O passo indutivo está correto: somar o número par $2(k+1)$ a um ímpar dá um ímpar. Mas, sem a base, a indução não "começa". Como $P(1)$: $1+1+1 = 3$ é ímpar, base + passo garantem $P(n)$ para todo $n \ge 1$. (Exemplo clássico do perigo: com o mesmo passo, "$n^2+n$ é ímpar" teria um passo indutivo correto e seria **falsa** para todo $n$ — falta exatamente a base.)`,
  },

  // ───────────────────────── DIVISIBILIDADE ─────────────────────────
  {
    id: 'ar-enq-005', modulo: 'divisibilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: R`Na divisão euclidiana de $-47$ por $6$, o quociente $q$ e o resto $r$ (com $0 \le r < 6$) são:`,
    opcoes: [R`$q = -7$ e $r = -5$`, R`$q = -7$ e $r = 5$`, R`$q = -8$ e $r = 1$`, R`$q = -8$ e $r = 5$`, R`$q = 7$ e $r = 1$`],
    correta: 2,
    solucao: R`Queremos $-47 = 6q + r$ com $0 \le r < 6$. Como $6 \cdot (-8) = -48 \le -47 < -42 = 6\cdot(-7)$, temos $q = -8$ e $r = -47 - (-48) = 1$. A opção $r=-5$ viola $0 \le r$; e $6\cdot(-7)+5 = -37 \ne -47$.`,
  },
  {
    id: 'ar-enq-006', modulo: 'divisibilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Um inteiro $n$ deixa resto $9$ na divisão por $12$. O resto da divisão de $n^2 + 2n$ por $12$ é:`,
    opcoes: [R`$0$`, R`$1$`, R`$3$`, R`$6$`, R`$9$`],
    correta: 2,
    solucao: R`Escreva $n = 12q + 9$. Então
$$n^2 + 2n = (12q+9)^2 + 2(12q+9) = 144q^2 + 216q + 81 + 24q + 18 = 12(12q^2 + 20q) + 99.$$
Como $99 = 12 \cdot 8 + 3$, temos $n^2 + 2n = 12(12q^2 + 20q + 8) + 3$, e o resto é $3$.`,
  },
  {
    id: 'ar-enq-007', modulo: 'divisibilidade', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: R`Quantos múltiplos de $7$ existem entre $100$ e $1000$?`,
    opcoes: [R`$128$`, R`$127$`, R`$126$`, R`$129$`, R`$142$`],
    correta: 0,
    solucao: R`Os múltiplos positivos de $7$ até $1000$ são $\lfloor 1000/7 \rfloor = 142$; até $99$ são $\lfloor 99/7 \rfloor = 14$. Entre $100$ e $1000$: $142 - 14 = 128$. (Do $7\cdot 15 = 105$ ao $7 \cdot 142 = 994$.)`,
  },

  // ───────────────────────── NUMERAÇÃO ─────────────────────────
  {
    id: 'ar-enq-008', modulo: 'numeracao', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: R`A representação do número $2024$ (base $10$) na base $5$ é:`,
    opcoes: [R`$(30144)_5$`, R`$(13044)_5$`, R`$(31404)_5$`, R`$(32044)_5$`, R`$(31044)_5$`],
    correta: 4,
    solucao: R`Divisões sucessivas por $5$: $2024 = 5\cdot 404 + 4$; $404 = 5 \cdot 80 + 4$; $80 = 5 \cdot 16 + 0$; $16 = 5\cdot 3 + 1$; $3 = 5 \cdot 0 + 3$. Lendo os restos de baixo para cima: $(31044)_5$. Conferência: $3\cdot 625 + 1 \cdot 125 + 0 \cdot 25 + 4 \cdot 5 + 4 = 1875 + 125 + 20 + 4 = 2024$.`,
  },
  {
    id: 'ar-enq-009', modulo: 'numeracao', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Em certa base $b$, vale a igualdade $2 \cdot (13)_b = (31)_b$. O valor de $b$ é:`,
    opcoes: [R`$4$`, R`$5$`, R`$6$`, R`$7$`, R`$8$`],
    correta: 1,
    solucao: R`$(13)_b = b + 3$ e $(31)_b = 3b + 1$. Então $2(b+3) = 3b+1 \iff 2b + 6 = 3b + 1 \iff b = 5$. Como os algarismos usados ($1$ e $3$) são menores que $5$, a base é válida. Conferência: $(13)_5 = 8$, $2\cdot 8 = 16 = 3\cdot 5 + 1 = (31)_5$.`,
  },
  {
    id: 'ar-enq-010', modulo: 'numeracao', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Sejam $a$ e $b$ algarismos tais que o número de cinco algarismos $\overline{52a7b}$ é divisível por $36$. Quantos são os pares $(a, b)$ possíveis?`,
    opcoes: [R`$0$`, R`$1$`, R`$2$`, R`$3$`, R`$4$`],
    correta: 2,
    solucao: R`$36 = 4 \cdot 9$ com $\operatorname{mdc}(4,9)=1$, então o número deve ser divisível por $4$ e por $9$.

- **Por 4:** o número formado pelos dois últimos algarismos, $\overline{7b}$, deve ser múltiplo de $4$: $72$ ou $76$, logo $b \in \{2, 6\}$.
- **Por 9:** $5+2+a+7+b = 14 + a + b$ deve ser múltiplo de $9$, ou seja, $a + b \in \{4, 13\}$.

Se $b = 2$: $a = 2$ (pois $a = 11$ não é algarismo). Se $b = 6$: $a = 7$ ($a=-2$ não serve). São $2$ pares: $(2,2)$ e $(7,6)$, gerando $52272$ e $52776$.`,
  },

  // ───────────────────────── MDC E MMC ─────────────────────────
  {
    id: 'ar-enq-011', modulo: 'mdc-mmc', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Quando $n$ percorre os inteiros positivos, quantos valores distintos pode assumir $\operatorname{mdc}(n, n+6)$?`,
    opcoes: [R`$1$`, R`$2$`, R`$3$`, R`$4$`, R`$6$`],
    correta: 3,
    solucao: R`Se $d = \operatorname{mdc}(n, n+6)$, então $d \mid (n+6) - n = 6$, logo $d \in \{1,2,3,6\}$. Todos ocorrem: $n=1 \Rightarrow 1$; $n=2 \Rightarrow \operatorname{mdc}(2,8)=2$; $n=3 \Rightarrow \operatorname{mdc}(3,9)=3$; $n=6 \Rightarrow 6$. São $4$ valores.`,
  },
  {
    id: 'ar-enq-012', modulo: 'mdc-mmc', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: R`O valor de $\operatorname{mdc}(2^{24} - 1,\ 2^{36} - 1)$ é:`,
    opcoes: [R`$1$`, R`$63$`, R`$255$`, R`$4095$`, R`$2^{12}$`],
    correta: 3,
    solucao: R`Vale a identidade $\operatorname{mdc}(a^m - 1, a^n - 1) = a^{\operatorname{mdc}(m,n)} - 1$ (para $a \ge 2$). Ela segue do algoritmo de Euclides, pois $a^m - 1 = a^{m-n}(a^n - 1) + (a^{m-n} - 1)$, o que "imita" $\operatorname{mdc}(m,n) = \operatorname{mdc}(m-n, n)$ nos expoentes. Como $\operatorname{mdc}(24, 36) = 12$, a resposta é $2^{12} - 1 = 4095$.`,
  },
  {
    id: 'ar-enq-013', modulo: 'mdc-mmc', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Dois inteiros positivos têm máximo divisor comum $12$ e mínimo múltiplo comum $360$. A **menor** soma possível desses dois números é:`,
    opcoes: [R`$132$`, R`$144$`, R`$156$`, R`$204$`, R`$372$`],
    correta: 0,
    solucao: R`Escreva $a = 12x$, $b = 12y$ com $\operatorname{mdc}(x,y) = 1$. Então $\operatorname{mmc}(a,b) = 12xy = 360$, logo $xy = 30$ com $x, y$ coprimos: $(1,30), (2,15), (3,10), (5,6)$. As somas $12(x+y)$ são $372, 204, 156, 132$. A menor é $132$ (números $60$ e $72$; confira: $\operatorname{mdc}(60,72)=12$, $\operatorname{mmc}=360$).`,
  },

  // ───────────────────────── DIOFANTINAS ─────────────────────────
  {
    id: 'ar-enq-014', modulo: 'diofantinas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Quantas soluções em inteiros **positivos** possui a equação $3x + 5y = 47$?`,
    opcoes: [R`$3$`, R`$2$`, R`$1$`, R`$4$`, R`$5$`],
    correta: 0,
    solucao: R`Uma solução particular: $x_0 = 14$, $y_0 = 1$ ($42 + 5 = 47$). Como $\operatorname{mdc}(3,5)=1$, a solução geral é $x = 14 - 5t$, $y = 1 + 3t$, $t \in \mathbb{Z}$.

Positividade: $14 - 5t > 0 \iff t \le 2$ e $1 + 3t > 0 \iff t \ge 0$. Logo $t \in \{0,1,2\}$: $(14,1), (9,4), (4,7)$. São $3$ soluções.`,
  },
  {
    id: 'ar-enq-015', modulo: 'diofantinas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Uma papelaria vende canetas a $7$ reais e cadernos a $11$ reais. Uma professora gastou exatamente $120$ reais comprando pelo menos uma unidade de cada item. O **maior** número total de itens que ela pode ter comprado é:`,
    opcoes: [R`$12$`, R`$14$`, R`$15$`, R`$16$`, R`$18$`],
    correta: 3,
    solucao: R`Queremos $7x + 11y = 120$, $x, y \ge 1$. Módulo $7$: $120 \equiv 1$ e $11 \equiv 4$, logo $4y \equiv 1 \pmod 7$, isto é, $y \equiv 2 \pmod 7$ (pois $4\cdot 2 = 8 \equiv 1$).

- $y = 2$: $7x = 98 \Rightarrow x = 14$, total $16$.
- $y = 9$: $7x = 21 \Rightarrow x = 3$, total $12$.
- $y = 16$: $11 \cdot 16 = 176 > 120$, impossível.

O maior total é $16$.`,
  },
  {
    id: 'ar-enq-016', modulo: 'diofantinas', tipo: 'mc', categoria: 'conceito', dificuldade: 3, valor: 1,
    enunciado: R`Em um país circulam apenas moedas de $5$ e de $8$ centavos. Qual é o **maior** valor inteiro (em centavos) que **não** pode ser pago exatamente com essas moedas?`,
    opcoes: [R`$26$`, R`$27$`, R`$29$`, R`$32$`, R`$39$`],
    correta: 1,
    solucao: R`Para $a, b$ positivos coprimos, o maior inteiro não representável como $ax + by$ com $x, y \ge 0$ é $ab - a - b$ (número de Frobenius). Aqui: $40 - 5 - 8 = 27$.

Verificação direta: $27 - 8y$ para $y = 0,1,2,3$ dá $27, 19, 11, 3$, nenhum múltiplo de $5$; logo $27$ não é representável. E $28 = 5\cdot 4 + 8$, $29 = 5 + 8 \cdot 3$, $30 = 5\cdot 6$, $31 = 5\cdot 3 + 8\cdot 2$, $32 = 8\cdot 4$ são representáveis; somando moedas de $5$ a esses cinco valores consecutivos, obtemos todos os inteiros $\ge 28$.`,
  },
  {
    id: 'ar-enq-017', modulo: 'diofantinas', tipo: 'mc', categoria: 'conceito', dificuldade: 1, valor: 1,
    enunciado: R`Para qual dos valores de $c$ abaixo a equação $56x + 35y = c$ possui solução em inteiros?`,
    opcoes: [R`$c = 50$`, R`$c = 64$`, R`$c = 90$`, R`$c = 91$`, R`$c = 100$`],
    correta: 3,
    solucao: R`A equação $ax + by = c$ tem solução inteira se, e somente se, $\operatorname{mdc}(a,b) \mid c$. Como $\operatorname{mdc}(56,35) = 7$, precisamos de $7 \mid c$. Dentre as opções, apenas $91 = 7 \cdot 13$. (De fato, $56 \cdot 2 - 35 \cdot 3 = 7$, logo $56\cdot 26 + 35 \cdot (-39) = 91$.)`,
  },

  // ───────────────────────── PRIMOS ─────────────────────────
  {
    id: 'ar-enq-018', modulo: 'primos', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: R`O número de divisores positivos de $720$ é:`,
    opcoes: [R`$24$`, R`$28$`, R`$36$`, R`$32$`, R`$30$`],
    correta: 4,
    solucao: R`$720 = 2^4 \cdot 3^2 \cdot 5$. Pelo Teorema Fundamental da Aritmética, cada divisor positivo é $2^\alpha 3^\beta 5^\gamma$ com $0\le\alpha\le4$, $0\le\beta\le2$, $0\le\gamma\le1$. Logo $\tau(720) = 5 \cdot 3 \cdot 2 = 30$.`,
  },
  {
    id: 'ar-enq-019', modulo: 'primos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`A soma de todos os divisores positivos de $360$ é:`,
    opcoes: [R`$1080$`, R`$1170$`, R`$1209$`, R`$1260$`, R`$2418$`],
    correta: 1,
    solucao: R`$360 = 2^3 \cdot 3^2 \cdot 5$. A função $\sigma$ é multiplicativa e $\sigma(p^e) = 1 + p + \cdots + p^e$:
$$\sigma(360) = (1+2+4+8)(1+3+9)(1+5) = 15 \cdot 13 \cdot 6 = 1170.$$`,
  },
  {
    id: 'ar-enq-020', modulo: 'primos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Qual é o maior inteiro $k$ tal que $3^k$ divide $50!$?`,
    opcoes: [R`$22$`, R`$17$`, R`$20$`, R`$16$`, R`$24$`],
    correta: 0,
    solucao: R`Pela fórmula de Legendre, o expoente de $3$ em $50!$ é
$$\left\lfloor \tfrac{50}{3} \right\rfloor + \left\lfloor \tfrac{50}{9} \right\rfloor + \left\lfloor \tfrac{50}{27} \right\rfloor = 16 + 5 + 1 = 22.$$
(Cada múltiplo de $3$ contribui com um fator, cada múltiplo de $9$ com mais um, e $27$ com mais um.)`,
  },
  {
    id: 'ar-enq-021', modulo: 'primos', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Quantos números primos $p$ têm a propriedade de que $p^2 + 2$ também é primo?`,
    opcoes: [R`nenhum`, R`exatamente um`, R`exatamente dois`, R`exatamente três`, R`infinitos`],
    correta: 1,
    solucao: R`Se $p = 3$: $p^2 + 2 = 11$, primo. Se $p = 2$: $6$, não primo. Se $p \ne 3$, então $3 \nmid p$, logo $p \equiv \pm 1 \pmod 3$ e $p^2 \equiv 1 \pmod 3$; assim $p^2 + 2 \equiv 0 \pmod 3$ e $p^2 + 2 > 3$, portanto composto. Só $p = 3$ funciona.`,
  },

  // ───────────────────────── CONGRUÊNCIAS ─────────────────────────
  {
    id: 'ar-enq-022', modulo: 'congruencias', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: R`O resto da divisão de $2^{100}$ por $7$ é:`,
    opcoes: [R`$1$`, R`$2$`, R`$3$`, R`$4$`, R`$6$`],
    correta: 1,
    solucao: R`$2^3 = 8 \equiv 1 \pmod 7$. Como $100 = 3 \cdot 33 + 1$, temos $2^{100} = (2^3)^{33}\cdot 2 \equiv 1^{33} \cdot 2 = 2 \pmod 7$.`,
  },
  {
    id: 'ar-enq-023', modulo: 'congruencias', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`O resto da divisão de $10^{100}$ por $7$ é:`,
    opcoes: [R`$1$`, R`$2$`, R`$3$`, R`$5$`, R`$4$`],
    correta: 4,
    solucao: R`$10 \equiv 3 \pmod 7$. Potências de $3$ módulo $7$: $3, 2, 6, 4, 5, 1$ — período $6$ ($3^6 \equiv 1$, também pelo Pequeno Teorema de Fermat). Como $100 = 6 \cdot 16 + 4$, $10^{100} \equiv 3^{4} = 81 \equiv 4 \pmod 7$.`,
  },
  {
    id: 'ar-enq-024', modulo: 'congruencias', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Qual dos números abaixo **não** pode ser escrito como soma de dois quadrados perfeitos?`,
    opcoes: [R`$2018$`, R`$2020$`, R`$2023$`, R`$2025$`, R`$2026$`],
    correta: 2,
    solucao: R`Todo quadrado é $\equiv 0$ ou $1 \pmod 4$ (se $n = 2k$, $n^2 = 4k^2$; se $n = 2k+1$, $n^2 = 4(k^2+k)+1$). Logo uma soma de dois quadrados é $\equiv 0, 1$ ou $2 \pmod 4$, nunca $3$. Como $2023 = 4\cdot 505 + 3$, ele não é soma de dois quadrados. As demais são: $2018 = 43^2 + 13^2$, $2020 = 42^2 + 16^2$, $2025 = 45^2 + 0^2$, $2026 = 45^2 + 1^2$.`,
  },
  {
    id: 'ar-enq-025', modulo: 'congruencias', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`O resto da divisão de $1! + 2! + 3! + \cdots + 100!$ por $12$ é:`,
    opcoes: [R`$0$`, R`$3$`, R`$5$`, R`$9$`, R`$11$`],
    correta: 3,
    solucao: R`Para $n \ge 4$, $n!$ contém os fatores $3$ e $4$, logo $12 \mid n!$. Assim a soma é congruente a $1! + 2! + 3! = 1 + 2 + 6 = 9 \pmod{12}$. Resto: $9$.`,
  },
  {
    id: 'ar-enq-026', modulo: 'congruencias', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Sejam $a, b, c$ inteiros e $m > 1$. Qual das afirmações abaixo é **sempre** verdadeira?`,
    opcoes: [
      R`Se $ac \equiv bc \pmod m$, então $a \equiv b \pmod m$.`,
      R`Se $ab \equiv 0 \pmod m$, então $a \equiv 0$ ou $b \equiv 0 \pmod m$.`,
      R`Se $a \equiv b \pmod m$, então $a^k \equiv b^k \pmod m$ para todo $k \ge 1$.`,
      R`Se $a \equiv b \pmod m$ e $a, b \ge 1$, então $2^a \equiv 2^b \pmod m$.`,
      R`Se $a^2 \equiv b^2 \pmod m$, então $a \equiv \pm b \pmod m$.`,
    ],
    correta: 2,
    solucao: R`(C) é verdadeira: congruências podem ser multiplicadas membro a membro, então de $a\equiv b$ obtemos $a^k \equiv b^k$ (indução em $k$).

Contraexemplos para as demais: (A) $2\cdot 3 \equiv 4 \cdot 3 \pmod 6$, mas $2 \not\equiv 4 \pmod 6$ (só se cancela $c$ com $\operatorname{mdc}(c,m)=1$). (B) $2 \cdot 3 \equiv 0 \pmod 6$. (D) $1 \equiv 4 \pmod 3$, mas $2^1 = 2 \not\equiv 16 \equiv 1 \pmod 3$. (E) $1^2 \equiv 3^2 \pmod 8$, mas $3 \not\equiv \pm 1 \pmod 8$.`,
  },

  // ───────────────────────── FERMAT / EULER / WILSON ─────────────────────────
  {
    id: 'ar-enq-027', modulo: 'fermat-euler', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: R`O valor de $\varphi(360)$, onde $\varphi$ é a função de Euler, é:`,
    opcoes: [R`$96$`, R`$90$`, R`$72$`, R`$120$`, R`$144$`],
    correta: 0,
    solucao: R`$360 = 2^3 \cdot 3^2 \cdot 5$, logo
$$\varphi(360) = 360\left(1 - \tfrac12\right)\left(1 - \tfrac13\right)\left(1-\tfrac15\right) = 360 \cdot \tfrac12 \cdot \tfrac23 \cdot \tfrac45 = 96.$$`,
  },
  {
    id: 'ar-enq-028', modulo: 'fermat-euler', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`O resto da divisão de $2^{2025}$ por $13$ é:`,
    opcoes: [R`$1$`, R`$2$`, R`$5$`, R`$8$`, R`$11$`],
    correta: 2,
    solucao: R`Como $13$ é primo e $13 \nmid 2$, pelo Pequeno Teorema de Fermat $2^{12} \equiv 1 \pmod{13}$. Temos $2025 = 12 \cdot 168 + 9$, logo $2^{2025} \equiv 2^9 = 512 \pmod{13}$. Como $512 = 13 \cdot 39 + 5$, o resto é $5$.`,
  },
  {
    id: 'ar-enq-029', modulo: 'fermat-euler', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`O resto da divisão de $7^{222}$ por $100$ é:`,
    opcoes: [R`$1$`, R`$7$`, R`$43$`, R`$57$`, R`$49$`],
    correta: 4,
    solucao: R`$7^2 = 49$ e $7^4 = 2401 \equiv 1 \pmod{100}$. Como $222 = 4 \cdot 55 + 2$, $7^{222} = (7^4)^{55} \cdot 7^2 \equiv 49 \pmod{100}$.

(Pelo Teorema de Euler, $7^{40} \equiv 1 \pmod{100}$, pois $\varphi(100) = 40$; $222 \equiv 22 \pmod{40}$ e $7^{22} = (7^4)^5 \cdot 7^2 \equiv 49$ — mesmo resultado.)`,
  },
  {
    id: 'ar-enq-030', modulo: 'fermat-euler', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: R`O resto da divisão de $15!$ por $17$ é:`,
    opcoes: [R`$1$`, R`$2$`, R`$8$`, R`$15$`, R`$16$`],
    correta: 0,
    solucao: R`Pelo Teorema de Wilson, $16! \equiv -1 \pmod{17}$. Mas $16! = 15! \cdot 16$ e $16 \equiv -1 \pmod{17}$, logo $15! \cdot (-1) \equiv -1$, ou seja, $15! \equiv 1 \pmod{17}$.`,
  },
  {
    id: 'ar-enq-031', modulo: 'fermat-euler', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Qual é o maior inteiro positivo que divide $n^7 - n$ para **todo** inteiro $n$?`,
    opcoes: [R`$7$`, R`$14$`, R`$21$`, R`$42$`, R`$84$`],
    correta: 3,
    solucao: R`Pelo Pequeno Teorema de Fermat: $n^7 \equiv n \pmod 7$. Módulo $3$: $n^3 \equiv n$, logo $n^7 = n^3 \cdot n^3 \cdot n \equiv n^3 \equiv n$. Módulo $2$: $n^2 \equiv n$, logo $n^7 \equiv n$. Assim $2, 3, 7$ dividem $n^7 - n$ e, sendo primos distintos, $42 \mid n^7 - n$.

Não há divisor comum maior: para $n = 2$, $2^7 - 2 = 126 = 2 \cdot 3^2 \cdot 7$ e, para $n=3$, $3^7 - 3 = 2184 = 2^3\cdot 3 \cdot 7 \cdot 13$; $\operatorname{mdc}(126, 2184) = 42$.`,
  },

  // ───────────────────────── CONGRUÊNCIAS LINEARES / TCR ─────────────────────────
  {
    id: 'ar-enq-032', modulo: 'congruencias-lineares', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Quantas soluções incongruentes módulo $18$ possui a congruência $12x \equiv 6 \pmod{18}$?`,
    opcoes: [R`$0$`, R`$1$`, R`$2$`, R`$3$`, R`$6$`],
    correta: 4,
    solucao: R`A congruência $ax \equiv b \pmod m$ tem solução se e só se $d = \operatorname{mdc}(a, m) \mid b$, e nesse caso tem exatamente $d$ soluções módulo $m$. Aqui $d = \operatorname{mdc}(12, 18) = 6$ e $6 \mid 6$, logo há $6$ soluções. Dividindo por $6$: $2x \equiv 1 \pmod 3 \Rightarrow x \equiv 2 \pmod 3$, ou seja, $x \in \{2, 5, 8, 11, 14, 17\}$ módulo $18$.`,
  },
  {
    id: 'ar-enq-033', modulo: 'congruencias-lineares', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`O menor inteiro positivo $x$ que satisfaz simultaneamente $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$ e $x \equiv 2 \pmod 7$ é:`,
    opcoes: [R`$8$`, R`$23$`, R`$38$`, R`$53$`, R`$128$`],
    correta: 1,
    solucao: R`De $x \equiv 2 \pmod 3$ e $x \equiv 2 \pmod 7$, como $\operatorname{mdc}(3,7)=1$, segue $x \equiv 2 \pmod{21}$: $x \in \{2, 23, 44, \dots\}$. Testando módulo $5$: $2 \equiv 2$ (não), $23 \equiv 3$ (sim). Pelo Teorema Chinês dos Restos, a solução é única módulo $105$, e a menor positiva é $23$.`,
  },
  {
    id: 'ar-enq-034', modulo: 'congruencias-lineares', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Um batalhão tem entre $150$ e $200$ soldados. Formando filas de $3$, sobra $1$; filas de $4$, sobram $2$; filas de $5$, sobram $3$. Quantos soldados há no batalhão?`,
    opcoes: [R`$158$`, R`$168$`, R`$178$`, R`$188$`, R`$198$`],
    correta: 2,
    solucao: R`Queremos $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 4$, $x \equiv 3 \pmod 5$. Observe que $x \equiv -2$ módulo $4$ e $5$, logo $x \equiv -2 \pmod{20}$, isto é, $x = 18 + 20k$. Módulo $3$: $18 + 20k \equiv 2k \equiv 1 \Rightarrow k \equiv 2 \pmod 3$. Então $x = 58 + 60j$: $58, 118, 178, 238, \dots$ Entre $150$ e $200$: $178$.`,
  },
  {
    id: 'ar-enq-035', modulo: 'congruencias-lineares', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`A solução da congruência $7x \equiv 3 \pmod{26}$, com $0 \le x < 26$, é:`,
    opcoes: [R`$x = 19$`, R`$x = 11$`, R`$x = 15$`, R`$x = 5$`, R`$x = 23$`],
    correta: 0,
    solucao: R`Como $\operatorname{mdc}(7,26) = 1$, há solução única. Inverso de $7$ módulo $26$: pelo algoritmo de Euclides, $26 = 3\cdot 7 + 5$, $7 = 1 \cdot 5 + 2$, $5 = 2\cdot 2 + 1$; voltando, $1 = 3\cdot 26 - 11 \cdot 7$, logo $7 \cdot (-11) \equiv 1$, isto é, $7^{-1} \equiv 15$. Então $x \equiv 15 \cdot 3 = 45 \equiv 19 \pmod{26}$. Conferência: $7 \cdot 19 = 133 = 5\cdot 26 + 3$.`,
  },

  // ───────────────────────── APLICAÇÕES ─────────────────────────
  {
    id: 'ar-enq-036', modulo: 'aplicacoes', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: R`Os dois últimos algarismos de $3^{2026}$ são:`,
    opcoes: [R`$09$`, R`$27$`, R`$69$`, R`$43$`, R`$29$`],
    correta: 4,
    solucao: R`Basta calcular $3^{2026} \bmod 100$. Temos $3^{10} = 59049 \equiv 49$ e $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$. Como $2026 = 20 \cdot 101 + 6$, $3^{2026} \equiv 3^6 = 729 \equiv 29 \pmod{100}$. Os dois últimos algarismos são $29$.`,
  },
  {
    id: 'ar-enq-037', modulo: 'aplicacoes', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Sabendo que $2^{13} - 1 = 8191$ é primo, o número perfeito par associado a ele pelo teorema de Euclides–Euler é:`,
    opcoes: [R`$8191 \cdot 2^{13}$`, R`$8191 \cdot 2^{12}$`, R`$8191 \cdot 2^{11}$`, R`$8191^2$`, R`$2 \cdot 8191$`],
    correta: 1,
    solucao: R`Se $2^p - 1$ é primo, então $n = 2^{p-1}(2^p - 1)$ é perfeito, e todo perfeito par é dessa forma. Com $p = 13$: $n = 2^{12} \cdot 8191 = 33\,550\,336$. De fato, $\sigma(n) = (2^{13}-1)(1 + 8191) = 8191 \cdot 2^{13} = 2n$.`,
  },
  {
    id: 'ar-enq-038', modulo: 'aplicacoes', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: R`O algarismo das unidades de $7^{7^7}$ é:`,
    opcoes: [R`$1$`, R`$3$`, R`$5$`, R`$7$`, R`$9$`],
    correta: 1,
    solucao: R`Os últimos algarismos das potências de $7$ formam o ciclo $7, 9, 3, 1$ (período $4$, pois $7^4 = 2401 \equiv 1 \pmod{10}$). Precisamos de $7^7 \bmod 4$: como $7 \equiv -1 \pmod 4$, $7^7 \equiv (-1)^7 = -1 \equiv 3 \pmod 4$. Logo $7^{7^7} \equiv 7^3 = 343 \equiv 3 \pmod{10}$.`,
  },
  {
    id: 'ar-enq-039', modulo: 'aplicacoes', tipo: 'mc', categoria: 'conceito', dificuldade: 2, valor: 1,
    enunciado: R`Qual é o maior inteiro positivo que divide $n^5 - n$ para todo inteiro $n$?`,
    opcoes: [R`$5$`, R`$10$`, R`$15$`, R`$30$`, R`$60$`],
    correta: 3,
    solucao: R`$n^5 - n = (n-1)n(n+1)(n^2+1)$. Fermat dá $n^5 \equiv n \pmod 5$; o produto de três consecutivos $(n-1)n(n+1)$ é múltiplo de $2$ e de $3$. Logo $30 \mid n^5 - n$. Para $n=2$: $2^5 - 2 = 30$, então nenhum inteiro maior que $30$ divide todos. Resposta: $30$.`,
  },
  {
    id: 'ar-enq-040', modulo: 'aplicacoes', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: R`Hoje é segunda-feira. Que dia da semana será daqui a $10^{10}$ dias?`,
    opcoes: [R`segunda-feira`, R`terça-feira`, R`quarta-feira`, R`sexta-feira`, R`sábado`],
    correta: 3,
    solucao: R`Precisamos de $10^{10} \bmod 7$. Como $10 \equiv 3$ e $3^6 \equiv 1 \pmod 7$ (Fermat), $10^{10} \equiv 3^{10} = 3^6 \cdot 3^4 \equiv 81 \equiv 4 \pmod 7$. Quatro dias após segunda-feira: sexta-feira.`,
  },

  // ═════════════════════════ DISCURSIVAS ═════════════════════════
  {
    id: 'ar-enq-041', modulo: 'inducao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Prove, por indução em $n$, que $9$ divide $A_n = 10^n + 3 \cdot 4^{n+2} + 5$ para todo inteiro $n \ge 1$.`,
    itens: [
      { enunciado: R`(a) Verifique o caso base $n = 1$.`, valor: 0.25,
        solucao: R`$A_1 = 10 + 3 \cdot 4^3 + 5 = 10 + 192 + 5 = 207 = 9 \cdot 23$. Logo $9 \mid A_1$.` },
      { enunciado: R`(b) Mostre que $A_{k+1} = 10A_k - 18 \cdot 4^{k+2} - 45$.`, valor: 0.5,
        solucao: R`$A_{k+1} = 10^{k+1} + 3\cdot 4^{k+3} + 5 = 10 \cdot 10^k + 12 \cdot 4^{k+2} + 5$. Como $10 A_k = 10\cdot 10^k + 30 \cdot 4^{k+2} + 50$, temos $A_{k+1} - 10A_k = (12 - 30)4^{k+2} + 5 - 50 = -18\cdot 4^{k+2} - 45$.` },
      { enunciado: R`(c) Conclua o passo indutivo.`, valor: 0.5,
        solucao: R`Hipótese de indução: $9 \mid A_k$. Como $9 \mid 18$ e $9 \mid 45$, cada parcela de $10A_k - 18\cdot 4^{k+2} - 45$ é múltipla de $9$; logo $9 \mid A_{k+1}$. Pelo Princípio de Indução, $9 \mid A_n$ para todo $n \ge 1$.` },
    ],
    rubrica: [
      '0,25: verifica corretamente o caso base n = 1.',
      '0,5: obtém a relação entre A_{k+1} e A_k (ou outra decomposição equivalente).',
      '0,25: usa explicitamente a hipótese de indução.',
      '0,25: conclui que 9 | A_{k+1} e invoca o Princípio de Indução.',
    ],
    solucao: R`Alternativa por congruências: $10 \equiv 1$ e $4^3 = 64 \equiv 1 \pmod 9$; mas a questão pede indução. A estratégia-padrão é escrever $A_{k+1}$ como "múltiplo de $A_k$ + termos claramente divisíveis por $9$".`,
  },
  {
    id: 'ar-enq-042', modulo: 'inducao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Considere a desigualdade $2^n > n^2$.`,
    itens: [
      { enunciado: R`(a) Verifique que ela vale para $n = 5$ e é falsa para $n = 4$.`, valor: 0.25,
        solucao: R`$2^5 = 32 > 25 = 5^2$; $2^4 = 16 = 4^2$, então $16 > 16$ é falso.` },
      { enunciado: R`(b) Mostre que $(k+1)^2 < 2k^2$ para todo inteiro $k \ge 3$.`, valor: 0.5,
        solucao: R`$2k^2 - (k+1)^2 = k^2 - 2k - 1 = (k-1)^2 - 2$. Para $k \ge 3$, $(k-1)^2 \ge 4 > 2$, logo $2k^2 - (k+1)^2 > 0$.` },
      { enunciado: R`(c) Prove por indução que $2^n > n^2$ para todo $n \ge 5$.`, valor: 0.5,
        solucao: R`Base: item (a). Passo: suponha $2^k > k^2$ para algum $k \ge 5$. Então $2^{k+1} = 2\cdot 2^k > 2k^2 > (k+1)^2$, usando o item (b) (válido pois $k \ge 5 \ge 3$). Logo a desigualdade vale para $k+1$ e, por indução, para todo $n \ge 5$.` },
    ],
    rubrica: [
      '0,25: verificações numéricas corretas em (a).',
      '0,5: prova algébrica de (b) — pode ser por completamento de quadrado ou estudo do trinômio.',
      '0,25: enuncia hipótese de indução com k ≥ 5.',
      '0,25: encadeia 2^{k+1} > 2k^2 > (k+1)^2 corretamente.',
    ],
    solucao: R`O item (b) é o "lema auxiliar" típico de indução em desigualdades: ele mostra que o lado direito cresce mais devagar (razão $(k+1)^2/k^2 < 2$) que o lado esquerdo (razão $2$).`,
  },
  {
    id: 'ar-enq-043', modulo: 'inducao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Prove que todo inteiro $n \ge 8$ pode ser escrito na forma $n = 3a + 5b$, com $a$ e $b$ inteiros não negativos.`,
    itens: [
      { enunciado: R`(a) Escreva $8$, $9$ e $10$ nessa forma.`, valor: 0.25,
        solucao: R`$8 = 3 \cdot 1 + 5 \cdot 1$; $9 = 3 \cdot 3 + 5\cdot 0$; $10 = 3 \cdot 0 + 5 \cdot 2$.` },
      { enunciado: R`(b) Usando indução (forte), prove a afirmação para todo $n \ge 8$.`, valor: 1.0,
        solucao: R`Seja $P(n)$: "$n = 3a + 5b$ com $a, b \ge 0$". Pelo item (a), $P(8), P(9), P(10)$ valem. Seja $n \ge 11$ e suponha $P(m)$ verdadeira para todo $8 \le m < n$. Então $m = n - 3$ satisfaz $8 \le n-3 < n$, logo $n - 3 = 3a + 5b$ com $a, b \ge 0$ e $n = 3(a+1) + 5b$, ou seja, $P(n)$ vale. Pelo princípio de indução forte, $P(n)$ vale para todo $n \ge 8$.` },
    ],
    rubrica: [
      '0,25: três casos base corretos.',
      '0,25: justifica a necessidade de três casos base (passo usa n − 3).',
      '0,5: passo indutivo correto (n = (n − 3) + 3).',
      '0,25: conclusão com o princípio de indução forte (ou boa ordenação).',
    ],
    solucao: R`Alternativa por boa ordenação: se existisse $n \ge 8$ não representável, haveria um menor, $n_0$; como $8,9,10$ são representáveis, $n_0 \ge 11$, e então $n_0 - 3 \ge 8$ seria representável, logo $n_0$ também — absurdo. Note que $7$ não é representável, o que mostra que $8$ é ótimo ($7 = 3\cdot 5 - 3 - 5$ é o número de Frobenius de $3$ e $5$).`,
  },
  {
    id: 'ar-enq-044', modulo: 'divisibilidade', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Seja $n$ um inteiro.`,
    itens: [
      { enunciado: R`(a) Usando a divisão euclidiana por $3$, prove que $3$ divide $n(n+1)(n+2)$.`, valor: 0.5,
        solucao: R`Pela divisão euclidiana, $n = 3q + r$ com $r \in \{0,1,2\}$. Se $r = 0$, $3 \mid n$; se $r = 1$, $n + 2 = 3(q+1)$; se $r = 2$, $n + 1 = 3(q+1)$. Em todos os casos um dos fatores é múltiplo de $3$, logo $3$ divide o produto.` },
      { enunciado: R`(b) Conclua que $6 \mid n(n+1)(n+2)$.`, valor: 0.25,
        solucao: R`Entre $n$ e $n+1$ um é par, então $2$ divide o produto $N$. Como $2 \mid N$, $3 \mid N$ e $\operatorname{mdc}(2,3) = 1$, temos $6 \mid N$.` },
      { enunciado: R`(c) Mostre que $6 \mid n(n+1)(2n+1)$.`, valor: 0.5,
        solucao: R`Escreva $2n+1 = (n+2) + (n-1)$. Então $n(n+1)(2n+1) = n(n+1)(n+2) + (n-1)n(n+1)$. Cada parcela é um produto de três inteiros consecutivos, logo múltipla de $6$ pelo item (b); portanto a soma também é.` },
    ],
    rubrica: [
      '0,5: análise completa dos três restos possíveis na divisão por 3.',
      '0,25: uso de mdc(2,3) = 1 (ou fatoração) para concluir 6 | N.',
      '0,5: decomposição de n(n+1)(2n+1) em produtos de consecutivos (ou análise de restos mod 6).',
    ],
    solucao: R`Consequência: $\frac{n(n+1)(2n+1)}{6} = 1^2 + 2^2 + \cdots + n^2$ é sempre inteiro, como deveria.`,
  },
  {
    id: 'ar-enq-045', modulo: 'divisibilidade', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Sejam $a, b, c$ inteiros.`,
    itens: [
      { enunciado: R`(a) Prove que, se $a \mid b$ e $a \mid c$, então $a \mid bx + cy$ para quaisquer inteiros $x, y$.`, valor: 0.5,
        solucao: R`Por hipótese existem inteiros $k, l$ com $b = ak$ e $c = al$. Então $bx + cy = akx + aly = a(kx + ly)$, e $kx + ly \in \mathbb{Z}$; logo $a \mid bx + cy$.` },
      { enunciado: R`(b) Prove que, para todo inteiro $n$, a fração $\dfrac{21n + 4}{14n + 3}$ é irredutível.`, valor: 0.75,
        solucao: R`Seja $d$ um divisor positivo comum de $21n + 4$ e $14n + 3$. Pelo item (a), $d$ divide $3(14n+3) - 2(21n+4) = 42n + 9 - 42n - 8 = 1$. Logo $d = 1$, isto é, $\operatorname{mdc}(21n+4, 14n+3) = 1$ e a fração é irredutível.` },
    ],
    rubrica: [
      '0,5: prova correta de (a) explicitando os quocientes.',
      '0,5: encontra a combinação linear que elimina n.',
      '0,25: conclui que o mdc é 1.',
    ],
    solucao: R`A técnica de (b) — achar uma combinação linear inteira que elimina $n$ — é a forma mais rápida de calcular $\operatorname{mdc}$ entre expressões lineares em $n$.`,
  },
  {
    id: 'ar-enq-046', modulo: 'numeracao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Seja $N = \overline{a_k a_{k-1} \dots a_1 a_0} = \sum_{i=0}^k a_i 10^i$ um número escrito na base $10$.`,
    itens: [
      { enunciado: R`(a) Prove que $N$ é divisível por $11$ se, e somente se, $a_0 - a_1 + a_2 - \cdots + (-1)^k a_k$ é divisível por $11$.`, valor: 0.75,
        solucao: R`Como $10 \equiv -1 \pmod{11}$, temos $10^i \equiv (-1)^i \pmod{11}$. Logo $N = \sum a_i 10^i \equiv \sum (-1)^i a_i \pmod{11}$. Números congruentes módulo $11$ deixam o mesmo resto, então $11 \mid N \iff 11 \mid \sum (-1)^i a_i$.` },
      { enunciado: R`(b) Prove que todo número de seis algarismos da forma $\overline{abcabc}$ é divisível por $7$, $11$ e $13$.`, valor: 0.5,
        solucao: R`$\overline{abcabc} = \overline{abc} \cdot 1000 + \overline{abc} = \overline{abc} \cdot 1001$, e $1001 = 7 \cdot 11 \cdot 13$. Logo $7$, $11$ e $13$ dividem o número.` },
    ],
    rubrica: [
      '0,25: observa 10 ≡ −1 (mod 11).',
      '0,25: deduz 10^i ≡ (−1)^i.',
      '0,25: conclui a equivalência (ida e volta).',
      '0,5: fatoração por 1001 = 7·11·13.',
    ],
    solucao: R`Em (b), também se pode verificar a divisibilidade por $11$ pelo item (a): a soma alternada de $\overline{abcabc}$ é $c - b + a - c + b - a = 0$.`,
  },
  {
    id: 'ar-enq-047', modulo: 'numeracao', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Seja $b \ge 3$ um inteiro (base de numeração).`,
    itens: [
      { enunciado: R`(a) Prove que um número escrito na base $b$ é divisível por $b - 1$ se, e somente se, a soma de seus algarismos (na base $b$) é divisível por $b - 1$.`, valor: 0.5,
        solucao: R`Se $N = \sum a_i b^i$, como $b \equiv 1 \pmod{b-1}$, temos $b^i \equiv 1$ e $N \equiv \sum a_i \pmod{b-1}$. Logo $(b-1) \mid N \iff (b-1) \mid \sum a_i$.` },
      { enunciado: R`(b) Mostre que $(121)_b$ é um quadrado perfeito para toda base $b \ge 3$.`, valor: 0.5,
        solucao: R`$(121)_b = 1\cdot b^2 + 2b + 1 = (b+1)^2$.` },
      { enunciado: R`(c) Determine a base $b$ na qual $(121)_b = 144$.`, valor: 0.25,
        solucao: R`$(b+1)^2 = 144 \Rightarrow b + 1 = 12 \Rightarrow b = 11$ (descartando $b+1 = -12$).` },
    ],
    rubrica: [
      '0,25: observa b ≡ 1 (mod b − 1).',
      '0,25: conclui a equivalência.',
      '0,5: expansão (121)_b = (b + 1)^2.',
      '0,25: b = 11 com justificativa.',
    ],
    solucao: R`O critério do $9$ na base $10$ é o caso particular $b = 10$ do item (a). Analogamente, o critério de $b+1$ usa somas alternadas, pois $b \equiv -1 \pmod{b+1}$.`,
  },
  {
    id: 'ar-enq-048', modulo: 'mdc-mmc', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Sejam $a \ge 2$, $m$ e $n$ inteiros positivos.`,
    itens: [
      { enunciado: R`(a) Prove que, se $d \mid m$, então $a^d - 1 \mid a^m - 1$.`, valor: 0.5,
        solucao: R`Escreva $m = dk$ e $x = a^d$. Então $a^m - 1 = x^k - 1 = (x - 1)(x^{k-1} + x^{k-2} + \cdots + x + 1)$, logo $x - 1 = a^d - 1$ divide $a^m - 1$.` },
      { enunciado: R`(b) Para $m > n$, mostre que $\operatorname{mdc}(a^m - 1, a^n - 1) = \operatorname{mdc}(a^{m-n} - 1, a^n - 1)$ e conclua que $\operatorname{mdc}(a^m-1, a^n-1) = a^{\operatorname{mdc}(m,n)} - 1$.`, valor: 0.5,
        solucao: R`Vale $a^m - 1 = a^{m-n}(a^n - 1) + (a^{m-n} - 1)$. Como $\operatorname{mdc}(x, y) = \operatorname{mdc}(x - qy, y)$ para todo inteiro $q$, segue a igualdade. Assim, o par de expoentes $(m, n)$ pode ser trocado por $(m - n, n)$ sem alterar o mdc — são exatamente os passos do algoritmo de Euclides (versão por subtrações) aplicado a $(m, n)$, que termina no par $(g, g)$, com $g = \operatorname{mdc}(m,n)$. Logo o mdc procurado é $\operatorname{mdc}(a^g - 1, a^g - 1) = a^g - 1$. (Formalmente: indução forte em $m + n$.)` },
      { enunciado: R`(c) Calcule $\operatorname{mdc}(2^{60} - 1, 2^{42} - 1)$.`, valor: 0.25,
        solucao: R`$\operatorname{mdc}(60, 42) = 6$, logo o mdc é $2^6 - 1 = 63$.` },
    ],
    rubrica: [
      '0,5: fatoração x^k − 1 = (x − 1)(x^{k−1} + ... + 1).',
      '0,25: identidade a^m − 1 = a^{m−n}(a^n − 1) + (a^{m−n} − 1) e consequência para o mdc.',
      '0,25: conclusão via algoritmo de Euclides / indução.',
      '0,25: cálculo correto de (c).',
    ],
    solucao: R`Esta é uma das identidades mais cobradas em provas de Aritmética: o mdc dos números $a^m - 1$ e $a^n - 1$ acompanha o mdc dos expoentes.`,
  },
  {
    id: 'ar-enq-049', modulo: 'mdc-mmc', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Seja $n$ um inteiro positivo.`,
    itens: [
      { enunciado: R`(a) Prove que $\operatorname{mdc}(n, n + k)$ divide $k$, para todo inteiro $k$.`, valor: 0.25,
        solucao: R`Se $d = \operatorname{mdc}(n, n+k)$, então $d \mid n$ e $d \mid n + k$, logo $d \mid (n+k) - n = k$.` },
      { enunciado: R`(b) Determine todos os valores possíveis de $\operatorname{mdc}(n^2 + 3, n + 1)$, exibindo um $n$ para cada valor.`, valor: 1.0,
        solucao: R`Dividindo, $n^2 + 3 = (n+1)(n-1) + 4$. Logo $\operatorname{mdc}(n^2+3, n+1) = \operatorname{mdc}(n+1, 4) \in \{1, 2, 4\}$. Exemplos: $n = 2$: $\operatorname{mdc}(7, 3) = 1$; $n = 1$: $\operatorname{mdc}(4, 2) = 2$; $n = 3$: $\operatorname{mdc}(12, 4) = 4$. Portanto os valores possíveis são exatamente $1$, $2$ e $4$.` },
    ],
    rubrica: [
      '0,25: item (a) correto.',
      '0,5: reduz a mdc(n + 1, 4) por divisão euclidiana / Euclides.',
      '0,25: conclui que os valores são divisores de 4.',
      '0,25: exibe exemplos para 1, 2 e 4.',
    ],
    solucao: R`Ideia central: $\operatorname{mdc}(a, b) = \operatorname{mdc}(b, a - qb)$, aplicada a expressões em $n$ com quociente inteiro.`,
  },
  {
    id: 'ar-enq-050', modulo: 'diofantinas', tipo: 'aberta', categoria: 'calculo', dificuldade: 2, valor: 1.25,
    enunciado: R`Uma loja vende camisas a $15$ reais e calças a $27$ reais. Um cliente gastou exatamente $201$ reais nesses dois itens.`,
    itens: [
      { enunciado: R`(a) Justifique, usando o mdc, que a equação $15x + 27y = 201$ possui soluções inteiras.`, valor: 0.25,
        solucao: R`$\operatorname{mdc}(15, 27) = 3$ e $201 = 3 \cdot 67$, logo $3 \mid 201$ e a equação tem soluções inteiras.` },
      { enunciado: R`(b) Encontre a solução geral em inteiros.`, valor: 0.5,
        solucao: R`Dividindo por $3$: $5x + 9y = 67$. Uma solução particular: $x_0 = 8$, $y_0 = 3$ ($40 + 27 = 67$). Como $\operatorname{mdc}(5,9) = 1$, a solução geral é $x = 8 + 9t$, $y = 3 - 5t$, $t \in \mathbb{Z}$.` },
      { enunciado: R`(c) Quantas camisas e quantas calças o cliente comprou?`, valor: 0.5,
        solucao: R`Precisamos $x \ge 0$ e $y \ge 0$: $8 + 9t \ge 0 \iff t \ge -8/9$, isto é, $t \ge 0$; $3 - 5t \ge 0 \iff t \le 3/5$, isto é, $t \le 0$. Logo $t = 0$: $8$ camisas e $3$ calças. Conferência: $15\cdot 8 + 27 \cdot 3 = 120 + 81 = 201$.` },
    ],
    rubrica: [
      '0,25: critério de existência via mdc.',
      '0,25: solução particular correta.',
      '0,25: solução geral com os coeficientes corretos (divididos pelo mdc).',
      '0,5: restrições de não negatividade e resposta única.',
    ],
    solucao: R`Erro comum: usar $x = x_0 + 27t$, $y = y_0 - 15t$ sem dividir pelo mdc, perdendo soluções.`,
  },
  {
    id: 'ar-enq-051', modulo: 'diofantinas', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Sejam $a, b$ inteiros não nulos, $c$ inteiro e $d = \operatorname{mdc}(a, b)$.`,
    itens: [
      { enunciado: R`(a) Prove que a equação $ax + by = c$ possui solução inteira se, e somente se, $d \mid c$.`, valor: 0.5,
        solucao: R`($\Rightarrow$) Se $ax_0 + by_0 = c$, como $d \mid a$ e $d \mid b$, $d$ divide $ax_0 + by_0 = c$.
($\Leftarrow$) Pelo Teorema de Bézout existem $r, s$ com $ar + bs = d$. Se $c = dk$, então $a(rk) + b(sk) = c$, logo $(rk, sk)$ é solução.` },
      { enunciado: R`(b) Sendo $(x_0, y_0)$ uma solução, prove que todas as soluções são $x = x_0 + \frac{b}{d}t$, $y = y_0 - \frac{a}{d}t$, $t \in \mathbb{Z}$.`, valor: 0.75,
        solucao: R`Tais pares são soluções: $a(x_0 + \frac bd t) + b(y_0 - \frac ad t) = ax_0 + by_0 + \frac{ab}{d}t - \frac{ab}{d}t = c$.
Reciprocamente, se $(x, y)$ é solução, subtraindo: $a(x - x_0) = b(y_0 - y)$. Dividindo por $d$: $a'(x - x_0) = b'(y_0 - y)$, com $a' = a/d$, $b' = b/d$ e $\operatorname{mdc}(a', b') = 1$. Então $b' \mid a'(x - x_0)$ e, pelo Lema de Gauss, $b' \mid x - x_0$: $x - x_0 = b't$ para algum $t \in \mathbb{Z}$. Substituindo, $a'b't = b'(y_0 - y)$ e, como $b' \ne 0$, $y_0 - y = a't$. Portanto $x = x_0 + b't$, $y = y_0 - a't$.` },
    ],
    rubrica: [
      '0,25: necessidade (d divide qualquer combinação de a e b).',
      '0,25: suficiência via Bézout.',
      '0,25: verificação de que os pares da família são soluções.',
      '0,5: prova de que toda solução está na família, usando mdc(a/d, b/d) = 1 e o Lema de Gauss.',
    ],
    solucao: R`Teorema central do módulo de equações diofantinas lineares; o ponto delicado é justificar $\operatorname{mdc}(a/d, b/d) = 1$ (se $e$ dividisse ambos, $de$ dividiria $a$ e $b$, logo $de \le d$) e aplicar o Lema de Gauss.`,
  },
  {
    id: 'ar-enq-052', modulo: 'primos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Sobre a infinitude dos números primos:`,
    itens: [
      { enunciado: R`(a) Prove que existem infinitos números primos.`, valor: 0.5,
        solucao: R`Suponha que existam apenas os primos $p_1, \dots, p_k$. Considere $N = p_1 p_2 \cdots p_k + 1 > 1$. Pelo Teorema Fundamental, $N$ tem algum fator primo, que deve ser algum $p_i$. Então $p_i \mid N$ e $p_i \mid p_1\cdots p_k$, logo $p_i \mid 1$, absurdo.` },
      { enunciado: R`(b) Prove que existem infinitos primos da forma $4k + 3$.`, valor: 0.75,
        solucao: R`Primeiro: todo ímpar $\equiv 3 \pmod 4$ tem um fator primo $\equiv 3 \pmod 4$, pois seus fatores primos são ímpares ($\equiv 1$ ou $3$) e um produto de fatores $\equiv 1 \pmod 4$ é $\equiv 1 \pmod 4$.
Suponha que $q_1, \dots, q_k$ sejam todos os primos $\equiv 3 \pmod 4$ e seja $N = 4q_1 q_2 \cdots q_k - 1$. Então $N \equiv 3 \pmod 4$ e $N$ é ímpar, logo tem um fator primo $q \equiv 3 \pmod 4$, ou seja, $q = q_i$ para algum $i$. Mas $q_i \mid 4q_1\cdots q_k$ e $q_i \mid N$ implicam $q_i \mid 1$, absurdo.` },
    ],
    rubrica: [
      '0,5: prova de Euclides completa (inclui existência de fator primo de N).',
      '0,25: lema: número ≡ 3 (mod 4) tem fator primo ≡ 3 (mod 4).',
      '0,25: construção de N = 4q_1···q_k − 1 e N ≡ 3 (mod 4).',
      '0,25: contradição.',
    ],
    solucao: R`Atenção: o mesmo argumento **não** funciona diretamente para primos $4k+1$, pois um número $\equiv 1 \pmod 4$ pode ser produto de primos $\equiv 3 \pmod 4$ (ex.: $21 = 3 \cdot 7$).`,
  },
  {
    id: 'ar-enq-053', modulo: 'primos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Resolva os itens a seguir.`,
    itens: [
      { enunciado: R`(a) Prove que, se $p > 3$ é primo, então $24 \mid p^2 - 1$.`, valor: 0.75,
        solucao: R`$p^2 - 1 = (p-1)(p+1)$. Como $p$ é ímpar, $p-1$ e $p+1$ são pares consecutivos, logo um deles é múltiplo de $4$: o produto é múltiplo de $8$. Entre $p-1, p, p+1$ um é múltiplo de $3$, e não é $p$ (primo maior que $3$); logo $3 \mid (p-1)(p+1)$. Sendo $\operatorname{mdc}(3, 8) = 1$, $24 \mid p^2 - 1$.` },
      { enunciado: R`(b) Prove que $\tau(n)$, o número de divisores positivos de $n \ge 1$, é ímpar se, e somente se, $n$ é um quadrado perfeito.`, valor: 0.5,
        solucao: R`Se $n = p_1^{e_1}\cdots p_r^{e_r}$, então $\tau(n) = (e_1+1)\cdots(e_r+1)$. Esse produto é ímpar $\iff$ todo $e_i + 1$ é ímpar $\iff$ todo $e_i$ é par $\iff$ $n$ é quadrado perfeito. (Alternativa: os divisores se agrupam em pares $\{d, n/d\}$, com $d = n/d$ apenas se $n = d^2$.)` },
    ],
    rubrica: [
      '0,25: fatora p^2 − 1 e mostra 8 | (p − 1)(p + 1).',
      '0,25: mostra 3 | (p − 1)(p + 1).',
      '0,25: combina usando mdc(3, 8) = 1.',
      '0,5: item (b) com a fórmula de τ ou com o pareamento de divisores.',
    ],
    solucao: R`Ambos os itens são aplicações diretas: (a) de divisão euclidiana/consecutivos, (b) do Teorema Fundamental da Aritmética.`,
  },
  {
    id: 'ar-enq-054', modulo: 'congruencias', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Sobre quadrados módulo $8$:`,
    itens: [
      { enunciado: R`(a) Prove que o quadrado de qualquer inteiro é congruente a $0$, $1$ ou $4$ módulo $8$.`, valor: 0.5,
        solucao: R`Todo inteiro é congruente a um de $0, \pm1, \pm2, \pm3, 4 \pmod 8$. Quadrados: $0^2 = 0$, $(\pm1)^2 = 1$, $(\pm 2)^2 = 4$, $(\pm3)^2 = 9 \equiv 1$, $4^2 = 16 \equiv 0$. Logo $n^2 \equiv 0, 1$ ou $4 \pmod 8$.` },
      { enunciado: R`(b) Prove que nenhum inteiro da forma $8k + 7$ é soma de três quadrados.`, valor: 0.5,
        solucao: R`Somando três elementos de $\{0,1,4\}$ obtemos, módulo $8$: $0+0+0=0$, $0+0+1=1$, $0+1+1=2$, $1+1+1=3$, $0+0+4=4$, $0+1+4=5$, $1+1+4=6$, $0+4+4 = 8 \equiv 0$, $1+4+4 = 9 \equiv 1$, $4+4+4 = 12 \equiv 4$. Nunca $7$. Logo $8k + 7$ não é soma de três quadrados.` },
      { enunciado: R`(c) O número $2023$ pode ser escrito como soma de três quadrados?`, valor: 0.25,
        solucao: R`$2023 = 8\cdot 252 + 7$, logo, pelo item (b), não.` },
    ],
    rubrica: [
      '0,5: análise completa dos restos módulo 8.',
      '0,5: enumeração das somas de três quadrados mod 8.',
      '0,25: aplicação a 2023.',
    ],
    solucao: R`Observação: todo ímpar ao quadrado é $\equiv 1 \pmod 8$, pois $(2k+1)^2 = 4k(k+1) + 1$ e $k(k+1)$ é par.`,
  },
  {
    id: 'ar-enq-055', modulo: 'congruencias', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Use congruências para resolver os itens.`,
    itens: [
      { enunciado: R`(a) Determine, justificando, o resto da divisão de $2^{100}$ por $7$.`, valor: 0.5,
        solucao: R`$2^3 = 8 \equiv 1 \pmod 7$ e $100 = 3\cdot 33 + 1$, logo $2^{100} = (2^3)^{33}\cdot 2 \equiv 2 \pmod 7$. Resto $2$.` },
      { enunciado: R`(b) Prove que $7 \mid 3^{2n+1} + 2^{n+2}$ para todo inteiro $n \ge 0$.`, valor: 0.75,
        solucao: R`$3^{2n+1} = 3 \cdot 9^n \equiv 3 \cdot 2^n \pmod 7$, pois $9 \equiv 2$. E $2^{n+2} = 4 \cdot 2^n$. Logo $3^{2n+1} + 2^{n+2} \equiv 3\cdot 2^n + 4 \cdot 2^n = 7 \cdot 2^n \equiv 0 \pmod 7$.` },
    ],
    rubrica: [
      '0,25: encontra 2^3 ≡ 1 (mod 7).',
      '0,25: reduz o expoente e obtém resto 2.',
      '0,5: reescreve 3^{2n+1} = 3·9^n ≡ 3·2^n.',
      '0,25: conclui que a soma é ≡ 7·2^n ≡ 0.',
    ],
    solucao: R`O item (b) também sai por indução, mas a solução por congruências é mais curta e menos sujeita a erro.`,
  },
  {
    id: 'ar-enq-056', modulo: 'fermat-euler', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Sobre o Pequeno Teorema de Fermat:`,
    itens: [
      { enunciado: R`(a) Seja $p$ primo e $a$ inteiro com $p \nmid a$. Prove que $a^{p-1} \equiv 1 \pmod p$.`, valor: 0.75,
        solucao: R`Considere $a, 2a, \dots, (p-1)a$. Nenhum é $\equiv 0 \pmod p$ (pois $p \nmid a$ e $p \nmid i$). Eles são dois a dois incongruentes: se $ia \equiv ja$, como $\operatorname{mdc}(a,p)=1$ podemos cancelar e $i \equiv j$, logo $i = j$ (pois $1 \le i, j \le p-1$). Portanto são, em alguma ordem, congruentes a $1, 2, \dots, p-1$. Multiplicando: $a^{p-1}(p-1)! \equiv (p-1)! \pmod p$. Como $\operatorname{mdc}((p-1)!, p) = 1$, cancelamos e obtemos $a^{p-1} \equiv 1 \pmod p$.` },
      { enunciado: R`(b) Prove que $42 \mid n^7 - n$ para todo inteiro $n$.`, valor: 0.5,
        solucao: R`$42 = 2 \cdot 3 \cdot 7$. Da versão $a^p \equiv a \pmod p$ (válida para todo $a$): mod $7$, $n^7 \equiv n$; mod $3$, $n^3 \equiv n$, logo $n^7 = (n^3)^2 n \equiv n^2 \cdot n = n^3 \equiv n$; mod $2$, $n^2 \equiv n$, logo $n^7 \equiv n$. Como $2, 3, 7$ são primos distintos que dividem $n^7 - n$, seu produto $42$ divide $n^7 - n$.` },
    ],
    rubrica: [
      '0,25: mostra que a, 2a, ..., (p − 1)a são não nulos e distintos mod p.',
      '0,25: conclui que é uma permutação de 1, ..., p − 1 e multiplica.',
      '0,25: cancela (p − 1)! justificando.',
      '0,5: item (b) tratando os módulos 2, 3 e 7.',
    ],
    solucao: R`Na prova de (a) é essencial justificar os cancelamentos com $\operatorname{mdc} = 1$.`,
  },
  {
    id: 'ar-enq-057', modulo: 'fermat-euler', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Sobre o Teorema de Wilson:`,
    itens: [
      { enunciado: R`(a) Prove que, se $p$ é primo, então $(p-1)! \equiv -1 \pmod p$.`, valor: 0.75,
        solucao: R`Para $p = 2, 3$ verifica-se diretamente ($1! = 1 \equiv -1 \pmod 2$; $2! = 2 \equiv -1 \pmod 3$). Seja $p \ge 5$. Cada $a \in \{1, \dots, p-1\}$ tem um único inverso $a' \in \{1,\dots,p-1\}$ com $aa' \equiv 1$. Temos $a = a'$ $\iff$ $a^2 \equiv 1$ $\iff$ $p \mid (a-1)(a+1)$ $\iff$ $a = 1$ ou $a = p - 1$. Assim, os números $2, 3, \dots, p-2$ se agrupam em pares $\{a, a'\}$ distintos com produto $\equiv 1$, logo $2 \cdot 3 \cdots (p-2) \equiv 1$. Portanto $(p-1)! \equiv 1 \cdot 1 \cdot (p-1) \equiv -1 \pmod p$.` },
      { enunciado: R`(b) Determine o resto da divisão de $26!$ por $29$.`, valor: 0.5,
        solucao: R`Wilson: $28! \equiv -1 \pmod{29}$. Como $28! = 26! \cdot 27 \cdot 28$ e $27 \cdot 28 \equiv (-2)(-1) = 2$, temos $2 \cdot 26! \equiv -1 \equiv 28 \pmod{29}$. Como $\operatorname{mdc}(2, 29) = 1$, podemos cancelar o $2$ em $2 \cdot 26! \equiv 2 \cdot 14$: $26! \equiv 14 \pmod{29}$.` },
    ],
    rubrica: [
      '0,25: existência e unicidade do inverso módulo p.',
      '0,25: só 1 e p − 1 são autoinversos.',
      '0,25: pareamento e conclusão.',
      '0,5: cálculo de 26! mod 29 = 14.',
    ],
    solucao: R`A recíproca também vale: se $(n-1)! \equiv -1 \pmod n$ com $n > 1$, então $n$ é primo (se $n = ab$ com $1 < a < n$, então $a \mid (n-1)!$ e $a \mid (n-1)! + 1$, absurdo).`,
  },
  {
    id: 'ar-enq-058', modulo: 'fermat-euler', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Sobre o Teorema de Euler e o módulo $100$:`,
    itens: [
      { enunciado: R`(a) Calcule $\varphi(100)$.`, valor: 0.25,
        solucao: R`$100 = 2^2 \cdot 5^2$, logo $\varphi(100) = 100 \cdot \frac12 \cdot \frac45 = 40$.` },
      { enunciado: R`(b) Prove que, se $\operatorname{mdc}(a, 10) = 1$, então $a^{20} \equiv 1 \pmod{100}$.`, valor: 0.5,
        solucao: R`Módulo $4$: $a$ é ímpar, logo $a^2 \equiv 1 \pmod 4$ e $a^{20} = (a^2)^{10} \equiv 1$. Módulo $25$: $5 \nmid a$ e $\varphi(25) = 20$, logo, por Euler, $a^{20} \equiv 1 \pmod{25}$. Como $\operatorname{mdc}(4, 25) = 1$, $4 \cdot 25 = 100$ divide $a^{20} - 1$.` },
      { enunciado: R`(c) Determine os dois últimos algarismos de $3^{1002}$.`, valor: 0.5,
        solucao: R`Por (b), $3^{20} \equiv 1 \pmod{100}$. Como $1002 = 20 \cdot 50 + 2$, $3^{1002} \equiv 3^2 = 9 \pmod{100}$. Os dois últimos algarismos são $09$.` },
    ],
    rubrica: [
      '0,25: φ(100) = 40.',
      '0,25: análise módulo 4.',
      '0,25: análise módulo 25 via Euler e junção por coprimalidade.',
      '0,5: cálculo correto de 3^{1002} mod 100.',
    ],
    solucao: R`O item (b) mostra que o expoente $20$ funciona no lugar de $\varphi(100) = 40$: o Teorema de Euler dá um expoente que serve, não necessariamente o menor.`,
  },
  {
    id: 'ar-enq-059', modulo: 'congruencias-lineares', tipo: 'aberta', categoria: 'calculo', dificuldade: 2, valor: 1.25,
    enunciado: R`Resolva os itens a seguir.`,
    itens: [
      { enunciado: R`(a) Determine todas as soluções de $21x \equiv 14 \pmod{35}$, com $0 \le x < 35$.`, valor: 0.5,
        solucao: R`$\operatorname{mdc}(21, 35) = 7$ e $7 \mid 14$, logo há $7$ soluções. Dividindo por $7$: $3x \equiv 2 \pmod 5$. Como $3 \cdot 2 = 6 \equiv 1$, o inverso de $3$ é $2$: $x \equiv 4 \pmod 5$. Soluções: $x \in \{4, 9, 14, 19, 24, 29, 34\}$.` },
      { enunciado: R`(b) Resolva o sistema $x \equiv 2 \pmod 5$, $x \equiv 3 \pmod 7$, $x \equiv 4 \pmod 9$.`, valor: 0.75,
        solucao: R`Os módulos são dois a dois coprimos; $M = 315$. Das duas primeiras: $x = 2 + 5k \equiv 3 \pmod 7 \Rightarrow 5k \equiv 1 \Rightarrow k \equiv 3 \pmod 7$ (pois $5\cdot 3 = 15 \equiv 1$). Logo $x = 17 + 35j$. Na terceira: $17 + 35j \equiv 4 \pmod 9 \Rightarrow 8 + 8j \equiv 4 \Rightarrow 8j \equiv -4 \equiv 5 \Rightarrow -j \equiv 5 \Rightarrow j \equiv 4 \pmod 9$. Então $x = 17 + 140 = 157$. Solução: $x \equiv 157 \pmod{315}$. Conferência: $157 = 5\cdot 31 + 2 = 7\cdot 22 + 3 = 9 \cdot 17 + 4$.` },
    ],
    rubrica: [
      '0,25: critério mdc | b e redução do módulo.',
      '0,25: lista completa das 7 soluções.',
      '0,5: resolução do sistema (substituição ou fórmula do TCR).',
      '0,25: resposta na forma x ≡ 157 (mod 315).',
    ],
    solucao: R`Erro comum em (a): dar só $x \equiv 4 \pmod 5$ sem listar as soluções módulo $35$ pedidas.`,
  },
  {
    id: 'ar-enq-060', modulo: 'congruencias-lineares', tipo: 'aberta', categoria: 'calculo', dificuldade: 2, valor: 1.25,
    enunciado: R`Uma senhora tem uma cesta de ovos. Retirando-os de $2$ em $2$, de $3$ em $3$, de $4$ em $4$, de $5$ em $5$ ou de $6$ em $6$, sempre sobra $1$ ovo; retirando de $7$ em $7$, não sobra nenhum.`,
    itens: [
      { enunciado: R`(a) Mostre que o número $x$ de ovos satisfaz $x \equiv 1 \pmod{60}$ e $x \equiv 0 \pmod 7$.`, valor: 0.25,
        solucao: R`$x - 1$ é múltiplo de $2, 3, 4, 5, 6$, logo de $\operatorname{mmc}(2,3,4,5,6) = 60$: $x \equiv 1 \pmod{60}$. E $7 \mid x$.` },
      { enunciado: R`(b) Determine o menor número possível de ovos.`, valor: 0.5,
        solucao: R`$x = 1 + 60k \equiv 0 \pmod 7 \Rightarrow 1 + 4k \equiv 0 \Rightarrow 4k \equiv 6 \Rightarrow k \equiv 5 \pmod 7$ (pois $4^{-1} \equiv 2$ e $2 \cdot 6 = 12 \equiv 5$). Logo $x = 1 + 300 = 301$. Conferência: $301 = 7 \cdot 43$ e $300 = 60 \cdot 5$.` },
      { enunciado: R`(c) Descreva todos os valores possíveis de $x$.`, valor: 0.5,
        solucao: R`Pelo Teorema Chinês dos Restos ($\operatorname{mdc}(60, 7) = 1$), a solução é única módulo $420$: $x = 301 + 420t$, $t \ge 0$.` },
    ],
    rubrica: [
      '0,25: reduz as condições a x ≡ 1 (mod 60).',
      '0,5: encontra 301.',
      '0,5: solução geral módulo 420 justificada pelo TCR.',
    ],
    solucao: R`Cuidado: as condições de $2, 3, 4, 6$ não são independentes; por isso o módulo combinado é o mmc ($60$), e não o produto.`,
  },
  {
    id: 'ar-enq-061', modulo: 'aplicacoes', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: R`Números perfeitos e primos de Mersenne. Lembre que $n$ é **perfeito** se $\sigma(n) = 2n$.`,
    itens: [
      { enunciado: R`(a) Prove que, se $2^n - 1$ é primo, então $n$ é primo.`, valor: 0.5,
        solucao: R`Se $n = ab$ com $1 < a, b < n$, então $2^a - 1$ divide $2^{ab} - 1$ (pois $x^b - 1 = (x-1)(x^{b-1} + \cdots + 1)$ com $x = 2^a$), e $1 < 2^a - 1 < 2^n - 1$. Logo $2^n - 1$ seria composto. Também $n=1$ dá $2^1 - 1 = 1$, que não é primo. Portanto $n$ é primo.` },
      { enunciado: R`(b) Prove que, se $q = 2^p - 1$ é primo, então $N = 2^{p-1} q$ é perfeito.`, valor: 0.75,
        solucao: R`Como $\operatorname{mdc}(2^{p-1}, q) = 1$ ($q$ é ímpar) e $\sigma$ é multiplicativa, $\sigma(N) = \sigma(2^{p-1})\sigma(q) = (1 + 2 + \cdots + 2^{p-1})(1 + q) = (2^p - 1) \cdot 2^p = 2 \cdot 2^{p-1} q = 2N$. Logo $N$ é perfeito.` },
    ],
    rubrica: [
      '0,25: fatoração de 2^{ab} − 1.',
      '0,25: conclusão de (a), incluindo que o fator é próprio.',
      '0,25: uso da multiplicatividade de σ (ou listagem explícita dos divisores).',
      '0,5: cálculo σ(N) = 2N.',
    ],
    solucao: R`Exemplos: $p = 2, 3, 5, 7$ dão $6, 28, 496, 8128$. A recíproca de (a) é falsa: $2^{11} - 1 = 2047 = 23 \cdot 89$.`,
  },
  {
    id: 'ar-enq-062', modulo: 'aplicacoes', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: R`Seja $n$ um inteiro.`,
    itens: [
      { enunciado: R`(a) Prove que $30 \mid n^5 - n$.`, valor: 0.75,
        solucao: R`$n^5 - n = n(n^4 - 1) = (n-1)n(n+1)(n^2+1)$. O produto de três consecutivos $(n-1)n(n+1)$ é divisível por $2$ e por $3$. Pelo Pequeno Teorema de Fermat, $n^5 \equiv n \pmod 5$, logo $5 \mid n^5 - n$. Como $2, 3, 5$ são primos distintos, $30 \mid n^5 - n$.` },
      { enunciado: R`(b) Conclua que $n^5$ e $n$ têm sempre o mesmo algarismo das unidades (para $n \ge 0$).`, valor: 0.5,
        solucao: R`Por (a), $10 \mid n^5 - n$, isto é, $n^5 \equiv n \pmod{10}$. O algarismo das unidades de um inteiro não negativo é seu resto na divisão por $10$; logo $n^5$ e $n$ terminam no mesmo algarismo (ex.: $7^5 = 16807$).` },
    ],
    rubrica: [
      '0,25: divisibilidade por 2 e 3 (consecutivos ou Fermat).',
      '0,25: divisibilidade por 5 (Fermat ou análise de restos).',
      '0,25: junção por coprimalidade.',
      '0,5: interpretação do item (b) via congruência módulo 10.',
    ],
    solucao: R`Sem Fermat, pode-se testar os restos $0, \pm1, \pm2$ módulo $5$: $n^5 - n \equiv 0$ em todos os casos.`,
  },
];
