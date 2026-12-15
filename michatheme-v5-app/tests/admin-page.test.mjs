import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { adminPageHeaders, renderAdminPage } from '../src/lib/admin-page.mjs';

test('eingebettete Adminseite lädt nur lokale Kartenressourcen und Shopify App Bridge', () => {
  const page = renderAdminPage('public-api-key');
  assert.match(page, /meta name="shopify-api-key" content="public-api-key"/);
  assert.match(page, /https:\/\/cdn\.shopify\.com\/shopifycloud\/app-bridge\.js/);
  assert.match(page, /src="\/assets\/admin-recommendations\.js"/);
  assert.match(page, /href="\/assets\/admin-recommendations\.css"/);
  assert.equal(renderAdminPage(''), null);
  assert.doesNotMatch(renderAdminPage('x"><script>'), /<script>x/);
  assert.match(adminPageHeaders()['Content-Security-Policy'], /connect-src 'self'/);
  assert.match(adminPageHeaders()['Content-Security-Policy'], /frame-ancestors https:\/\/admin\.shopify\.com/);
});

test('Karten-Client nutzt nur die geschützte lokale Empfehlungsroute', async () => {
  const source = await readFile(new URL('../src/public/admin-recommendations.js', import.meta.url), 'utf8');
  assert.match(source, /const endpoint = '\/admin\/recommendations'/);
  assert.match(source, /window\.shopify\.idToken\(\)/);
  assert.match(source, /Authorization: `Bearer \$\{token\}`/);
  assert.doesNotMatch(source, /theme\.michael-gahn\.de/);
  assert.doesNotMatch(source, /innerHTML/);
});

test('einheitliches MGD-Design: Tokens, Bausteine und Umschalter sind lokal dabei und werden ausgeliefert', async () => {
  const page = renderAdminPage('public-api-key');
  const server = await readFile(new URL('../src/index.mjs', import.meta.url), 'utf8');
  for (const file of ['mgd-tokens.css', 'mgd-ui.css', 'mgd-mode.js']) {
    assert.ok(page.includes(`/assets/${file}`), file);
    assert.ok(server.includes(`'/assets/${file}'`), `Route ${file}`);
    assert.ok((await readFile(new URL(`../src/public/${file}`, import.meta.url), 'utf8')).length > 100, file);
  }
  assert.match(page, /data-mgd-mode="dark"/);
});

test('Kopf hat die MGD Logo-Kachel wie die anderen Systeme, inline ohne fremdes Bild', () => {
  const page = renderAdminPage('public-api-key');
  const kopf = page.slice(page.indexOf('<header'), page.indexOf('</header>'));
  assert.match(kopf, /<svg class="mgd-ui-mark" width="44" height="44"[^>]*aria-hidden="true"/);
  assert.ok(kopf.indexOf('mgd-ui-mark') < kopf.indexOf('mgd-ui-head__text'));
  assert.doesNotMatch(kopf, /<img/);
});

test('Hell/Dunkel-Umschalter nur mit Icons, Name als aria-label und Hinweis, aktiv mit rotem Ring (Kit 1.31)', async () => {
  const page = renderAdminPage('public-api-key');
  for (const [k, name] of [['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']]) {
    assert.match(page, new RegExp(`data-mgd-mode="${k}"[^>]*aria-label="${name}"[^>]*title="[^"]+"><svg `));
  }
  assert.doesNotMatch(page, />(Automatisch|Hell|Dunkel)<\/button>/);
  const css = await readFile(new URL('../src/public/mgd-ui.css', import.meta.url), 'utf8');
  assert.match(css, /\.mgd-ui-mode button:has\(svg\)/);
  assert.match(css, /\.mgd-ui-mode button\[aria-pressed="true"\] \{[^}]*box-shadow: 0 0 0 2px #ff6b6e/);
});
