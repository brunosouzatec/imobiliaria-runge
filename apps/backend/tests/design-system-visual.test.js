const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const publicRoot = path.resolve(__dirname, '../../frontend/public');
const stylesheet = fs.readFileSync(path.join(publicRoot, 'react.css'), 'utf8');

const templates = [
  'index.html',
  'imoveis.html',
  'imovel.html',
  'oportunidades.html',
  'oportunidade.html',
  'login.html',
  'cadastro.html',
  'perfil.html',
  'meus-imoveis.html',
  'admin.html',
];

test('shared stylesheet defines brand and layout tokens', () => {
  const tokens = [
    '--color-ink',
    '--color-muted',
    '--color-canvas',
    '--color-surface',
    '--color-brand',
    '--color-accent',
    '--color-border',
    '--space-1',
    '--space-2',
    '--space-3',
    '--space-4',
    '--space-5',
    '--space-6',
    '--radius-control',
    '--radius-card',
    '--shadow-card',
    '--focus-ring',
  ];

  for (const token of tokens) {
    assert.match(stylesheet, new RegExp(`${token.replaceAll('-', '\\-')}\\s*:`), `${token} is defined in react.css`);
  }
});

test('active page templates load the shared visual base', () => {
  for (const template of templates) {
    const html = fs.readFileSync(path.join(publicRoot, template), 'utf8');
    assert.match(html, /href="(?:\.\/)?react\.css(?:\?[^"]*)?"/, `${template} loads react.css`);
  }
});

test('mobile and desktop layouts keep their bounds', () => {
  const pageStyles = fs.readFileSync(path.join(publicRoot, 'react-pages.css'), 'utf8');
  assert.match(pageStyles, /@media\s*\(min-width:\s*1101px\)/);
  assert.match(pageStyles, /@media\s*\(max-width:\s*700px\)/);
  assert.match(pageStyles, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(pageStyles, /\.react-page \{ max-width:1600px/);
});

test('shared controls expose focus styles and honor reduced motion', () => {
  assert.match(stylesheet, /:where\(a, button, input, select, textarea\):focus-visible\s*\{[^}]*outline:/);
  assert.match(stylesheet, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[^}]*transition-duration:\s*\.01ms[^}]*animation-duration:\s*\.01ms/);
  assert.match(stylesheet, /button:disabled, input:disabled, select:disabled, textarea:disabled\s*\{/);
  assert.match(stylesheet, /\.react-nav\s*\{[^}]*flex-wrap:\s*nowrap[^}]*overflow-x:\s*auto/);
  assert.match(stylesheet, /\.react-nav > a,[\s\S]*min-height:\s*44px/);
  assert.match(stylesheet, /\.advertiser-help-contact > span\s*\{[^}]*clip-path:\s*inset\(50%\)/);
  const chrome = fs.readFileSync(path.join(publicRoot, 'site-chrome.js'), 'utf8');
  assert.match(chrome, /class="advertiser-help-contact"[^>]*aria-label="Dúvidas para anunciar\?/);
});


test('public discovery uses bounded sections and single-column mobile cards', () => {
  assert.match(stylesheet, /\.home-opportunities-section\s*\{[^}]*max-width:\s*1600px/);
  assert.match(stylesheet, /@media\s*\(max-width:\s*620px\)\s*\{[^}]*\.home-opportunities-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(stylesheet, /\.home-highlight-footer a\.home-highlight-details\s*\{[^}]*min-height:\s*44px/);
  const opportunitiesStyles = fs.readFileSync(path.join(publicRoot, 'oportunidades.css'), 'utf8');
  assert.match(opportunitiesStyles, /\.op-card-footer \.op-card-details,.op-card-footer \.op-whatsapp\s*\{[^}]*min-height:44px/);
  assert.match(opportunitiesStyles, /\.op-card-footer \.op-share-button\s*\{[^}]*height:44px[^}]*width:44px/);
});

test('account forms stay aligned and profile actions remain clear on mobile', () => {
  const accountStyles = fs.readFileSync(path.join(publicRoot, 'react-pages.css'), 'utf8');
  const registrationStyles = fs.readFileSync(path.join(publicRoot, 'cadastro.css'), 'utf8');
  assert.match(accountStyles, /\.react-page:has\(> \.react-account-head\)\s*\{[^}]*max-width:\s*1600px/);
  assert.match(accountStyles, /\.profile-panel \.react-profile-form > \.react-button\s*\{[^}]*margin-top:\s*var\(--space-5\)/);
  assert.match(registrationStyles, /\.fields-grid > \.field\s*\{[^}]*min-width:\s*0/);
  assert.match(registrationStyles, /\.fields-grid, \.user-type-grid \{ grid-template-columns: 1fr; \}/);
});


test('administration uses aligned navigation and contained responsive data views', () => {
  const adminStyles = fs.readFileSync(path.join(publicRoot, 'admin.css'), 'utf8');
  const adminUxStyles = fs.readFileSync(path.join(publicRoot, 'admin-ux.css'), 'utf8');
  const adminScript = fs.readFileSync(path.join(publicRoot, 'admin.js'), 'utf8');
  assert.match(adminUxStyles, /\.admin-shell\s*\{[^}]*max-width:\s*1600px/);
  assert.match(adminUxStyles, /\.admin-shell > aside > button\s*\{[^}]*min-height:\s*44px/);
  assert.match(adminUxStyles, /grid-template-columns:\s*20px minmax\(0,\s*1fr\)/);
  assert.match(adminScript, /function normalizeAdminNavigation\(\)/);
  assert.match(adminStyles, /\.admin-property-card\s*\{[^}]*min-height:\s*190px/);
  assert.match(adminUxStyles, /\.admin-panel:has\(\.admin-users-table\)\s*\{\s*overflow:\s*visible/);
});

test('registration keeps one column after desktop rules and inherits shared tokens', () => {
  const accountStyles = fs.readFileSync(path.join(publicRoot, 'react-pages.css'), 'utf8');
  const registrationStyles = fs.readFileSync(path.join(publicRoot, 'cadastro.css'), 'utf8');
  assert.doesNotMatch(registrationStyles, /^:root\b/m);
  const mobileRules = registrationStyles.slice(registrationStyles.lastIndexOf('@media(max-width:760px)'));
  assert.match(mobileRules, /\.fields-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(accountStyles, /\.profile-settings\s*\{[^}]*border-radius:\s*var\(--radius-card\)/);
});

test('long admin content wraps and image placeholders retain seal and action space', () => {
  const pageStyles = fs.readFileSync(path.join(publicRoot, 'react-pages.css'), 'utf8');
  const adminStyles = fs.readFileSync(path.join(publicRoot, 'admin.css'), 'utf8');
  assert.match(pageStyles, /\.listing-property-image\s*\{[^}]*position:\s*relative/);
  assert.match(pageStyles, /\.property-status-watermark\s*\{[^}]*position:\s*absolute/);
  assert.match(pageStyles, /\.listing-property-image \{ background:linear-gradient/);
  assert.match(pageStyles, /\.listing-property-card \{ overflow:hidden; \}/);
  assert.match(adminStyles, /\.admin-property-media\{[^}]*overflow:hidden/);
  assert.match(adminStyles, /\.admin-property-placeholder\{[^}]*min-height:190px/);
  assert.match(adminStyles, /\.admin-property-heading h2 \{ overflow-wrap:anywhere; \}/);
  assert.match(adminStyles, /\.admin-property-address,\.admin-property-meta strong\{[^}]*overflow-wrap:anywhere/);
  assert.match(adminStyles, /\.admin-property-actions\{[^}]*flex-wrap:wrap/);
});

test('administrative data tables stay within scroll containers on narrow screens', () => {
  const adminStyles = fs.readFileSync(path.join(publicRoot, 'admin.css'), 'utf8');
  const adminUxStyles = fs.readFileSync(path.join(publicRoot, 'admin-ux.css'), 'utf8');
  assert.match(adminStyles, /\.admin-panel\{[^}]*overflow:auto/);
  assert.match(adminUxStyles, /\.admin-panel table\s*\{[^}]*min-width:\s*560px/);
  assert.match(adminUxStyles, /\.admin-users-table \.admin-user small\s*\{[^}]*overflow-wrap:\s*anywhere/);
  assert.match(adminUxStyles, /\.admin-users-table tbody tr\s*\{[^}]*display:\s*grid/);
});
