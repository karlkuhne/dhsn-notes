**27.11.26**

Aufgaben 1 und 2 üben die Kriterien einer [[13. Stetige Verteilung#13.1 Die Wahrscheinlichkeitsdichte|Wahrscheinlichkeitsdichte]], Aufgabe 3 die Mengenalgebra aus [[2. Wahrscheinlichkeitstheorie#2.2 Weitere Mengenbeziehungen|2.2]].

### Aufgabe 1 – Dichtefunktion prüfen

> [!todo]
> Stellen Sie die beiden Kriterien dar, die eine Dichtefunktion definieren. Prüfen Sie explizit anhand beider Kriterien, ob es sich um eine Dichtefunktion handelt ($x \in \mathbb{R}$):
>
> a) $f(x) = \begin{cases} -|x| & -1 \le x \le 1 \\ 0 & \text{sonst} \end{cases}$
>
> b) $f(x) = \begin{cases} x^3 & 0 \le x \le \sqrt{2} \\ 0 & \text{sonst} \end{cases}$

Die beiden Kriterien:

$$
\text{(1) Positive Definitheit: } f(x) \ge 0 \text{ für alle } x \qquad \text{(2) Normierung: } \int_{-\infty}^{\infty} f(x)\,dx = 1
$$

**a)** (1) ist verletzt, denn $-|x| < 0$ für $x \ne 0$. Auch (2) ist verletzt:

$$
\int_{-1}^{1} -|x|\,dx = \int_{-1}^{0} x\,dx - \int_{0}^{1} x\,dx = \frac{1}{2}\big[x^2\big]_{-1}^{0} - \frac{1}{2}\big[x^2\big]_0^1 = \frac{1}{2}(-1) - \frac{1}{2}(1) = -1 \ne 1
$$

Keine Dichtefunktion.

**b)** (1) ist erfüllt, denn $x^3 \ge 0$ auf $[0, \sqrt{2}]$. (2):

$$
\int_0^{\sqrt{2}} x^3\,dx = \frac{1}{4}\big[x^4\big]_0^{\sqrt{2}} = \frac{1}{4} \cdot 4 = 1
$$

Dichtefunktion.

### Aufgabe 2 – Keine Dichtefunktion erkennen

> [!todo]
> Benennen Sie die Funktionen, bei denen es sich **nicht** um eine Dichtefunktion handelt, und begründen Sie:
>
> a) $f(x) = -|x| - 2$
>
> b) $f(x) = \begin{cases} 0 & x < -2 \\ -x^2 + \frac{19}{12} & -2 \le x \le 2 \\ 0 & x > 2 \end{cases}$
>
> c) $f(x) = \begin{cases} 0 & x < 0 \\ x\,e^{-x^2} & x \ge 0 \end{cases}$
>
> d) $f(x) = \begin{cases} 0 & x < -1 \\ 2|x|^3 & -1 \le x \le 2 \\ 0 & \text{sonst} \end{cases}$

**a)** Keine Dichte, positive Definitheit verletzt: $-|x| - 2 \le -2 < 0$.

**b)** Keine Dichte, positive Definitheit verletzt: Am Rand ist $f(\pm 2) = -4 + \frac{19}{12} < 0$.

**c)** Positive Definitheit ist erfüllt ($x\,e^{-x^2} \ge 0$ für $x \ge 0$). Normierung mit der Substitution $u = x^2$, also $dx = \frac{1}{2x}\,du$:

$$
\int_0^\infty x\,e^{-x^2}\,dx = \frac{1}{2}\int_0^\infty e^{-u}\,du = \frac{1}{2}\Big(-\big[e^{-u}\big]_0^\infty\Big) = \frac{1}{2}
$$

Das ist $\ne 1$, also **keine** Dichte.

> [!warning] Fehler in der Tafelrechnung
> An der Tafel fiel der Faktor $\frac{1}{2}$ aus der Substitution am Ende weg, es stand $= 1$ und „✓“. Richtig ist $\frac{1}{2}$. Die Funktion wäre eine Dichte, wenn man sie mit $2$ multipliziert: $2x\,e^{-x^2}$.

**d)** Positive Definitheit ist erfüllt ($2|x|^3 \ge 0$). Wegen $|x|^3 = -x^3$ für $x < 0$ muss das Integral in zwei Teile zerlegt werden:

$$
\int_{-1}^{2} 2|x|^3\,dx = -2\int_{-1}^{0} x^3\,dx + 2\int_0^2 x^3\,dx = \frac{1}{2}\cdot 1 + \frac{1}{2}\cdot 16 = \frac{17}{2} \ne 1
$$

Also keine Dichte.

Keine der vier Funktionen ist eine Dichtefunktion.

### Aufgabe 3 – Mengen vereinfachen

> [!todo]
> Vereinfachen Sie so weit wie möglich:
>
> a) $(A \cup B) \cap (A \cup \overline{B})$
>
> b) $(A \cap B) \cup (A \cap \overline{B}) \cup (A \cap C)$
>
> c) $\overline{A \cup B} \cup (\overline{A} \cap B)$

**a)** Das 2. Distributivgesetz rückwärts angewandt, mit $B \cap \overline{B} = \emptyset$:

$$
(A \cup B) \cap (A \cup \overline{B}) = A \cup (B \cap \overline{B}) = A \cup \emptyset = A
$$

**b)** $A$ ausklammern, $B \cup \overline{B} = \Omega$:

$$
A \cap (B \cup \overline{B}) \cup (A \cap C) = (A \cap \Omega) \cup (A \cap C) = A \cup (A \cap C) = A
$$

(2. Absorptionsgesetz). Alternativ gleich alles ausklammern: $A \cap (B \cup \overline{B} \cup C) = A \cap \Omega = A$.

**c)** De Morgan, dann $\overline{A}$ ausklammern:

$$
(\overline{A} \cap \overline{B}) \cup (\overline{A} \cap B) = \overline{A} \cap (\overline{B} \cup B) = \overline{A} \cap \Omega = \overline{A}
$$
