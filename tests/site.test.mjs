import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { site } from '../src/site-config.mjs';

const root = resolve('dist');
const basePath = (process.env.SITE_BASE_PATH || '').replace(/\/+$/, '');
const pages = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? pages(join(dir, entry.name)) : entry.name.endsWith('.html') ? [join(dir, entry.name)] : []);

test('beş hizmet bölgesi ve hizmetler ayrı, okunabilir HTML sayfalarıdır', () => {
  for (const path of ['index.html', 'buca-elektrikci/index.html', 'karabaglar-elektrikci/index.html', 'konak-elektrikci/index.html', 'balcova-elektrikci/index.html', 'gaziemir-elektrikci/index.html', 'hizmetler/elektrik-ariza/index.html', 'iletisim/index.html']) {
    assert.ok(existsSync(join(root, path)), `${path} oluşturulmalı`);
    const html = readFileSync(join(root, path), 'utf8');
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.match(html, /<html lang="tr">/);
    assert.ok(html.includes('İzmir Uzman Elektrik'));
  }
});

test('arama erişimi yayın moduna uyar ve yalnızca doğrulanmış iş numarası kullanılır', () => {
  assert.ok(existsSync(join(root, 'index.html')), 'Site oluşturulmalı');
  for (const file of pages(root)) {
    const html = readFileSync(file, 'utf8');
    if (site.preview) {
      assert.match(html, /name="robots" content="noindex, nofollow"/);
      assert.doesNotMatch(html, /href="tel:/);
    } else {
      assert.match(html, file.endsWith('404.html') ? /name="robots" content="noindex, follow"/ : /name="robots" content="index, follow/);
      assert.match(html, /href="tel:\+905428353560"/);
    }
    assert.doesNotMatch(html, /wa\.me|WhatsApp|streetAddress|Örnek Mahallesi/);
    assert.doesNotMatch(html, /"@type":"(?:Electrician|AggregateRating|Review)"/);
  }
  assert.match(readFileSync(join(root, 'robots.txt'), 'utf8'), site.preview ? /Disallow: \/\s/ : /Allow: \/\s/);
});

test('tüm yerel sayfa, stil ve görsel bağlantıları geçerli dosyalara gider', () => {
  assert.ok(existsSync(join(root, 'index.html')), 'Site oluşturulmalı');
  for (const file of pages(root)) {
    const html = readFileSync(file, 'utf8');
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      assert.ok(href.startsWith(basePath+'/'), `${href} yayın yolu içinde olmalı`);
      const relative = href.slice(basePath.length);
      const destination = join(root, relative.endsWith('/') ? `${relative}index.html` : relative);
      assert.ok(existsSync(destination), `${file}: ${href} bulunmalı`);
    }
  }
});

test('gerçek iletişim bilgisi olmadan yayın modu açılamaz', async () => {
  const modulePath = resolve('src/site-config.mjs');
  assert.ok(existsSync(modulePath), 'Yayın doğrulaması oluşturulmalı');
  const { site, validatePublication } = await import(pathToFileURL(modulePath).href);
  assert.throws(() => validatePublication({ ...site, preview: false, phoneE164: '' }), /telefon/i);
});

test('yayın modunda ekrandaki numara gerçek arama numarasıyla aynı olmalıdır', async () => {
  const { site, validatePublication } = await import(pathToFileURL(resolve('src/site-config.mjs')).href);
  const config = { ...site, preview: false, phoneE164: '+905551234567', whatsappE164: '+905551234567', address: 'Test Caddesi No: 1, İzmir', addressConfirmed: true };
  assert.throws(() => validatePublication(config), /görünen telefon/i);
  assert.doesNotThrow(() => validatePublication({ ...config, phoneDisplay: '0 (555) 123 45 67' }));
});
