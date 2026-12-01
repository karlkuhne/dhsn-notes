**30.09.26**

Vereinfachen Sie so weit wie möglich. Regeln: [[2. Wahrscheinlichkeitstheorie#2.2 Weitere Mengenbeziehungen|Rechengesetze für Mengen]].

### a)

> [!todo]
> $A \cup (A \cap B)$

$A \cup (A \cap B) = A$ (2. Absorptionsgesetz)

### b)

> [!todo]
> $(A \cap B) \cup (B \cap A) \cup B$

Kommutativgesetz und $(A \cap B) \cup (A \cap B) = A \cap B$ geben $(A \cap B) \cup B$. Das 2. Absorptionsgesetz (mit vertauschten Rollen) ergibt $B$.

### c)

> [!todo]
> $(A \cup B) \cap (A \cup C)$

$(A \cup B) \cap (A \cup C) = A \cup (B \cap C)$ (2. Distributivgesetz)

### d)

> [!todo]
> $(A \cap B) \cup (A \cap (B \cup C))$

$$
\begin{aligned}
(A \cap B) \cup (A \cap (B \cup C)) &= (A \cap B) \cup \big((A \cap B) \cup (A \cap C)\big) \\
&= (A \cap B) \cup (A \cap C) \\
&= A \cap (B \cup C)
\end{aligned}
$$

### e)

> [!todo]
> $(A \cup B) \cap (A \cup (B \cap C))$

$$
\begin{aligned}
(A \cup B) \cap (A \cup (B \cap C)) &= (A \cup B) \cap \big((A \cup B) \cap (A \cup C)\big) \\
&= (A \cup B) \cap (A \cup C) \\
&= A \cup (B \cap C)
\end{aligned}
$$

### f)

> [!todo]
> $(A \cap (B \cup C)) \cup (A \cap B)$

$$
\begin{aligned}
(A \cap (B \cup C)) \cup (A \cap B) &= (A \cap B) \cup (A \cap C) \cup (A \cap B) \\
&= (A \cap B) \cup (A \cap C) \\
&= A \cap (B \cup C)
\end{aligned}
$$

### g)

> [!todo]
> $((A \cup B) \cap A) \cup (A \cap (B \cup C))$

Es gilt $(A \cup B) \cap A = A$ (1. Absorptionsgesetz), also

$$
A \cup (A \cap (B \cup C)) = A
$$

(2. Absorptionsgesetz)

### h)

> [!todo]
> $((A \cup B) \cap (A \cup C)) \cap (B \cup C)$

$$
\begin{aligned}
((A \cup B) \cap (A \cup C)) \cap (B \cup C) &= (A \cup (B \cap C)) \cap (B \cup C) \\
&= (A \cap (B \cup C)) \cup \big((B \cap C) \cap (B \cup C)\big) \\
&= (A \cap (B \cup C)) \cup (B \cap C)
\end{aligned}
$$

Das war an der Tafel Hausaufgabe. Weiter ausmultipliziert ergibt sich eine symmetrische Form (eigene Umformung, nicht von der Tafel):

$$
(A \cap B) \cup (A \cap C) \cup (B \cap C)
$$

### i)

> [!todo]
> $\overline{\overline{A} \cup (B \cap C)} \cap A$

De Morgan auf die Klammer anwenden:

$$
\overline{\overline{A} \cup (B \cap C)} \cap A = \big(A \cap \overline{B \cap C}\big) \cap A = A \cap \overline{B \cap C}
$$
