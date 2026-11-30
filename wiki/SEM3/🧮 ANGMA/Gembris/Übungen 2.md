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

Stellen Sie die Zahl $3125{,}75_{10}$ im 32-Bit-Gleitkommaformat nach IEEE 754 dar. Siehe [[2. Numerik#2.2 Zahlendarstellung|Gleitkomma-Zahlenformat]].

### A2 – Bisektion und Newton-Verfahren

Berechnen Sie die Nullstellen der Funktion $f(x) = \cos(x) - x$. Verwenden Sie das Bisektionsverfahren (a = 0; b = 1; 5 Iterationen) und das Newton-Verfahren (Startwert: 0,5; 3 Iterationen). Die Verwendung eines Taschenrechners oder einer Tabellenkalkulation ist vorgesehen.

Verfahren: [[2. Numerik#2.3.4 Nullstellen: Bisektions-Verfahren (=Intervallhalbierungs-Verfahren)|Bisektionsverfahren]] und [[2. Numerik#2.3.7 Nullstellen: Newton-Verfahren|Newton-Verfahren]].

### A3 – Wurzelberechnung

Berechnen Sie $\sqrt[5]{10}$ mit dem Newton-Verfahren (*: zusätzlich mit dem Bisektionsverfahren).

### A4 – Pathologische Funktion

Skizzieren Sie die Funktion $\sin(1/x)$ (als Beispiel für eine „pathologische" Funktion bei der Nullstellenbestimmung).

### A5 – Newton-Interpolation

Geben Sie die Newton-Interpolation für die folgenden Datenpunkte an:

![[2-datenpunkte-tabelle.jpeg|450]]

Siehe [[2. Numerik#2.4.5 Newton-Interpolation|Newton-Interpolation]].

## Aufgabenblatt 2 – Ableitungen, Integrale, Splines, Gleichungssysteme

### A1 – Numerische Differentiation

Berechnen Sie näherungsweise die erste und zweite Ableitung der Funktion $f(x) = e^{-x^2}$ an der Stelle $x = 1$. Verwenden Sie die zentralen Differenzenguotienten für die Schrittweite $h = 0.01$. Vergleichen Sie mit den Ergebnissen, die sich durch analytisches Ableiten ergeben. Runden Sie die Endergebnisse auf sechs Nachkommastellen; eventuell anfallende Zwischenergebnisse nicht runden.

Siehe [[2. Numerik#2.6.1 Numerisch differenzieren|Numerisch differenzieren]].

### A2 – Numerische Integration

Berechnen Sie das bestimmte Integral („die Fläche unter dem Graphen") von $e^{-x^2}$ im Intervall 0 bis 1,3, also $\int_0^{1,3} e^{-x^2} dx$. Verwenden Sie die Trapez-Regel für eine Schrittweite von 0,05 und die Simpson-Regel für eine Schrittweite von 0,1.

Siehe [[2. Numerik#2.6.4 Numerische Integration: Trapez-Verfahren|Trapez-Verfahren]] und [[2. Numerik#2.6.6 Numerische Integration: Simpson-Verfahren|Simpson-Verfahren]].

### A3 – Kubische Spline-Interpolation

Bei der kubischen Spline-Interpolation wird ein Kurvenverlauf stückweise durch Polynome dritten Grades beschrieben. Als Beispiel sei der Fall betrachtet, dass drei Punkte $(x_0|y_0)$, $(x_1|y_1)$ und $(x_2|y_2)$ gegeben sind, wobei $x_0<x_1<x_2$. Für das linke Intervall $x_0 \le x \le x_1$ existiere eine Polynomfunktion $f(x)$ und für das rechte Intervall $x_1 \leq x \leq x_2$ eine Polynomfunktion $g(x)$:

> [!formula] Polynome der kubischen Spline-Interpolation
> $$ f(x) = a_3x^3 + a_2x^2 + a_1x + a_0, a_3 \neq 0 $$
> $$ g(x) = b_3x^3 + b_2x^2 + b_1x + b_0, b_3 \neq 0. $$
> - $f(x)$: Polynomfunktion auf dem linken Intervall $x_0 \le x \le x_1$
> - $g(x)$: Polynomfunktion auf dem rechten Intervall $x_1 \leq x \leq x_2$
> - $a_3, b_3$: Koeffizienten der kubischen Terme, beide ungleich null

Es wird gefordert, dass die Polynome an der (Naht-)Stelle $x_1$ in ihren Funktionswerten sowie ihren ersten und zweiten Ableitungen übereinstimmen. Stellen Sie aus diesen Forderungen Gleichungen für die Koeffizienten auf. Sind die Koeffizienten dadurch vollständig bestimmt?

### A4 – Gaußsches Eliminationsverfahren

Lösen Sie diese Gleichungssysteme mit dem Gaußschen Eliminationsverfahren:

| a) |  | $6x -y +2z = 1$<br>$5x -3y +3z = 4$<br>$3x -2y$ $z = 14$  |  |
|----|--|-----------------------------------------------------------|--|
| b) |  | $x + y -z = 4$<br>$4x -2y -2z = 3$<br>$-5x + 4y + 2z = 0$ |  |

Siehe [[2. Numerik#2.7.4 Gaußsches Eliminationsverfahren|Gaußsches Eliminationsverfahren]].

## Aufgabenblatt 3 – Fallbewegung mit Luftwiderstand

Strömungswiderstand und Kraftgesetz nach Newton:

> [!formula] Strömungswiderstand und Kraftgesetz nach Newton
> $$ F_w = c_w A \frac{1}{2} \rho v^2 $$
> $$ F = m \cdot a = m \cdot \ddot{x} $$
> - $F_w$: Strömungswiderstand (Newton, N)
> - $c_w$: Luftwiderstandskoeffizient (dimensionslos)
> - $A$: Querschnittsfläche ($\mathrm{m}^2$)
> - $\rho$: Dichte der Luft ($\mathrm{kg}/\mathrm{m}^3$)
> - $v$: Geschwindigkeit ($\mathrm{m}/\mathrm{s}$)
> - $F$: Kraft (Newton, N)
> - $m$: Masse (kg)
> - $a$: Beschleunigung ($\mathrm{m}/\mathrm{s}^2$)
> - $\ddot{x}$: zweite Ableitung des Ortes nach der Zeit, also die Beschleunigung ($\mathrm{m}/\mathrm{s}^2$)

Ein Gegenstand mit der Masse $m = 100$ kg, dem Luftwiderstandskoeffizienten $c_w = 0.45$ und der Querschnittsfläche $A = 1\,\mathrm{m}^2$ wird aus einer Höhe $H$ fallengelassen (z. B. $H = 0$). Die Dichte der Luft betrage $\rho = 1 \frac{\text{kg}}{\text{m}^3}$. Gesucht ist die Zunahme der Geschwindigkeit als Funktion der Zeit. Der Vorgang wird durch die folgende Differentialgleichung beschrieben:

> [!formula] Differentialgleichung der Fallbewegung im Ort
> $$ m\ddot{x} = mg - c_w A \frac{1}{2} \rho \dot{x}^2 \quad |v = \dot{x} $$
> - $m\ddot{x}$: Masse mal Beschleunigung, also Masse mal zweite Ableitung des Ortes $\ddot{x}$
> - $mg$: Gewichtskraft mit der Fallbeschleunigung $g$
> - $c_w A \frac{1}{2} \rho \dot{x}^2$: Strömungswiderstand, der der Bewegung entgegenwirkt
> - $v = \dot{x}$: Geschwindigkeit als erste Ableitung des Ortes nach der Zeit

> [!formula] Differentialgleichung für die Geschwindigkeit
> $$ \Leftrightarrow \quad m\dot{v} = mg - c_w A \frac{1}{2} \rho v^2 $$
> - $\dot{v}$: zeitliche Änderung der Geschwindigkeit (Beschleunigung)
> - $m$: Masse (kg)
> - $g$: Fallbeschleunigung ($\mathrm{m}/\mathrm{s}^2$)
> - $c_w$: Luftwiderstandskoeffizient (dimensionslos)
> - $A$: Querschnittsfläche ($\mathrm{m}^2$)
> - $\rho$: Dichte der Luft ($\mathrm{kg}/\mathrm{m}^3$)
> - $v$: Geschwindigkeit ($\mathrm{m}/\mathrm{s}$)

Bestimmen Sie zunächst die Grenzgeschwindigkeit. Mit dieser lassen sich später die numerischen Berechnungen überprüfen.

Berechnen Sie unter Verwendung einer Tabellenkalkulation die Geschwindigkeit für den Zeitraum t = 0..20 s mit einer Schrittweite von 0,25 s. Benutzen Sie dazu die folgenden Verfahren:

- Explizites Eulerverfahren
- Implizites Eulerverfahren
- 4-stufiges, explizites Runge-Kutta-Verfahren $\mathbb{Z}^{\mathbb{Z}}$

Durch Anwendung des Verfahrens ergibt sich die folgende Gleichung für die Berechnung der ‚neuen' aus der ‚alten' Geschwindigkeit:

> [!formula] Neue Geschwindigkeit beim impliziten Eulerverfahren
> $$ v_1 = \frac{-m + \sqrt{m^2 + 2mc_wA\rho h v_0 + 2mc_wA\rho h^2g}}{c_wA\rho h} $$
> - $v_1$: neue Geschwindigkeit nach einem Zeitschritt ($\mathrm{m}/\mathrm{s}$)
> - $v_0$: alte Geschwindigkeit vor dem Zeitschritt ($\mathrm{m}/\mathrm{s}$)
> - $m$: Masse (kg)
> - $c_w$: Luftwiderstandskoeffizient (dimensionslos)
> - $A$: Querschnittsfläche ($\mathrm{m}^2$)
> - $\rho$: Dichte der Luft ($\mathrm{kg}/\mathrm{m}^3$)
> - $h$: Schrittweite (s)
> - $g$: Fallbeschleunigung ($\mathrm{m}/\mathrm{s}^2$)

Bestätigen Sie durch eine eigene Rechnung die Richtigkeit dieser Gleichung.

Verfahren: [[2. Numerik#2.8.3 Lösen von Differentialgleichungen: Explizites Eulerverfahren|Explizites Eulerverfahren]], [[2. Numerik#2.8.4 Implizites Eulerverfahren|Implizites Eulerverfahren]] und [[2. Numerik#2.8.6 Klassisches Runge-Kutta-Verfahren|Runge-Kutta-Verfahren]].
