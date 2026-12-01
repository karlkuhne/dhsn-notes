**16.10.26**

Formeln und Auswahl der richtigen Formel: [[4. Kombinatorik]].

### Aufgabe 1

> [!todo]
> Eine Eisdiele bietet 6 verschiedene Eissorten an. Sie möchten genau 2 Eiskugeln auswählen. Die Reihenfolge spielt keine Rolle. Wie viele Möglichkeiten gibt es, zwei Sorten auszuwählen?

Dieselbe Sorte darf zweimal vorkommen, also mit Wiederholung, Reihenfolge egal ($K_2$) mit $n = 6$ Sorten und $k = 2$:

$$
\binom{n+k-1}{k} = \binom{7}{2} = \frac{7!}{2!\,5!} = \frac{7 \cdot 6}{2} = 21
$$

Sind zwei verschiedene Sorten verlangt, sind es $\binom{6}{2} = 15$.

### Aufgabe 2

> [!todo]
> Ein PIN-Code besteht aus 4 Ziffern (0–9). Ziffern dürfen mehrfach vorkommen. Wie viele verschiedene PIN-Codes sind möglich?

Mit Wiederholung, Reihenfolge zählt ($V_1$):

$$
n^k = 10^4 = 10\,000
$$

### Aufgabe 3

> [!todo]
> Sie haben fünf verschiedene Bücher und möchten sie nebeneinander ins Regal stellen. Wie viele verschiedene Anordnungen gibt es?

Alle Bücher werden angeordnet, also eine Permutation:

$$
5! = 120
$$

### Aufgabe 4

> [!todo]
> In einer Gruppe sind 25 Studenten. Es werden ein Studiensprecher und ein Stellvertreter gewählt. Niemand darf beide Ämter annehmen. Wie viele mögliche Wahlausgänge gibt es?

Ohne Wiederholung, Reihenfolge zählt ($V_2$), da die Ämter verschieden sind:

$$
\frac{n!}{(n-k)!} = \frac{25!}{23!} = 25 \cdot 24 = 600
$$

### Aufgabe 5

> [!todo]
> Wie viele verschiedene Möglichkeiten gibt es, bei „6 aus 49“ den Hauptgewinn zu knacken (alle 6 richtig)?

Ohne Wiederholung, Reihenfolge egal ($K_1$). Die Möglichkeiten sind die möglichen Tipps, einer davon ist der Gewinn:

$$
\binom{49}{6} = \frac{49 \cdot 48 \cdot 47 \cdot 46 \cdot 45 \cdot 44}{6!} = 13\,983\,816
$$

An der Tafel war das Endergebnis nicht ausgerechnet.

### Aufgabe 6

> [!todo]
> Ein Passwort besteht aus 3 verschiedenen Buchstaben des englischen Alphabets. Die Reihenfolge spielt eine Rolle. Wie viele Passwörter kann man bilden?

Ohne Wiederholung, Reihenfolge zählt ($V_2$) mit $n = 26$ und $k = 3$:

$$
\binom{26}{3} \cdot 3! = \frac{26!}{23!} = 26 \cdot 25 \cdot 24 = 15\,600
$$

### Aufgabe 7

> [!todo]
> 7 Freunde sitzen nebeneinander auf einer Bank. Anna und Ben möchten unbedingt nebeneinander sitzen. Wie viele Möglichkeiten gibt es, die 7 Freunde anzuordnen?

Anna und Ben werden zu einem Block zusammengefasst. Dann sind 6 Einheiten anzuordnen:

$$
6! = 720
$$

Im Block können Anna und Ben noch die Plätze tauschen. Zählt das mit, sind es

$$
6! \cdot 2 = 1440
$$

Anordnungen der 7 Freunde. An der Tafel stand 720 als Hauptergebnis und 1440 für den Fall, dass die Reihenfolge im Block beachtet wird.

### Aufgabe 8

> [!todo]
> In einer Urne befinden sich 5 rote, 4 blaue und 3 grüne Kugeln. Alle Kugeln sind einzeln unterscheidbar. Es werden gleichzeitig 4 Kugeln ohne Zurücklegen gezogen. Wie viele Möglichkeiten gibt es, die genau 2 rote, 1 blaue und 1 grüne Kugel enthalten?

Die Farben werden getrennt gewählt (ohne Wiederholung, Reihenfolge egal), die Anzahlen werden multipliziert:

$$
\binom{5}{2} \cdot \binom{4}{1} \cdot \binom{3}{1} = 10 \cdot 4 \cdot 3 = 120
$$
