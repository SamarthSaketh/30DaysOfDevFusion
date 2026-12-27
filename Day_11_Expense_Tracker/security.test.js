const assert = require('node:assert/strict');
const test = require('node:test');
const { corsOptions, requireAdminToken } = require('./security');

function response() {
  return { statusCode: 200, status(code) { this.statusCode = code; return this; }, json() { return this; } };
}

test('admin authentication fails closed and accepts only the configured bearer token', () => {
  const original = process.env.ADMIN_API_TOKEN;
  delete process.env.ADMIN_API_TOKEN;
  let res = response();
  requireAdminToken({ headers: {} }, res, () => assert.fail('must not continue'));
  assert.equal(res.statusCode, 503);
  process.env.ADMIN_API_TOKEN = 'a'.repeat(32);
  res = response();
  requireAdminToken({ headers: { authorization: 'Bearer wrong' } }, res, () => assert.fail('must not continue'));
  assert.equal(res.statusCode, 401);
  let allowed = false;
  requireAdminToken({ headers: { authorization: `Bearer ${'a'.repeat(32)}` } }, response(), () => { allowed = true; });
  assert.equal(allowed, true);
  if (original === undefined) delete process.env.ADMIN_API_TOKEN; else process.env.ADMIN_API_TOKEN = original;
});

test('CORS defaults to loopback and rejects other browser origins', () => {
  const check = corsOptions().origin;
  check('http://localhost:5000', (_error, allowed) => assert.equal(allowed, true));
  check('https://attacker.example', (_error, allowed) => assert.equal(allowed, false));
});
