const fs = require('fs');
const path = require('path');

const MAX_PDF_BYTES = 10 * 1024 * 1024;
const UPLOAD_DIR = path.resolve(__dirname, 'uploads');

async function hasPdfSignature(filePath) {
  const handle = await fs.promises.open(filePath, 'r');
  try {
    const signature = Buffer.alloc(5);
    const { bytesRead } = await handle.read(signature, 0, signature.length, 0);
    return bytesRead === 5 && signature.toString('ascii') === '%PDF-';
  } finally {
    await handle.close();
  }
}

function resolveUploadedFile(storedPath) {
  const candidate = path.resolve(__dirname, String(storedPath || '').replace(/^[/\\]+/, ''));
  return candidate.startsWith(`${UPLOAD_DIR}${path.sep}`) ? candidate : null;
}

function safeDownloadName(name) {
  const cleaned = path.basename(String(name || 'book.pdf')).replace(/[^A-Za-z0-9._ -]/g, '_').trim() || 'book.pdf';
  return cleaned.toLowerCase().endsWith('.pdf') ? cleaned : `${cleaned}.pdf`;
}

module.exports = { MAX_PDF_BYTES, UPLOAD_DIR, hasPdfSignature, resolveUploadedFile, safeDownloadName };
