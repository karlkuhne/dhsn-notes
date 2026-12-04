Die wichtigsten Formeln aus Püstow (Kapitel 2 bis 15) zum schnellen Nachschlagen. Herleitungen und Beispiele stehen in den verlinkten Kapiteln.

## Wahrscheinlichkeit

[[2. Wahrscheinlichkeitstheorie]], [[5. Laplace-Experiment]]

| Regel | Formel |
|---|---|
| Axiome | $0 \le P(A) \le 1$, $\;P(\Omega) = 1$, $\;P(A \cup B) = P(A) + P(B)$ für $A \cap B = \emptyset$ |
| Gegenwahrscheinlichkeit | $P(\overline{A}) = 1 - P(A)$ |
| Siebformel | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ |
| Laplace | $P(A) = \dfrac{\lvert A \rvert}{\lvert \Omega \rvert}$ |

## Kombinatorik

[[4. Kombinatorik]]

| | Wiederholung | Reihenfolge | Formel |
|---|---|---|---|
| Permutation | ohne | zählt | $n!$ |
| Kombination 1 | ohne | egal | $\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$ |
| Kombination 2 | mit | egal | $\binom{n+k-1}{k}$ |
| Variation 1 | mit | zählt | $n^k$ |
| Variation 2 | ohne | zählt | $\dfrac{n!}{(n-k)!}$ |

## Bedingte Wahrscheinlichkeit und Unabhängigkeit

[[6. Bedingte Wahrscheinlichkeit]], [[7. Satz der totalen Wahrscheinlichkeit]], [[9. Satz von Bayes]], [[10. Stochastische Unabhängigkeit]]

| Regel | Formel |
|---|---|
| Bedingte Wahrscheinlichkeit | $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ |
| Multiplikationsregel | $P(A \cap B) = P(A \mid B) \cdot P(B)$ |
| Totale Wahrscheinlichkeit | $P(A) = \sum_i P(A \mid B_i) \cdot P(B_i)$ |
| Bayes | $P(A \mid B) = \dfrac{P(B \mid A) \cdot P(A)}{P(B)}$ |
| Unabhängigkeit | $P(A \mid B) = P(A)$, gleichbedeutend $P(A \cap B) = P(A) \cdot P(B)$ |

## Diskrete Zufallsvariable

[[11. Wahrscheinlichkeitsverteilungen]]

$f(x_i) = P(X = x_i)$ ist die Wahrscheinlichkeitsfunktion, $F(x) = P(X \le x)$ die Verteilungsfunktion.

| Größe | Formel |
|---|---|
| Normierung | $\sum_i f(x_i) = 1$ |
| Bereiche | $P(X > a) = 1 - F(a)$, $\;P(a < X \le b) = F(b) - F(a)$ |
| Erwartungswert | $E(X) = \mu = \sum_i x_i \cdot f(x_i)$ |
| Funktion von $X$ | $E\big(g(X)\big) = \sum_i g(x_i) \cdot f(x_i)$ |
| Varianz | $\operatorname{Var}(X) = \sigma^2 = \sum_i (x_i - \mu)^2 \cdot f(x_i)$ |
| Verschiebungssatz | $\operatorname{Var}(X) = E(X^2) - \big(E(X)\big)^2$ |
| Standardabweichung | $\sigma = \sqrt{\operatorname{Var}(X)}$ |
| Lineare Umformung | $E(cX + d) = c\,E(X) + d$, $\;\operatorname{Var}(cX + d) = c^2\,\operatorname{Var}(X)$ |

## Spezielle diskrete Verteilungen

[[11. Wahrscheinlichkeitsverteilungen#11.6 Spezielle diskrete Verteilungen|Bernoulli]], [[12. Binomialverteilung]]

| Verteilung | Wahrscheinlichkeit | $E(X)$ | $\operatorname{Var}(X)$ |
|---|---|---|---|
| Bernoulli $(p)$ | $f(1) = p$, $f(0) = 1-p$ | $p$ | $p\,(1-p)$ |
| Binomial $B(n;\,p)$ | $f(k) = \binom{n}{k}\,p^k\,(1-p)^{n-k}$ | $n\,p$ | $n\,p\,(1-p)$ |
| Geometrisch $(p)$ | $f(k) = (1-p)^{k-1}\,p$, $\;F(k) = 1 - (1-p)^k$ | $\dfrac{1}{p}$ | $\dfrac{1-p}{p^2}$ |

Standardabweichung jeweils $\sigma = \sqrt{\operatorname{Var}(X)}$. Binomial: $k$ Erfolge in $n$ Versuchen. Geometrisch: $k$-ter Versuch ist der erste Erfolg.

## Stetige Zufallsvariable

[[13. Stetige Verteilung]]

| Größe | Formel |
|---|---|
| Verteilungsfunktion | $F(x) = \int_{-\infty}^{x} f(t)\,dt$, $\;f(x) = F'(x)$ |
| Normierung und Positivität | $\int_{-\infty}^{\infty} f(x)\,dx = 1$, $\;f(x) \ge 0$ |
| Bereiche | $P(a < X \le b) = F(b) - F(a) = \int_a^b f(x)\,dx$, $\;P(X = x) = 0$ |
| Erwartungswert | $E(X) = \int_{-\infty}^{\infty} x \cdot f(x)\,dx$ |
| Varianz | $\operatorname{Var}(X) = \int_{-\infty}^{\infty} (x - \mu)^2 \cdot f(x)\,dx = E(X^2) - \big(E(X)\big)^2$ |

## Spezielle stetige Verteilungen

| Verteilung | Dichte $f(x)$ | $E(X)$ | $\operatorname{Var}(X)$ |
|---|---|---|---|
| Gleichverteilung $U(a,b)$ | $\dfrac{1}{b-a}$ für $a \le x \le b$, $F(x) = \dfrac{x-a}{b-a}$ | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ |
| Exponential $\operatorname{Exp}(\lambda)$ | $\lambda\,e^{-\lambda x}$ für $x \ge 0$, $F(x) = 1 - e^{-\lambda x}$ | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ |
| Normal $N(\mu,\sigma^2)$ | $\dfrac{1}{\sqrt{2\pi\sigma^2}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |

Bei der Exponentialverteilung gilt $P(X > x) = e^{-\lambda x}$. Bei der Normalverteilung liegen etwa 68 % der Werte in $\mu \pm \sigma$ und etwa 95 % in $\mu \pm 2\sigma$.

## Gammafunktion

[[14. Gammafunktion]]

$$
\Gamma(x) = \int_0^\infty t^{x-1} e^{-t}\,dt \quad (x > 0) \qquad \Gamma(x+1) = x\,\Gamma(x) \qquad \Gamma(1) = 1 \qquad \Gamma(n) = (n-1)!
$$

## Statistik: Schätzer

[[15. Statistik]]

| Größe | Formel |
|---|---|
| Arithmetisches Mittel | $\bar X = \dfrac{1}{n}\sum_{k=1}^{n} X_k$, $\;E[\bar X] = \mu$ |
| Erwartungstreue | $E[T] = \theta$ |
| Bias | $\operatorname{Bias}(T) = E[T] - \theta$ |
| Varianz des Mittelwerts | $\operatorname{Var}[\bar X] = \dfrac{\sigma^2}{n}$ |
| Empirische Varianz | $S_{n-1}^2 = \dfrac{1}{n-1}\sum_{k=1}^{n}(X_k - \bar X)^2$, $\;E[S_{n-1}^2] = \sigma^2$ |
| Empirische Standardabweichung | $S_{n-1} = \sqrt{S_{n-1}^2}$ |
| Standardabweichung des Mittelwerts | $s_{\bar X} = \dfrac{S_{n-1}}{\sqrt{n}}$ |
| Konsistenz | $\lim_{n\to\infty}\operatorname{Var}[T] = 0$ |

Die Division durch $n$ statt $n-1$ ergäbe $E[S_n^2] = \frac{n-1}{n}\sigma^2$, also einen zu kleinen Wert.
