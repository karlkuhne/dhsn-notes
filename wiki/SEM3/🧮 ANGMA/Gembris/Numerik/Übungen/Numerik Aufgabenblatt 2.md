---
tags: [sem3, angma]
type: exercise
sources: ["Aufgaben_ANGMA_Numerik_MI_IT_stud"]
date: 2026-11-30
updated: 2026-12-01
---
**30.11.26**

> [!info] Zuordnung
> Übungen zur Vorlesung [[🔢 Numerik]] (Gembris, SEM3): Aufgabenblatt 2, Ableitungen, Integrale, Splines, Gleichungssysteme.

### A1 – Numerische Differentiation

> [!todo]
> Berechnen Sie näherungsweise die erste und zweite Ableitung der Funktion $f(x) = e^{-x^2}$ an der Stelle $x = 1$. Verwenden Sie die zentralen Differenzenguotienten für die Schrittweite $h = 0.01$. Vergleichen Sie mit den Ergebnissen, die sich durch analytisches Ableiten ergeben. Runden Sie die Endergebnisse auf sechs Nachkommastellen; eventuell anfallende Zwischenergebnisse nicht runden.

Hinweis: [[6. Differentiation und Integration#6.1 Numerisch differenzieren|Numerisch differenzieren]].

### A2 – Numerische Integration

> [!todo]
> Berechnen Sie das bestimmte Integral („die Fläche unter dem Graphen") von $e^{-x^2}$ im Intervall 0 bis 1,3, also $\int_0^{1,3} e^{-x^2} dx$, mit der Trapez-Regel für eine Schrittweite von 0,05 und der Simpson-Regel für eine Schrittweite von 0,1.

Hinweise: [[6. Differentiation und Integration#6.4 Numerische Integration: Trapez-Verfahren|Trapez-Verfahren]] und [[6. Differentiation und Integration#6.6 Numerische Integration: Simpson-Verfahren|Simpson-Verfahren]].

### A3 – Kubische Spline-Interpolation

> [!todo]
> Bei der kubischen Spline-Interpolation wird ein Kurvenverlauf stückweise durch Polynome dritten Grades beschrieben. Als Beispiel sei der Fall betrachtet, dass drei Punkte $(x_0|y_0)$, $(x_1|y_1)$ und $(x_2|y_2)$ gegeben sind, wobei $x_0<x_1<x_2$. Für das linke Intervall $x_0 \le x \le x_1$ existiere eine Polynomfunktion $f(x)$ und für das rechte Intervall $x_1 \leq x \leq x_2$ eine Polynomfunktion $g(x)$:
>
> $$f(x) = a_3x^3 + a_2x^2 + a_1x + a_0, \quad a_3 \neq 0$$
> $$g(x) = b_3x^3 + b_2x^2 + b_1x + b_0, \quad b_3 \neq 0.$$
>
> Es wird gefordert, dass die Polynome an der (Naht-)Stelle $x_1$ in ihren Funktionswerten sowie ihren ersten und zweiten Ableitungen übereinstimmen. Stellen Sie aus diesen Forderungen Gleichungen für die Koeffizienten auf. Sind die Koeffizienten dadurch vollständig bestimmt?

**Lösung**

Die Ableitungen:

$$f'(x) = 3a_3x^2 + 2a_2x + a_1, \qquad f''(x) = 6a_3x + 2a_2$$

$$g'(x) = 3b_3x^2 + 2b_2x + b_1, \qquad g''(x) = 6b_3x + 2b_2$$

**Die sechs Gleichungen** aus den Forderungen an Nahtstelle und Stützpunkte:

1. $f(x_1) = g(x_1)$ (1. Gl.):
$$a_3x_1^3 + a_2x_1^2 + a_1x_1 + a_0 = b_3x_1^3 + b_2x_1^2 + b_1x_1 + b_0$$

2. $f'(x_1) = g'(x_1)$ (2. Gl.):
$$3a_3x_1^2 + 2a_2x_1 + a_1 = 3b_3x_1^2 + 2b_2x_1 + b_1$$

3. $f''(x_1) = g''(x_1)$ (3. Gl.):
$$6a_3x_1 + 2a_2 = 6b_3x_1 + 2b_2$$

4. $f(x_0) = y_0$ (4. Gl.):
$$a_3x_0^3 + a_2x_0^2 + a_1x_0 + a_0 = y_0$$

5. $f(x_1) = y_1$ (5. Gl.):
$$a_3x_1^3 + a_2x_1^2 + a_1x_1 + a_0 = y_1$$

6. $g(x_2) = y_2$ (6. Gl.):
$$b_3x_2^3 + b_2x_2^2 + b_1x_2 + b_0 = y_2$$

Mit 6 Gleichungen für 8 Unbekannte bleiben **2 Freiheitsgrade**: die Koeffizienten sind also **nicht vollständig bestimmt**. Wir nehmen daher dazu:
$$f''(x_0) = 0 \qquad \text{und} \qquad g''(x_2) = 0$$

### A4 – Gaußsches Eliminationsverfahren

> [!todo]
> Lösen Sie diese Gleichungssysteme mit dem Gaußschen Eliminationsverfahren:
> 
| a)  | $6x -y +2z = 1$<br>$5x -3y +3z = 4$<br>$3x -2y +z = 14$   |
| --- | --------------------------------------------------------- |
| b)  | $x + y -z = 4$<br>$4x -2y -2z = 3$<br>$-5x + 4y + 2z = 0$ |

**Lösung a)**

$$
\begin{aligned}
6x - y + 2z &= 1 \\
5x - 3y + 3z &= 4 \\
3x - 2y + z &= 14
\end{aligned}
$$

**Vorwärtselimination:*

**Schritt 1**

$$
\left(
\begin{array}{rrr|r}
6 & -1 & 2 & 1 \\
5 & -3 & 3 & 4 \\
3 & -2 & 1 & 14
\end{array}
\right)
\;\xrightarrow{\;Z_2 \to 6Z_2 - 5Z_1\;}\;
\left(
\begin{array}{rrr|r}
6 & -1 & 2 & 1 \\
0 & -13 & 8 & 19 \\
3 & -2 & 1 & 14
\end{array}
\right)
$$

**Schritt 2**

$$
\left(
\begin{array}{rrr|r}
6 & -1 & 2 & 1 \\
0 & -13 & 8 & 19 \\
3 & -2 & 1 & 14
\end{array}
\right)
\;\xrightarrow{\;Z_3 \to 2Z_3 - Z_1\;}\;
\left(
\begin{array}{rrr|r}
6 & -1 & 2 & 1 \\
0 & -13 & 8 & 19 \\
0 & -3 & 0 & 27
\end{array}
\right)
$$

Jetzt steht das System in Dreiecksform.

**Rückwärts einsetzen:**

- Zeile 3: $-3y = 27 \;\Rightarrow\; y = -9$
- Zeile 2: $-13y + 8z = 19 \;\Rightarrow\; 117 + 8z = 19 \;\Rightarrow\; z = -\tfrac{98}{8} = -\tfrac{49}{4} = -12{,}25$
- Zeile 1: $6x - y + 2z = 1 \;\Rightarrow\; 6x + 9 - \tfrac{49}{2} = 1 \;\Rightarrow\; 6x = \tfrac{33}{2} \;\Rightarrow\; x = \tfrac{11}{4} = 2{,}75$

$$\boxed{x = \tfrac{11}{4} = 2{,}75,\qquad y = -9,\qquad z = -\tfrac{49}{4} = -12{,}25}$$

**Lösung b)**

$$
\begin{aligned}
x + y - z &= 4 \\
4x - 2y - 2z &= 3 \\
-5x + 4y + 2z &= 0
\end{aligned}
$$

**Vorwärtselimination:**

**Schritt 1**

$$
\left(
\begin{array}{rrr|r}
1 & 1 & -1 & 4 \\
4 & -2 & -2 & 3 \\
-5 & 4 & 2 & 0
\end{array}
\right)
\;\xrightarrow{\;Z_2 \to Z_2 - 4Z_1\;}\;
\left(
\begin{array}{rrr|r}
1 & 1 & -1 & 4 \\
0 & -6 & 2 & -13 \\
-5 & 4 & 2 & 0
\end{array}
\right)
$$

**Schritt 2**

$$
\left(
\begin{array}{rrr|r}
1 & 1 & -1 & 4 \\
0 & -6 & 2 & -13 \\
-5 & 4 & 2 & 0
\end{array}
\right)
\;\xrightarrow{\;Z_3 \to Z_3 + 5Z_1\;}\;
\left(
\begin{array}{rrr|r}
1 & 1 & -1 & 4 \\
0 & -6 & 2 & -13 \\
0 & 9 & -3 & 20
\end{array}
\right)
$$

**Schritt 3**

$$
\left(
\begin{array}{rrr|r}
1 & 1 & -1 & 4 \\
0 & -6 & 2 & -13 \\
0 & 9 & -3 & 20
\end{array}
\right)
\;\xrightarrow{\;Z_3 \to 2Z_3 + 3Z_2\;}\;
\left(
\begin{array}{rrr|r}
1 & 1 & -1 & 4 \\
0 & -6 & 2 & -13 \\
0 & 0 & 0 & 1
\end{array}
\right)
$$

In der letzten Zeile steht $0 = 1$ — ein **Widerspruch**. Das System ist inkonsistent und hat **keine Lösung**:

$$\boxed{\mathbb{L} = \emptyset}$$
