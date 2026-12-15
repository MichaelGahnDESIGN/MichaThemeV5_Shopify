/**
 * Liefert die einzige eingebettete Shopify-Adminansicht der App.
 *
 * Die Seite selbst enthält keine geschützten Empfehlungsdaten. Erst das lokale
 * Skript fordert diese mit einem von App Bridge ausgestellten ID-Token von der
 * eigenen App-Route an. Dadurch bleiben Shop-, Sitzungs- und Besucherdaten
 * vollständig innerhalb der Shopify-App-Grenze.
 */
export function renderAdminPage(apiKey) {
  if (!apiKey) return null;
  const safeApiKey = String(apiKey).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="shopify-api-key" content="${safeApiKey}">
  <title>MGD Plugin-Empfehlungen</title>
  <link rel="stylesheet" href="/assets/mgd-tokens.css">
  <link rel="stylesheet" href="/assets/mgd-ui.css">
  <link rel="stylesheet" href="/assets/admin-recommendations.css">
  <script src="https://cdn.shopify.com/shopifycloud/app-bridge.js" data-api-key="${safeApiKey}"></script>
  <script defer src="/assets/mgd-mode.js"></script>
  <script defer src="/assets/admin-recommendations.js"></script>
</head>
<body class="mgd-ui mgd-page">
  <main class="mgd-admin" aria-labelledby="mgd-title">
    <header class="mgd-ui-head">
      <svg class="mgd-ui-mark" width="44" height="44" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#ce1517"/><path d="M7 23V9h3l6 7.5L22 9h3v14h-3v-9l-6 7.4L10 14v9z" fill="#ffffff"/></svg>
      <div class="mgd-ui-head__text">
        <h1 id="mgd-title">Plugin-Empfehlungen</h1>
        <p>Passende Erweiterungen für deinen Shopify-Shop.</p>
      </div>
      <div class="mgd-ui-head__actions">
        <div class="mgd-ui-mode" role="group" aria-label="Darstellung">
          <button type="button" data-mgd-mode="auto" aria-pressed="true" aria-label="Automatisch" title="Automatisch (wie dein System)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg></button>
          <button type="button" data-mgd-mode="light" aria-pressed="false" aria-label="Hell" title="Hell"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg></button>
          <button type="button" data-mgd-mode="dark" aria-pressed="false" aria-label="Dunkel" title="Dunkel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
        </div>
      </div>
    </header>
    <section aria-labelledby="mgd-recommendations-title">
      <h2 id="mgd-recommendations-title" class="mgd-visually-hidden">Empfehlungen</h2>
      <p id="mgd-status" role="status" aria-live="polite">Empfehlungen werden geladen …</p>
      <div id="mgd-recommendations" class="mgd-cards" aria-busy="true"></div>
    </section>
  </main>
</body>
</html>`;
}

/** Header begrenzen die eingebettete Seite auf Shopify und lokale Ressourcen. */
export function adminPageHeaders() {
  return {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    // App Bridge ist der einzige externe Bestandteil und dient nur der Shopify-Authentifizierung.
    'Content-Security-Policy': "default-src 'self'; script-src 'self' https://cdn.shopify.com; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors https://admin.shopify.com https://*.myshopify.com",
    'Referrer-Policy': 'no-referrer',
  };
}
