**02.12.26**

Theorie: [[12. Binomialverteilung]] und [[10. Stochastische Unabhängigkeit]]. Ein Handelstag hat drei Ausgänge: steigt ($s$), fällt ($f$), unverändert ($u$) mit $P(s) = 0{,}6$, $P(f) = 0{,}3$, $P(u) = 0{,}1$. Die Tage sind unabhängig.

### Aufgabe – Aktienhandel bei Trade Republic

> [!todo]
> Ein Anleger investiert über Trade Republic in eine Aktie. Für jeden Handelstag gelten folgende Wahrscheinlichkeiten: Mit 60 % steigt die Aktie, mit 30 % fällt sie, mit 10 % bleibt der Kurs unverändert. Die Kursentwicklungen der einzelnen Tage sind unabhängig voneinander.

### a)

> [!todo]
> Zeichnen Sie ein Baumdiagramm für zwei aufeinanderfolgende Handelstage.

```mermaid
flowchart LR
    S((Start)) -->|0,6| S1[Tag 1: s]
    S -->|0,3| F1[Tag 1: f]
    S -->|0,1| U1[Tag 1: u]
    S1 -->|0,6| SS["s,s: 0,36"]
    S1 -->|0,3| SF["s,f: 0,18"]
    S1 -->|0,1| SU["s,u: 0,06"]
    F1 -->|0,6| FS["f,s: 0,18"]
    F1 -->|0,3| FF["f,f: 0,09"]
    F1 -->|0,1| FU["f,u: 0,03"]
    U1 -->|0,6| US["u,s: 0,06"]
    U1 -->|0,3| UF["u,f: 0,03"]
    U1 -->|0,1| UU["u,u: 0,01"]
```

Die Pfadwahrscheinlichkeit ist das Produkt der Zweige, weil die Tage unabhängig sind. Probe: Alle neun Pfade summieren sich zu $1$.

### b)

> [!todo]
> Berechnen Sie die Wahrscheinlichkeit, dass die Aktie an beiden Tagen steigt.

$$
P(s,s) = 0{,}6 \cdot 0{,}6 = 0{,}36
$$

### c)

> [!todo]
> Berechnen Sie die Wahrscheinlichkeit, dass die Aktie an mindestens einem der beiden Tage fällt.

Über die Gegenwahrscheinlichkeit: „Kein Tag fällt“ heißt, dass an beiden Tagen $s$ oder $u$ eintritt, mit $P(\text{nicht } f) = 0{,}7$ pro Tag.

$$
P(\text{mind. einmal } f) = 1 - 0{,}7^2 = 1 - 0{,}49 = 0{,}51
$$

Probe über den Baum: Alle Pfade mit einem $f$ sind $0{,}18 + 0{,}18 + 0{,}09 + 0{,}03 + 0{,}03 = 0{,}51$.

### d)

> [!todo]
> Berechnen Sie die Wahrscheinlichkeit, dass die Aktie innerhalb von zehn Handelstagen genau sechsmal steigt.

Pro Tag zählt nur „steigt“ oder „steigt nicht“, also ist die Anzahl $X$ der Steigetage binomialverteilt mit $n = 10$ und $p = 0{,}6$. „Fällt“ und „unverändert“ gehören zusammen zu „steigt nicht“ mit $1 - p = 0{,}4$.

$$
P(X = 6) = \binom{10}{6} \cdot 0{,}6^6 \cdot 0{,}4^4 = 210 \cdot 0{,}046656 \cdot 0{,}0256 \approx 0{,}2508
$$

Mit etwa $25{,}1\ \%$ steigt die Aktie also genau sechsmal.

### e)

> [!todo]
> Bestimmen Sie den Erwartungswert und die Standardabweichung für die Anzahl der Tage mit steigenden Kursen innerhalb von zehn Handelstagen.

Für $X \sim B(10;\, 0{,}6)$ gilt:

$$
E(X) = n\,p = 10 \cdot 0{,}6 = 6
$$

$$
\operatorname{Var}(X) = n\,p\,(1-p) = 10 \cdot 0{,}6 \cdot 0{,}4 = 2{,}4 \qquad \sigma = \sqrt{2{,}4} \approx 1{,}55
$$

Im Mittel steigt die Aktie an 6 von 10 Tagen, mit einer Streuung von etwa 1,5 Tagen.

### Zusatzaufgabe

> [!todo]
> Wie viele Handelstage muss der Anleger mindestens beobachten, damit die Wahrscheinlichkeit, dass die Aktie mindestens einmal steigt, über 99 % liegt?

Gegenwahrscheinlichkeit: „An keinem der $n$ Tage steigt sie“ hat die Wahrscheinlichkeit $0{,}4^n$.

$$
1 - 0{,}4^n > 0{,}99 \quad\Longleftrightarrow\quad 0{,}4^n < 0{,}01 \quad\Longleftrightarrow\quad n > \frac{\ln 0{,}01}{\ln 0{,}4} \approx 5{,}03
$$

Der Logarithmus kehrt das Ungleichheitszeichen um, weil $\ln 0{,}4 < 0$ ist. Also $n = 6$.

Probe: $1 - 0{,}4^5 = 0{,}98976 < 0{,}99$ und $1 - 0{,}4^6 \approx 0{,}9959 > 0{,}99$.
