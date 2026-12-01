**28.10.26**

Prüfen Sie die Mengen $M$ und $N$ auf Disjunktheit. Vorgehen: den Schnitt $M \cap N$ bilden und mit $A \setminus B = A \cap \overline{B}$ umformen. Kommt $\emptyset$ heraus, sind $M$ und $N$ disjunkt. Hilfsmittel: [[2. Wahrscheinlichkeitstheorie#2.2 Weitere Mengenbeziehungen|Mengenbeziehungen]].

Der Trick ist fast immer derselbe: Taucht in einem Schnitt ein Ereignis zusammen mit seinem Komplement auf ($C \cap \overline{C}$), ist der ganze Schnitt leer.

### a)

> [!todo]
> $M = (A \cup B) \setminus C$, $\quad N = C \setminus (A \cap B)$

$$
\begin{aligned}
M \cap N &= \big((A \cup B) \cap \overline{C}\big) \cap \big(C \cap \overline{A \cap B}\big) \\
&= (A \cup B) \cap \overline{A \cap B} \cap \underbrace{\overline{C} \cap C}_{=\,\emptyset} = \emptyset
\end{aligned}
$$

Disjunkt.

### b)

> [!todo]
> $M = (A \setminus B) \cup (B \setminus C)$, $\quad N = (A \cap B) \setminus C$

$$
\begin{aligned}
M \cap N &= \big((A \cap \overline{B}) \cup (B \cap \overline{C})\big) \cap (A \cap B \cap \overline{C}) \\
&= \underbrace{(A \cap \overline{B} \cap A \cap B \cap \overline{C})}_{=\,\emptyset} \cup (B \cap \overline{C} \cap A \cap B \cap \overline{C}) \\
&= A \cap B \cap \overline{C} \ne \emptyset
\end{aligned}
$$

Nicht disjunkt: Alle Elemente aus $A \cap B \cap \overline{C}$ liegen in beiden Mengen.

### c)

> [!todo]
> $M = (A \cup B) \setminus (A \cap C)$, $\quad N = (A \cap C) \setminus C$

$$
\begin{aligned}
M \cap N &= \big((A \cup B) \cap \overline{A \cap C}\big) \cap \big(A \cap C \cap \overline{C}\big) \\
&= (A \cup B) \cap \overline{A \cap C} \cap A \cap \underbrace{C \cap \overline{C}}_{=\,\emptyset} = \emptyset
\end{aligned}
$$

Disjunkt.

### d)

> [!todo]
> $M = (A \cap \overline{B}) \cup (B \cap \overline{C})$, $\quad N = (\overline{A} \cap B) \cap C$

Der Schnitt wird auf beide Teile von $M$ verteilt:

$$
\begin{aligned}
M \cap N &= \underbrace{(A \cap \overline{B} \cap \overline{A} \cap B \cap C)}_{A \cap \overline{A} \,=\, \emptyset} \cup \underbrace{(B \cap \overline{C} \cap \overline{A} \cap B \cap C)}_{C \cap \overline{C} \,=\, \emptyset} = \emptyset
\end{aligned}
$$

Disjunkt.

### e)

> [!todo]
> $M = ((A \cup B) \setminus C) \cap (D \cup C)$, $\quad N = (C \setminus D) \cup ((A \cap B) \setminus D)$

Das war an der Tafel Hausaufgabe, die Lösung ist eigene Rechnung. Zuerst $M$ vereinfachen, weil $\overline{C} \cap C = \emptyset$ ist:

$$
M = (A \cup B) \cap \overline{C} \cap (D \cup C) = (A \cup B) \cap \overline{C} \cap D
$$

$N = (C \cap \overline{D}) \cup (A \cap B \cap \overline{D})$. Jetzt den Schnitt auf beide Teile von $N$ verteilen:

$$
M \cap N = \underbrace{(A \cup B) \cap \overline{C} \cap D \cap C \cap \overline{D}}_{=\,\emptyset} \cup \underbrace{(A \cup B) \cap \overline{C} \cap D \cap A \cap B \cap \overline{D}}_{=\,\emptyset} = \emptyset
$$

Beide Teile enthalten $D \cap \overline{D}$ (und der erste zusätzlich $C \cap \overline{C}$). Disjunkt.
