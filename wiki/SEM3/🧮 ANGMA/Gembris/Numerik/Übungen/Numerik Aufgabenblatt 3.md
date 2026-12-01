---
tags: [sem3, angma]
type: exercise
sources: ["Aufgaben_ANGMA_Numerik_MI_IT_stud"]
date: 2026-11-30
updated: 2026-12-01
---
**30.11.26**

> [!info] Zuordnung
> Übungen zur Vorlesung [[🔢 Numerik]] (Gembris, SEM3): Aufgabenblatt 3, Fallbewegung mit Luftwiderstand.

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

Verfahren: [[8. Differentialgleichungen#8.3 Lösen von Differentialgleichungen: Explizites Eulerverfahren|Explizites Eulerverfahren]], [[8. Differentialgleichungen#8.4 Implizites Eulerverfahren|Implizites Eulerverfahren]] und [[8. Differentialgleichungen#8.6 Klassisches Runge-Kutta-Verfahren|Runge-Kutta-Verfahren]].
