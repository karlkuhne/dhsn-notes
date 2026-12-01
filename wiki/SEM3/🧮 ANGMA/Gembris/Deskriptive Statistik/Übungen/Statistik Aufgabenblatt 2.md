---
tags: [sem3, angma]
type: exercise
sources: ["Aufgaben_DeskrStatistik_stud"]
date: 2026-10-08
updated: 2026-12-01
---
> [!info] Zuordnung
> Übungen zur Vorlesung [[📊 Deskriptive Statistik]] (Gembris, SEM3): Aufgabenblatt 2, Diagramme, Quantile, Mittelwert und Korrelation.

### A1 – Diagrammtypen

> [!todo]
> Welcher Diagrammtyp wäre für die grafische Darstellung der folgenden Merkmale besonders geeignet?
>
> a) Religionszugehörigkeit
> b) Alter
> c) Einkommensverteilung
> d) Sitzverteilung im Parlament

Hinweis: [[5. Diagrammarten]].

### A2 – Reaktionszeiten zweier Systeme

> [!todo]
> Ein Unternehmen analysiert die Reaktionszeiten (in Millisekunden) eines neuen Algorithmus für zwei verschiedene Systeme. Die gemessenen Daten für die Systeme A und B sind wie folgt:
>
> System A: 60, 80, 45, 70, 75, 53, 62, 50, 90, 52
>
> System B: 61, 42, 75, 50, 68, 60, 65, 55, 40, 58
>
> a) Bestimmen Sie für beide Systeme die 25 %-, 50 %- und 75 %-Quantile und zeichnen Sie die zugehörigen Box-Plots.
> b) Beschreiben Sie die Verteilung der Daten und gehen Sie dabei insbesondere auf mögliche Ausreißer, die Streuung und die Symmetrie der Daten ein.
> c) Erstellen Sie den zugehörigen Q-Q-Plot.
> d) Entscheiden Sie anhand der Ergebnisse aus a), ob System A oder B besser für Echtzeitberechnungen mit dem neuen Algorithmus geeignet ist, und begründen Sie Ihre Entscheidung.

Die Daten stehen schon **sortiert** da ($x_{(1)}$ = kleinster Wert, $x_{(10)}$ = größter):

| Platz | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **A** | 45 | 50 | 52 | 53 | 60 | 62 | 70 | 75 | 80 | 90 |
| **B** | 40 | 42 | 50 | 55 | 58 | 60 | 61 | 65 | 68 | 75 |

#### a) Quartile und Boxplot

Ein Quartil teilt die sortierte Liste: 25 % der Werte liegen darunter ($Q_1$), 50 % ($Q_2$ = Median), 75 % ($Q_3$).

Berechnung nach [[7. Quantile#7.4 Methode 2|Methode 2]]: erst $n \cdot p$ ausrechnen, dann
- **keine ganze Zahl** → aufrunden, den Wert auf diesem Platz nehmen
- **ganze Zahl** → Mittel aus dem Wert auf diesem Platz und dem nächsten

**$Q_1$** ($p = 0{,}25$): $10 \cdot 0{,}25 = 2{,}5$ → keine ganze Zahl → aufrunden auf Platz 3
- A: Platz 3 = **52**
- B: Platz 3 = **50**

**Median** ($p = 0{,}5$): $10 \cdot 0{,}5 = 5$ → ganze Zahl → Mittel aus Platz 5 und 6
- A: $(60 + 62)/2 =$ **61**
- B: $(58 + 60)/2 =$ **59**

**$Q_3$** ($p = 0{,}75$): $10 \cdot 0{,}75 = 7{,}5$ → aufrunden auf Platz 8

- A: Platz 8 = **75**
- B: Platz 8 = **65**

**Boxplot zeichnen:** Man braucht fünf Werte: Min, $Q_1$, Median, $Q_3$, Max.

| | Min | $Q_1$ | Median | $Q_3$ | Max |
|---|---|---|---|---|---|
| A | 45 | 52 | 61 | 75 | 90 |
| B | 40 | 50 | 59 | 65 | 75 |

Die **Box** geht von $Q_1$ bis $Q_3$, der **Strich** darin ist der Median, die **Whisker** gehen bis Min bzw. Max – *sofern* es keine Ausreißer gibt (siehe b).

```
ˆ
| au
| 
|      40   45   50   55   60   65   70   75   80   85   90
| A:        |-----[=====52====|61|======75]---------------|
| B:   |----------[====50====|59|==65]------|
| 
--------------------------------------------------------------------> t in m/s
```

#### b) Verteilung beschreiben

**Ausreißer:** Ein Wert ist Ausreißer, wenn er mehr als $1{,}5 \cdot \mathrm{IQR}$ außerhalb der Box liegt.
Dabei ist $\mathrm{IQR} = Q_3 - Q_1$ (Boxbreite).

- A: $\mathrm{IQR} = 75 - 52 = 23$ → Grenzen $52 - 34{,}5 = 17{,}5$ und $75 + 34{,}5 = 109{,}5$. Alle Werte liegen zwischen 45 und 90 → **keine Ausreißer**
- B: $\mathrm{IQR} = 65 - 50 = 15$ → Grenzen $27{,}5$ und $87{,}5$. Werte liegen zwischen 40 und 75 → **keine Ausreißer**

**Streuung:** Je breiter die Box, desto größer die Streuung. A: $\mathrm{IQR} = 23$, B: $\mathrm{IQR} = 15$ → **A streut mehr**. Das passt zur Spannweite (A: 45, B: 35).

**Symmetrie:** Bei einer symmetrischen Verteilung liegt der Median in der Mitte der Box (Durchschnitt Min/Max) und beide Whisker sind gleich lang.
- A: Median 61 liegt näher an $Q_1$ (Abstand 9) als an $Q_3$ (Abstand 14). Der obere Whisker ist länger (90 − 61 = 29 gegenüber 61 − 45 = 16). Der Mittelwert $\bar x = 63{,}7$ liegt über dem Median → **rechtsschief** (ein „Schwanz“ zu großen Werten)
- B: Abstände zum Median ungefähr gleich ($59 - 50 = 9$, $65 - 59 = 6$), $\bar x = 57{,}4$ nur knapp unter dem Median → **annähernd symmetrisch**

#### c) Q-Q-Plot

Idee: Man vergleicht die **Verteilungen** der beiden Systeme, indem man gleich platzierte Werte als Punkt aufträgt: x = Platz $k$ von B, y = Platz $k$ von A.

Also Platz 1 → Punkt (40 | 45), Platz 2 → (42 | 50) usw.:

```desmos-graph
left=35; right=95; bottom=35; top=95;
---
y=x
([40,42,50,55,58,60,61,65,68,75],[45,50,52,53,60,62,70,75,80,90])
```

Dazu zeichnet man die Winkelhalbierende $y = x$ ein. Sie wäre die Linie, auf der die Punkte lägen, wenn A und B **gleich** verteilt wären.

Was man abliest:
- Die Punkte liegen **über** der Linie → A hat bei gleichem Platz meist größere Zeiten, also ist A langsamer.
- Die Punkte sind **steiler** als die Linie (Anstieg von (40\|45) bis (75\|90) ca. $45/35 \approx 1{,}3$) → A streut stärker.
- Am oberen Ende geht die Punktwolke weiter nach oben weg → langer oberer Schwanz bei A (Rechtsschiefe).

#### d) Entscheidung

**System B.** Bei Echtzeit zählt, dass die Zeit **verlässlich klein** bleibt, nicht nur im Durchschnitt:

- Der Median ist ähnlich (59 gegenüber 61 ms) – das allein entscheidet es nicht.
- B streut weniger (IQR 15 gegenüber 23) → die Zeit ist besser vorhersagbar.
- B hat den besseren Worst Case: Max 75 gegenüber 90 ms, $Q_3$ 65 gegenüber 75 ms. Bei A dauert jede vierte Messung 75 ms oder länger.

### A3 – Kennzahlen von Hand

> [!todo]
> Berechnen Sie ohne elektronische Hilfsmittel die Mittelwerte, Varianzen und Standardabweichungen sowie die Kovarianz und den Korrelationskoeffizienten für folgende Datenreihen: $(2;2;4;4)$ und $(2;10;16;8)$.

Hinweis: [[8. Lagemaße]], [[9. Streuungs- und Formmaße]], [[10. Zusammenhangsmaße]].

### A4 – Eigenschaften des arithmetischen Mittels

> [!todo]
> Beweisen Sie diese beiden Eigenschaften des arithmetischen Mittels:
>
> a) Werden die Daten $x_1,\dots,x_n$ linear transformiert, $y_\nu = a + b\,x_\nu$, so ist das arithmetische Mittel der transformierten Daten gleich dem transformierten arithmetischen Mittel: $\bar y = a + b\,\bar x$.
>
> b) Sind $(x_1,y_1),\dots,(x_n,y_n)$ paarweise Beobachtungen inhaltlich korrespondierender Variablen $X$ und $Y$, so gilt für den Datensatz $z_1,\dots,z_n$ mit $z_\nu = x_\nu + y_\nu$: $\bar z = \bar x + \bar y$. Das arithmetische Mittel einer Summe ist gleich der Summe der arithmetischen Mittel.

### A5 – Korrelationskoeffizient

> [!todo]
> Berechnen Sie den Korrelationskoeffizienten für die folgenden Zahlen:
>
> a)
>
> | $x_i$ | 1 | 2 | 1 | 2 | 2 | 1 | 2 | 1 |
> |---|---|---|---|---|---|---|---|---|
> | $y_i$ | 3 | 4 | 3 | 4 | 4 | 3 | 4 | 3 |
>
> b)
>
> | $x_i$ | 1 | 2 | 1 | 2 |
> |---|---|---|---|
> | $y_i$ | 3 | 4 | 4 | 3 |
>
> c)
>
> | $x_i$ | −4 | −3 | −2 | −1 | 0 | 1 | 2 | 3 | 4 |
> |---|---|---|---|---|---|---|---|---|---|
> | $y_i$ | 16 | 9 | 4 | 1 | 0 | 1 | 4 | 9 | 16 |

### A6 – Invarianz des Korrelationskoeffizienten

> [!todo]
> Beweisen Sie, dass der Korrelationskoeffizient nach Pearson invariant ist gegenüber linearen Transformationen.

### Zusatzaufgabe 1 – Sinus und Kosinus

> [!todo]
> Bearbeitung mit einer Tabellenkalkulation: Stellen Sie eine Wertetabelle auf und berechnen Sie den Korrelationskoeffizienten für
>
> $x_i = \sin(0),\ \sin\left(\tfrac{1}{10}2\pi\right),\ \sin\left(\tfrac{2}{10}2\pi\right),\ \dots,\ \sin(2\pi)$
>
> $y_i = \cos(0),\ \cos\left(\tfrac{1}{10}2\pi\right),\ \cos\left(\tfrac{2}{10}2\pi\right),\ \dots,\ \cos(2\pi)$
>
> Versuchen Sie, das Ergebnis mit trigonometrischen Zusammenhängen zu erklären.

### Zusatzaufgabe 2 – Lineare Regression herleiten

> [!todo]
> Leiten Sie die Gleichungen der linearen Regression zur Bestimmung der Steigung und des $y$-Achsenabschnitts her.

Hinweis: [[11. Lineare Regression#11.3 Kleinste-Quadrate-Lösung|Kleinste-Quadrate-Lösung]].
