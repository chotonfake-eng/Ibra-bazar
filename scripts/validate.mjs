import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) throw new Error('Duplicate HTML IDs: ' + [...new Set(duplicates)].join(', '));

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
if (!scripts.length) throw new Error('No inline JavaScript found.');
for (const [index, match] of scripts.entries()) new vm.Script(match[1], { filename: 'index.html:inline-script-' + (index + 1) });

for (const path of ['favicon.svg', 'image-fallback.svg', '404.html', 'README.md', 'sitemap.xml', '.nojekyll', 'privacy.html', 'terms.html']) {
  if (!existsSync(path)) throw new Error('Required project file missing: ' + path);
}

for (const id of ['products', 'search', 'cartBtn', 'wishlistBtn', 'quickModal', 'checkoutModal', 'adminOverlay', 'mainContent', 'skipLink']) {
  if (!ids.includes(id)) throw new Error('Required storefront element missing: #' + id);
}

if (!html.includes('aria-modal="true"') || !html.includes('Keyboard focus management for all modal')) throw new Error('Accessible dialog focus management is missing.');

const focusManagerAt = html.indexOf('const dialogObserver=new MutationObserver');
const adminManagerAt = html.indexOf('function refreshAdmin()');
const resetFormAt = html.indexOf('function resetProductForm()');
if (focusManagerAt < adminManagerAt || focusManagerAt > resetFormAt || html.indexOf('const dialogObserver=new MutationObserver', focusManagerAt + 1) !== -1) {
  throw new Error('Dialog focus management must initialize once at page load, outside Store Manager handlers.');
}
if (!html.includes('id="mainContent" tabindex="-1"') || !html.includes('aria-controls="mobileMenu" aria-expanded="false"')) {
  throw new Error('Skip navigation or mobile menu accessibility attributes are missing.');
}

if (!html.includes('https://images.unsplash.com') || !html.includes('fetchpriority="high"') || !html.includes('loading="lazy"') || !html.includes('decoding="async"')) throw new Error('Image loading performance hints are missing.');

console.log('IBRA BAZAR checks passed: JavaScript syntax, unique IDs, accessible dialogs, required UI and project assets.');
