import crypto from 'node:crypto';

export function corsOptions(value = process.env.CORS_ORIGINS) {
  const allowed = new Set((value || 'http://localhost:5173,http://127.0.0.1:5173').split(',').map((origin) => origin.trim()).filter(Boolean));
  return {
    origin(origin, callback) { callback(null, !origin || allowed.has(origin)); },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  };
}

export function requireAdminToken(req, res, next) {
  const expected = process.env.ADMIN_API_TOKEN;
  if (!expected || expected.length < 32) return res.status(503).json({ message: 'Administrative API is not configured' });
  const header = req.headers.authorization || '';
  const actual = header.startsWith('Bearer ') ? header.slice(7) : '';
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  if (!actual || left.length !== right.length || !crypto.timingSafeEqual(left, right)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
}
