# Hausgemacht

Projektzentrale für Hausumbau und Eigenleistung – als Web-App für Handy und Laptop.

**Version 1.0** (Dezember 2026)

- Startseite mit Fristen (auch ablaufende Angebote und fällige Rechnungen), dringenden Aufgaben, „Wartet auf“, offenen Fragen und Fortschritt je Thema
- Aufgaben und Fragen mit Status, Priorität, Gewerk/Thema, Ort, Verantwortlich, Kontakt und Ziel – Status mit einem Tipp änderbar, Filter u. a. für „Wartet“, „Nachhaken“, Fragen und Fristen
- Zeitplan als Gantt-Diagramm (geplant und tatsächlich, Prognosen, Meilensteine, heute-Linie) und als Liste
- Kosten: Schätzung nach DIN 276, Angebote mit automatischem Vergleich, Rechnungen und Materialkäufe (mit Foto vom Beleg), Übersicht je Kostengruppe – alles brutto
- Förderung: Programme wie KfW 458 und BAFA-Einzelmaßnahmen mit Status, Zuschuss, Fristen und Warnung, bevor ein gefördertes Angebot ohne Antrag beauftragt wird
- Einführung (Rundgang in 8 Schritten) beim ersten Start und jederzeit über die Anleitung
- Testmodus mit Beispielprojekt in getrenntem Speicher (ohne Abgleich) zum gefahrlosen Ausprobieren
- Bautagebuch: Einträge mit Fotos, Wetter, Firmen und Helferstunden (Übersicht für die BG BAU), Probleme/Mängel und ein Entscheidungsprotokoll
- Wünsche (mit Priorität und Umsetzungsstand, per Tipp zur Aufgabe) und Tipps als Checkliste zu Reihenfolge, Förderung, Technik und Versicherung
- Abgleich zwischen Geräten über ein privates GitHub-Repository
- Kontakte mit Telefon, E-Mail, Adresse, allen verknüpften Aufgaben und Gesprächsverlauf (optional mit Nachhak-Aufgabe, die auf das Gespräch verlinkt)
- Grundriss: Pläne als PDF oder Bild hinterlegen (Etagen ausschneiden, Gelb ausblenden), Räume benennen, Elektro-, Wasser- und Heizungs-Symbole setzen, Fußbodenheizung und Heizkreise je Raum, Maßstab setzen und messen, Abstände zur Wand in cm, Möbel in echter Größe stellen und drehen (auch per Drehgriff), Wandansicht mit Höhen, Steckdosen-Empfehlung je Raum nach RAL-RG 678, Liste je Raum und Plan zum Drucken
- Dokumente und Fotos: Pläne, Angebote, Nachweise ablegen, Fotos direkt aufnehmen (werden automatisch verkleinert), ZIP-Ordner direkt hochladen (wird auf dem Gerät entpackt), Datum des Dokuments, Filter (auch „Alle ohne Fotos“), Sortieren, doppelte Dateien erkennen, an Aufgaben anhängen, teilen
- Import aus einer Excel-Datei (.xlsx): Aufgaben, Kontakte, Zeitplan, Meilensteine, Kostenschätzung, Wünsche, Tipps – Bereiche einzeln wählbar, Vorlage zum Herunterladen – die Datei wird nur auf dem Gerät gelesen
- Menü anpassen: Reihenfolge der Bereiche, am Handy die zwei unteren Reiter frei wählbar
- Sicherung und Wiederherstellung als Datei

**Datenschutz:** Die App ist ein leeres Gerüst. Alle Daten bleiben im Browser auf dem eigenen Gerät. Nur wer den Abgleich einrichtet, speichert sie zusätzlich in einem eigenen privaten GitHub-Repository. Dieses Repository enthält keine Projektdaten.


Verwendet [PDF.js](https://mozilla.github.io/pdf.js/) (Apache-2.0, Ordner `lib/`) zum Anzeigen von PDF-Plänen.
