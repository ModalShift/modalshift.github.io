import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/** List regular files recursively, rejecting symbolic links in publication inputs. */
async function listFiles(root, directory = root) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name);
    assert(!entry.isSymbolicLink(), `Unexpected symbolic link: ${location}`);
    if (entry.isDirectory()) files.push(...await listFiles(root, location));
    else files.push(path.relative(root, location).split(path.sep).join('/'));
  }
  return files.sort();
}

const locales = ['en', 'fr', 'de', 'it'];
const expectedPages = ['index.html', 'fr/index.html', 'de/index.html', 'it/index.html'].sort();
const sourcePages = await listFiles('src/pages');
assert.deepEqual(sourcePages, expectedPages.map(file => file.replace(/\.html$/, '.astro')).sort());
const files = await listFiles('dist');
assert.deepEqual(files.filter(file => file.endsWith('.html')), expectedPages);
const publicAssets = new Set(['licenses/lucide.txt', 'favicon.svg', 'favicon.ico']);
for (const asset of publicAssets) assert(files.includes(asset), `Missing public asset: ${asset}`);
for (const file of files) {
  assert(expectedPages.includes(file) || file.startsWith('_astro/') || publicAssets.has(file), `Unexpected published file: ${file}`);
  assert(!/\.(map|md|mdx|pdf|zip|docx|txt)$/i.test(file) || file === 'licenses/lucide.txt', `Unexpected document: ${file}`);
  if (/\.(html|js|css)$/.test(file)) {
    const content = await readFile(path.join('dist', file), 'utf8');
    assert(!content.includes('sourceMappingURL'), `Source map reference in ${file}`);
    if (file.endsWith('.html')) {
      const locale = file === 'index.html' ? 'en' : file.split('/')[0];
      assert(content.includes(`<html lang="${locale}">`), `Wrong language in ${file}`);
      assert(content.includes(`href="https://modal-shift.ch/${locale === 'en' ? '' : locale + '/'}"`), `Missing canonical in ${file}`);
      assert(content.includes('data-schematic-map'), `Missing map in ${file}`);
      for (const icon of ['favicon.svg', 'favicon.ico']) assert(content.includes(`href="/${icon}?v=2"`), `Missing favicon in ${file}`);
      assert(!content.includes('design-review-bar'), `Unexpected review navigation in ${file}`);
      for (const language of locales) assert(content.includes(`hreflang="${language}"`), `Missing language alternative in ${file}`);
    }
  }
}
console.log(`Publication checks passed: ${expectedPages.length} localized homepages; ${files.length} build files.`);
