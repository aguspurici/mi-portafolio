import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = file => readFileSync('.next/server/app/' + file, 'utf8');
const sitemap = read('sitemap.xml.body');
const robots = read('robots.txt.body');
assert.match(read('_not-found.html'), /Página no encontrada/);
assert.match(robots, /Sitemap: https?:.*sitemap\.xml/);

for (const lang of ['es', 'en']) {
  const html = read(lang + '.html');
  assert.ok(html.includes('<html lang="' + lang + '"'));
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical && sitemap.includes('<loc>' + new URL(canonical).href + '</loc>'));
  assert.equal(new URL(canonical).pathname, lang === 'es' ? '/' : '/en');
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'Identificadores duplicados');
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(anchor), 'Destino ausente: ' + anchor);
  }
  const cv = '/cv/cv-' + lang + '.pdf';
  assert.ok(html.includes('href="' + cv + '"'));
  const pdf = readFileSync('public' + cv);
  assert.equal(pdf.toString('ascii', 0, 5), '%PDF-');
  assert.ok(pdf.subarray(-1024).includes('%%EOF'));
  for (const [, url] of html.matchAll(/href="(https:\/\/(?:github\.com|www\.linkedin\.com|wa\.me)\/[^"]+|mailto:[^"]+)"/g)) {
    assert.ok(URL.canParse(url));
  }
  for (const prefix of ['github.com/', 'linkedin.com/in/', 'wa.me/', 'mailto:']) {
    assert.ok([...html.matchAll(/href="([^"]+)"/g)].some(([, href]) => href.includes(prefix)), prefix);
  }
  const image = '/brand/share-' + lang + '.png';
  assert.ok(html.includes('property="og:image" content="' + new URL(image, canonical).href + '"'));
  const png = readFileSync('public' + image);
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  console.log(lang, 'OK', canonical);
}
