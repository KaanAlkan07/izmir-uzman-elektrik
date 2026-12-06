import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { site, validatePublication } from '../src/site-config.mjs';

test('adrese servis yayını için herkese açık sokak adresi veya WhatsApp gerekmez', () => {
  assert.doesNotThrow(() => validatePublication({
    ...site, preview: false, origin: 'https://izmiruzmanelektrik.com',
    phoneDisplay: '0 (542) 835 35 60', phoneE164: '+905428353560',
    whatsappE164: '', address: '', addressConfirmed: false,
  }));
});

test('Cloudflare çıktısı özel alan adında taranabilir ve yalnızca gerçek iş numarasını aratır', () => {
  const output = resolve('.tmp/cloudflare-regression-dist');
  execFileSync(process.execPath, ['scripts/build.mjs'], {
    env: { ...process.env, BUILD_DIR: output, SITE_ORIGIN: 'https://izmiruzmanelektrik.com', SITE_BASE_PATH: '', SITE_PREVIEW: 'false' },
    stdio: 'pipe',
  });
  const pages = directory => readdirSync(directory, {withFileTypes:true}).flatMap(entry => entry.isDirectory() ? pages(join(directory, entry.name)) : entry.name === 'index.html' ? [join(directory, entry.name)] : []);
  for (const path of pages(output)) {
    const html = readFileSync(path, 'utf8');
    assert.match(html, /name="robots" content="index, follow/);
    assert.match(html, /rel="canonical" href="https:\/\/izmiruzmanelektrik\.com\//);
    const phoneLinks = [...html.matchAll(/href="(tel:[^"]+)"/g)].map(match => match[1]);
    assert.ok(phoneLinks.length > 0, `${path}: doğrudan arama bağlantısı olmalı`);
    assert.ok(phoneLinks.every(link => link === 'tel:+905428353560'));
    assert.doesNotMatch(html, /wa\.me|WhatsApp|streetAddress|Örnek Mahallesi|9679|5XX/);
  }
  const robots = readFileSync(join(output, 'robots.txt'), 'utf8');
  assert.match(robots, /User-agent: \*\nAllow: \/\n/);
  assert.doesNotMatch(robots, /Disallow: \/\s/);
  assert.match(robots, /Sitemap: https:\/\/izmiruzmanelektrik\.com\/sitemap\.xml/);
  assert.match(readFileSync(join(output, 'sitemap.xml'), 'utf8'), /https:\/\/izmiruzmanelektrik\.com\/balcova-elektrikci\//);
  assert.doesNotMatch(readFileSync(join(output, '_headers'), 'utf8'), /X-Robots-Tag: noindex/);
  assert.match(readFileSync(join(output, '404.html'), 'utf8'), /name="robots" content="noindex, follow"/);
});
