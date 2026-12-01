---
tags: [sem3, cgca]
type: exercise
sources: []
date: 2026-11-10
updated: 2026-11-10
---
**10.11.26**

> [!todo]
> Die Kurve kreuzt sich dreimal. Füllen Sie sie einmal nach der Even-Odd- und einmal nach der Non-Zero-Regel.
>
> ![[2-fuellregeln-aufgabe.png|600]]

**Even-Odd**

Man zählt nur die Schnittpunkte. Vor dem Dreieck liegen 2 Schnittpunkte, das ist gerade, also bleibt es leer. Die Schleifen haben davor 1 bzw. 3 Schnittpunkte (ungerade), also werden sie gefüllt.

**Non-Zero**

Man startet links außen bei 0 und läuft die Kurve in Pfeilrichtung ab. Eine Kante nach unten zählt +1, eine nach oben −1. Beide linken Schnittpunkte liegen auf Kanten, die nach oben zeigen, beide rechten auf Kanten, die nach unten zeigen. Die Werte entlang der Scan Line sind deshalb:

$$0 \;\to\; -1 \;\to\; -2 \;\to\; -1 \;\to\; 0$$

Das Dreieck hat die Windungszahl −2. Das ist ungleich 0, also wird es gefüllt. Die Schleifen haben −1 und werden ebenfalls gefüllt.


![[2-fuellregeln-loesung.svg|700]]

