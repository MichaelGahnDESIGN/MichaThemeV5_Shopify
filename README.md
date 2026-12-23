# MichaThemeV5 für Shopify

Ein Theme für deinen Shopify-Shop von Michael Gahn DESIGN. Es hat einen Hell- und Dunkelmodus, viele Einstellungen und lokale Schriften (kein Google Fonts, kein CDN).

**Status: Fertige Version 2.5.16.**
Ab 2.1.1 haben alle Produkte von Michael Gahn DESIGN dieselbe Versionsnummer (WordPress, JTL-Shop, Shopware, Shopify). 2.1.1 ist keine Vorabversion mehr.

Gut zu wissen:
- Das Theme ist nicht im Shopify Theme Store. Du lädst es selbst als ZIP-Datei hoch (Anleitung unten).
- Geprüft ist es mit dem offiziellen Theme Check von Shopify (offline, ohne Anmeldung: keine Fehler, keine Warnungen), mit den App-Tests und mit der Prüfung der Plattform. Diese Prüfungen ersetzen keinen eigenen Test in deinem Shop. Sieh dir das Theme vor dem Veröffentlichen in der Vorschau an.
- ⚠️ Die App (`michatheme-v5-app/`) läuft bei Shopify erst in Version 2.5.2, wenn Michael sie selbst ausgerollt hat (`shopify app deploy` und Server-Update). Bis dahin läuft bei Shopify noch die alte App-Version.
- Tipp: Lade ein neues Theme immer zuerst unveröffentlicht hoch und sieh es dir in der Vorschau an. Erst dann veröffentlichen.

## Was ist in diesem Repo?

| Ordner / Datei | Was ist das? |
|---|---|
| `theme/` | Das Shopify-Theme. Das lädst du in deinen Shop. |
| `michatheme-v5-app/` | Die Notification-App (Benachrichtigungen). Sie gehört zum Theme. |
| `LICENSE` | Die Lizenz-Hinweise (siehe Abschnitt Lizenz). |
| `release-manifest.json` | Sagt, welche Theme-Version zu welcher App-Version passt. |
| `scripts/` | Prüf- und Bau-Skripte für Entwickler. |

## Theme installieren (Schritt für Schritt)

1. Öffne die Seite [Releases](https://github.com/MichaelGahnDESIGN/MichaThemeV5_Shopify/releases).
2. Lade die Datei `MichaThemeV5_Shopify-2.5.16.zip` herunter. Entpacke sie nicht.
3. Lade zum Prüfen auch `MichaThemeV5_Shopify-2.5.16.zip.sha256` herunter. Auf dem Mac gibst du im Terminal `shasum -a 256 -c MichaThemeV5_Shopify-2.5.16.zip.sha256` ein. Es muss `OK` erscheinen.
4. Gehe in deinem Shopify-Admin zu **Onlineshop → Themes**.
5. Klicke auf **Theme hinzufügen → ZIP-Datei hochladen** und wähle die ZIP-Datei.
6. Warte, bis das Theme hochgeladen ist. Klicke dann auf **Anpassen**, um es zuerst anzusehen.
7. Wenn alles passt, klicke auf **Veröffentlichen**. Mach vorher eine Sicherung deines aktuellen Themes (**Duplizieren**).

Du kannst auch die Shopify CLI nutzen: `shopify theme push --path theme` (im Ordner dieses Repos).

## Neues Aussehen (seit 0.3.0)

Das Theme sieht jetzt ruhiger und moderner aus. Es soll den anderen MichaThemeV5-Themes (WooCommerce, Shopware, JTL-Shop) ähnlich sehen.

- Hell: weiße Karten auf hellgrauem Grund. Dunkel: Anthrazit, nicht schwarz.
- Die Standard-Akzentfarbe ist jetzt **Rot**. Du kannst sie in den Theme-Einstellungen bei **Farben** ändern oder eine eigene Farbe wählen. Wer schon einen Akzent gespeichert hat, behält ihn.
- Rot steht nur bei Dingen, die man anklickt: Kaufen-Button, aktiver Menüpunkt, aktuelle Seite, Zähler am Warenkorb. Alle anderen Buttons sind grau umrandet.
- Das Sonderpreis-Siegel ist hellrot mit Text (nicht knallrot). Fehlermeldungen haben ein Symbol, das Wort „Fehler:“ und einen Rand.
- Produktkarten haben einen Rahmen und hüpfen nicht mehr beim Darüberfahren. Die Einstellung „Kartenstil“ gibt es weiter.
- Kopfzeile: Logo links, Suche in der Mitte, rechts die Icon-Leiste. Das Menü steht darunter in einer zweiten Zeile.
- Icon-Leiste von links nach rechts: Hell/Dunkel-Schalter (nur Symbol), Glocke (nur wenn es Meldungen gibt), Favoriten (Herz, nur wenn du eines gemerkt hast), Konto, Warenkorb.
- Favoriten: Auf jeder Produktkarte und auf der Artikelseite sitzt ein Herz. Die Liste bleibt nur im Browser des Besuchers und geht nicht an den Shop. Ausschalten: Theme-Einstellungen, Kopfzeile, „Favoriten“.
- Keine Merkliste: Shopify hat keine eigene Wunschliste. Darum gibt es dafür kein Symbol.
- Ort des Hell/Dunkel-Schalters (Theme-Einstellungen, Farben): „Header“ oder „Footer“. „Benutzerkonto-Einstellungen“ geht bei Shopify nicht richtig: Das Kundenkonto gehört Shopify, das Theme kann dort nichts einfügen. Bei dieser Wahl steht der Schalter als Zeile im Footer.
- Eigene Akzentfarbe: Die Schrift auf dem Button wird jetzt nach dem Kontrast gewählt (schwarz oder weiß, mindestens 4,5 zu 1).
- Die Lieferzeit und der Text der Ankündigungsleiste sind jetzt **leer**. Bitte trage nur ein, was in deinem Shop wirklich stimmt.

## Farben und Farbpalette (Shopify)

- Die Akzentfarbe wählst du im Theme-Editor: **Anpassen → Theme-Einstellungen → Farben**. Dort wählst du eine Farbe aus der Liste oder eine eigene Farbe. Achtung: Eigene Farben werden nicht automatisch auf Kontrast geprüft. Prüfe den Text auf der Farbe selbst, hell und dunkel.
- Dafür nutzt Shopify seinen **eigenen Farbwähler**. Das Theme bringt keinen eigenen Colorpicker mit.
- **Gespeicherte Farbpaletten sind bei Shopify nicht möglich.** Der Theme-Editor kann keine eigene Palette merken. Schreib dir wichtige Farben als HEX-Wert auf (zum Beispiel `#c8161a`) und trage sie bei Bedarf neu ein.
- Bei den anderen Themes ist der Colorpicker mit Palette schon eingebaut, und zwar in den Einstellungsseiten der Plugins: WooCommerce (Plugin ab 0.5.0), JTL-Shop 5 (Plugin ab 0.5.1) und Shopware 6 (Admin-Modul ab 0.5.1). Für Shopify gibt es das nicht.

## Was das Theme in Shopify nicht steuert

- Die **Kasse**, die **Danke-Seite**, der Bestellstatus und die **neuen Kundenkonten** gehören Shopify. Das Theme kann ihr Aussehen nicht ändern. Nach unserem Kenntnisstand stellst du sie im Shopify-Admin unter **Einstellungen → Kasse → Anpassen** ein (Logo, Farben, Ecken). Was dort möglich ist, hängt von deinem Tarif ab. Empfohlene Werte passend zum Theme stehen in der Anleitung [Kasse anpassen](docs/kasse-anpassen.md).
- Tipp: Nimm dort dasselbe Rot und dasselbe Logo wie im Theme, dann sieht es zusammenpassend aus.
- Den Text des Bestell-Buttons legt Shopify fest. Prüfe in einer Test-Bestellung, dass er eindeutig „zahlungspflichtig“ ist.

## Benachrichtigungs-Glocke einschalten

Die Glocke ist beim Start **aus**. So schaltest du sie ein:

1. Öffne im Shopify-Admin **Onlineshop → Themes → Anpassen**.
2. Klicke links auf **Theme-Einstellungen** und dann auf **Benachrichtigungen**.
3. Wähle bei **Platzierung der Glocke** einen Platz: Kopfzeile (neben dem Warenkorb), Footer oder schwebend unten rechts oder links.
4. Speichern.

Die Glocke erscheint nur, wenn ein Platz gewählt ist **und** die App (siehe unten) mindestens eine Meldung liefert. Ohne App bleibt sie unsichtbar. Im Theme-Editor siehst du dann einen Hinweis. Die Glocke ist ein Button: Du kannst sie mit der Tastatur bedienen (Enter oder Leertaste öffnet, Escape schließt).

Der Pfad der App steht darunter unter **App-Proxy-Pfad** (Experte). Er muss zum Pfad in der App passen.

## Notification-App installieren

Die Benachrichtigungs-Glocke braucht die App im Ordner `michatheme-v5-app/`. Ohne App zeigt die Glocke keine Meldungen an.

Die App braucht **keinen eigenen Server** mehr. Ihr Backend läuft als PHP-Modul auf theme.michael-gahn.de (Plattform MichaThemeV5-Pro). Die Adressen stehen schon in `michatheme-v5-app/shopify.app.toml`.

1. Öffne ein Terminal im Ordner `michatheme-v5-app/`.
2. Setze die Umgebungsvariable `SHOPIFY_API_KEY` (Client-ID der App aus dem Partner Dashboard). Lege sie nie in dieses Repo.
3. Lade die App mit der Shopify CLI hoch: `shopify app deploy`.
4. Installiere die App im Shop. Danach erscheint im Shopify-Admin unter „Apps“ die Seite „Benachrichtigungen“. Dort schreibst du Meldungen, öffentlich oder für einen Kunden (Kunden-ID oder E-Mail).
5. Wähle im Theme unter „Benachrichtigungen“ eine Platzierung. Der App-Proxy-Pfad bleibt `/apps/michatheme-notifications`.
6. Aktiviere die App **vor** dem Theme. Mehr dazu steht in `COMPATIBILITY.md`.

Was die App kann und wie sie Daten schützt, steht in der Plattform-Doku `docs/SHOPIFY-NOTIFICATIONS.md` (Repo MichaThemeV5-Pro).

Der Node-Code in `michatheme-v5-app/src/` ist der alte Weg mit eigenem Server und Postgres. Er wird nicht mehr gebraucht und kommt in einer späteren Version weg.

## Was fehlt noch? (ehrlich)

- Die App ist nicht bei Shopify eingereicht. Dieses Release ist keine App-Store-Einreichung.
- Die Pro-Funktionen sind nicht Teil dieses Repos. Dieses Repo enthält nur die kostenlosen Funktionen.
- Das Theme und die App sind noch in keinem echten Shop und in keinem Entwicklungs-Shop getestet. Theme Check und die Prüfung der Plattform finden nur Fehler im Code, nicht im Aussehen oder im Ablauf.

<!-- MGD-RELATED:START -->
## Skill-Empfehlungen

## Verwandte MGD Projekte

<details><summary>Alle MGD-Skills und Werkzeuge anzeigen</summary>

| Projekt | Befehl | Wofür |
|---|---|---|
| [MGD_Todo_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Todo_SKILL) | `/todo` | Aufgabenliste in einer HTML-Datei, dazu /board, /wissen, /fragenkatalog, /prozesse |
| [MGD_DEV_SKILL](https://github.com/MichaelGahnDESIGN/MGD_DEV_SKILL) | `/dev` | Release, Sync, Backup, Cleanup, Tests und Wissensdokumentation |
| [MGD_Autopilot_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Autopilot_SKILL) | `/autopilot` | Projektziele sicher unbeaufsichtigt abarbeiten |
| [MGD_Backup_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Backup_SKILL) | `/backup` | Backups lokal, NAS und Cloud mit Prüfsummen |
| [MGD_AI-Thread](https://github.com/MichaelGahnDESIGN/MGD_AI-Thread) | `/thread` | Ehrliche Übergabe, bevor das Kontextfenster voll ist |
| [MGD_ProjectClean_SKILL](https://github.com/MichaelGahnDESIGN/MGD_ProjectClean_SKILL) | `/projectclean` | Abschluss und Aufräumen: Version, Tests, Commit, Doku, Backup |
| [MGD_Living-Documentation](https://github.com/MichaelGahnDESIGN/MGD_Living-Documentation) | `/doku` | Lebendige Dokumentation: keine Entscheidung geht verloren |
| [MGD_BugReport_SKILL](https://github.com/MichaelGahnDESIGN/MGD_BugReport_SKILL) | `/bugreport` | Handbuch für Bug-Reports, Feedback und QA in Apps |
| [MGD_AI-PlayTest_SKILL](https://github.com/MichaelGahnDESIGN/MGD_AI-PlayTest_SKILL) | `/playtest` | Test aus Nutzerperspektive für KI-gebaute Funktionen |
| [MGD_AI-Testaccount_SKILL](https://github.com/MichaelGahnDESIGN/MGD_AI-Testaccount_SKILL) | `/testaccount` | Testkonten per Plus-Adresse mit klaren Sicherheitsregeln |
| [MGD_Software-Updater_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Software-Updater_SKILL) | `/software-updater` | Update-Systeme planen und umsetzen |
| [MGD_Divi5-Dev_SKILL](https://github.com/MichaelGahnDESIGN/MGD_Divi5-Dev_SKILL) | `/divi` | WordPress und Divi 5: Animationen, Plugins, Child-Themes |
| [MGD_JTL-OPC_SKILL](https://github.com/MichaelGahnDESIGN/MGD_JTL-OPC_SKILL) | `/jtl-opc` | JTL-Shop-5-Seiten im OnPage Composer automatisch befüllen |
| [MGD-SEO](https://github.com/MichaelGahnDESIGN/MGD-SEO) | `/seo` | SEO-Skill mit lokalem Prüfkern |
| [MGD-Motion-Graphics-Video-Skill](https://github.com/MichaelGahnDESIGN/MGD-Motion-Graphics-Video-Skill) | `/mgd-video` | Reels, YouTube, Werbefilme und Animationen |
| [MGD-Foundry-VTT_Skill](https://github.com/MichaelGahnDESIGN/MGD-Foundry-VTT_Skill) | `/vttl-notizbuch` | Foundry VTT und D&D-Notizbücher |
| [MGD_AI-Basic-Projektordner_TOOL](https://github.com/MichaelGahnDESIGN/MGD_AI-Basic-Projektordner_TOOL) | `Vorlage` | Projektordner für ChatGPT Codex, Cowork und Claude Code |
| [MGD_Docker_Projektbuilder](https://github.com/MichaelGahnDESIGN/MGD_Docker_Projektbuilder) | `Generator` | Docker-Plattform-Gerüste aus sechs Fragen |
| [MGD_Claude-Codex_MCP](https://github.com/MichaelGahnDESIGN/MGD_Claude-Codex_MCP) | `MCP` | Lokales MCP für Aufgaben, Chat und Übergaben zwischen KI-Agenten |

</details>

Mit `/skill-update` (im Todo-Skill) holst du alle lokal installierten MGD-Skills auf den neuesten Stand.
<!-- MGD-RELATED:END -->

## Lizenzcode und Updates bei Shopify

Kurz: Bei Shopify gibt es im Theme **keinen Lizenzcode** und **keinen eigenen Update-Knopf**. Das ist Absicht.

- **Lizenzcode:** Das Theme fragt keinen Lizenzserver. Es schickt also auch keinen Code ins Internet. Alle Free-Funktionen laufen ohne Code. Pro-Funktionen sollen später über die MichaThemeV5-App kommen. Dann verwaltet die App die Lizenz, nicht das Theme.
- **Updates:** Shopify spielt Themes selbst ein. Ein Theme darf keine Dateien nachladen oder austauschen.

So bringst du eine neue Version in deinen Shop (Schritt für Schritt):

1. Lade das ZIP der neuen Version aus dem [GitHub-Release](https://github.com/MichaelGahnDESIGN/MichaThemeV5_Shopify/releases) herunter.
2. Prüfe die Prüfsumme, wenn du magst. Im Release liegt dazu eine `.sha256`-Datei. Auf dem Mac geht das im Terminal mit `shasum -a 256 <Dateiname>.zip`. Die Zahl muss gleich sein.
3. Gehe im Shopify-Admin zu **Onlineshop, Themes**.
4. Klicke auf **Theme hinzufügen, ZIP-Datei hochladen** und wähle das ZIP.
5. Das neue Theme erscheint als **unveröffentlicht**. Dein laufendes Theme bleibt unverändert.
6. Schau dir das neue Theme in der Vorschau an. Übernimm bei Bedarf deine Einstellungen.
7. Erst wenn alles passt: **Veröffentlichen** klicken. Geht etwas schief, veröffentlichst du einfach wieder das alte Theme.

## Demo-Artikel importieren und entfernen (ab Version 2.1.1)

Das Skript `demo-import/demo-import.mjs` legt 16 Beispielartikel an. Voraussetzung ist Node.js ab Version 20 und eine eigene Shopify-App mit den Rechten `write_products` und `write_files`. Zugang als Umgebungsvariablen setzen: `SHOPIFY_SHOP` und `SHOPIFY_ADMIN_TOKEN`.

- Probelauf: `node demo-import/demo-import.mjs import --dry-run`
- Import: `node demo-import/demo-import.mjs import`
- Entfernen: `node demo-import/demo-import.mjs remove` (mit `--yes` ohne Rückfrage)

Entfernen löscht nur Produkte mit dem Tag `mt-demo` und die Demo-Kategorien. Eigene Produkte bleiben. Mehr in [`demo-import/ANLEITUNG.md`](demo-import/ANLEITUNG.md).

## Datenschutz der App

Die App speichert nur Shop-ID, Kunden-ID, Nachricht, Ereignisquelle und Lesestatus. Anfragen über den App-Proxy werden auf ihre Signatur geprüft. Webhooks werden am Rohtext mit HMAC geprüft. Doppelte Webhooks werden über `X-Shopify-Webhook-Id` erkannt.

## Für Entwickler

- Prüfen: `node scripts/check-release.mjs` (Ordner, JSON, Versionen, Lizenzdatei, Zugangsdaten).
- Theme Check von Shopify (offline, ohne Anmeldung): `npm install --no-save --no-package-lock @shopify/theme-check-node@3.31.0`, dann `node scripts/theme-check.mjs`.
- ZIP bauen: `bash scripts/build-release.sh` (legt `dist/MichaThemeV5_Shopify-2.5.16.zip` und die `.sha256`-Datei an).
- Das ZIP enthält nur den Inhalt von `theme/`, direkt im ZIP-Stamm (so erwartet es Shopify).
- Jede Datei mit der Version muss gleich sein: `theme/config/settings_schema.json` (`theme_version`), `release-manifest.json`, `michatheme-v5-app/package.json`, dieses README und `CHANGELOG.md`.
- Das ganze Theme wird in der privaten Plattform erzeugt (auch die Glocke). Änderungen am Theme gehören dorthin, nicht von Hand in `theme/`. Bauen: `php bin/build-themes.php shopify <dieses Repo>/theme --version=<Version>` im Plattform-Repo. Danach hier `theme/` ersetzen und prüfen.

## MGD Plugin-Empfehlungen

Die geschützte App-Admin-Route `GET /admin/recommendations` liefert ausschließlich nach gültiger Shopify-Session die zentral gepflegten Shopify-Empfehlungen von `theme.michael-gahn.de`. Der Abruf erfolgt serverseitig, ohne Shop-, Besucher- oder Sessiondaten im Feed-Aufruf; Antworten bestehen nur aus öffentlichen Kartenmetadaten und bleiben höchstens 15 Minuten im Prozesscache.

Die eingebettete Startansicht `/` lädt App Bridge ausschließlich für den Shopify-ID-Token und fragt danach nur dieselbe App-Origin unter `/admin/recommendations` ab. Karten-CSS, Karten-JavaScript und die Icon-Zuordnung liegen lokal in der App; Browser-JavaScript fragt den zentralen Feed nie ab. Eine restriktive Content-Security-Policy erlaubt für API-Aufrufe nur die eigene Origin.

Für die eingebettete Ansicht muss die App-Umgebung `SHOPIFY_API_KEY` mit der öffentlichen Client-ID der Shopify-App enthalten. Der Wert wird nur für die App-Bridge-Initialisierung in das HTML eingesetzt; `SHOPIFY_API_SECRET` bleibt ausschließlich serverseitig und darf nie in die Seite, die Theme-Assets oder das Repository gelangen.

✅ Adapter, Session-Grenze und eingebettete Kartenansicht sind lokal getestet. ☑️ Für eine echte Ende-zu-Ende-Abnahme fehlen weiterhin zentral gepflegte Shopify-Einträge und eine Shopify-Entwicklungsinstallation. Der öffentliche Feed lieferte am 08.11.2026 bei einem lesenden Abruf `{"error":"Not found"}`; vor der Abnahme muss die erwartete Feed-Route wieder ein valides Shopify-Schema liefern. Die konkrete Restarbeit steht in [`docs/TODO.html`](docs/TODO.html).

Alle MGD-Plugins für WordPress, Shopware, JTL und Shopify findest du im Katalog: [theme.michael-gahn.de/plugins](https://theme.michael-gahn.de/plugins).

<!-- MGD-USAGE-SUPPORT:START -->
> [!CAUTION]
> **Nutzung auf eigene Gefahr**
>
> Die Nutzung dieses Projekts erfolgt auf eigene Verantwortung. Prüfe Funktionen, Anleitungen und Ergebnisse für deinen konkreten Einsatzzweck und sichere betroffene Daten vor Änderungen. Tests und Beispiele können nicht alle Systemumgebungen und Anwendungsfälle abdecken.

> [!TIP]
> **Support durch Michael Gahn DESIGN**
>
> Unterstützung bei Einrichtung, individuellen Anpassungen und Fehleranalyse erhältst du bei [Michael Gahn DESIGN](https://michael-gahn.de/kontakt/) oder per E-Mail an [Anfrage@Michael-Gahn.de](mailto:Anfrage@Michael-Gahn.de). Der Support kann kostenpflichtig sein; Umfang und Kosten werden vorab abgestimmt.
<!-- MGD-USAGE-SUPPORT:END -->

<!-- MGD-LEGAL -->
---

## Lizenz

Kurz und einfach:

- Das Theme gehört Michael Gahn DESIGN. Es gilt: **Alle Rechte vorbehalten** (siehe Datei `LICENSE`). Das heißt vereinfacht: Wer das Theme nutzen, weitergeben oder verändern will, braucht dafür die Erlaubnis von Michael Gahn DESIGN. Wie diese Erlaubnis genau aussieht, ist noch nicht festgelegt. Es ist keine Open-Source-Lizenz. So steht es auch in `theme/layout/theme.liquid` und so ist es bei den anderen MichaThemeV5-Themes.
- Die Schriften im Theme stehen unter der SIL Open Font License 1.1. Die Texte stehen in `theme/snippets/mt-font-licenses.liquid`.
- Fremder Code behält seine eigene Lizenz.

Das ist keine Rechtsberatung; die Lizenzfrage wird noch rechtlich geprüft.

## Impressum

**Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)**

Michael Gahn DESIGN  
Michael Gahn  
Dr.-Theodor-Brugsch Str. 12  
08529 Plauen  
Sachsen  
Deutschland

Tel.: +49 (0) 151 59156639  
E-Mail: Anfrage@Michael-Gahn.de

Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:  
Ust-ID: DE288143343

Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder verpflichtet noch bereit.

**Redaktionell verantwortlich:**

Michael Gahn DESIGN  
Michael Gahn  
Dr.-Theodor-Brugsch Str. 12  
08529 Plauen  
Sachsen  
Deutschland

Tel.: +49 (0) 151 59156639  
E-Mail: Anfrage@Michael-Gahn.de
<!-- /MGD-LEGAL -->


## Lizenzvertrag und Dienste (Entwurf)

Dieses Produkt ist proprietär und steht unter dem **MGD-Lizenzvertrag**: https://theme.michael-gahn.de/lizenzvertrag (ab Veröffentlichung). Updates und Support: Konto auf https://theme.michael-gahn.de, Bedingungen unter /nutzungsbedingungen. Die kostenlosen Funktionen laufen auch ohne Konto weiter.

_Entwurf, anwaltlich zu prüfen._
