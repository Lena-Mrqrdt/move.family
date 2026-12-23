# MOVEFAMILY – Trainingsplangenerator

Ein lokales, deutschsprachiges Dashboard zum Erstellen und manuellen Anpassen von Trainingsplänen für unterschiedliche Voraussetzungen. Kein geführter Trainingsmodus.


## Dateien

- `index.html`: Einstiegspunkt.
- `styles.css`: Sporty & Dark mit lila-pinkem Verlauf.
- `app.js`: Oberfläche, Einstellungen, Plananpassung, Export.
- `plan-engine.js`: Eignungsfilter, Bewertung, Zeitmodell, Planvarianten.
- `trainingsdaten.json`: 34 Übungen, Anleitungen, Varianten und Metadaten.

## Bedienung

1. Unter **Einstellungen** Alter, Fitnesslevel, Ziel, Dauer, Ausrüstung (Mehrfachauswahl) und funktionelle Einschränkungen wählen.
2. **Trainingsplan** zeigt Aufwärmen, Hauptteil, Cooldown, Muskelgruppenabdeckung und geschätzte Dauer.
3. **Alternative generieren** erstellt eine weitere heuristische Auswahl; manuelle Änderungen werden dabei zurückgesetzt.
4. Übungen über **Plan individualisieren** oder direkt in der **Übungsbibliothek** hinzufügen; ungeeignete Übungen bleiben gesperrt.
5. **JSON exportieren** für strukturierte Daten oder **Drucken / PDF** über die Druckfunktion des Browsers.
6. **Automatischen Plan wiederherstellen** entfernt manuelle Änderungen.

## Auswahlalgorithmus

1. Eignung anhand von Ausrüstung, Fitnesslevel, Alterskennzeichnung und funktionellen Einschränkungen prüfen.
2. Für gemischtes Training Hauptmuskelgruppen und unterschiedliche Bewegungsmuster bevorzugen.
3. Mehrgelenksübungen bevorzugen, doppelte Bewegungsmuster abwerten.
4. Für jede Übung Satzanzahl, Wiederholungen bzw. Zeit und Pausen aus Fitnesslevel/Intensität schätzen.
5. Übungen nur innerhalb des verfügbaren Zeitbudgets auswählen. Manuelle Ergänzungen dürfen das Budget überschreiten, dann erscheint ein Warnhinweis.
6. Alternativen variieren die Rangfolge geringfügig, ohne Eignungsfilter zu umgehen.

Bei aktiven **Rückenbeschwerden** werden sanfte Mobilitätsübungen und kontrollierte Rumpfstabilisation in der Bewertung bevorzugt. Bauch- und Rumpfübungen werden dadurch nicht pauschal ausgeschlossen. Potenziell belastende Übungen erhalten keine pauschale Rückenfreigabe: hohe Belastung und weitere Einschränkungen werden weiterhin über die individuellen Übungsmetadaten und Filter geprüft. Mobilität, Rumpfstabilität und möglichst ausgewogene weitere Muskelgruppen werden kombiniert; die Priorisierung kann bei zu vielen Einschränkungen oder einem knappen Zeitbudget nicht alle Kategorien garantieren.

**Grenzen:** Die Zeiten sind Modellschätzungen, keine Messwerte. Die Muskelgruppenanzeige berücksichtigt nur `primaryMuscles` und ist keine Aussage über ausreichenden Trainingsreiz. Die Zuordnung von Übungen zu Einschränkungen ist konservativ und nicht medizinisch validiert. Es gibt kein Freitextfeld, da der Algorithmus solche Angaben nicht auswertet. Sitzende Übungen können dennoch Beinbewegung oder Belastung erfordern. Die Pläne ersetzen keine fachliche Trainings- oder medizinische Beratung. Insbesondere bei Nervenschäden, eingeschränkter Beinbelastung oder Sturzgefahr müssen Übungen individuell freigegeben werden.

## Datenspeicherung

Einstellungen und manuelle Übungsauswahl liegen lokal im `localStorage` des jeweiligen Browsers. Es gibt keine automatische Synchronisation zwischen Geräten oder Familienprofilen. Keine medizinischen Angaben auf gemeinsam genutzten Geräten speichern, wenn das nicht gewünscht ist.

## Weiterentwicklung

Übungsmetadaten sorgfältig validieren; Testprofile nach jeder Änderung ausführen; bei körperlichen Einschränkungen vor Verwendung fachlich prüfen.

## Hintergrund

Allgemeine Trainingsprinzipien: ACSM 2026, https://www.acsm.org/resistance-training-guidelines-update-2026/ ; WHO-Leitlinien für Menschen mit Behinderungen: https://journals.humankinetics.com/view/journals/jpah/18/1/article-p86.xml . Die konkrete Auswahlheuristik ist eine eigene technische Umsetzung, keine validierte medizinische Methode.

## Ausrüstung

Unter Einstellungen können **Stuhl**, **Matte** und **Wand** unabhängig voneinander aktiviert werden. Übungen ohne Geräte bleiben immer auswählbar. Frühere Freitextangaben werden beim Laden aus dem gespeicherten Profil entfernt.

## Oberfläche der Einstellungen

Alle sichtbaren Feldbezeichnungen sind deutsch. Die intern gespeicherten Schlüssel (`age`, `fitness`, `goal`, `duration`, `intensity`, `equipment`, `limitations`) bleiben für die Trainingslogik unverändert. Die Einstellungen sind in Trainingsziele, persönliche Voraussetzungen und Ausrüstung gegliedert.

## Fitnesslevel

- **Einsteiger** (`leicht`): wenig Erfahrung mit Kraft- und Bewegungsübungen.
- **Geübt** (`mittel`): grundlegende Übungen werden sicher beherrscht.
- **Fortgeschritten** (`hoch`): auch anspruchsvollere Übungen werden sicher beherrscht.

Die internen Werte bleiben aus Kompatibilitätsgründen erhalten. Fitnesslevel und gewünschte Trainingsintensität sind unterschiedliche Einstellungen.
