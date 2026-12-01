---
tags: [sem3, bern]
type: reference
sources: []
date: 2026-11-16
updated: 2026-11-16
---
# Datenraten-Merkblatt

## Zugangsnetze

| Technik | Datenrate | Hinweis |
| --- | --- | --- |
| ISDN-Basiskanal (B) | 64 kBit/s | 8 kHz Abtastung · 8 Bit (PCM) |
| Modem (Telefonnetz) | bis ca. 56 kBit/s | analoge Leitung |
| VDSL | bis 200 MBit/s | nur kurze Entfernungen |
| ISDN-PMX / E1 (30B+2D) | 2,048 MBit/s | 32 · 64 kBit/s, davon 30 B-Kanäle nutzbar (1,92 MBit/s) |

## Weitverkehrsnetze

| Technik | Brutto | Netto | Hinweis |
| --- | --- | --- | --- |
| X.25 | 25 kBit/s | | veralteter Paketservice |
| Frame Relay | einige kBit/s bis ca. 45 MBit/s | | variable Framegröße |
| E3 | 34,368 MBit/s | | 16 · E1 |
| TAXI | 100 MBit/s | | Multimode |
| STM-1 / OC-3 | 155 MBit/s | 141 MBit/s | Multimode oder TP |
| STM-4 / OC-12 | 622 MBit/s | 566 MBit/s | Monomode |
| STM-16 / OC-48 | 2488,32 MBit/s | 2264,37 MBit/s | Monomode |
| STM-32 / OC-96 | 4976,64 MBit/s | 4528,74 MBit/s | Monomode |
| STM-64 / OC-192 = 10GbE | 9953,28 MBit/s | 9057,48 MBit/s | Monomode |

## Lokale Netze

| Technik | Datenrate |
| --- | --- |
| Token Ring | 4 bzw. 16 MBit/s |
| Token Bus | 10 MBit/s |
| Ethernet | 10 MBit/s |
| Fast Ethernet | 100 MBit/s |
| FDDI | 100 MBit/s |
| Gigabit Ethernet | 1 GBit/s |
| 10 Gigabit Ethernet | 10 GBit/s |
| 40 / 100 Gigabit Ethernet | 40 / 100 GBit/s |
| 800GBase-DR8 | 800 GBit/s (8 Lanes · 100 GBit/s) |

Jede Ethernet-Stufe ist ca. 10-mal so schnell wie die vorige.

## WLAN

| Standard | Datenrate |
| --- | --- |
| 802.11b | 11 MBit/s |
| 802.11a / g | 54 MBit/s |
| 802.11n | 108 bis 600 MBit/s |
| 802.11ac | 0,867 bis 6,93 GBit/s (brutto) |
| 802.11ad | ca. 6,93 GBit/s |
| 802.11ax (Wi-Fi 6) | 1 bis 11 GBit/s |
| 802.11be (Wi-Fi 7) | 30 GBit/s |

## Mobilfunk

| Generation | Technik | Datenrate |
| --- | --- | --- |
| 3G | UMTS | 0,384 bis 2 MBit/s |
| 3,5G | HSPA / HSDPA | 14,4 bis 17 MBit/s |
| 3,5G | HSPA+ | 42,2 MBit/s |
| 4G | LTE (Cat 4) | 150 MBit/s |
| 4G | LTE-Advanced | 250 bis 600 MBit/s (Cat 6), 1000 MBit/s (Cat 11) |
| 5G | IMT 2020 | bis ca. 10 GBit/s (Spitze bis 100 GBit/s) |
| 6G | NET-2030 (in Entwicklung) | 430 bis 1000 GBit/s |

## Faustregeln

- **ATM:** Eine Zelle hat 53 Byte, davon 48 Byte Nutzdaten. Daraus folgt $DR_\text{Netto} = \frac{48}{53} \cdot DR_\text{Brutto} \approx 0{,}91 \cdot DR_\text{Brutto}$.
- **SDH:** Pro Stufe Faktor 4 (155 → 622 → 2488 → ...).]
- **Einheiten:** Datenraten in Bit/s, Volumina in Byte (1 Byte = 8 Bit), Präfixe nach SI (1 k = 1000).
- **Benötigte Datenrate aus Monatsvolumen:** $DR_{min} = \frac{V \cdot 8}{T \cdot \beta}$ mit Zeit $T$ in Sekunden und Auslastung $\beta$.
