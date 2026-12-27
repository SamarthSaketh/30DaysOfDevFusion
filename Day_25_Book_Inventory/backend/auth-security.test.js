const assert = require('node:assert/strict');
const test = require('node:test');
const { corsOptions, requireAdminToken } = require('./auth-security');

function response() { return { statusCode: 200, status(code) { this.statusCode = code; return this; }, json() { return this; } }; }

test('mutation authentication rejects invalid tokens and accepts the configured token', () => {
  const original = process.env.ADMIN_API_TOKEN;
  process.env.ADMIN_API_TOKEN = 'b'.repeat(32);
  let denied = response();
  requireAdminToken({ headers: {} }, denied, () => assert.fail('must not continue'));
  assert.equal(denied.statusCode, 401);
  denied = response();
  requireAdminToken({ headers: { authorization: 'Bearer wrong' } }, denied, () => assert.fail('must not continue'));
  assert.equal(denied.statusCode, 401);
  let allowed = false;
  requireAdminToken({ headers: { authorization: `Bearer ${'b'.repeat(32)}` } }, response(), () => { allowed = true; });
  assert.equal(allowed, true);
  if (original === undefined) delete process.env.ADMIN_API_TOKEN; else process.env.ADMIN_API_TOKEN = original;
});

test('CORS rejects non-configured browser origins', () => {
  corsOptions().origin('https://attacker.example', (_error, allowed) => assert.equal(allowed, false));
});
