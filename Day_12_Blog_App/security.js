const net = require('net');

const POST_FIELDS = ['img_url', 'author', 'title', 'postBody', 'postSummary'];

function pickPostFields(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  return Object.fromEntries(POST_FIELDS.filter((field) => Object.hasOwn(input, field)).map((field) => [field, input[field]]));
}

function isPrivateAddress(address) {
  if (net.isIPv4(address)) {
    const [a, b] = address.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224;
  }

  if (net.isIPv6(address)) {
    const normalized = address.toLowerCase();
    const mappedDotted = normalized.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mappedDotted) return isPrivateAddress(mappedDotted[1]);
    const mappedHex = normalized.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (mappedHex) {
      const value = (Number.parseInt(mappedHex[1], 16) * 0x10000) + Number.parseInt(mappedHex[2], 16);
      return isPrivateAddress(`${value >>> 24}.${(value >>> 16) & 255}.${(value >>> 8) & 255}.${value & 255}`);
    }
    return normalized === '::' || normalized === '::1' || normalized.startsWith('fc') ||
      normalized.startsWith('fd') || /^fe[89ab]/.test(normalized);
  }

  return true;
}

module.exports = { isPrivateAddress, pickPostFields };
