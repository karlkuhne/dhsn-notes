**19.10.26**

Formel und Voraussetzung: [[5. Laplace-Experiment]]. Überall gilt $P(A) = \frac{|A|}{|\Omega|}$.

### Aufgabe 1

> [!todo]
> Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für eine gerade Zahl?

$A = \{2,4,6\}$, $\Omega = \{1,\dots,6\}$:

$$
P(A) = \frac{3}{6} = \frac{1}{2}
$$

### Aufgabe 2

> [!todo]
> Eine faire Münze wird einmal geworfen. $P(\text{Kopf}) = ?$

$$
P(\text{Kopf}) = \frac{1}{2}
$$

### Aufgabe 3

> [!todo]
> In einem undurchsichtigen Beutel sind 4 rote, 3 blaue und 3 grüne Kugeln. Eine Kugel wird zufällig gezogen. $P(\text{1 blaue}) = ?$

10 Kugeln insgesamt, 3 davon blau:

$$
P(\text{blau}) = \frac{3}{10}
$$

### Aufgabe 4

> [!todo]
> Ein fairer Würfel wird zweimal geworfen. Wie groß ist die Wahrscheinlichkeit dafür, dass zweimal die 6 fällt?

$|\Omega| = 36$ Paare, günstig ist nur $(6,6)$:

$$
P = \frac{1}{36}
$$

### Aufgabe 5

> [!todo]
> 2 faire Münzen werden gleichzeitig geworfen. Wie groß ist die Wahrscheinlichkeit dafür, genau einmal Kopf zu erhalten?

$\Omega = \{(K,K), (K,Z), (Z,K), (Z,Z)\}$ und $A = \{(K,Z), (Z,K)\}$:

$$
P(A) = \frac{2}{4} = \frac{1}{2}
$$

### Aufgabe 6

> [!todo]
> Ein Glücksrad hat 12 gleich große Felder. Sie sind von 1 bis 12 nummeriert. Wie groß ist die Wahrscheinlichkeit dafür, eine Zahl zu erdrehen, die durch 3 teilbar ist?

$A = \{3,6,9,12\}$:

$$
P(A) = \frac{4}{12} = \frac{1}{3}
$$

### Aufgabe 7

> [!todo]
> Zwei faire Würfel werden gleichzeitig geworfen. Wie groß ist die Wahrscheinlichkeit dafür, dass die Augensumme 7 beträgt?

$A = \{(1,6), (6,1), (2,5), (5,2), (3,4), (4,3)\}$:

$$
P(A) = \frac{6}{36} = \frac{1}{6}
$$

### Aufgabe 8

> [!todo]
> In einer Urne liegen 5 rote und 3 blaue Kugeln. Es werden nacheinander zwei Kugeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit dafür, dass beide rot sind?

Beim ersten Zug sind 5 von 8 Kugeln rot, beim zweiten (ohne Zurücklegen) 4 von 7. Die Wahrscheinlichkeiten entlang des Pfades werden multipliziert:

$$
P = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}
$$

### Aufgabe 9

> [!todo]
> Ein fairer Würfel wird dreimal geworfen. Wie groß ist $P(\text{mindestens einmal } 6)$?

Das Gegenteil von „mindestens einmal“ ist „keinmal“ ([[2. Wahrscheinlichkeitstheorie#2.3 Der Wahrscheinlichkeitsbegriff|Gegenwahrscheinlichkeit]]):

$$
P(\text{keine } 6) = \frac{5}{6} \cdot \frac{5}{6} \cdot \frac{5}{6} = \frac{125}{216}
$$

$$
P(\text{mindestens eine } 6) = 1 - \frac{125}{216} = \frac{91}{216}
$$

Das Produkt $\frac{1}{6} \cdot \frac{1}{6} \cdot \frac{1}{6}$ wäre dagegen die Wahrscheinlichkeit für dreimal die 6.
