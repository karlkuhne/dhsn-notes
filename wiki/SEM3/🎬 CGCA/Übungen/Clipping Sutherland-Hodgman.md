---
tags: [sem3, cgca]
type: exercise
sources: []
date: 2026-11-20
updated: 2026-11-20
---
**20.11.26**

> [!todo]
> Das Dreieck $D = (A, B, C)$ liegt teilweise außerhalb des Fensters mit den Kanten $l$, $r$, $o$ und $u$. Schneiden Sie es mit dem Sutherland-Hodgman-Algorithmus zu. Geben Sie das Ausgabepolygon nach dem Durchlauf an $o$ und nach dem Durchlauf an $r$ an.
>
> ![[clipping-uebung-aufgabe.svg|450]]

| Regel | $P \rightarrow Q$ | Ausgabe  |
| ----- | ----------------- | -------- |
| 1     | O → O             | nichts   |
| 2     | O → I             | $S$, $Q$ |
| 3     | I → I             | $Q$      |
| 4     | I → O             | $S$      |

**Durchlauf an $o$**

Innen ist alles unterhalb der Kante $o$. Nur $B$ liegt oberhalb, also außen. Die Kanten von $D$ sind $A \rightarrow B$, $B \rightarrow C$ und $C \rightarrow A$.

| Kante | Regel | Ausgabe |
|---|---|---|
| $A \rightarrow B$ | 4 | $(S_1)$ |
| $B \rightarrow C$ | 2 | $(S_1, S_2, C)$ |
| $C \rightarrow A$ | 3 | $(S_1, S_2, C, A)$ |

$A \rightarrow B$ verlässt das Fenster, nur der Schnittpunkt $S_1$ wird ausgegeben. $B \rightarrow C$ kommt wieder herein, also $S_2$ und $C$. $C \rightarrow A$ liegt ganz innen, also $A$.

Ergebnis an $o$: $(S_1, S_2, C, A)$

![[clipping-uebung-durchlauf-o.svg|450]]

**Durchlauf an $r$**

Eingabe ist das Ergebnis des vorigen Durchlaufs. Innen ist alles links von $r$. Außen liegen $S_2$ und $C$. Die Kanten sind $S_1 \rightarrow S_2$, $S_2 \rightarrow C$, $C \rightarrow A$ und $A \rightarrow S_1$.

| Kante | Regel | Ausgabe |
|---|---|---|
| $S_1 \rightarrow S_2$ | 4 | $(S_3)$ |
| $S_2 \rightarrow C$ | 1 | $(S_3)$ |
| $C \rightarrow A$ | 2 | $(S_3, S_4, A)$ |
| $A \rightarrow S_1$ | 3 | $(S_3, S_4, A, S_1)$ |

$S_1 \rightarrow S_2$ geht nach außen, also nur der neue Schnittpunkt $S_3$. $S_2 \rightarrow C$ liegt ganz außen, es kommt nichts dazu. $C \rightarrow A$ geht hinein, also $S_4$ und $A$. $A \rightarrow S_1$ liegt ganz innen, also $S_1$.

Ergebnis an $r$: $(S_3, S_4, A, S_1)$

![[clipping-uebung-durchlauf-r.svg|450]]

**Restliche Kanten**

Alle Punkte liegen jetzt innerhalb von $l$ und $u$. Diese beiden Durchläufe ändern nichts, das Ergebnis bleibt $(S_3, S_4, A, S_1)$.
