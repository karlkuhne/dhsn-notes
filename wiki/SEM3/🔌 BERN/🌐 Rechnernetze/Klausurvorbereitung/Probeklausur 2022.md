---
tags: [sem3, bern, klausur]
type: exercise
sources: ["PROBEKLAUSUR_BERN_RN_Luntovskyy_2022.docx"]
date: 2022-06-01
updated: 2026-12-01
---
**01.06.22**

> [!info] Zugehöriger Vorlesungsstoff: [[3. Bitübertragung]], [[4. Mobilfunknetze]], [[5. Lokale Netze]], [[6. Weitverkehrsnetze]], [[8. Vermittlungsschicht]], [[9. Netzkopplung]], [[10. Transportschicht]], [[11. Verarbeitungsorientierte Schichten]], [[12. Anwendungsschicht]]

Aufgabenstellungen der Probeklausur zum 1. Juni 2022 (Modul BERN-40, Teil 2: Rechnernetze, Prof. Dr. habil. Luntovskyy). Dauer 90 Min, 100 Punkte, Taschenrechner ohne Netzanschluss erlaubt. Rechenwege müssen ersichtlich sein. Lösungen sind im Dokument nicht enthalten.

## Aufgabe 1: Bitübertragungsschicht

Über einen digitalen Übertragungskanal soll eine Datenrate von 1200 MBit/s übertragen werden.

- **a)** Wie groß sind Schrittgeschwindigkeit und minimale Bandbreite des (rauschfreien) Übertragungskanals, wenn pro Signalschritt 12 Bit kodiert werden können?
- **b)** Auf welchen Wert erhöht sich die minimal erforderliche Bandbreite bei einem Signal-Rausch-Verhältnis auf dem Übertragungskanal von $SNR = 32767$?

## Aufgabe 2: MAC-Verfahren

- **a)** Wie groß müssten die Frames bei einem busförmigen LAN mit CSMA/CD der Länge 100 km, einer Datenrate von 10 Mbit/s und einer Signalausbreitungsgeschwindigkeit von 200000 km/s mindestens sein?
- **b)** Welche Medienzugriffsverfahren kennen Sie? Geben Sie Kurzcharakteristika an!
- **c)** Führen Sie 2–3 Beispiele für deterministische Verfahren an!
- **d)** Führen Sie 2–3 Beispiele für stochastische Verfahren an!
- **e)** Bei welchen Netzwerktechnologien kommen diese zum Einsatz?

## Aufgabe 3: IP-Adressen, Klassenbildung und Subnetting

- **a)** Notieren Sie für das aufgeführte Netzwerk die Routingtabelle für den Router 2!

  ![[probeklausur-2022-routing-netz.png]]

| Netzadresse | Netzmaske | Router | Anzahl Hops |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

- **b)** Was bedeutet „Intranet"? Erklären Sie das Konzept anhand der oben aufgeführten Skizze! Welcher dieser Router muss NAT beherrschen?
- **c)** Eine IP-Hostadresse im Internet lautet $A = 131.131.131.131$:
  - Welcher Klasse kann man diese Adresse zuordnen?
  - Geben Sie die Subnetzadresse $S$ für diese Hostadresse $A$ an.
  - Wie viele Zusatzsubnetze $ZS$ sind insgesamt nach der Verwendung der Mischmaske $MM = 255.255.192.0$ in diesem Subnetz $S$ möglich?
  - Wie viele Hosts $X$ können maximal in diesen Zusatzsubnetzen jeweils eingesetzt werden (maximale Knotenanzahl $X$)?

  Beantworten Sie mit den Binärdarstellungen der Adresse und Masken. Der Lösungsweg muss ersichtlich sein!

## Aufgabe 4: Mobilfunk und Zellularstrukturen

Beim Ausbau von Mobilfunknetzen werden geographische Bereiche zur Flächendeckung mit Sektorantennen in Funkzellen aufgeteilt. Die Frequenzbänder benachbarter Funkzellen in einem Cluster werden dabei so gewählt, dass Interferenzen minimiert werden.

![[probeklausur-2022-zellcluster.png]]

- **a)** Wie groß ist das oben aufgeführte Cluster? Wie viele und welche Zellen enthält es? Nach welcher Formel errechnet sich diese Zellularstruktur? Der Cluster muss möglichst „rundförmig" sein! Der Lösungsweg muss ersichtlich sein!
- **b)** Verdeutlichen Sie das Konzept der Zellhierarchie in Stichworten (drei Punkte).
- **c)** Skizzieren Sie eine solche geschachtelte Zellularstruktur!

## Aufgabe 5: Quality of Service (QoS)

Die Transportschicht lässt das Aushandeln von QoS-Parametern für die Kommunikation zwischen den Endsystemen in der Phase des Verbindungsaufbaus zu.

- **a)** Welche Parameter kommen hierfür in Frage? Diskutieren Sie diese aus der Sicht der Netzbetreiber und der Netznutzer!
- **b)** Der Nutzer des Transportdienstes benötigt die folgenden QoS-Parameter:
  - kontinuierlich 30 MByte/s,
  - Verschlüsselung der zu übertragenden Daten.

  Skizzieren Sie die Ablaufdiagramme für die nachfolgenden Szenarien:
  - **b1)** Der Responder kann die gewünschten Parameter erfüllen.
  - **b2)** Der Responder kann die Datenrate nur zu 67 % garantieren, nach Rücksprache mit der Anwendung akzeptiert der Initiator.
  - **b3)** Der Responder kann die Datenrate nur zu 67 % garantieren, der Initiator kann nicht akzeptieren und baut die Verbindung ab.
  - **b4)** Die Instanz zur Verschlüsselung beim Responder ist ausgefallen und es gibt keine Redundanz.

## Aufgabe 6: Überlaststeuerung (Choke-Verfahren)

Beim Choke-Verfahren wird an einem Gateway-Rechner eine Messreihe von relativen „Lastwerten" ermittelt: $\{0, 1, 5, 8, 9, 9, 0\}$. Als Schwellwert wird $L_s = 7{,}9$ verwendet, als Anpassungsfaktor $a = 0{,}3$. Wann wird ein Choke-Paket gesendet?

$$ L_{neu} = (1-a) \cdot L_{aktuell} + a \cdot L_{alt} \geq L_s \Rightarrow \text{Choke-Paket an die Nachbarn, um 50 \%} $$

## Aufgabe 7: WAN

Zwei Unternehmensfilialen sollen über eine WAN-Verbindung mit den folgenden Monatsdatenvolumina kommunizieren:

| Volumen | Datenmenge pro Monat |
| --- | --- |
| V1 | 625 GByte |
| V2 | 4,375 TByte |
| V3 | 1,25 PByte |

Voraussetzungen: Ein Monat hat 300 Arbeitsstunden. Die durchschnittliche Auslastung der Verbindungen soll 25 % nicht übersteigen, damit „burstartige" Belastungen abgefangen werden können.

Welche WAN-Technologien sind für die angegebenen Raten geeignet? Ergänzen Sie die Tabelle und kreuzen Sie Zutreffendes an! Beantworten Sie mit Formeln. Der Rechenweg muss ersichtlich sein!

| Weitverkehrsnetz | DR | V1 | V2 | V3 |
| --- | --- | --- | --- | --- |
| ATM OC3 | | | | |
| ATM OC12 | | | | |
| xDSL | | | | |
| UMTS | | | | |
| LTE | | | | |
| 10GbE | | | | |
| 40GbE | | | | |

## Aufgabe 8: Multimediale Anwendungen und Codecs

Ein nicht komprimiertes Videostreaming wird mit einem farbigen Bildschirm verwirklicht. Dieser ermöglicht eine Bildauflösung von $1000 \times 1000$ Pixel. Dabei wird die RGB-Farbkodierung mit $FT = 24$ Bit genutzt sowie die Bildfrequenz $BF = 15$ Bild/s.

- **a)** Berechnen Sie die erforderliche Datenrate für das nicht komprimierte Videostreaming! Welche Netzwerktechnik ist für die nicht komprimierte Übertragung geeignet (2–3 Beispiele)?
- **b)** Wie groß muss die Kompression mindestens sein, wenn das komprimierte Videostreaming über eine verfügbare Leitung mit $DR_v = 20$ MBit/s übertragen werden muss (ggf. aufrunden)?
- **c)** Welche maximale Kompressionsrate ist bei Video machbar?

Beantworten Sie mit Formeln. Der Rechenweg muss ersichtlich sein!

## Formelsammlung

Handschriftliche Formelsammlung, die der Probeklausur beiliegt:

![[probeklausur-2022-formelsammlung.png]]

Siehe auch [[Datenraten-Merkblatt]].
