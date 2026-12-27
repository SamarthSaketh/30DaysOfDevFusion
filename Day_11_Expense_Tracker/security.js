const crypto = require('crypto');

const DEFAULT_ORIGINS = ['http://localhost:5000', 'http://127.0.0.1:5000'];

function corsOptions(value = process.env.CORS_ORIGINS) {
  const allowed = new Set((value ? value.split(',') : DEFAULT_ORIGINS).map((origin) => origin.trim()).filter(Boolean));
  return {
    origin(origin, callback) { callback(null, !origin || allowed.has(origin)); },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  };
}

function requireAdminToken(req, res, next) {
  const expected = process.env.ADMIN_API_TOKEN;
  if (!expected || expected.length < 32) return res.status(503).json({ error: 'Administrative API is not configured' });
  const header = req.headers.authorization || '';
  const actual = header.startsWith('Bearer ') ? header.slice(7) : '';
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  if (!actual || left.length !== right.length || !crypto.timingSafeEqual(left, right)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

module.exports = { corsOptions, requireAdminToken };
