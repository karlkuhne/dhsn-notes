**28.10.26**

Theorie: [[9. Satz von Bayes]]. Vorgehen („Kochrezept“):

**1.** Baumdiagramm zeichnen.

**2.** Die gegebenen Wahrscheinlichkeiten identifizieren (was ist Anteil, was ist bedingt?).

**3.** Alle Wahrscheinlichkeiten ins Baumdiagramm eintragen.

**4.** Pfadregeln (Zweige multiplizieren) und Satz von Bayes verwenden: Gesuchte Wahrscheinlichkeit = Pfad zur Bedingung durch Summe aller Pfade, die zur Bedingung führen.

### Aufgabe 1 – Krankheitstest

> [!todo]
> Ein medizinischer Schnelltest wird an einer Person durchgeführt. 10 % aller Menschen haben die Krankheit. Bei Kranken ist der Test zu 90 % positiv, bei Gesunden zu 20 %. Wie wahrscheinlich ist eine zufällig ausgewählte Person tatsächlich krank, wenn der Test positiv ist? $P(K \mid p) = ?$

Gegeben: $P(K) = 0{,}1$, $P(G) = 0{,}9$, $P(p \mid K) = 0{,}9$, $P(p \mid G) = 0{,}2$.

Pfade zu „positiv“:

$$
P(K \cap p) = 0{,}1 \cdot 0{,}9 = 0{,}09 \qquad P(G \cap p) = 0{,}9 \cdot 0{,}2 = 0{,}18
$$

$$
P(p) = 0{,}09 + 0{,}18 = 0{,}27 \qquad P(K \mid p) = \frac{0{,}09}{0{,}27} = 0{,}\overline{3}
$$

Obwohl der Test bei Kranken zu 90 % anschlägt, ist nur rund ein Drittel der positiv Getesteten wirklich krank, weil es so viele Gesunde gibt.

### Aufgabe 2 – Fahrräder

> [!todo]
> Eine Firma stellt Fahrräder in zwei Werken A und B her. Werk A produziert 60 % aller Fahrräder, Werk B 40 %. Bei Werk A sind 10 % aller Fahrräder defekt, bei Werk B 20 %. Ein zufällig ausgewähltes Fahrrad ist defekt. Wie wahrscheinlich stammt es aus Werk A? $P(A \mid d) = ?$

Die Zahl 20 % bei Werk B war an der Tafel schwer lesbar, der Baum rechnet mit $0{,}2$.

$$
P(A \cap d) = 0{,}6 \cdot 0{,}1 = 0{,}06 \qquad P(B \cap d) = 0{,}4 \cdot 0{,}2 = 0{,}08
$$

$$
P(d) = 0{,}06 + 0{,}08 = 0{,}14 \qquad P(A \mid d) = \frac{0{,}06}{0{,}14} \approx 0{,}43
$$

### Aufgabe 3 – Sportverein

> [!todo]
> In einem Sportverein sind 70 % der Mitglieder Erwachsene, 30 % Jugendliche. 40 % aller Erwachsenen und 60 % der Jugendlichen spielen Fußball. Ein zufällig ausgewähltes Mitglied spielt Fußball. Wie wahrscheinlich ist es ein Jugendlicher? $P(J \mid F) = ?$

$$
P(E \cap F) = 0{,}7 \cdot 0{,}4 = 0{,}28 \qquad P(J \cap F) = 0{,}3 \cdot 0{,}6 = 0{,}18
$$

$$
P(F) = 0{,}28 + 0{,}18 = 0{,}46 \qquad P(J \mid F) = \frac{0{,}18}{0{,}46} \approx 0{,}39
$$

### Aufgabe 4 – iPhone-Rabatte

> [!todo]
> Es werden 3 iPhone-Modelle verkauft. Die Verkaufsanteile sind iPhone 17: 50 %, 17 pro: 30 %, 17 pro max: 20 %. Mit einem Rabatt von mindestens 100 € werden verkauft: 10 % der 17, 30 % der 17 pro und 40 % der 17 pro max. Ein Kunde mit mindestens 100 € Rabatt wird zufällig ausgewählt. Mit welcher Wahrscheinlichkeit hat er ein iPhone 17 pro max?

Mit $R$ = „mit mindestens 100 € Rabatt“:

$$
P(17 \cap R) = 0{,}5 \cdot 0{,}1 = 0{,}05 \qquad P(17p \cap R) = 0{,}3 \cdot 0{,}3 = 0{,}09 \qquad P(17pm \cap R) = 0{,}2 \cdot 0{,}4 = 0{,}08
$$

$$
P(R) = 0{,}05 + 0{,}09 + 0{,}08 = 0{,}22 \qquad P(17pm \mid R) = \frac{0{,}08}{0{,}22} \approx 0{,}36
$$
