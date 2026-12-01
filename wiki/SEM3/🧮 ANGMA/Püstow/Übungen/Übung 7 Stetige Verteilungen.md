**26.11.26**

Theorie: [[13. Stetige Verteilung]].

Für Aufgabe 1 gilt bei stetigen ZV:

$$
E(X) = \int_{-\infty}^{\infty} x \cdot f(x)\,dx \qquad \operatorname{Var}(X) = \int_{-\infty}^{\infty} (x - E(X))^2 \cdot f(x)\,dx
$$

### Aufgabe 1a – Exponentialverteilung

> [!todo]
> Berechnen Sie zur stetigen Wahrscheinlichkeitsverteilung Erwartungswert und Varianz:
> $$f(x) = \begin{cases} \lambda e^{-\lambda x} & x \ge 0 \\ 0 & x < 0 \end{cases} \qquad \lambda > 0$$

**Erwartungswert**

$$
E(X) = \int_0^\infty x \cdot \lambda e^{-\lambda x}\,dx = \lambda \int_0^\infty x\, e^{-\lambda x}\,dx
$$

Partielle Integration mit $u = -\frac{1}{\lambda} e^{-\lambda x}$, $u' = e^{-\lambda x}$, $v = x$, $v' = 1$:

$$
E(X) = \lambda \left( -\frac{1}{\lambda}\Big[x\, e^{-\lambda x}\Big]_0^\infty + \frac{1}{\lambda}\int_0^\infty e^{-\lambda x}\,dx \right)
$$

Der erste Term ist $0$, denn $\lim_{x\to\infty} x\,e^{-\lambda x} = 0$ und der Wert bei $0$ ist $0$. Übrig bleibt:

$$
\int_0^\infty e^{-\lambda x}\,dx = -\frac{1}{\lambda}\Big[e^{-\lambda x}\Big]_0^\infty = \frac{1}{\lambda}
$$

$$
\Rightarrow E(X) = \lambda \cdot \frac{1}{\lambda} \cdot \frac{1}{\lambda} = \frac{1}{\lambda}
$$

Zwischenergebnisse für später:

$$
\int_0^\infty e^{-\lambda x}\,dx = \frac{1}{\lambda} \qquad \int_0^\infty x\, e^{-\lambda x}\,dx = \frac{1}{\lambda^2}
$$

**Varianz**

$$
\operatorname{Var}(X) = \lambda \int_0^\infty \left(x - \frac{1}{\lambda}\right)^2 e^{-\lambda x}\,dx = \lambda \left( \int_0^\infty x^2 e^{-\lambda x}\,dx - \frac{2}{\lambda}\underbrace{\int_0^\infty x\, e^{-\lambda x}\,dx}_{1/\lambda^2} + \frac{1}{\lambda^2}\underbrace{\int_0^\infty e^{-\lambda x}\,dx}_{1/\lambda} \right)
$$

$$
= \lambda \left( \int_0^\infty x^2 e^{-\lambda x}\,dx - \frac{2}{\lambda^3} + \frac{1}{\lambda^3} \right) = \lambda \left( \int_0^\infty x^2 e^{-\lambda x}\,dx - \frac{1}{\lambda^3} \right)
$$

Das übrige Integral per partieller Integration mit $v = x^2$, $v' = 2x$, $u = -\frac{1}{\lambda} e^{-\lambda x}$, $u' = e^{-\lambda x}$:

$$
\int_0^\infty x^2 e^{-\lambda x}\,dx = -\frac{1}{\lambda}\underbrace{\Big[x^2 e^{-\lambda x}\Big]_0^\infty}_{=\,0} + \frac{2}{\lambda}\underbrace{\int_0^\infty x\, e^{-\lambda x}\,dx}_{1/\lambda^2} = \frac{2}{\lambda^3}
$$

$$
\Rightarrow \operatorname{Var}(X) = \lambda \left( \frac{2}{\lambda^3} - \frac{1}{\lambda^3} \right) = \frac{1}{\lambda^2}
$$

### Aufgabe 1b – Normalverteilung

> [!todo]
> Berechnen Sie zur stetigen Wahrscheinlichkeitsverteilung Erwartungswert und Varianz:
> $$f(x) = \frac{1}{\sqrt{2\pi\sigma^2}}\, e^{-\frac{(x-\mu)^2}{2\sigma^2}} \qquad \sigma, \mu \in \mathbb{R} \text{ konstant}$$

**Erwartungswert**

$$
E(X) = \frac{1}{\sqrt{2\pi\sigma^2}} \int_{-\infty}^{\infty} x\, e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx
$$

Substitution $u = x - \mu$, also $dx = du$ und $x = u + \mu$:

$$
E(X) = \frac{1}{\sqrt{2\pi\sigma^2}} \left( \underbrace{\int_{-\infty}^{\infty} u\, e^{-\frac{u^2}{2\sigma^2}}\,du}_{\text{I}} + \mu \underbrace{\int_{-\infty}^{\infty} e^{-\frac{u^2}{2\sigma^2}}\,du}_{\text{II}} \right)
$$

**Integral I**

Substitution $v = u^2$, also $du = \frac{dv}{2u}$:

$$
\text{I} = \frac{1}{2}\int e^{-\frac{v}{2\sigma^2}}\,dv = -\sigma^2 \Big[e^{-\frac{v}{2\sigma^2}}\Big] = 0
$$

Die Grenzen werden mit $v = u^2$ beide zu $\infty$, das Integral ist also $0$. Anschaulich: $u\,e^{-u^2/2\sigma^2}$ ist ungerade, die Flächen links und rechts von $0$ heben sich auf.

**Integral II (Gauß-Integral)**

$Q$ sei das gesuchte Integral. Es wird quadriert, das Quadrat als Produkt zweier Integrale mit verschiedenen Variablen geschrieben und zu einem Doppelintegral zusammengefasst:

$$
Q = \int_{-\infty}^{\infty} e^{-\frac{u^2}{2\sigma^2}}\,du \quad\Rightarrow\quad Q^2 = \int_{-\infty}^{\infty} e^{-\frac{x^2}{2\sigma^2}}\,dx \cdot \int_{-\infty}^{\infty} e^{-\frac{y^2}{2\sigma^2}}\,dy = \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} e^{-\frac{x^2+y^2}{2\sigma^2}}\,dx\,dy
$$

Wechsel zu Polarkoordinaten: $x = r\cos\varphi$, $y = r\sin\varphi$. Ein Flächenstück ist in der $x$-$y$-Ebene ein Rechteck mit $dA = dx\,dy$ und in der $r$-$\varphi$-Ebene ein Kreisringstück mit Breite $dr$ und Länge $r\,d\varphi$, also $dA = r\,d\varphi\,dr$. Im Unendlichkleinen sind die Flächen gleich:

$$
dx\,dy = r\,dr\,d\varphi
$$

Die ganze Ebene wird dann von $r \in [0, \infty)$ und $\varphi \in [0, 2\pi]$ überdeckt:

$$
Q^2 = \int_0^{2\pi}\int_0^{\infty} e^{-\frac{r^2(\cos^2\varphi + \sin^2\varphi)}{2\sigma^2}}\, r\,dr\,d\varphi
$$

Es gilt $\sin^2\varphi + \cos^2\varphi = 1$. Das folgt im rechtwinkligen Dreieck mit Katheten $a$, $b$ und Hypotenuse $c$ aus $\cos\varphi = \frac{a}{c}$, $\sin\varphi = \frac{b}{c}$ und dem Satz des Pythagoras:

$$
\sin^2\varphi + \cos^2\varphi = \frac{a^2 + b^2}{c^2} = \frac{c^2}{c^2} = 1
$$

$$
Q^2 = \int_0^{2\pi}\int_0^{\infty} e^{-\frac{r^2}{2\sigma^2}}\, r\,dr\,d\varphi = 2\pi \int_0^\infty r\, e^{-\frac{r^2}{2\sigma^2}}\,dr
$$

Substitution $w = r^2$, also $dr = \frac{1}{2r}\,dw$:

$$
Q^2 = \pi \int_0^\infty e^{-\frac{w}{2\sigma^2}}\,dw = \pi\,(-2\sigma^2)\Big[e^{-\frac{w}{2\sigma^2}}\Big]_0^\infty = -2\pi\sigma^2\,(0 - 1) = 2\pi\sigma^2
$$

$$
\Rightarrow \text{II} = Q = \sqrt{2\pi\sigma^2}
$$

**Ergebnis**

$$
E(X) = \frac{1}{\sqrt{2\pi\sigma^2}} \cdot \mu \cdot \sqrt{2\pi\sigma^2} = \mu
$$

Für die Varianz gilt $\operatorname{Var}(X) = \sigma^2$.

### Aufgabe 2 – Dreiecksdichte

> [!todo]
> Es seien $a, b \in \mathbb{R}$ und
> $$f(x) = \begin{cases} a x + b & 0 \le x \le 1 \\ -a x + b & 1 < x \le 2 \\ 0 & \text{sonst} \end{cases}$$
> eine Wahrscheinlichkeitsdichte. Berechnen Sie $a$ und $b$.

Eine Dichte braucht (1) $f(x) \ge 0$ für alle $x$ und (2) $\int_{-\infty}^{\infty} f(x)\,dx = 1$.

**Normierung**

$$
\int_0^1 (a x + b)\,dx + \int_1^2 (-a x + b)\,dx = \frac{a}{2} + b - \frac{3a}{2} + b = -a + 2b = 1 \quad\Rightarrow\quad a = 2b - 1
$$

**Positive Definitheit**

Jeder Abschnitt muss für sich $\ge 0$ sein, also $a x + b \ge 0$ und $-a x + b \ge 0$. Das war Hausaufgabe. An der Tafel kam danach $b = \frac{1}{2}$ und $a = 0$ heraus. Das ist aber nur ein Sonderfall: Die beiden Ungleichungen wurden voneinander abgezogen, und das ist bei Ungleichungen nicht erlaubt. Die Rechnung hier ist eigene.

Beide Stücke sind linear, ihr Minimum liegt also am Rand des Abschnitts:

$$
x = 0:\; b \ge 0 \qquad x = 1:\; a + b \ge 0 \;\text{ und }\; b - a \ge 0 \qquad x = 2:\; b - 2a \ge 0
$$

Mit $a = 2b - 1$ ergeben sich $3b - 1 \ge 0$, $1 - b \ge 0$ und $2 - 3b \ge 0$, zusammen:

$$
\frac{1}{3} \le b \le \frac{2}{3} \quad , \quad a = 2b - 1 \in \left[-\frac{1}{3}, \frac{1}{3}\right]
$$

Die Aufgabe hat also keine eindeutige Lösung, sondern eine Schar (z. B. $a = 0{,}3$, $b = 0{,}65$ ergibt ebenfalls eine Dichte). Für $a > 0$ (Spitze bei $x = 1$, wie in der Skizze) muss $\frac{1}{2} < b \le \frac{2}{3}$ sein. Der Sonderfall $a = 0$, $b = \frac{1}{2}$ ist die Gleichverteilung auf $[0, 2]$.
