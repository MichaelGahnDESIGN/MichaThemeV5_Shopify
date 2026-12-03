// Michaels Regel: X/Twitter und TikTok nie als Ziel oder Integration im Theme
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const theme = new URL('../../theme/', import.meta.url);

test('Theme bindet weder X/Twitter noch TikTok ein', async () => {
  const dateien = (await readdir(theme, { recursive: true })).filter((d) => /\.(liquid|json|js)$/.test(d));
  assert.ok(dateien.length > 20);
  const funde = [];
  for (const datei of dateien) {
    const text = await readFile(new URL(datei, theme), 'utf8');
    if (/twitter:|twitter\.com|\/\/x\.com|tiktok/i.test(text)) { funde.push(datei); }
  }
  assert.deepEqual(funde, []);
});
