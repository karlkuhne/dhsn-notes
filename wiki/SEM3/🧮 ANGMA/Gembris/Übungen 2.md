---
tags: [sem3, angma]
type: exercise
sources: ["Aufgaben_ANGMA_Numerik_MI_IT_stud"]
date: 2026-11-30
updated: 2026-11-30
---
**30.11.26**

> [!info] Zuordnung
> Übungen zur Vorlesung [[2. Numerik]] (Gembris, SEM3). Die Aufgabenblätter behandeln Zahlendarstellung, Nullstellen, Interpolation, Differentiation/Integration, lineare Gleichungssysteme und Differentialgleichungen.

## Aufgabenblatt 1 – Zahlendarstellung und Nullstellen

### A1 – IEEE-754-Gleitkommaformat

> [!todo]
> Stellen Sie die Zahl $3125{,}75_{10}$ im 32-Bit-Gleitkommaformat nach IEEE 754 dar.

Hinweis: [[2. Numerik#2.2 Zahlendarstellung|Gleitkomma-Zahlenformat]].

### A2 – Bisektion und Newton-Verfahren

> [!todo]
> Berechnen Sie die Nullstellen der Funktion $f(x) = \cos(x) - x$. Verwenden Sie das Bisektionsverfahren (a = 0; b = 1; 5 Iterationen) und das Newton-Verfahren (Startwert: 0,5; 3 Iterationen). Die Verwendung eines Taschenrechners oder einer Tabellenkalkulation ist vorgesehen.

Verfahren: [[2. Numerik#2.3.4 Nullstellen: Bisektions-Verfahren (=Intervallhalbierungs-Verfahren)|Bisektionsverfahren]] und [[2. Numerik#2.3.7 Nullstellen: Newton-Verfahren|Newton-Verfahren]].

### A3 – Wurzelberechnung

> [!todo]
> Berechnen Sie $\sqrt[5]{10}$ mit dem Newton-Verfahren (*: zusätzlich mit dem Bisektionsverfahren).

### A4 – Pathologische Funktion

> [!todo]
> Skizzieren Sie die Funktion $\sin(1/x)$ (als Beispiel für eine „pathologische" Funktion bei der Nullstellenbestimmung).

### A5 – Newton-Interpolation

> [!todo]
> Geben Sie die Newton-Interpolation für die folgenden Datenpunkte an:

![[2-datenpunkte-tabelle.jpeg|450]]

Hinweis: [[2. Numerik#2.4.5 Newton-Interpolation|Newton-Interpolation]].

## Aufgabenblatt 2 – Ableitungen, Integrale, Splines, Gleichungssysteme

### A1 – Numerische Differentiation

> [!todo]
> Berechnen Sie näherungsweise die erste und zweite Ableitung der Funktion $f(x) = e^{-x^2}$ an der Stelle $x = 1$. Verwenden Sie die zentralen Differenzenguotienten für die Schrittweite $h = 0.01$. Vergleichen Sie mit den Ergebnissen, die sich durch analytisches Ableiten ergeben. Runden Sie die Endergebnisse auf sechs Nachkommastellen; eventuell anfallende Zwischenergebnisse nicht runden.

Hinweis: [[2. Numerik#2.6.1 Numerisch differenzieren|Numerisch differenzieren]].

### A2 – Numerische Integration

> [!todo]
> Berechnen Sie das bestimmte Integral („die Fläche unter dem Graphen") von $e^{-x^2}$ im Intervall 0 bis 1,3, also $\int_0^{1,3} e^{-x^2} dx$, mit der Trapez-Regel für eine Schrittweite von 0,05 und der Simpson-Regel für eine Schrittweite von 0,1.

Hinweise: [[2. Numerik#2.6.4 Numerische Integration: Trapez-Verfahren|Trapez-Verfahren]] und [[2. Numerik#2.6.6 Numerische Integration: Simpson-Verfahren|Simpson-Verfahren]].

### A3 – Kubische Spline-Interpolation

> [!todo]
> Bei der kubischen Spline-Interpolation wird ein Kurvenverlauf stückweise durch Polynome dritten Grades beschrieben. Als Beispiel sei der Fall betrachtet, dass drei Punkte $(x_0|y_0)$, $(x_1|y_1)$ und $(x_2|y_2)$ gegeben sind, wobei $x_0<x_1<x_2$. Für das linke Intervall $x_0 \le x \le x_1$ existiere eine Polynomfunktion $f(x)$ und für das rechte Intervall $x_1 \leq x \leq x_2$ eine Polynomfunktion $g(x)$:
>
> $$f(x) = a_3x^3 + a_2x^2 + a_1x + a_0, \quad a_3 \neq 0$$
> $$g(x) = b_3x^3 + b_2x^2 + b_1x + b_0, \quad b_3 \neq 0.$$
>
> Es wird gefordert, dass die Polynome an der (Naht-)Stelle $x_1$ in ihren Funktionswerten sowie ihren ersten und zweiten Ableitungen übereinstimmen. Stellen Sie aus diesen Forderungen Gleichungen für die Koeffizienten auf. Sind die Koeffizienten dadurch vollständig bestimmt?

**Lösung**

Zunächst die Ableitungen beider Polynome:

$$f'(x) = 3a_3x^2 + 2a_2x + a_1, \qquad f''(x) = 6a_3x + 2a_2$$

$$g'(x) = 3b_3x^2 + 2b_2x + b_1, \qquad g''(x) = 6b_3x + 2b_2$$

**Interpolationsbedingungen:** Jedes Polynom muss die Punkte seines Intervalls treffen, die Nahtstelle $x_1$ also beide:

$$a_3x_0^3 + a_2x_0^2 + a_1x_0 + a_0 = y_0 \qquad (1)$$

$$a_3x_1^3 + a_2x_1^2 + a_1x_1 + a_0 = y_1 \qquad (2)$$

$$b_3x_1^3 + b_2x_1^2 + b_1x_1 + b_0 = y_1 \qquad (3)$$

$$b_3x_2^3 + b_2x_2^2 + b_1x_2 + b_0 = y_2 \qquad (4)$$

**Stetigkeit an der Nahtstelle:** Die Funktionswerte stimmen wegen (2) und (3) bereits überein. Neu kommen nur die erste und zweite Ableitung hinzu:

$$3a_3x_1^2 + 2a_2x_1 + a_1 = 3b_3x_1^2 + 2b_2x_1 + b_1 \qquad (5)$$

$$6a_3x_1 + 2a_2 = 6b_3x_1 + 2b_2 \qquad (6)$$

**Zählen der Gleichungen:** Es gibt **8 Unbekannte** ($a_0, \dots, a_3, b_0, \dots, b_3$), aber nur **6 Gleichungen**. Die Koeffizienten sind also **nicht vollständig bestimmt** – es bleiben **2 Freiheitsgrade**.

Es müssen zwei zusätzliche Randbedingungen vorgegeben werden. Üblich sind:

- **Natürlicher Spline:** $f''(x_0) = 0$ und $g''(x_2) = 0$, also
$$6a_3x_0 + 2a_2 = 0 \qquad (7)$$
$$6b_3x_2 + 2b_2 = 0 \qquad (8)$$
- **Eingespannter Spline:** die Ableitungen an den Rändern, $f'(x_0)$ und $g'(x_2)$, sind vorgegeben.

Mit zwei solchen Bedingungen entstehen 8 Gleichungen für 8 Unbekannte; das lineare Gleichungssystem ist dann eindeutig lösbar (siehe [[2. Numerik#2.7.4 Gaußsches Eliminationsverfahren|Gaußsches Eliminationsverfahren]] und Aufgabe A4).

**Explizite Darstellung für den natürlichen Spline**

Mit den Intervallbreiten $h_0 = x_1 - x_0$, $h_1 = x_2 - x_1$ und den Momenten $M_i = S''(x_i)$ gilt $M_0 = M_2 = 0$.

**Herleitung:** Für ein Intervall $[x_i, x_{i+1}]$ hat die Ableitung an den Enden die Werte

$$S_i'(x_i) = \frac{y_{i+1}-y_i}{h_i} - \frac{h_i}{6}(2M_i+M_{i+1}), \qquad S_i'(x_{i+1}) = \frac{y_{i+1}-y_i}{h_i} + \frac{h_i}{6}(M_i+2M_{i+1}).$$

Gleichsetzen von $S_0'(x_1)$ und $S_1'(x_1)$ und Multiplikation mit $6$ liefert:

$$h_0M_0 + 2(h_0+h_1)M_1 + h_1M_2 = 6\left(\frac{y_2-y_1}{h_1} - \frac{y_1-y_0}{h_0}\right)$$

Damit ist das einzige noch unbekannte Moment

$$M_1 = \frac{3}{h_0+h_1}\left(\frac{y_2-y_1}{h_1} - \frac{y_1-y_0}{h_0}\right)$$

Die beiden Polynome lauten damit:

$$f(x) = \frac{M_1(x-x_0)^3}{6h_0} + y_0\frac{x_1-x}{h_0} + \left(y_1 - \frac{M_1h_0^2}{6}\right)\frac{x-x_0}{h_0}$$

$$g(x) = \frac{M_1(x_2-x)^3}{6h_1} + \left(y_1 - \frac{M_1h_1^2}{6}\right)\frac{x_2-x}{h_1} + y_2\frac{x-x_1}{h_1}$$

**Probe:** $f(x_0) = y_0$, $f(x_1) = y_1 = g(x_1)$, $g(x_2) = y_2$; außerdem ist $f''(x_0) = M_0 = 0$, $g''(x_2) = M_2 = 0$ und $f''(x_1) = g''(x_1) = M_1$. Die Steigungen an der Nahtstelle stimmen wegen der Bestimmungsgleichung für $M_1$ ebenfalls überein.

### A4 – Gaußsches Eliminationsverfahren

> [!todo]
> Lösen Sie diese Gleichungssysteme mit dem Gaußschen Eliminationsverfahren:

| a) |  | $6x -y +2z = 1$<br>$5x -3y +3z = 4$<br>$3x -2y$ $z = 14$  |  |
|----|--|-----------------------------------------------------------|--|
| b) |  | $x + y -z = 4$<br>$4x -2y -2z = 3$<br>$-5x + 4y + 2z = 0$ |  |

Hinweis: [[2. Numerik#2.7.4 Gaußsches Eliminationsverfahren|Gaußsches Eliminationsverfahren]].

## Aufgabenblatt 3 – Fallbewegung mit Luftwiderstand

Strömungswiderstand und Kraftgesetz nach Newton:

$$F_w = c_w A \frac{1}{2} \rho v^2, \qquad F = m \cdot a = m \cdot \ddot{x}$$

Ein Gegenstand mit der Masse $m = 100$ kg, dem Luftwiderstandskoeffizienten $c_w = 0.45$ und der Querschnittsfläche $A = 1\,\mathrm{m}^2$ wird aus einer Höhe $H$ fallengelassen (z. B. $H = 0$). Die Dichte der Luft betrage $\rho = 1 \frac{\text{kg}}{\text{m}^3}$. Gesucht ist die Zunahme der Geschwindigkeit als Funktion der Zeit. Der Vorgang wird durch die folgende Differentialgleichung beschrieben:

$$m\ddot{x} = mg - c_w A \frac{1}{2} \rho \dot{x}^2 \quad |v = \dot{x}$$

$$\Leftrightarrow \quad m\dot{v} = mg - c_w A \frac{1}{2} \rho v^2$$

> [!todo]
> Bestimmen Sie zunächst die Grenzgeschwindigkeit. Mit dieser lassen sich später die numerischen Berechnungen überprüfen.

> [!todo]
> Berechnen Sie unter Verwendung einer Tabellenkalkulation die Geschwindigkeit für den Zeitraum t = 0..20 s mit einer Schrittweite von 0,25 s. Benutzen Sie dazu die folgenden Verfahren:
>
> - Explizites Eulerverfahren
> - Implizites Eulerverfahren
> - 4-stufiges, explizites Runge-Kutta-Verfahren $\mathbb{Z}^{\mathbb{Z}}$

**Implizites Eulerverfahren:** Durch Anwendung des Verfahrens ergibt sich die folgende Gleichung für die Berechnung der ,neuen' aus der ,alten' Geschwindigkeit:

$$v_1 = \frac{-m + \sqrt{m^2 + 2mc_wA\rho h v_0 + 2mc_wA\rho h^2g}}{c_wA\rho h}$$

> [!todo]
> Bestätigen Sie durch eine eigene Rechnung die Richtigkeit dieser Gleichung.

Verfahren: [[2. Numerik#2.8.3 Lösen von Differentialgleichungen: Explizites Eulerverfahren|Explizites Eulerverfahren]], [[2. Numerik#2.8.4 Implizites Eulerverfahren|Implizites Eulerverfahren]] und [[2. Numerik#2.8.6 Klassisches Runge-Kutta-Verfahren|Runge-Kutta-Verfahren]].
