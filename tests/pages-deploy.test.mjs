import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

test('GitHub Pages alt dizininde bütün sayfalar, formlar ve varlık bağlantıları çalışır', () => {
  const output = resolve('.tmp/pages-regression-dist');
  const basePath = '/izmir-uzman-elektrik';
  const siteOrigin = 'https://kaanalkaN07.github.io'.toLowerCase();
  execFileSync(process.execPath, ['scripts/build.mjs'], {
    env: { ...process.env, BUILD_DIR: output, SITE_BASE_PATH: basePath, SITE_ORIGIN: siteOrigin, SITE_PREVIEW: 'true' },
    stdio: 'pipe',
  });
  assert.ok(existsSync(join(output, 'index.html')), 'GitHub Pages çıktısı ayrı klasöre oluşturulmalı');
  const files = directory => readdirSync(directory,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?files(join(directory,entry.name)):entry.name.endsWith('.html')?[join(directory,entry.name)]:[]);
  for (const path of files(output)) {
    const html = readFileSync(path,'utf8');
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.ok(html.includes(`data-base-path="${basePath}"`));
    assert.ok(html.includes(`<link rel="canonical" href="${siteOrigin}${basePath}/`));
    for(const [, href] of html.matchAll(/(?:href|src|action)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      assert.ok(href.startsWith(basePath+'/'), `${path}: ${href} depo alt dizininde kalmalı`);
      const relative = href.slice(basePath.length);
      assert.ok(existsSync(join(output,relative.endsWith('/')?relative+'index.html':relative)), `${href} mevcut bir dosyaya gitmeli`);
    }
  }
  assert.ok(readFileSync(join(output,'sitemap.xml'),'utf8').includes(`${siteOrigin}${basePath}/gaziemir-elektrikci/`));
  assert.ok(existsSync(join(output,'.nojekyll')));
});
