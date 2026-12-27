const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('./static/script.js'), 'utf8');
const sandbox = {
  document: { getElementById: () => ({ addEventListener() {} }) },
  navigator: {},
  setTimeout() {},
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);

const rendered = sandbox.formatBotMessage('<img src=x onerror=alert(1)> **safe**');
assert.equal(rendered.includes('<img'), false);
assert.equal(rendered.includes('&lt;img'), true);
assert.equal(rendered.includes('<strong>safe</strong>'), true);

const code = sandbox.formatBotMessage('```html\n<script>alert(1)</script>\n```');
assert.equal(code.includes('<script>'), false);
assert.equal(code.includes('&lt;script&gt;'), true);
console.log('chatbot XSS regression checks passed');
