const assert = require('node:assert/strict');
const test = require('node:test');
const { isPrivateAddress, pickPostFields } = require('./security');

test('blocks local and private network addresses', () => {
  for (const address of ['127.0.0.1', '10.1.2.3', '169.254.169.254', '172.16.0.1', '192.168.1.1', '::1', 'fd00::1', '::ffff:7f00:1']) {
    assert.equal(isPrivateAddress(address), true, address);
  }
  assert.equal(isPrivateAddress('8.8.8.8'), false);
});

test('only accepts declared post fields', () => {
  const payload = JSON.parse('{"title":"Safe","__proto__":{"polluted":true},"comments":["attacker"]}');
  assert.deepEqual(pickPostFields(payload), { title: 'Safe' });
  assert.equal({}.polluted, undefined);
});
