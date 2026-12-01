**09.11.26**

Berechnen Sie zu den folgenden diskreten Verteilungen Erwartungswert und Varianz. Formeln: [[11. Wahrscheinlichkeitsverteilungen#11.5 Kennzahlen|Kennzahlen]].

### a)

> [!todo]
> Die Zufallsvariable $X$ habe folgende Wahrscheinlichkeitsverteilung:
>
> | $k$ | 0 | 1 | 2 | 3 |
> |---|---|---|---|---|
> | $p_k$ | 0,1 | 0,3 | 0,4 | 0,2 |

$$E(X) = 0 \cdot 0{,}1 + 1 \cdot 0{,}3 + 2 \cdot 0{,}4 + 3 \cdot 0{,}2 = 1{,}7$$

$$\operatorname{Var}(X) = (0-1{,}7)^2 \cdot 0{,}1 + (1-1{,}7)^2 \cdot 0{,}3 + (2-1{,}7)^2 \cdot 0{,}4 + (3-1{,}7)^2 \cdot 0{,}2 = 0{,}289 + 0{,}147 + 0{,}036 + 0{,}338 = 0{,}81$$

### b)

> [!todo]
> $X$ habe folgende symmetrische Verteilung:
> $$P(X = x_k) = \begin{cases} \frac{1}{8}, & x_k \in \{-2, 2\} \\ \frac{1}{4}, & x_k \in \{-1, 0, 1\} \\ 0, & \text{sonst} \end{cases}$$

| $k$ | -2 | -1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| $p_k$ | $\frac{1}{8}$ | $\frac{1}{4}$ | $\frac{1}{4}$ | $\frac{1}{4}$ | $\frac{1}{8}$ |

$$E(X) = -2 \cdot \tfrac{1}{8} - 1 \cdot \tfrac{1}{4} + 0 + 1 \cdot \tfrac{1}{4} + 2 \cdot \tfrac{1}{8} = 0$$

$$\operatorname{Var}(X) = 4 \cdot \tfrac{1}{8} + 1 \cdot \tfrac{1}{4} + 0 + 1 \cdot \tfrac{1}{4} + 4 \cdot \tfrac{1}{8} = \tfrac{3}{2}$$

### c)

> [!todo]
> $X$ sei diskret gleichverteilt auf $\{1, 2, \dots, n\}$ mit $n \ge 1$.

Jeder Wert hat $P(X = k) = \frac{1}{n}$. Mit $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$ und $\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$:

$$E(X) = \frac{1}{n} \cdot \frac{n(n+1)}{2} = \frac{n+1}{2}$$

$$E(X^2) = \frac{1}{n} \cdot \frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(2n+1)}{6}$$

$$\operatorname{Var}(X) = E(X^2) - E(X)^2 = \frac{(n+1)(2n+1)}{6} - \frac{(n+1)^2}{4} = \frac{n^2 - 1}{12}$$

Probe mit $n = 2$, also $X \in \{1, 2\}$ mit je $\frac{1}{2}$: $E(X) = 1{,}5$ und $\operatorname{Var}(X) = \frac{0{,}25 + 0{,}25}{2} = 0{,}25$. Die Formeln liefern $\frac{3}{2}$ und $\frac{3}{12}$, also dasselbe.

> [!warning] Fehler in der Tafelrechnung
> An der Tafel stand $\sum_{k=1}^{n} k = n$ und damit $E(X) = 1$ sowie $\operatorname{Var}(X) = \frac{(n+1)(2n+1)}{6} - 1$. Das ist falsch: $\sum_{k=1}^{n} k = n$ gilt nur für die Summe $\sum_{k=1}^{n} 1$. Die Probe mit $n = 2$ zeigt es: Die Tafelwerte wären $1$ und $1{,}5$.

### d)

> [!todo]
> $X$ sei durch $P(X = k) = c\,(k+1)$ für $k \in \{0, 1, 2, 3\}$ gegeben, sonst $0$. Bestimmen Sie zunächst die Konstante $c$ und berechnen Sie anschließend Erwartungswert und Varianz.

Das war eine „schöne Klausuraufgabe“ ohne Lösung an der Tafel, die Rechnung ist eigene.

Die Wahrscheinlichkeiten müssen sich zu 1 summieren (Normierung):

$$c\,(1 + 2 + 3 + 4) = 10\,c = 1 \quad\Rightarrow\quad c = \frac{1}{10}$$

Also $p_0 = 0{,}1$, $p_1 = 0{,}2$, $p_2 = 0{,}3$, $p_3 = 0{,}4$:

$$E(X) = 0 \cdot 0{,}1 + 1 \cdot 0{,}2 + 2 \cdot 0{,}3 + 3 \cdot 0{,}4 = 2$$

$$E(X^2) = 0 + 1 \cdot 0{,}2 + 4 \cdot 0{,}3 + 9 \cdot 0{,}4 = 5 \quad\Rightarrow\quad \operatorname{Var}(X) = 5 - 2^2 = 1$$

### e)

> [!todo]
> Zwei faire sechsseitige Würfel werden unabhängig voneinander geworfen. $X$ ist das Maximum der beiden Augenzahlen. Bestimmen Sie die Wahrscheinlichkeitsfunktion von $X$ und berechnen Sie Erwartungswert und Varianz.

Hausaufgabe, die Rechnung ist eigene.

Das Maximum ist höchstens $k$, wenn beide Würfel $\le k$ zeigen: $P(X \le k) = \frac{k^2}{36}$. Daraus folgt

$$P(X = k) = \frac{k^2 - (k-1)^2}{36} = \frac{2k - 1}{36}, \quad k = 1, \dots, 6$$

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $p_k$ | $\frac{1}{36}$ | $\frac{3}{36}$ | $\frac{5}{36}$ | $\frac{7}{36}$ | $\frac{9}{36}$ | $\frac{11}{36}$ |

$$E(X) = \frac{1 \cdot 1 + 2 \cdot 3 + 3 \cdot 5 + 4 \cdot 7 + 5 \cdot 9 + 6 \cdot 11}{36} = \frac{161}{36} \approx 4{,}47$$

$$E(X^2) = \frac{1 + 4 \cdot 3 + 9 \cdot 5 + 16 \cdot 7 + 25 \cdot 9 + 36 \cdot 11}{36} = \frac{791}{36}$$

$$\operatorname{Var}(X) = \frac{791}{36} - \left(\frac{161}{36}\right)^2 = \frac{2555}{1296} \approx 1{,}97$$

### f)

> [!todo]
> $X$ nimmt die Werte $0, 1, 2, 3$ an mit $P(X = k) = c \cdot 2^{-k}$. Bestimmen Sie $c$, $E(X)$ und $\operatorname{Var}(X)$.

Hausaufgabe, die Rechnung ist eigene.

$$c\left(1 + \tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{8}\right) = c \cdot \tfrac{15}{8} = 1 \quad\Rightarrow\quad c = \frac{8}{15}$$

Also $p_0 = \frac{8}{15}$, $p_1 = \frac{4}{15}$, $p_2 = \frac{2}{15}$, $p_3 = \frac{1}{15}$:

$$E(X) = \frac{0 + 4 + 4 + 3}{15} = \frac{11}{15}$$

$$E(X^2) = \frac{0 + 4 + 8 + 9}{15} = \frac{21}{15} = \frac{7}{5} \quad\Rightarrow\quad \operatorname{Var}(X) = \frac{7}{5} - \frac{121}{225} = \frac{194}{225}$$
