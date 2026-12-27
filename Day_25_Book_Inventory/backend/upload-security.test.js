const assert = require('node:assert/strict');
const test = require('node:test');
const { resolveUploadedFile, safeDownloadName } = require('./upload-security');

test('download names cannot inject response headers', () => {
  assert.equal(safeDownloadName('evil.pdf\r\nX-Evil: yes'), 'evil.pdf__X-Evil_ yes.pdf');
  assert.equal(safeDownloadName('../book.pdf'), 'book.pdf');
});

test('stored upload paths cannot escape the upload directory', () => {
  assert.equal(resolveUploadedFile('../../server.js'), null);
  assert.match(resolveUploadedFile('/uploads/example.pdf'), /uploads[\\/]example\.pdf$/);
});
