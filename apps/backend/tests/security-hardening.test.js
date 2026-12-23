const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '../../..');
const server = fs.readFileSync(path.join(root, 'apps/backend/src/server.js'), 'utf8');
const compose = fs.readFileSync(path.join(root, 'docker-compose.yml'), 'utf8');
const dockerfile = fs.readFileSync(path.join(root, 'infra/Dockerfile'), 'utf8');

test('cookies de sessão administrativa são Secure atrás de HTTPS e mantêm HttpOnly e SameSite', () => {
  assert.match(server, /function adminCookie\(token, maxAge = SESSION_COOKIE_MAX_AGE, secure = false\)[^\n]*HttpOnly; SameSite=Lax[^\n]*\(secure \? '; Secure' : ''\)/);
  assert.match(server, /adminCookie\(token, SESSION_COOKIE_MAX_AGE, secureRequest\(req\)\)/);
  assert.match(server, /if \(secureRequest\(req\)\) res\.setHeader\('Strict-Transport-Security', 'max-age=31536000'\)/);
  assert.match(server, /res\.setHeader\('Content-Security-Policy', "frame-ancestors 'none'; base-uri 'self'; object-src 'none'"\)/);
});

test('HTTP tem limites de tempo e o contêiner não pode elevar privilégios', () => {
  assert.match(server, /server\.headersTimeout = 15_000/);
  assert.match(server, /server\.requestTimeout = 120_000/);
  assert.match(server, /server\.keepAliveTimeout = 5_000/);
  assert.match(server, /connectionLimit: 10,[\s\S]*queueLimit: 50,[\s\S]*connectTimeout: 10_000/);
  assert.match(server, /server\.maxHeadersCount = 100/);
  assert.match(dockerfile, /USER node/);
  assert.match(compose, /read_only:\s*true/);
  assert.match(compose, /no-new-privileges:true/);
  assert.match(compose, /cap_drop:\s*\n\s*- ALL/);
  assert.match(compose, /tmpfs:\s*\n\s*- \/tmp:rw,noexec,nosuid/);
});
