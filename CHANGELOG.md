# Änderungen

## [2.5.18] - 2026-12-30

- Lizenz- und Hinweisdateien auf den Stand vom 30.12.2026 gebracht. An den Funktionen ändert sich nichts.

## [2.5.17] - 2026-12-24

- Lizenzhinweise: Das Theme steht unter dem MGD-Lizenzvertrag (Datei `LICENSE`, Verweis im README). Kostenlose Nutzung bleibt möglich.
- Aussehen und Funktionen gleich.

## [2.5.16] - 2026-12-16

- Theme wird jetzt 1:1 aus der gemeinsamen Pro-Basis gebaut: Beschriftungen im Theme-Editor wie bei den anderen Plattformen, Grund-CSS auf aktuellem Stand (Rückfall-Werte für eigene Link- und Ankündigungsfarben, Bildfläche als Variable). Aussehen gleich.

## [2.5.15] - 2026-12-16

- Abgleich mit den Prüfungen der Pro-Basis, Aussehen gleich: Abdunkeln hinter „Alle Meldungen“ nutzt Theme-Farben, Augen-Knopf im Passwortfeld und Vorschaubilder ohne Verschieben, Häkchen-Symbol im Footer ohne http-Adresse.
- Liefertermin im Kaufkasten nutzt ein eigenes Merkmal (data-mt-eta), damit er sich nicht mit der Pro-Lieferanzeige überschneidet.

## [2.5.14] - 2026-12-16

- Einstellungen: neue Schalter im Theme-Editor, ab Werk an: Varianten als Knöpfe (aus = Auswahlliste mit Knopf „Anzeigen“), fester Kassen-Streifen im Warenkorb am Handy, Liste „Auf dieser Seite“, ruhige Bildfläche im Dunkeln. Neue Gruppen „Warenkorb und Kasse“ und „Inhaltsseiten“.
- „Ausverkauft“ erscheint nur noch, wenn die Kennzeichnung auf „markieren“ steht, und hängt wie Sonderpreis am Siegel-Schalter.

## [2.5.13] - 2026-12-16

- Dunkelmodus-Feinschliff: Bildfläche und Teilen-Knöpfe nutzen nur noch Farben aus den Theme-Variablen (keine festen Farbwerte im CSS). Aussehen praktisch gleich.

## [2.5.12] - 2026-12-16

- Dunkelmodus-Feinschliff: Produktbilder liegen im Dunkeln auf einer hellgrauen Fläche mit runden Ecken und sind leicht gedimmt.
- Deutlicher roter Fokus-Rahmen für die Tastatur, kein weißes Aufblitzen beim Laden, dunkle Auswahllisten und Scrollbalken.
- Karten-Hover als feine Linie statt Schatten, Teilen-Knöpfe im Dunkeln gut lesbar. Im hellen Modus ändert sich nichts.

## [2.5.11] - 2026-12-15

- Inhaltsseiten und Blog: ruhiges Lese-Layout mit großem Titel und angenehmer Zeilenlänge. Ab vier Zwischenüberschriften erscheint rechts die Liste „Auf dieser Seite“, die beim Lesen mitläuft (am Handy ausgeblendet). Tabellen lassen sich am Handy seitlich wischen.
- Blog-Beiträge: Datum, Autor und Lesezeit unter dem Titel.
- Fehlerseite 404: große Zahl, Suche, Hauptmenü als Pillen, „Zur Startseite“ und darunter lieferbare Artikel. Der Fehlercode für Suchmaschinen bleibt 404.

## [2.5.10] - 2026-12-15

- Footer: Vertrauens-Hinweise jetzt oben im Footer als eine Zeile mit feinen Trennlinien und Haken statt einzelner Kästen. Spalten: Shopname mit Newsletter, Menü, Rechtliches, Versand. Links ruhig in Grau.
- Neue Einstellung „Zahlungsarten“: Namen mit Komma trennen, sie erscheinen als schlichte Schilder neben dem Copyright. Leer = Shopify zeigt wie bisher die eingerichteten Zahlungsarten als Symbole.
- Handy: Footer-Gruppen klappen per Plus/Minus auf, Platz für den Barrierefrei-Knopf.

## [2.5.9] - 2026-12-15

- Passwortseite (Shop mit Passwort): ruhig und mittig, Shopname groß, großes Feld mit Augen-Knopf zum Anzeigen des Passworts, „Shop betreten“ in Textfarbe über die ganze Breite.
- Kundenkonto und Anmeldung zeigt Shopify selbst (neue Kundenkonten). Farben und Logo dafür stellst du in Shopify im Editor für Kasse und Kundenkonten ein, das Theme kann diese Seiten nicht gestalten.

## [2.5.8] - 2026-12-15

- Warenkorb: Artikel als ruhige Liste statt Tabelle, Summe rechts auf ruhiger Fläche (bleibt beim Scrollen stehen), „Zur Kasse“ in Textfarbe.
- Menge als runde Pille mit − und +, der Warenkorb aktualisiert sich dabei selbst. Ohne JavaScript bleibt „Warenkorb aktualisieren“ wie bisher.
- „Entfernen“ als runder Knopf, Anmerkung zur Bestellung aufklappbar, Gewährleistungs-Hinweis ruhig ohne Rahmen.
- Am Handy ein fester Kassen-Streifen unten, der verschwindet, sobald der echte Knopf zu sehen ist. Leerer Warenkorb als ruhiger Kasten.

## [2.5.7] - 2026-12-15

- Kategorieseite: großer Titel mit Anzahl daneben, aktive Filter als kleine Chips zum Entfernen und „Alle zurücksetzen“.
- Am Handy klappt der Filter hinter einem Knopf zusammen, am Desktop bleibt er offen.
- Seitenzahlen rund, die aktuelle Seite in Textfarbe statt Rot. Leerer Zustand als ruhiger Kasten. Gilt auch für die Suche.

## [2.5.6] - 2026-12-15

- Produktgalerie: runde Pfeile im Bild zum Blättern, das aktive Vorschaubild hat einen klaren Rahmen. Ein Klick auf ein Vorschaubild blättert ruhig, die Seite springt nicht mehr.
- Die Galerie startet beim Bild der gewählten Variante.
- Ohne JavaScript geht weiter alles: wischen und die Vorschaubilder als Sprunglinks.

## [2.5.5] - 2026-12-15

- Produktseite: Varianten als Knöpfe statt Auswahlliste. Nicht lieferbare Werte bleiben sichtbar, aber durchgestrichen. Jeder Knopf ist ein normaler Link, die Seite lädt Preis, Grundpreis und Lager frisch vom Server.
- Kaufkasten direkt über dem Kaufknopf: Preis, Versand (wird an der Kasse berechnet, mit Link zu den Versandkosten), Gesamt (Preis mal Menge) und ein voraussichtlicher Liefertermin als Datum.
- Neue Einstellung „Lieferzeit in Werktagen“ unter Rechtliches, zum Beispiel 2-3. Je Artikel überschreibbar mit dem Metafeld mt.lieferzeit_tage. Leer = kein Datum.
- Die feste Kaufleiste am Handy klappt weg, solange der echte Kaufknopf zu sehen ist.

## [2.5.4] - 2026-12-15

- Startseite: Die Vorteile stehen als schmale Leiste direkt unter dem Kopf. Die alte Darstellung mit Kästen ist im Abschnitt einstellbar.
- Kategorien auf der Startseite sind jetzt rund. Am Handy kann man sie seitlich wischen. Die alten Kacheln sind im Abschnitt einstellbar.
- Produktkarten zeigen „Lieferbar“, wenn das Produkt verfügbar ist. Einen eigenen Lieferzeit-Text kannst du unter „Kategorie und Listing“ eintragen. Ohne Eintrag erscheint keiner.
- Das Herz für die Merkliste sitzt unten rechts im Bild. Die Preise stehen auf allen Karten auf einer Linie.

## [2.5.3] - 2026-12-14

- Neuer Kopfbereich wie bei JTL, WooCommerce und Shopware: ruhiges Menü (die aktive Seite ist fett), große Suche mit grauer Fläche.
- Am Handy stehen Menü-Knopf, Shopname und Symbole in einer Zeile, die Suche direkt darunter.
- Die App bleibt bei Version 2.5.2, sie muss nicht neu ausgerollt werden.

## [2.5.2] - 2026-12-12

- Sauberes Release: neuer roter Nutzungshinweis mit Support-Hinweis, Impressum aufgeräumt.
- Am Aussehen deines Shops ändert sich nichts. Der Baukasten (Kit 1.23.0) gilt nur für WordPress, hier bleibt es bei Baukasten 1.22.1.

## [2.5.1] - 2026-12-03

- Die Admin-Seite der App hat das MGD-Logo im Kopf und die neuen Farben in Schwarz, Weiß und Rot (Baukasten 1.22.1).
- Das Shop-Theme schreibt keine Angaben mehr für X (früher Twitter) in die Seite. Am Aussehen deines Shops ändert sich nichts.
- ⚠️ Die neue App-Seite siehst du bei Shopify erst, wenn die App neu ausgerollt wurde.

## [2.5.0] - 2026-12-03

- Die Admin-Seite der App hat das neue MGD-Design, hell und dunkel, ruhiger ohne Emoji-Zeichen.
- Das Shop-Theme selbst ist unverändert, es hat nur die neue Nummer.
- ⚠️ Die neue App-Seite siehst du bei Shopify erst, wenn die App neu ausgerollt wurde.

## [2.1.1] - 2026-11-25

- Aktueller Stand, einheitliche Version.

## 1.4.0 (fertige Version)

Erste fertige Version. Keine Vorabversion (Pre-Alpha) mehr.

- Neu: Einheitliche Versionsnummer. Alle Produkte von Michael Gahn DESIGN heißen ab jetzt 1.4.0 (WordPress, JTL-Shop, Shopware, Shopify). So siehst du sofort, welche Teile zusammengehören.
- Theme und App haben beide die Version 1.4.0. Das Release-Manifest (`release-manifest.json`) verlangt Theme 1.4.0 zur App 1.4.0. Die App-Schnittstelle bleibt bei Version 1, es ändert sich also nichts an der Verbindung zwischen Theme und App.
- Inhaltlich gleich wie 0.7.0. Seit 0.7.0 gibt es keine neuen Funktionen, nur die neue Nummer und angepasste Texte (README, Changelog).
- Enthalten ist alles aus den Vorversionen, zum Beispiel: Glocke (Notification Center) mit „Alle anzeigen“, „Alle gelesen“ und „Ausblenden“, Icon-Leiste in der Kopfzeile, Favoriten, Hell- und Dunkelmodus, Demo-Artikel-Import.
- ⚠️ Die App läuft bei Shopify erst in Version 1.4.0, wenn Michael sie selbst ausgerollt hat (`shopify app deploy` und Server-Update). Bis dahin läuft bei Shopify die alte App-Version weiter. Das Theme funktioniert trotzdem. Für persönliche Meldungen (Lesen, Ausblenden) muss bei Shopify mindestens die App 0.5.2 laufen.

## 0.7.0 (Entwurf, Pre-Alpha)

- Versionssprung auf 0.7.0: Die Glocke (Notification Center) hat jetzt auf allen Systemen dieselbe Version (WordPress, JTL-Shop, Shopware, Shopify). Inhaltlich wie 0.5.2.
- ⚠️ Die App weiterhin selbst ausrollen (`shopify app deploy` und Server-Update), sonst funktionieren nur öffentliche Meldungen.

## 0.5.2 (Entwurf, Pre-Alpha)

Glocke (Notification Center) für Theme und App-Block.

- Neu: „Anzahl im Panel“ (1 bis 30) und „Icon der Glocke“ (10 eingebettete Icons, kein Emoji) in den Theme-Einstellungen bzw. im App-Block.
- Neu: „Alle anzeigen“ öffnet ein Fenster mit allen Meldungen. Überschriften untereinander, ein Klick klappt den ganzen Inhalt samt Link auf.
- Neu: „Alle gelesen“, „Ausblenden“ je Meldung und „Gelesene ausblenden“. Persönliche Meldungen merkt sich die App, öffentliche der Browser.
- App: neue App-Proxy-Routen für Lesen und Ausblenden (nur angemeldete Kunden, nur eigene Meldungen). Die Datenbank bekommt die Spalte `dismissed_at`, die App legt sie beim Start selbst an.
- Geändert: Das Öffnen der Glocke allein markiert nichts mehr als gelesen.
- ⚠️ Die App muss neu ausgerollt werden (`shopify app deploy` und Server-Update), damit Ausblenden für persönliche Meldungen funktioniert. Ohne neue App gehen nur die öffentlichen Meldungen.

## 0.5.1 (Entwurf, Pre-Alpha)

Sicherheitsverbesserung für die eingebettete Shopify-Adminansicht.

- Doku: Neuer Abschnitt „Lizenzcode und Updates bei Shopify“ in der README. Das Theme fragt keinen Lizenzserver und schickt keinen Code ins Internet. Updates spielst du selbst als neues, unveröffentlichtes Theme ein. Erst nach der Vorschau veröffentlichst du es.

- Die App prüft Shopify-ID-Tokens jetzt vollständig auf `HS256`, Ablaufzeit, Gültigkeitsbeginn, eigene App-ID sowie zusammengehörigen Shop bei Aussteller und Ziel.
- Anfragen mit fremder App-ID, noch nicht gültigen, abgelaufenen oder unpassenden Tokens werden vor jedem Admin-Zugriff mit `401` abgewiesen.
- Die Tests decken diese Ablehnungsfälle ab. Theme- und App-Version bleiben über das Release-Manifest gekoppelt.

## 0.5.0 (Entwurf, Pre-Alpha)

Neu: Demo-Artikel importieren und entfernen.

- Neu: Das Skript `demo-import/demo-import.mjs` legt 16 Beispielartikel in 4 Kategorien an (je 3 Platzhalterbilder, Preise, Streichpreise, Artikelnummern, Bestand). So siehst du das Theme gleich mit Inhalt. Shopify-Themes können selbst keine Produkte anlegen, deshalb läuft das über die Admin-API.
- Kurzanleitung: Node.js ab Version 20 installieren. Im Shopify-Admin eine eigene App mit den Rechten `write_products` und `write_files` anlegen. Dann im Terminal `SHOPIFY_SHOP` (zum Beispiel `mein-shop.myshopify.com`) und `SHOPIFY_ADMIN_TOKEN` als Umgebungsvariablen setzen. Probelauf ohne Änderungen: `node demo-import/demo-import.mjs import --dry-run`. Echter Import: `node demo-import/demo-import.mjs import`.
- Entfernen: `node demo-import/demo-import.mjs remove` (fragt nach), mit `--dry-run` nur zählen, mit `--yes` ohne Rückfrage.
- Der Import ist wiederholbar. Vorhandene Demo-Produkte werden übersprungen, ein fremdes Produkt mit gleichem Handle wird nie verändert.
- Wichtig: Entfernen löscht nur Produkte mit dem Tag `mt-demo` und die Demo-Kategorien (Handle `mtdemo-...`), und Kategorien nur, wenn dort keine anderen Produkte liegen. Eigene Produkte bleiben unberührt.
- Hinweis: Neue Demo-Produkte sind aktiv, aber noch nicht im Vertriebskanal „Online Store“. Das stellst du im Admin ein (Filter Tag `mt-demo`).
- Zugangsdaten nie in Dateien speichern. Nach dem Import die Custom-App löschen oder den Token zurücksetzen.
- Die ausführliche Anleitung steht in `demo-import/ANLEITUNG.md`. Das Skript gehört nicht ins Theme-ZIP.

## 0.4.1 (Entwurf, Pre-Alpha)

Kleine Korrektur zu 0.4.0.

- Korrigiert: Der Zähl-Text der Favoriten stimmt jetzt in der Einzahl. Deutsch: „Favoriten, 1 Eintrag“ (vorher „1 Einträge“). Englisch: „Favorites, 1 item“. Dafür gibt es die neue Übersetzung `general.fav_count_one`.
- Doku: Hinweis zu Farben und Palette. Gespeicherte Farbpaletten gibt es bei Shopify nicht (siehe README).

## 0.4.0 (Entwurf, Pre-Alpha)

Neue Icon-Leiste in der Kopfzeile. Sie gilt gleich für die vier MichaThemeV5-Themes.

- Neu: Reihenfolge rechts in der Kopfzeile: Hell/Dunkel-Schalter, Glocke, Favoriten, Konto, Warenkorb. Die Suche bleibt in der Mitte.
- Geändert: Der Hell/Dunkel-Schalter ist nur noch ein Symbol (44 × 44 Pixel). Der Zustand steht im Tooltip und für Screenreader im Label.
- Neu: Einstellung „Ort des Hell/Dunkel-Schalters“: Header oder Footer (Zeile im Footer).
- Einschränkung: „Benutzerkonto-Einstellungen“ gibt es bei Shopify nicht richtig. Das Kundenkonto gehört Shopify, das Theme kann dort nichts einfügen. Bei dieser Wahl steht der Schalter als Zeile im Footer.
- Neu: Favoriten (Herz) auf Produktkarten und der Artikelseite. Das Symbol im Header erscheint erst, wenn mindestens ein Favorit gemerkt ist. Die Liste bleibt im Browser des Besuchers. Mit der Einstellung „Favoriten“ abschaltbar.
- Einschränkung: Keine Merkliste, denn Shopify hat keine eigene Wunschliste.
- Geändert: Die Glocke bleibt unsichtbar, solange die App keine Meldung liefert (vorher auch bei leerer Antwort sichtbar).
- Geändert: Hell/Dunkel, Textgröße und Favoriten kommen aus einer gemeinsamen Datei (`mt-theme.js`). Der doppelte Code in `mt-shopify.js` ist weg.
- Geprüft: offizielles Theme Check (keine Fehler, keine Warnungen), Tests der Plattform, Sichtprüfung aus einer statischen Vorschau mit Beispieldaten (Hell und Dunkel, 1280 und 390 Pixel).
- Bekannt offen: nicht im Theme Store, nicht in einem echten Shop getestet, App ohne Oberfläche.

## 0.3.1 (Entwurf, Pre-Alpha)

Kleine Korrektur zum neuen Design.

- Geändert: Der Text der Ankündigungsleiste ist standardmäßig leer (kein erfundener Beispieltext).
- Geändert: Links ändern beim Darüberfahren die Farbe aus dem Akzent-Linkton (`accent-text`) und sind so auch bei eigenen Akzentfarben gut lesbar.
- Der Standard-Akzent, die Farben und alle Einstellungen bleiben wie in 0.3.0. Prozent-Siegel und Countdown gibt es nur in den Pro-Erweiterungen und sind dort jetzt aus.
- Bekannt offen: nicht im Theme Store, nicht in einem echten Shop getestet, App ohne Oberfläche.

## 0.3.0 (Entwurf, Pre-Alpha)

Neues, einheitliches Design. Es gilt gleich für die vier MichaThemeV5-Themes (WooCommerce, Shopware, JTL-Shop, Shopify).

- Geändert: Hell = weiße Karten auf Hellgrau, Dunkel = Anthrazit. Standard-Akzent ist jetzt Rot, jeder andere Akzent und die eigene Farbe bleiben wählbar. Wer schon einen Akzent gespeichert hat, behält ihn.
- Geändert: Rot nur für Bedienbares (Kaufen-Button, aktiver Menüpunkt, aktuelle Seite, Warenkorb-Zähler). Pro Seite gibt es einen Haupt-Button, die anderen sind neutral umrandet oder Text-Buttons (Filter, Newsletter im Footer, Video laden, Blättern, Warenkorb aktualisieren).
- Geändert: Sonderpreis-Siegel getönt mit Text (vorher Vollfläche), Ausverkauft neutral umrandet. Der Sonderpreis steht in der Textfarbe, der Streichpreis durchgestrichen und gedämpft. Hinweise zum Preis sind jetzt mindestens 14 px groß.
- Geändert: Produktkarten mit Rahmen, ohne Hüpfen. Hover hell = Schatten, dunkel = hellere Fläche. Titel höchstens zwei Zeilen, Preis steht am Kartenende. Die Einstellung „Kartenstil“ bleibt.
- Geändert: Kopfzeile (Logo, Suche in der Mitte, Werkzeuge rechts, Menü in zweiter Zeile mit Unterstrich beim aktiven Punkt). Warenkorb-Zähler als Pille, bei leerem Warenkorb ohne Zähler. Die Kopfzeilen-Höhe wird für den festen Header gemessen.
- Geändert: Footer auf `surface-2`, Brotkrümel gedämpft, Seitenzahlen, Formulare (Platzhalter, Fokus) und Bildkante.
- Neu: Fehlerboxen mit Symbol, dem Wort „Fehler:“ und Rand (Kontakt, Passwort, Newsletter, Gutschein). Nie rot gefüllt.
- Geändert: Es gibt nur noch die Schriftgewichte 400 und 700 (Gewichte 600 und 800 gab es in den lokalen Schriften nicht).
- Behoben: Eigene Akzentfarbe (Experte): Die Schrift auf dem Button wird nach dem Kontrast gewählt (vorher nach der Helligkeit, mittelhelle Farben wie Orange hatten zu wenig Kontrast). Hover und Link-Ton werden abgeleitet.
- Geändert: Lieferzeit und Text der Ankündigungsleiste sind standardmäßig leer (vorher ein erfundener Beispieltext). Der Hilfetext nennt „Lieferzeit: 2–4 Werktage“ nur noch als Beispiel.
- Geändert: Die Farben der App-Glocke (Ordner `michatheme-v5-app`) kommen jetzt aus dem Theme statt fest eingetragen zu sein.
- Geprüft: offizielles Theme Check (keine Fehler, keine Warnungen), Tests der Plattform, Kontrast der Farben, Screenshots in Hell und Dunkel bei 1280 und 390 Pixel Breite aus einer statischen Vorschau mit Beispieldaten.
- Hinweis: Kasse, Danke-Seite, Bestellstatus und neue Kundenkonten steuert Shopify, nicht das Theme (siehe README).
- Bekannt offen: nicht im Theme Store, nicht in einem echten Shop oder Entwicklungs-Shop getestet (die Screenshots sind keine echten Shopify-Seiten), App ohne Oberfläche und ohne Installationsablauf.

## 0.2.0 (Entwurf, Pre-Alpha)

Das Theme kommt jetzt komplett aus dem Generator der Plattform. Es enthält alle Funktionen, die dort seit 0.1.0 dazugekommen sind.

- Neu: Startseiten-Bereiche (Vorteile, Kategorie-Kacheln, Bild mit Text, Text, FAQ, Kundenstimmen, Newsletter, Video mit 2-Klick-Schutz) und verwandte Artikel auf der Artikelseite.
- Neu: Recht: Hinweis zur Gewährleistung, Produktsicherheit (GPSR) über Metafelder, Lieferzeit, niedrigster Preis der letzten 30 Tage über ein Metafeld, Link zum Widerruf und zur Barrierefreiheitserklärung im Footer.
- Neu: SEO: strukturierte Daten (JSON-LD), Brotkrümelnavigation, Standardbild für soziale Netzwerke.
- Neu: Farbvorlage "Basis" mit eigenen Farben für Hell und Dunkel, Touch-Icon, Logohöhe auf dem Handy, Kartenstil, Ausverkauft-Anzeige, Vertrauens-Hinweise, Newsletter und Versandarten im Footer.
- Neu: Die Notification-Glocke sitzt jetzt richtig in der Kopfzeile (neben dem Warenkorb) und ist wählbar: Aus, Kopfzeile, Footer oder schwebend. Sie ist ein Button mit Beschriftung, Tastaturbedienung (Escape schließt) und erscheint nur, wenn ein Platz gewählt ist und die App antwortet.
- Geändert: Die Glocke ist beim Start aus (vorher im Hauptmenü). Die Einstellungen heißen jetzt `mt_notification_placement` und `mt_notification_proxy_path` (vorher `mgd_notification_*`). Wer 0.1.0 benutzt hat, wählt den Platz einmal neu.
- Geändert: Die Dateien der Glocke heißen jetzt `mt-notification.*` (vorher `mgd-notification-center.*`).
- Neu: `LICENSE` mit den Lizenz-Hinweisen und eine einfache Erklärung in der README. Die Lizenzfrage wird noch rechtlich geprüft.
- Neu: Theme Check von Shopify läuft offline bei jedem Pull Request (`scripts/theme-check.mjs`). Ergebnis für 0.2.0: keine Fehler, keine Warnungen.
- App: unverändert, nur die Versionsnummer folgt dem Release (0.2.0). Schnittstelle (API-Version 1) bleibt gleich.
- Bekannt offen: nicht im Theme Store, nicht in einem echten Shop oder Entwicklungs-Shop getestet, App ohne Oberfläche und ohne Installationsablauf.

## 0.1.0 (Entwurf, Pre-Alpha)

Erstes vollständiges Theme.

- Neu: komplettes Shopify-Theme (Online Store 2.0) mit Layout, Bereichen, Vorlagen, Snippets und Übersetzungen (Deutsch und Englisch).
- Neu: Hell- und Dunkelmodus, Einstellungen für Farben, Schriften, Form, Logo, Kopf- und Fußzeile, Startseite, Listing, Artikelseite, Recht, Barrierefreiheit und Geschwindigkeit.
- Neu: neun lokale Schriftfamilien (SIL Open Font License 1.1), keine externen Ressourcen.
- Neu: Notification-Glocke ist im Theme eingebunden. Platzierung und App-Proxy-Pfad stehen in den Theme-Einstellungen.
- Neu: Notification-App `michatheme-v5-app/` (Entwurf, siehe README).
- Neu: Prüfskript `scripts/check-release.mjs`, Bauskript `scripts/build-release.sh` und eine Prüfung bei jedem Pull Request.
- Bekannt offen: nicht im Theme Store, nicht in einem echten Shop getestet, App ohne Oberfläche und ohne Installationsablauf.
