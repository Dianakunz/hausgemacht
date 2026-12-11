# Changelog – Hausgemacht

## 0.1.0 – 25.11.2026 (Etappe 1: Grundgerüst)
- Grundgerüst als Web-App: Navigation unten (Handy) bzw. Seitenleiste (Laptop), Design „Hausgemacht“ mit Logo und Versionsnummer oben
- Speicher im Browser (IndexedDB) mit allen Bereichen für spätere Versionen vorbereitet
- Startseite: Fristen (feste Fristen der nächsten 30 Tage), Dringend, Wartet auf (mit Nachhak-Hinweis), Offene Fragen, Fortschritt je Bauabschnitt, Sicherungs-Erinnerung
- Aufgaben: anlegen, bearbeiten, löschen, abhaken; Filter Offen/Wartet/Fragen/Fristen/Erledigt; Suche; Gruppierung nach Priorität
- Felder: Aufgabe, Art (Aufgabe/Frage mit Antwort), Status, Priorität, Notiz, Ort, Gewerk/Thema, Bauabschnitt, Verantwortlich, Kontakt (mehrere), Ziel (Datum oder Monat), feste Frist
- Sicherung „Daten“ und „Komplett“, Wiederherstellen, Einstellungen für Erinnerungen, Speicheranzeige, alles löschen
- Anleitung in der App
- Offline-fähig (Service Worker), installierbar als App-Symbol

## 0.2.0 – 28.11.2026
- Vorschaubild mit Logo und Namen, wenn der Link verschickt wird (og-image.png)
- Handy: Logo neben dem Namen oben; Anleitung (?) und Einstellungen (Zahnrad) oben rechts
- Logo in der App jetzt rund (Siegel)
- Hinweis „Als App installieren“ auf der Startseite (Android: Knopf, iPhone: Anleitung über Teilen), ausblendbar
- Auswahlfelder Ort, Gewerk/Thema, Verantwortlich, Kontakt: zeigen beim Öffnen immer alle Vorschläge; eigene Einträge weiter möglich; mehrere Kontakte per Auswahl ergänzbar
- Verantwortlich: Vorschläge Wir, Architektin, Statiker, Energieberater, Firma, Behörde
- Aufgaben: neuer Filter „In Arbeit“
- Orte: „Bad oben“ und „Bad unten“ statt „Bad“

## 0.2.1 – 28.11.2026
- Feld „Bauabschnitt“ entfernt
- Gewerk/Thema: mehrere Themen pro Aufgabe möglich (z. B. „Heizung, Förderung“), Auswahl ergänzt statt ersetzt
- Startseite: „Fortschritt nach Thema“ statt nach Bauabschnitt (die sechs größten offenen Themen)
- Anleitung angepasst

## 0.2.2 – 28.11.2026
- Status schnell ändern: Status-Feld rechts in der Aufgabe antippen → neuen Status wählen
- Filter „Alle offenen“ (offen, in Arbeit, wartet) und neuer Filter „Alle“ (inkl. erledigte)
- Formular kompakter: Priorität und Verantwortlich nebeneinander; Hinweis „Nur der Titel ist Pflicht“; kurze Erklärungen bei Gewerk/Thema, Ort, Kontakt
- Gewerk/Thema und Kontakt als Chips mit × zum Entfernen
- Anleitung und Einstellungen mit × schließen
- Anleitung ergänzt: Status schnell ändern, Filter, mehrere Geräte, am Laptop installieren

## 0.2.2 – 28.11.2026
- Status schnell ändern: Status-Feld rechts an jeder Aufgabe antippen (offen / in Arbeit / wartet / erledigt)
- Filter: „Alle offenen“ (offen, in Arbeit, wartet) und neu „Alle“ (inkl. erledigt)
- Formular kompakter: Priorität und Verantwortlich nebeneinander; Hinweis „Nur der Titel ist Pflicht“; Erklärhilfen bei Thema, Ort und Kontakt
- Gewerk/Thema und Kontakt: Auswahl als Chips, mit × wieder entfernbar
- Anleitung und Einstellungen am Handy mit × schließbar
- Anleitung ergänzt: Status ändern, Filter, Ort, mehrere Geräte, Installation am Laptop

## 0.2.3 – 28.11.2026
- Ort und Verantwortlich: mehrere Einträge möglich (z. B. „Bad oben“ + „Bad unten“, „Wir“ + „Architektin“), als Chips mit × entfernbar
- Versionsnummer zusätzlich als Kommentar ganz oben in der index.html
- Anleitung angepasst

## 0.2.4 – 28.11.2026
- Updates kommen zuverlässiger an: Service Worker fragt eigene Dateien immer beim Server nach, prüft beim Öffnen der App auf eine neue Version und lädt bei einem Wechsel einmal neu (sw.js geändert)

## 0.3.0 – 28.11.2026 (Etappe 2: Excel-Import und Kontakte)
- Neuer Bereich Kontakte: Liste nach Rolle/Gewerk, ★ wichtig, Suche, Anrufen per Tipp; Detailansicht mit Telefon, E-Mail, Karte und allen verknüpften Aufgaben; anlegen, bearbeiten, löschen
- Umbenennen eines Kontakts ändert den Namen auch in den Aufgaben
- Kontakt-Vorschläge im Aufgabenformular aus der Kontaktliste; „+ Neu“ bietet jetzt auch „Kontakt“
- Excel-Import (Einstellungen): liest Aufgaben, Kontakte, Zeitplan, Meilensteine und Kostenschätzung aus .xlsx – direkt im Browser, ohne Internet; Vorschau mit Anzahl und Hinweisen; Ersetzen oder Hinzufügen
- Startseite: aktuelle Phase aus dem Zeitplan; „Wartet auf“ zeigt höchstens 3 und verlinkt auf alle
- Anleitung ergänzt (Kontakte, Excel-Import)

## 0.3.1 – 28.11.2026
- Überfällig: Aufgaben mit fester Frist und überschrittenem Ziel bekommen automatisch ein rotes „überfällig“ (Status bleibt erhalten); neuer Filter „Überfällig (Anzahl)“
- Kontakte: Stern ☆/★ direkt in der Liste und in der Detailansicht antippen; Filter „★ Wichtig“
- „+ Kontakt“ steht wieder neben der Überschrift
- Aktuelle Phase: bei mehreren laufenden Phasen die zuletzt begonnene
- Anleitung ergänzt

## 0.3.2 – 28.11.2026
- Kontakt-Detailansicht neu: Schwerpunkt auf Kontaktdaten (Telefon, E-Mail, Adresse antippbar, Notiz); Aufgaben nur noch als Knopf „Aufgaben anzeigen (x offen · y erledigt)“
- Aufgaben: Kontaktfilter als blauer Balken mit × zum Aufheben
- Symbole in Auswahl-Knöpfen (z. B. „+ Neu“) in richtiger Größe

## 0.4.0 – 28.11.2026 (Etappe 3: Dokumente und Fotos)
- Neuer Bereich Dokumente: Dateien auswählen (auch mehrere) oder Foto aufnehmen; Pflicht ist nur die Datei
- Titel automatisch aus dem Dateinamen, Kategorie-Vorschlag (Pläne, Angebote & Rechnungen, Behörde & Nachweise, Fotos, Sonstiges); nichtssagende Namen (z. B. IMG_4711) bekommen einen Titel aus Kategorie, Kontakt und Datum und die Markierung „ohne Titel“ mit eigenem Filter
- Fotos werden automatisch verkleinert, Vorschaubilder in der Liste
- Detailansicht mit Bild, Öffnen, Teilen/Speichern, Bearbeiten (Titel, Kategorie, Datum, Kontakt, Thema, Ort, Aufgabe, Notiz), Löschen
- Aufgaben: „+ Datei anhängen“ und Liste der angehängten Dateien
- Kontakte: „Dokumente anzeigen“ mit Kontaktfilter
- Neuer Reiter „Grundriss & Einrichtung“ (Platzhalter, kommt als Etappe 4); Zeitplan und Kosten werden Etappe 5 und 6
- Offene Fenster schließen sich beim Wechsel des Reiters

## 0.4.1 – 28.11.2026
- Laptop-Seitenleiste: Dokumente vor Kontakte

## 0.5.0 – 28.11.2026 (Etappe 4: Grundriss & Elektro)
- Neuer Bereich Grundriss: Etagen aus PDF oder Bild anlegen; PDF-Seite wählen, Etage per Rahmen ausschneiden (mehrere Etagen auf einer Seite möglich)
- „Gelb ausblenden“ entfernt gelb markierte (wegfallende) Bauteile aus der Ansicht
- Räume benennen per Tipp; Symbole werden dem nächstgelegenen Raum zugeordnet
- 14 Elektro-Symbole: Steckdose (1–4-fach), Schalter, Decken- und Wandlampe, LAN, TV, Herd/Starkstrom, Außensteckdose, Rauchmelder, Bewegungsmelder, Rollladenschalter, Klingel/Sprechanlage, Raumthermostat FBH, Wallbox
- Symbole setzen, ziehen, bearbeiten (Art, Raum, Anzahl, Höhe in cm, Notiz), kopieren, löschen; Symbolgröße einstellbar
- Ansehen mit Verschieben, Zoom (Mausrad, zwei Finger, ＋/－, „Ganz“)
- „Liste & Drucken“: alle Symbole je Etage und Raum mit Anzahl, Höhe und Notiz
- PDF.js im Ordner lib/ (läuft offline, Pläne bleiben auf dem Gerät)
- Vorschlagsliste schließt sich bei exakter Eingabe

## 0.5.1 – 28.11.2026
- Grundriss: neue Ebene „Wasser & Sanitär“ mit 16 Symbolen (Kalt-/Warmwasser, Abfluss, Waschbecken, WC, Dusche, Badewanne, Spüle, Spülmaschine, Waschmaschine, Trockner, Außenwasserhahn, Bodenablauf, Heizkreisverteiler FBH, Wasserenthärter, Hauswasseranschluss)
- Umschalter Elektro / Wasser / Alle; Symbole der anderen Ebene werden blass angezeigt; Wasser-Symbole petrolfarben
- „Liste & Drucken“ getrennt nach Ebene (bei „Alle“ beide Listen, jede auf eigener Druckseite)

## 0.5.2 – 28.11.2026
- Fehler behoben: Antippen eines gesetzten Symbols öffnet jetzt zuverlässig das Bearbeiten-Fenster (Höhe, Raum, Anzahl, Notiz, Löschen), statt ein neues Symbol zu setzen
- Raumnamen lassen sich verschieben (ziehen im Modus „Raum benennen“ oder „Setzen“); antippen zum Umbenennen/Entfernen
- Neu: „Plan drucken“ – Etage mit allen Symbolen der gewählten Ebene, Raumnamen und Legende
- „Liste“ (vorher „Liste & Drucken“) zeigt weiterhin die Aufstellung je Raum

## 0.5.3 – 28.11.2026
- Grundriss: Etage drehen (90° links, 90° rechts, 180°) über ⋯ – Symbole und Raumnamen drehen sich mit

## 0.6.0 – 28.11.2026 (Abgleich zwischen Geräten)
- Neu: Abgleich über ein privates GitHub-Repository (Einstellungen → Abgleich zwischen Geräten): Aufgaben, Kontakte, Dokumente mit Dateien, Zeitplan, Kosten, Grundrisse und Symbole
- Automatisch beim Öffnen, nach jeder Änderung (nach ein paar Sekunden) und wenn wieder Internet da ist; „Jetzt abgleichen“ von Hand; neuere Änderung gewinnt; Löschungen werden übertragen
- Status auf der Startseite und in den Einstellungen; Token bleibt nur auf dem Gerät und ist nicht in Sicherungen enthalten
- Etage drehen vergibt eine neue Datei-ID, damit der gedrehte Plan übertragen wird
- sw.js: Anfragen an GitHub laufen am Zwischenspeicher vorbei
- Anleitung ergänzt; separate Word-Anleitung „GitHub-Abgleich einrichten“

## 0.6.1 – 28.11.2026
- Abgleich: Beim ersten Verbinden fragt die App, wenn hier und auf GitHub schon Daten liegen: „Stand von GitHub übernehmen“, „Stand von diesem Gerät übernehmen“ oder „Zusammenführen“ (mit Anzahl Aufgaben/Kontakte/Dokumente/Etagen auf beiden Seiten)
- Nach „Trennen“ erscheint die Abfrage beim erneuten Verbinden wieder

## 0.7.0 – 29.11.2026 (Etappe 5: Zeitplan)
- Neuer Bereich Zeitplan mit Gantt-Diagramm: geplanter Zeitraum (hell), tatsächlicher (kräftig, abgeschlossen grau-blau), Prognose gestrichelt, Meilensteine als Rauten (ausgefüllt = erreicht), rote Linie für heute; öffnet beim heutigen Monat, am Handy seitlich wischbar
- Listenansicht der Phasen und Meilensteine
- Phasen und Meilensteine anlegen, bearbeiten, löschen; „läuft“/„abgeschlossen“ trägt Start/Ende automatisch ein
- Oben auf jeder Seite: aktuelle Phase und nächster Meilenstein
- Excel-Import überspringt Hinweis-Zeilen ohne Daten im Reiter Zeitplan

## 0.7.1 – 29.11.2026
- Doppelte Einträge finden und entfernen: Hinweis auf der Startseite, außerdem Einstellungen → „Doppelte Einträge suchen“. Behalten wird jeweils der zuletzt geänderte Eintrag, angehängte Dokumente wandern mit
- Excel-Import vergibt feste IDs aus dem Inhalt: Dieselbe Datei auf zwei Geräten importiert ergibt beim Abgleich keine Doppelten mehr
- Gantt: Meilensteine stehen am richtigen Tag im Monat; liegen zwei dicht beieinander, rutscht einer in eine zweite Zeile (vorher lag z. B. „Bauantrag eingereicht“ unter „Rücksprache Bauaufsicht“ verdeckt)
- Anleitung ergänzt

## 0.7.2 – 29.11.2026
- Neues Vorschaubild für verschickte Links (vorschau.jpg statt og-image.png): Logo groß in der Mitte, Schriftzug darunter – sieht auch als kleines quadratisches Vorschaubild vollständig aus
- Zusätzliche Angaben für die Link-Vorschau (Seitenname, Sprache, Bildbeschreibung)

## 0.8.0 – 29.11.2026 (Etappe 6: Kosten)
- Neuer Bereich Kosten mit Übersicht, Angeboten und Ausgaben – alle Beträge brutto, Eingabe wahlweise netto (+19 %)
- Übersicht: Schätzung, gebunden (beauftragte Angebote + Ausgaben ohne Angebot) und bezahlt; je Kostengruppe (DIN 276) mit Balken, rot bei Überschreitung; Summe Material für Eigenleistung
- Kostenschätzung aus dem Import anzeigen und bearbeiten (netto gespeichert, brutto angezeigt)
- Angebote: Leistung, Firma, Betrag, Status (angefragt/erhalten/beauftragt/abgelehnt/ersetzt), Datum, gültig bis, Kostengruppe, Dokument; gleiche Leistung = automatischer Vergleich (günstigstes, Differenz in € und %); beim Beauftragen Angebot, die anderen abzulehnen
- Ausgaben: Rechnung, Abschlag, Materialkauf; Zuordnung zu einem beauftragten Angebot zeigt Abgerechnetes und Mehrkosten; „offen ✓“ markiert als bezahlt; Zahlbar-bis-Datum
- Materialkauf schnell über ＋: nur „Was?“ und Betrag nötig, gilt als bezahlt und Eigenleistung; Foto vom Beleg wird unter Dokumente abgelegt
- Startseite: Fristen zeigen auch ablaufende Angebote und fällige Rechnungen
- Kontakt umbenennen zieht Firmennamen in Angeboten und Ausgaben mit
- Anleitung und README ergänzt

## 0.9.0 – 29.11.2026
- Kostenschätzung mit allen Einzelpositionen (Import-Datei v08): Kostengruppe, Bereich, Position, Menge × Einheitspreis, Hinweis
- Übersicht nach Kostengruppe zum Aufklappen in drei Ebenen (z. B. KG 300 → KG 330 Außenwände → KG 334 Außentüren und -fenster) mit Positionen sowie zugeordneten Angeboten und Ausgaben
- Kostengruppen-Auswahl bei Angeboten, Ausgaben und Positionen mit allen Untergruppen; Summen und Balken je Ebene
- „Nicht angesetzte“ Positionen (z. B. Küche) als Richtwert sichtbar, ohne in die Summe einzugehen
- Excel-Import: Bereiche einzeln anhaken (z. B. nur Kostenschätzung neu einlesen, Aufgaben bleiben unverändert)
- Anleitung ergänzt

## 0.9.1 – 29.11.2026
- Angebot und Ausgabe: Kostengruppe steht jetzt direkt im Formular (vorher versteckt unter „Weitere Angaben“)

## 0.10.0 – 29.11.2026
- Neuer Bereich „Wünsche & Tipps“ (Seitenleiste bzw. Mehr)
- Wünsche: Priorität 1–3, Ort, Umsetzung (noch offen / eingeplant / umgesetzt / teilweise / nicht umsetzbar), Grund, Notiz; „Als Aufgabe anlegen“ erstellt eine Aufgabe und setzt den Wunsch auf „eingeplant“; Wunsch auch über ＋ erfassbar
- Checkliste: Tipps nach Kategorie (Förderung/Verwaltung, Reihenfolge, Technik, Versicherung/Recht) zum Abhaken, mit „Warum wichtig“, „Betrifft“, Stand/Quelle und eigener Notiz; Fortschrittsbalken
- Import: neue Reiter „Wünsche“ und „Tipps & Reihenfolge“ (Import-Datei v09); Förder-Tipps am 29.11.2026 neu geprüft
- Speicher um zwei Bereiche erweitert (Datenbank-Version 3), beide werden mit abgeglichen und gesichert
- Anleitung und README ergänzt

## 0.10.1 – 29.11.2026
- Checkliste ist jetzt fest in die App eingebaut (26 allgemeine Tipps, werden mit Updates gepflegt) – kein Import mehr nötig
- Eingebaute Tipps: abhaken, eigene Notiz ergänzen, „betrifft uns nicht“ ausblenden; eigene Tipps weiterhin über „+ Tipp“
- Neuer Tipp: Leitungen vor Putz und Estrich fotografieren
- Bereits importierte Tipps (v09) werden automatisch durch die eingebauten ersetzt
- Excel-Import liest den Reiter „Tipps & Reihenfolge“ nicht mehr

## 0.10.2 – 29.11.2026
- Grundriss am Handy: Antippen eines vorhandenen Symbols oder Raums öffnet das Formular, ohne dass gleich eine Auswahlliste (Raum, Symbol) mit aufgeht
- Installierte Laptop-App: Titelleiste mit dem App-Namen kann ausgeblendet werden (Window Controls Overlay) – die App reicht dann bis oben, nur die Fensterknöpfe bleiben (manifest.webmanifest geändert)

## 0.11.0 – 29.11.2026 (Einrichtung, Teil 1)
- Maßstab je Etage: zwei Punkte einer bekannten Strecke antippen und Länge eingeben (Werkzeug 📏 oder Etage ⋯)
- Messen: Abstand zwischen zwei angetippten Punkten in cm/m
- Abstand zur Wand: Symbole und Möbel zeigen links/rechts/oben/unten den Abstand zur nächsten Wand (aus dem Plan-Bild erkannt, rot eingezeichnet); Wert eintippen verschiebt genau dorthin; Feinverschieben mit Pfeilen in 1/5/10 cm
- Neue Ebene „Möbel“: Vorlagen für Wohnen, Schlafen, Küche, Bad (oder eigenes Maß), in echter Größe; ziehen, drehen (90° oder frei), kopieren, löschen; in Elektro/Wasser blass im Hintergrund
- Formular für Symbole und Möbel lässt den Plan sichtbar: am Laptop als Leiste rechts, am Handy unten mit Plan darüber; der Plan zoomt zum Element
- Etage drehen dreht Möbel mit; Plan drucken mit Möbeln (Ebene Möbel oder Alle)
- Anleitung und README ergänzt

## 0.11.1 – 29.11.2026
- Maßstab überarbeitet: Punkte lassen sich nach dem Antippen noch genau verschieben; Länge erst über „Länge eingeben“; Referenzstrecke wird gespeichert und ist unter 📏 bzw. ⋯ → „Ansehen / ändern“ wieder sichtbar und korrigierbar
- Schutz vor falschem Maßstab: zu kurze Strecken werden abgelehnt, sehr große Längen nachgefragt
- Messen: Punkte lassen sich ziehen, Ergebnis steht oben; größere, gut sichtbare Messpunkte
- Neu: „Grau ausblenden“ (graue Flächen wie eingezeichnete Möbel werden weiß, je Etage gespeichert) und „⌫ Radieren“ (Rahmen ziehen, antippen stellt wieder her) – der Original-Plan bleibt unverändert
- Beim Antippen eines Symbols zoomt der Plan nicht mehr übermäßig weit hinein
- Etage drehen dreht Maßstab-Strecke und Radierbereiche mit
- Anleitung ergänzt

## 0.11.2 – 29.11.2026
- Messen: Button „Richtige Länge eintragen“ – die gemessene Strecke wird mit der eingegebenen Länge zum neuen Maßstab
- Ein offensichtlich falscher Maßstab (Plan wäre breiter als 300 m) gilt als nicht gesetzt; die App fordert dann neu zum Maßstab auf

## 0.11.3 – 29.11.2026
- Messen zeigt die gespeicherte Maßstab-Strecke orange gestrichelt mit ihrer Länge im Plan, dazu oben „ändern“

## 0.11.4 – 29.11.2026
- Ecksofa wird als L-Form gezeichnet (vorher Rechteck), neue Vorlage U-Sofa
- Möbel-Formular: Form (Rechteck / L / U), Sitztiefe, „Spiegeln“ für die L-Form (Ecke links oder rechts)
- Bereits gesetzte Ecksofas werden automatisch als L-Form dargestellt

## 0.11.5 – 29.11.2026
- Radieren: Möbel lassen sich auch im Radier-Modus antippen und verschieben, ohne dass ein Radierbereich verschwindet
- Radierbereich wiederherstellen nur noch nach Rückfrage; „Fertig“-Button beendet das Radieren

## 0.11.6 – 29.11.2026
- Werkzeug heißt immer „📏 Maßstab“: ist er gesetzt, erscheint die gespeicherte Strecke mit Länge, sonst geht es direkt ans Setzen
- Nach dem zweiten Punkt öffnet sich das Längenfeld automatisch; nach dem Verschieben eines Punkts ebenso (mit bisheriger Länge vorausgefüllt)
- Hinweiszeile mit schlichten Links (Länge ändern · neue Strecke · schließen) statt eines schwebenden Buttons

## 0.11.7 – 29.11.2026
- Rückfragen (Löschen, Wiederherstellen …) erscheinen überall im App-Stil statt als Browser-Fenster
- Radieren: Wiederherstellen nur noch über ↺ oben rechts am Rahmen – Antippen im Rahmen löst nichts mehr aus
- Möbel lassen sich in jeder Ebene antippen (Formular öffnet sich); verschieben weiterhin in der Ebene „Möbel“

## 0.11.8 – 29.11.2026
- Neue Möbel-Form „Rund / oval“, Vorlagen „Couchtisch rund“ (Ø 80 cm) und „Esstisch rund“ (Ø 120 cm)

## 0.11.9 – 29.11.2026
- Mehr Möbel-Vorlagen in neuen Gruppen: Essen (u. a. Sitzbank, Eckbank, Esstisch 8 Pers.), Küche (Tresen/Arbeitsplatten-Verlängerung, Theke mit Sitzplatz, Stehtisch, Hochstuhl/Barhocker, Vorratsschrank), Flur & Garderobe (Sitzbank, Garderoben- und Schuhschrank, Paneel, Konsole), Hauswirtschaft & Technik (Regal HWR, Schwerlastregal, Wäscheständer, Bügelbrett, Mülltrennung, Wärmepumpe Innengerät), außerdem Sofa 2-Sitzer, Pouf, Sideboard, Kaminofen, Doppelbett 160, Bücherregal, Badschrank

## 0.11.10 – 29.11.2026
- Neue Vorlagen: Eckkleiderschrank (L, 200 × 200, 60 tief), Eckkommode (L, 120 × 120, 45 tief), Eckschrank schräg (90 × 90)
- Neue Möbel-Form „Ecke schräg“ (Eckschrank mit schräger Front), spiegelbar; Feld heißt jetzt „Tiefe der Schenkel“

## 0.11.11 – 29.11.2026
- Neue Vorlagen unter Wohnen: Wohnzimmerschrank / Highboard (120 × 45), Vitrine (80 × 40), Wohnwand (300 × 45)

## 0.12.0 – 29.11.2026 (Wandansicht)
- Neues Werkzeug „▯ Wandansicht“: Anfang und Ende einer Wand antippen – die Wand erscheint von vorne mit Symbolen in ihrer Höhe und Möbeln als Blöcke davor, mit Meter-Lineal
- Symbole in der Wandansicht ziehen: hoch/runter ändert die Höhe, seitlich die Position an der Wand (5-cm-Raster); antippen öffnet das Symbol
- Wandansichten werden je Etage gespeichert (umbenennbar, „Andere Seite“, löschen, drucken); Raumhöhe je Etage einstellbar
- Möbel haben jetzt eine Höhe (Vorlagen mit typischen Werten, im Formular änderbar)
- Anleitung und README ergänzt

## 0.12.1 – 29.11.2026
- Neue Elektro-Symbole: Backofen, Dunstabzug, Mikrowelle/Dampfgarer, Kühlschrank/Gefrierschrank, „Gerät mit eigenem Stromkreis“; Herd heißt jetzt „Herd / Kochfeld (Starkstrom)“
- Haken „eigener Stromkreis / eigene Sicherung“ bei allen Elektro-Symbolen – im Plan und in der Wandansicht als orangefarbenes S, in der Liste als Hinweis; bei Herd, Backofen und Gerät schon gesetzt
- Neue Küchen-Möbel: Spülenschrank mit Spüle, Herdschrank mit Kochfeld, Backofen-Hochschrank
- Wandansicht: Symbole ohne Höhe stehen unten mit „Höhe offen“ (nur Lampen/Rauchmelder an der Decke)

## 0.12.2 – 29.11.2026
- Ebene Wasser: Geräte bringen ihre Anschlüsse mit (z. B. WC: Kaltwasser + Abfluss, Waschbecken: Kalt-/Warmwasser + Abfluss) – im Formular angezeigt und in der Liste für den Installateur aufgeführt
- Anleitung: Vorgehen in der Ebene Wasser erklärt

## 0.12.3 – 29.11.2026
- Bereits gesetzte Herd-Symbole (und andere mit Vorgabe) zeigen „eigener Stromkreis“ automatisch, ohne neu gesetzt zu werden

## 0.12.4 – 29.11.2026
- Beim Setzen von Symbolen (Elektro/Wasser) werden Möbel nicht mehr angeklickt – Symbole lassen sich direkt auf/in Möbel setzen; Möbel öffnen weiterhin über „Ansehen“ oder in der Ebene Möbel

## 0.12.5 – 29.11.2026
- Mehrfachsteckdosen bis 6-fach (vorher 4-fach); Anzahl auch bei TV/Antenne; Zahl erscheint jetzt auch bei LAN, TV, Außensteckdose und Schaltern am Symbol
- Anleitung: Mehrfachsteckdose erklärt

## 0.12.6 – 29.11.2026
- Neue Steckdosen sind wieder immer einfach (die zuletzt gewählte Anzahl wird nicht mehr übernommen); „Kopieren“ übernimmt dagegen Anzahl, Höhe, eigenen Stromkreis und Notiz des Originals

## 0.12.7 – 29.11.2026
- Liste: Geräte-Symbole zeigen ihren Stromanschluss (z. B. Kühlschrank „braucht 1 Steckdose“, Herd „Herdanschlussdose 400 V“, Backofen „Steckdose oder Geräteanschlussdose“)
- Liste: Zusammenfassung je Ebene, je Etage und gesamt – Steckplätze, Steckdosen-Stellen, Geräte-Steckdosen, Steckplätze gesamt, Herdanschlüsse, eigene Stromkreise, Schalter, Lampen, LAN, TV, Melder, Sonstiges; bei Wasser je Gerät
- Hinweis, wenn in der Ebene Wasser Spül-/Waschmaschinen stehen, die eine Steckdose brauchen
- Spalten der Liste stehen jetzt in allen Räumen bündig

## 0.12.8 – 29.11.2026
- Neue Vorlage Eckvitrine (70 × 70 cm, schräge Front, 40 cm tief, Höhe 185 cm)

## 0.13.0 – 29.11.2026 (Steckdosen-Empfehlung)
- Räume bekommen eine Raumart (wird aus dem Namen vorgeschlagen), Größe (Wohn-/Schlafzimmer, Flur) und Arbeitsflächen-Länge (Küche, Hausarbeitsraum)
- Empfehlung allgemeiner Steckdosen je Raum nach RAL-RG 678 (2023): ★ Minimum (DIN 18015-2), ★★ Standard, ★★★ Komfort; zusammengelegte Bereiche (z. B. Wohnen + Essen) mit Abzug je Bereich
- Plan (Ebene Elektro): unter jedem Raumnamen „gesetzt / empfohlen“, grün ✓ oder orange !
- Liste: Badge je Raum, Umschalter ★/★★/★★★, in der Zusammenfassung Gesamtstand und Räume mit zu wenigen Steckdosen
- Gezählt werden Steckplätze allgemeiner Steckdosen (2-fach = 2); Geräteanschlüsse zählen nicht mit
- Anleitung und README ergänzt

## 0.13.1 – 29.11.2026
- Raum: statt Haken „groß“ jetzt Eingabe der Fläche in m² (Wohn-/Schlafzimmer, Grenze 20 bzw. 16 m²) bzw. der Länge (Flur, Grenze 4 m); die Empfehlung wählt die passende Stufe selbst

## 0.13.2 – 29.11.2026
- Raum-Formular zeigt, wie viele Steckdosen dem Raum zugeordnet sind, mit „im Plan zeigen“: die Symbole werden rot umkreist und der Plan zoomt hin – so findet man falsch zugeordnete Steckdosen

## 0.13.3 – 29.11.2026
- Schlauere Raum-Zuordnung: Symbole kommen in den nächsten Raum ohne Wand dazwischen (Linien im Plan zählen als Umweg) – beim Setzen, Verschieben, Fein-Verschieben und in der Wandansicht
- Etage ⋯ → „Räume zuordnen: Neu zuordnen“ ordnet alle Symbole einer Etage neu zu
- Anleitung ergänzt

## 0.13.4 – 29.11.2026
- Steckdosen-Empfehlung zeigt Geräte-Steckdosen (Kühlschrank, Backofen, Mikrowelle …) daneben, z. B. „10/12 Steckdosen + 3 Geräte“
- Neuer Haken in der Liste: „Geräte-Steckdosen mitzählen“ – dann zählen sie zur Empfehlung dazu

## 0.13.5 – 02.12.2026
- Neues Elektro-Symbol „Gefriertruhe / Gefrierschrank“ (GT, braucht 1 Steckdose, zählt bei den Geräte-Steckdosen); „Kühlschrank“ heißt jetzt nur noch Kühlschrank
- Neue Möbel-Vorlagen unter Hauswirtschaft & Technik: Kühltruhe (100 × 65, 85 cm hoch), Kühlschrank freistehend und Gefrierschrank (je 60 × 65, 185 cm hoch)

## 0.13.6 – 02.12.2026
- Startseite: Aufgaben, die schon unter „Fristen“ stehen, erscheinen unter „Dringend“ nicht noch einmal

## 0.14.0 – 02.12.2026
- Neu unter Kosten: Reiter „Förderung“
- Vorlagen (Stand 12/2026): KfW 458 Heizung, BAFA Gebäudehülle, BAFA Anlagentechnik, BAFA Fachplanung & Baubegleitung, KfW-Ergänzungskredit, Steuerbonus § 35c, Land/Gemeinde – mit Fördersatz, Höchstgrenze und kurzer Erklärung
- Angebote ankreuzen: Zuschuss wird aus Angebotssumme × Fördersatz (bis zur Höchstgrenze) berechnet; Betrag laut Bescheid kann eingetragen werden
- Status geplant → beantragt → bewilligt → Nachweis eingereicht → ausgezahlt / abgelehnt
- Warnung, wenn ein Angebot auf „beauftragt“ gesetzt wird, dessen Förderung noch nicht beantragt ist; im Angebot neues Feld „Gefördert durch“
- Fristen „Antrag stellen bis“, „Umsetzen bis“, „Nachweis einreichen bis“ erscheinen auf der Startseite
- Kosten-Übersicht zeigt Förderung erwartet/bewilligt/ausgezahlt und Kosten nach Förderung
- Anleitung und README ergänzt; Datenbank-Version 4 (neuer Bereich, wird mitsynchronisiert und gesichert)

## 0.14.1 – 02.12.2026
- Kosten: Jeder Reiter hat nur noch seinen eigenen Button (+ Angebot / + Ausgabe / + Förderung), die Übersicht keinen mehr
- „+ Neu“ bietet jetzt auch Rechnung und Förderung an
- Förder-Vorlagen aktualisiert: KfW 458 mit „Antrag stellen bis 31.12.2026“ (Wärmepumpen-Änderung Q1 2027, Stichtag offen), Fußbodenheizung als Umfeldmaßnahme; Gebäudehülle mit Kellerdecke/Boden, Anbau und Sperrfrist zu KfW 261
- Neue Vorlagen: KfW 261 Effizienzhaus-Sanierung, KfW 270 Photovoltaik & Speicher

## 0.14.2 – 02.12.2026
- Förderung: neues Feld „Bezeichnung“ (z. B. „Dach & Fenster 2026“) für mehrere Anträge im selben Programm
- BAFA-Einzelmaßnahmen: Haken „Mit Sanierungsfahrplan (iSFP)“ – rechnet mit 60.000 € und +5 % nur auf den Teil über 30.000 €
- Neue Vorlage NRW.BANK.Gebäudesanierung (Kredit)
- Tipps aktualisiert (KfW 458 bis 31.12.2026, iSFP-Bonus seit 21.07.2026) und neuer Tipp „BAFA-Anträge auf mehrere Jahre verteilen“
- Anleitung ergänzt

## 0.14.3 – 04.12.2026
- Dokumente: Sortieren nach Datum (neu/alt), Name A–Z / Z–A, Kontakt oder Kategorie – die Wahl wird gemerkt
- Hochladen erkennt doppelte Dateien (gleicher Name, gleiche Größe): Hinweis „Schon vorhanden“, wird nur mit Haken „Trotzdem“ noch einmal abgelegt
- Neuer Filter „Doppelt“ zeigt bereits doppelt abgelegte Dateien nebeneinander
- Anleitung ergänzt

## 0.14.4 – 04.12.2026
- Doppelte Dokumente werden am Inhalt erkannt (Prüfsumme), auch wenn die Datei anders heißt; neue Dokumente speichern dafür eine Prüfsumme

## 0.15.0 – 04.12.2026
- Grundriss: neue Ebene „Heizung“ (rotbraun) mit Wärmepumpe Außen-/Innengerät, Warmwasser- und Pufferspeicher, Heizkreisverteiler, Raumthermostat, Heizkörper, Badheizkörper, Kaminofen, Schornstein – jeweils mit Hinweis, was das Gerät braucht
- Heizkreisverteiler (bisher Wasser) und Raumthermostat (bisher Elektro) liegen jetzt in der Ebene Heizung; bereits gesetzte wandern automatisch mit
- Räume: neuer Bereich „Heizung“ – Fußbodenheizung, Heizkörper, beides oder unbeheizt, Fläche und Heizkreise; Schätzung der Heizkreise nach Faustregel (1 je 10–15 m², mind. 1 je Raum)
- Plan zeigt in der Ebene Heizung unter dem Raumnamen z. B. „FBH · 2 Heizkreise“
- Liste Heizung: Raumtabelle je Etage, Summe der Heizkreise je Etage (für die Abgänge des Verteilers)
- Liste Elektro: Hinweis auf Stromversorgung der Wärmepumpe und Leitungen zu Raumthermostaten
- Anleitung ergänzt

## 0.15.1 – 05.12.2026
- Wandansicht: Möbel lassen sich seitlich entlang der Wand verschieben (antippen öffnet weiterhin Maße und Höhe)
- Angebot, Rechnung, Förderung: Ist die angehängte Datei schon unter Dokumente vorhanden, wird sie verknüpft statt doppelt abgelegt
- Anleitung ergänzt

## 0.16.0 – 05.12.2026
- Küchenmöbel: neuer Button „Anschlüsse dazu setzen“ (Küchenzeile, Spülenschrank, Spülmaschine, Herdschrank, Kochinsel, Backofen-Hochschrank, Kühlschrank, Gefriergerät, Arbeitsplatten-Verlängerung)
- Vorschläge zum Anhaken: Spüle, Spülmaschine mit eigener Steckdose, Herd (Starkstrom), Dunstabzug, Backofen, Kühl-/Gefriergerät, Steckdosen über der Arbeitsplatte nach RAL-RG 678 (je angefangene 1,20 m, passend zur gewählten Ausstattung)
- Anschlüsse landen automatisch an der Wandseite des Möbels; was schon in der Nähe gesetzt ist, wird nicht doppelt vorgeschlagen
- Anleitung ergänzt

## 0.17.0 – 06.12.2026
- Neuer Bereich „Bautagebuch“ (Seitenleiste, am Handy unter „Mehr“, und über „+ Neu“)
- Einträge mit Datum, was gemacht wurde, Details, wer da war, Bereich/Raum, Wetter, Fotos (Kamera oder Auswahl) und Bezug zu einer Aufgabe
- Fotos landen zusätzlich unter Dokumente → Fotos; doppelte werden erkannt
- Helfer mit Stunden je Eintrag; Übersicht der Helferstunden gesamt und nach Monat (druckbar) für die BG BAU
- Probleme/Mängel markieren, Filter „Offene Probleme“, „ist behoben“
- Entscheidungsprotokoll: was, warum, Alternativen, mit wem
- Suche und Filter (Bautage, Entscheidungen, Mit Fotos), Gruppierung nach Monat
- Datenbank-Version 5 (neuer Bereich, wird mitsynchronisiert und gesichert); Anleitung und README ergänzt

## 0.17.1 – 07.12.2026
- Bautagebuch, Helfer: Schnellknöpfe „½ Tag“ (4 h) und „Tag“ (8 h)
- Helfer ohne Stunden werden gespeichert und markiert („Stunden fehlen“), mit Filter und Hinweis in der Helferstunden-Übersicht
- Anleitung ergänzt

## 0.17.2 – 07.12.2026
- Bautagebuch: „Problem / Mangel“ steht jetzt direkt unter dem Titel; ist es angehakt, heißt das Feld darunter „Was ist das Problem?“ (mit passendem Beispiel)

## 0.18.0 – 07.12.2026
- Einstellungen → „Menü anpassen“: am Handy wählen, welche zwei Bereiche unten als Reiter stehen (Start und „Mehr“ bleiben); Reihenfolge der Bereiche mit ↑ ↓ ändern (Seitenleiste am Laptop und Liste unter „Mehr“); „Standard wiederherstellen“
- Einstellung gilt je Gerät
- Anleitung ergänzt

## 0.18.1 – 07.12.2026
- Laptop-Seitenleiste: Einstellungen und Anleitung durch eine Trennlinie von den Bereichen abgesetzt

## 0.18.2 – 07.12.2026
- Bautagebuch: „Details“ bleibt immer; darunter „Es gibt ein Problem / einen Mangel“ – angehakt erscheint ein eigenes Feld „Was ist das Problem?“ und „ist behoben“
- Problembeschreibung wird in der Liste hervorgehoben (⚠) und ist durchsuchbar

## 0.18.3 – 07.12.2026
- Bautagebuch: Filter „Probleme“ immer sichtbar (mit Anzahl offener), zeigt alle Probleme – offene zuerst
- Knopf „✓ Behoben“ direkt in der Liste; das Datum der Behebung wird gespeichert und angezeigt
- Anleitung ergänzt

## 0.19.0 – 07.12.2026
- Kontakte: Gesprächsverlauf – „+ Notieren“ in der Kontaktansicht oder „+ Neu“ → „Gespräch notieren“ (Datum, Anruf/vor Ort/E-Mail/Nachricht, worum es ging, Absprachen)
- „Nachhaken – Aufgabe anlegen“ erzeugt direkt eine Aufgabe „wartet“ mit Frist und Kontakt
- Die letzten drei Gespräche stehen beim Kontakt („Alle anzeigen“), alle im Bautagebuch unter dem Filter „Gespräche“ (nicht unter „Alle“)
- Umbenennen eines Kontakts zieht die Gespräche und Bautagebuch-Einträge mit
- Anleitung und README ergänzt

## 0.20.0 – 07.12.2026
- Neu: Testmodus (Einstellungen → „Testmodus starten“) – öffnet ein Beispielprojekt (Musterhaus mit Grundriss, Räumen, Symbolen, Möbeln, Aufgaben, Zeitplan, Kosten, Angeboten, Förderung, Wünschen, Bautagebuch und Gesprächen) in einer getrennten Datenbank
- Im Testmodus ist der Abgleich abgeschaltet und der Sicherungs-Hinweis ausgeblendet; braune Leiste oben mit „Zurücksetzen“ und „Testmodus beenden“
- Echte Daten bleiben unverändert; der Testmodus gilt je Gerät
- Anleitung und README ergänzt

## 0.20.1 – 08.12.2026
- Einstellungen → Menü anpassen: Die Auswahl der Handy-Reiter wird nur noch am Handy angezeigt (am Laptop ein Hinweis); Beschreibung der Reihenfolge passt sich dem Gerät an

## 0.20.2 – 08.12.2026
- Testmodus-Leiste in der installierten Laptop-App nicht mehr von der Fensterleiste verdeckt (sitzt jetzt darunter); Leiste scrollt mit

## 0.21.0 – 08.12.2026
- Neu: Einführung – Rundgang in 8 Schritten (Startseite, Aufgaben, Grundriss, Dokumente, Kosten & Förderung, Bautagebuch, Daten & Abgleich); die App wechselt dabei in den jeweiligen Bereich
- Erscheint automatisch beim ersten Start einer leeren App und beim ersten Start des Testmodus (nicht erneut nach „Zurücksetzen“), sonst über „Einführung ansehen“ in der Anleitung und den Einstellungen
- Letzter Schritt mit Startmöglichkeiten: Testmodus, Abgleich mit anderem Gerät, Excel-Import, erste Aufgabe
- Anleitung und README ergänzt

## 0.21.1 – 08.12.2026
- Einführung, letzter Schritt „Deine Daten & Einstellungen“: Daten bleiben auf dem Gerät, App läuft am Handy wie am Laptop; der Abgleich über ein privates GitHub-Repository ist nur noch als optionale Nebeninfo erwähnt
- Startmöglichkeiten neu sortiert: erst „+ Neu“, dann Excel-Import, Abgleich nur als Hinweis

## 0.21.2 – 08.12.2026
- Einführung, erster Schritt: „ob am Handy oder am Laptop“ statt „am Handy und am Laptop“

## 0.21.3 – 08.12.2026
- Einführung: Schließen-Kreuz (×) oben rechts statt „Überspringen“
- Laptop-App: Fenster und Seitenleisten (z. B. Einführung, Formulare) werden nicht mehr von der Fensterleiste oben verdeckt

## 0.21.4 – 08.12.2026
- Anleitung „Was noch kommt“ aktualisiert (Ebenen, Möbel, Bautagebuch und Förderung sind längst da); README ebenso

## 0.21.5 – 08.12.2026
- Abschnitt „Was noch kommt“ aus der Anleitung entfernt; „Geplant“ aus der README entfernt

## 0.21.6 – 08.12.2026
- Gespräch notieren → „Nachhaken – Aufgabe anlegen“: neues Feld „Was soll nachgehakt werden?“ (vorbelegt mit „Worum ging es?“, frei änderbar)

## 0.21.7 – 08.12.2026
- Einführung, letzter Schritt: Hinweis auf die Anleitung passt jetzt zum Gerät (Laptop: Seitenleiste unten, Handy: Fragezeichen oben)

## 0.22.0 – 10.12.2026
- Persönliche Angaben aus dem App-Code entfernt: Beispieltexte mit Namen aus dem eigenen Projekt und der eigene Repository-Name im Abgleich (Platzhalter, Fehlermeldung, Anleitung) durch neutrale Beispiele ersetzt
- Anleitung „Abgleich zwischen Geräten“ jetzt in sich vollständig (Konto, privates Repository, Token, Verbinden) und als optional gekennzeichnet
- Neu: Importvorlage „Hausgemacht_Importvorlage.xlsx“ (Reiter Anleitung, Aufgaben, Kontakte, Zeitplan, Meilensteine, Kostenschätzung, Wünsche; Beispielzeile, Auswahllisten) – herunterladbar unter Einstellungen → Excel-Import
- Import überspringt Beispielzeilen, die mit „z. B.“ beginnen
- Anleitung ergänzt
