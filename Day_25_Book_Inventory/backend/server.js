const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { resolveUploadedFile, safeDownloadName } = require('./upload-security');
const { corsOptions, requireAdminToken } = require('./auth-security');
require('dotenv').config();

const bookRoutes = require('./routes/bookRoutes');

const app = express();
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});

app.use(cors(corsOptions()));
app.use(express.json({ limit: '32kb' }));

// View or Download PDF by book ID
app.get('/file/:id/:mode', async (req, res) => {
  try {
    const { id, mode } = req.params;
    const Book = require('./models/Book');
    const book = await Book.findById(id);

    if (!book || !book.pdf) return res.status(404).send('File not found');

    // Normalize file path
    const filePath = resolveUploadedFile(book.pdf);

    if (!filePath || !fs.existsSync(filePath)) return res.status(404).send('File not found');

    const safeFilename = safeDownloadName(book.originalPdfName);
    const encodedFilename = encodeURIComponent(safeFilename).replace(/['()]/g, escape);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (mode === 'view') {
      // Include both filename and filename* for maximum browser compatibility
      res.setHeader(
        'Content-Disposition',
        `inline; filename="${safeFilename}"; filename*=UTF-8''${encodedFilename}`
      );
    } else if (mode === 'download') {
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${safeFilename}"; filename*=UTF-8''${encodedFilename}`
      );
    } else {
      return res.status(400).send('Invalid mode');
    }

    res.sendFile(filePath, { dotfiles: 'deny' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Routes
app.use('/api/books', (req, res, next) => {
  if (req.method === 'GET') return next();
  return requireAdminToken(req, res, next);
}, bookRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('Book Inventory API Running');
});

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '127.0.0.1';
app.listen(PORT, HOST, () => console.log(`Server running at http://${HOST}:${PORT}`));
