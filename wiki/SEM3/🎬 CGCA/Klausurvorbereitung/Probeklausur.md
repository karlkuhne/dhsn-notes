---
tags: [sem3, cgca, klausurvorbereitung]
type: exam
sources: ["Probeklausur.pdf"]
date: 2026-12-01
updated: 2026-12-01
---
**01.12.26**

# Probeklausur Computergrafik/Computeranimation

> [!info] Dr. Arnd Vitzthum. Insgesamt 69 Punkte plus 2 Zusatzpunkte. Die Themen stehen in den [[Klausurschwerpunkte]].

## Aufgabe 1: Zeichnen von Linien – Mittelpunktalgorithmus (10 Punkte)

> [!todo]
> Es soll eine Linie von Punkt $P_0 = (2, 2)$ nach $P_1 = (70, 50)$ gezeichnet werden. Berechnen Sie die ersten 5 Punkte der Linie mittels des Mittelpunktalgorithmus. Notieren Sie die nötigen Zwischenschritte.

## Aufgabe 2: Transformationen und Szenengraph (15 Punkte)

> [!todo]
> a) Gegeben sei eine Szene, welche ein Boot mit einem Außenbordmotor und eine Person beinhaltet. Am Außenbordmotor befindet sich der um seine lokale x-Achse drehbare Antriebspropeller. Der Außenbordmotor ist außerdem um seine lokale y-Achse schwenkbar, um das Boot steuern zu können. Der Ursprung des globalen Koordinatensystems befindet sich im Zentrum des Bootes. Alle Objekte (außer dem Boot) wurden an ihre unterschiedlichen Positionen verschoben. Die geschilderten Zusammenhänge sind noch einmal in der Abbildung verdeutlicht. Skizzieren Sie den Szenengraphen zu dieser Szenenbeschreibung.
>
> ![[probeklausur-boot-szene.png|600]]

> [!todo]
> b) Gegeben sei der folgende 2D-Szenengraph. $T_1$ ist eine Rotation um $35°$ und $T_2$ eine Translation um den Vektor $(3, 8)^T$. Der Punkt $P$ befindet sich an der Position $(-5, 3)$ in lokalen Koordinaten von Objekt $O_2$. Berechnen Sie die Position von $P$ in lokalen Koordinaten von Objekt $O_1$.
>
> ![[probeklausur-szenengraph.png|300]]

## Aufgabe 3: Window-Viewport-Transformation (10 Punkte)

> [!todo]
> Ein rechteckiges Fenster ist in der 2D-Welt durch den Punkt $(-40, -35)$ (Ecke links unten) und den Punkt $(60, 50)$ (Ecke rechts oben) gegeben. In dem Fenster befindet sich eine durch die Punkte $P_0 = (-5, -15)$ und $P_1 = (55, 45)$ definierte Linie. Der Viewport auf dem Bildschirm ist durch die Eckpunktkoordinaten für die linke obere Ecke $(5, 15)$ und die rechte untere Ecke $(620, 345)$ gegeben.
>
> Führen Sie die Window-Viewport-Transformation für den Start- und Endpunkt der Linie durch.

## Aufgabe 4: Füllregeln (2 Punkte)

> [!todo]
> Füllen Sie das untenstehende Pfad-Objekt einmal mittels der Even-Odd-Regel (a) und einmal mittels der Non-Zero-Regel (b), wie Sie bspw. in Java2D zum Einsatz kommen. Die Pfeile geben die Zeichenrichtung des Pfades an.
>
> ![[probeklausur-fuellregeln.png|700]]

## Aufgabe 5: Tweening, Lineare Interpolation (10 Punkte)

> [!todo]
> Ein Dreieck $D_Q$, welches zum Zeitpunkt $t = 0$ die Eckpunktkoordinaten $A_Q = (5, 10)$, $B_Q = (30, 75)$ und $C_Q = (60, 5)$ besitzt, soll mittels linearer Interpolation mit konstanter Geschwindigkeit zum Zeitpunkt $t = 1$ in das Dreieck $D_Z$ mit den Eckpunkten $A_Z = (1, 1)$, $B_Z = (21, 92)$, $C_Z = (78, 12)$ überführt werden.
>
> a) Welche Koordinaten nehmen die Eckpunkte des Dreiecks zum Zeitpunkt $t = 0{,}3$ an?
>
> b) Zum Zeitpunkt $t = 0{,}3$ wird das Pixel $P$ mit den Koordinaten $(31, 39)$ betrachtet. Welche Koordinaten hat das zu $P$ korrespondierende Pixel $P_Q$ im Quelldreieck?

## Aufgabe 6: Bézierkurven und De-Casteljau-Algorithmus (5 Punkte)

> [!todo]
> Ein Objekt soll entlang einer quadratischen Bézierkurve bewegt werden. Die Kurve hat die Kontrollpunkte $P_0 = (2, 3)$, $P_1 = (4, 25)$, $P_2 = (20, -3)$. Das Objekt startet zum Zeitpunkt $t_{start} = 6$ bei $P_0$ und kommt zum Zeitpunkt $t_{end} = 15$ bei $P_3$ an. An welcher Position befindet sich das Objekt zum Zeitpunkt $t = 10$? Verwenden Sie zur Lösung der Aufgabe den Algorithmus von de Casteljau.

## Aufgabe 7: Transparenzberechnung (5 Punkte)

> [!todo]
> Ein Betrachter schaut durch zwei hintereinanderliegende farbige Glasscheiben auf eine Wand. Die dem Betrachter am nächsten liegende Scheibe $F_1$ hat den Transmissionskoeffizienten $0{,}3$ und die Farbe $C_1 = (240, 250, 120)$. Die zweite Glasscheibe $F_2$ hat den Transmissionskoeffizienten $0{,}9$ und die Farbe $C_2 = (80, 20, 240)$. Die Wand $F_3$ hat die Farbe $C_3 = (45, 180, 150)$. Alle Farbwerte sind im RGB-Format mit 8 Bit/Farbkomponente gegeben. Welche Farbe nimmt der Betrachter wahr?

## Aufgabe 8: Beleuchtung (12 Punkte)

> [!todo]
> Eine freistehende dreieckige Fläche hat die Eckpunkte $A = (-2{,}5;\ 0;\ -2{,}5)$, $B = (0;\ 0{,}5;\ 2{,}5)$, $C = (1{,}5;\ 0;\ -2{,}5)$ (in dieser Reihenfolge).
>
> a) An der Position $(0;\ 3{,}5;\ 0)$ befindet sich eine Punktlichtquelle, die mit der Intensität $I_S = 90$ leuchtet. Berechnen Sie die Intensität des Lichtes im Punkt $A$. Die nutzerbestimmten Koeffizienten zur Berechnung des Dämpfungsfaktors $f_{att}$ seien $a = 0{,}2$ und $b = 0{,}3$.
>
> b) Der Eckpunkt $B$ wird von einer direktionalen Lichtquelle $L$ mit der RGB-Farbe $(255, 100, 10)$ beleuchtet. Die Lichtstrahlen verlaufen in Richtung des Vektors $(0{,}1;\ -2;\ 0)$. Berechnen Sie die wahrgenommene Farbe der Oberfläche am Eckpunkt $B$ ausschließlich unter Berücksichtigung der Lichtquelle $L$ und diffuser Reflexion nach dem Modell von Lambert. Die entsprechenden Reflexionskoeffizienten $(k_{d,rot}, k_{d,grün}, k_{d,blau})$ der Oberfläche sollen $(0{,}5;\ 0{,}8;\ 0{,}3)$ betragen.

## Zusatz (2 Punkte)

> [!todo]
> Eignet sich der z-Buffer-Algorithmus auch zur Darstellung transparenter Flächen? Begründen Sie Ihre Entscheidung kurz.
