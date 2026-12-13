# Datenschutz: MichaThemeV5 (Shopify-Theme und zugehörige App)

**Entwurf, bitte anwaltlich prüfen lassen.** Grundlage ist nur der Programmcode in diesem Repository. Was auf den Servern tatsächlich läuft, wurde nicht geprüft.

## Kurz gesagt

- Favoriten und Hell/Dunkel-Wahl bleiben im Browser des Besuchers.
- Videos von YouTube oder Vimeo werden erst nach einem Klick geladen.
- Nutzt du die zugehörige App für die Glocke, werden Meldungen samt Shopify-Kundennummer auf dem Server des App-Anbieters gespeichert.

## Nur das Theme

### Daten und Speicherort

Das Theme speichert Einstellungen in Shopify. Eigene Server-Speicherung hat es nicht. Schriften liegen beim Theme.

### Cookies und Browser-Speicher

| Eintrag (localStorage) | Inhalt |
|---|---|
| `mt-favs` | gemerkte Produkte |
| `mt-mode` | Hell oder dunkel, nur wenn der Besucher selbst umstellt |
| Einträge der Glocke | Kennungen gelesener oder ausgeblendeter Meldungen |

Eigene Cookies wurden im Theme-Code nicht gefunden. Shopify selbst setzt Cookies, das gehört in deine Erklärung zu Shopify.

## Mit App (Glocke)

### Welche Daten und wo

Datenbank der App beim Anbieter:

- Shop-Adresse (`….myshopify.com`)
- bei persönlichen Meldungen die Shopify-Kundennummer
- Titel (bei Bestellungen mit Bestellnummer), Text, Linkziel
- Zeitpunkte: veröffentlicht, gelesen, ausgeblendet
- Kennungen empfangener Shopify-Benachrichtigungen (Webhooks), damit nichts doppelt ankommt

### Was geht wohin

| Vorgang | Weg | Angaben |
|---|---|---|
| Shopify meldet geänderte Bestellungen und Produkte | Shopify an `https://theme.michael-gahn.de/shopify/…` | Shopify schickt die Bestell- oder Produktdaten. Die App speichert daraus nur die oben genannten Angaben. |
| Glocke im Shop lädt und markiert Meldungen | Browser über Shopify (App-Proxy) an die App | Shop-Adresse und, bei angemeldeten Kunden, die Kundennummer |
| Liste „Weitere Plugins“ in der App-Verwaltung | `https://theme.michael-gahn.de/api/v1/recommendations/shopify.json` | keine Shopdaten |

Die App fragt diese Rechte an: Kunden, Bestellungen und Produkte lesen, App-Proxy.

### Löschen

- Meldet Shopify die Löschung eines Kunden, werden dessen Meldungen gelöscht.
- Meldet Shopify die Löschung des Shops, werden alle Daten dieses Shops gelöscht.
- Beim bloßen Deinstallieren der App wurde im Code **keine sofortige Löschung** gefunden.
- Für Auskunftsanfragen (customers/data_request) wurde im Code keine automatische Auslieferung der Daten gefunden. Bitte manuell regeln.

## Videos

Erst nach Klick lädt der Browser das Video von `youtube-nocookie.com` oder `player.vimeo.com`. Der Anbieter erhält dann IP-Adresse und Browserdaten.

Eine Lizenzprüfung, eine Meldung der Installation und eine Feedback-Funktion wurden im Theme-Code nicht gefunden.

## Textbaustein für die Datenschutzerklärung

> **Gemerkte Produkte und Darstellung**
> Verantwortlich ist [Name und Anschrift]. Gemerkte Produkte und Ihre Wahl zwischen heller und dunkler Darstellung werden nur im lokalen Speicher Ihres Browsers abgelegt.
>
> **Mitteilungen (nur mit App)**
> Wir zeigen Ihnen Mitteilungen zu Produkten und Bestellungen an. Dafür verarbeitet unser Dienstleister [Name und Anschrift] Ihre Kundennummer, die Bestellnummer sowie, wann Sie eine Mitteilung gelesen oder ausgeblendet haben. Speicherdauer: [Dauer oder Löschregel]. Rechtsgrundlage: [bitte prüfen lassen].
>
> **Videos**
> Videos werden erst nach Ihrem Klick von YouTube (Google) oder Vimeo geladen. Dabei erhält der Anbieter Ihre IP-Adresse.

Mit dem App-Anbieter brauchst du voraussichtlich einen Vertrag zur Auftragsverarbeitung (bitte prüfen lassen).

## Nicht geprüft

- Ob und in welcher Fassung die App bereits öffentlich angeboten wird.
- Serverstandort, Protokolle, Speicherdauer und Unterauftragnehmer.
