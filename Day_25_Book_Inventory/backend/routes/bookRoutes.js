const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const router = express.Router();
const Book = require('../models/Book');
const { MAX_PDF_BYTES, UPLOAD_DIR, hasPdfSignature, resolveUploadedFile } = require('../upload-security');

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        cb(null, `${crypto.randomUUID()}.pdf`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: MAX_PDF_BYTES, files: 1 },
    fileFilter: (_req, file, cb) => {
        const hasPdfExtension = path.extname(file.originalname).toLowerCase() === '.pdf';
        cb(hasPdfExtension && file.mimetype === 'application/pdf' ? null : new Error('Only PDF files are allowed'), hasPdfExtension && file.mimetype === 'application/pdf');
    }
});

async function rejectInvalidUpload(req, res) {
    if (!req.file || await hasPdfSignature(req.file.path)) return false;
    await fs.promises.unlink(req.file.path).catch(() => {});
    res.status(400).json({ error: 'Uploaded file is not a valid PDF' });
    return true;
}

// CREATE with file upload
router.post('/', upload.single('pdf'), async (req, res) => {
    try {
        if (await rejectInvalidUpload(req, res)) return;
        const { title, author, year, genre } = req.body;
        const newBook = new Book({
            title,
            author,
            year,
            genre,
            pdf: req.file ? `/uploads/${req.file.filename}` : null,
            originalPdfName: req.file ? req.file.originalname : null
        });
        const savedBook = await newBook.save();
        res.json(savedBook);
    } catch (err) {
        if (req.file) await fs.promises.unlink(req.file.path).catch(() => {});
        res.status(500).json({ error: err.message });
    }
});

// READ ALL
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE with file upload
router.put('/:id', upload.single('pdf'), async (req, res) => {
    try {
        if (await rejectInvalidUpload(req, res)) return;
        const book = await Book.findById(req.params.id);
        if (!book) {
            if (req.file) await fs.promises.unlink(req.file.path).catch(() => {});
            return res.status(404).json({ error: "Book not found" });
        }

        // Update fields
        book.title = req.body.title;
        book.author = req.body.author;
        book.year = req.body.year;
        book.genre = req.body.genre;

        // Handle new PDF
        if (req.file) {
            // Delete old PDF if exists
            if (book.pdf) {
                const oldPath = resolveUploadedFile(book.pdf);
                if (oldPath && fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }
            book.pdf = `/uploads/${req.file.filename}`;
            book.originalPdfName = req.file.originalname;
        }

        const updatedBook = await book.save();
        res.json(updatedBook);
    } catch (err) {
        if (req.file) await fs.promises.unlink(req.file.path).catch(() => {});
        res.status(500).json({ error: err.message });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ error: "Book not found" });

        // Delete PDF if exists
        if (book.pdf) {
            const filePath = resolveUploadedFile(book.pdf);
            if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }

        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Serve uploaded files
router.use('/uploads', express.static(UPLOAD_DIR, {
    dotfiles: 'deny',
    index: false,
    setHeaders: (res) => {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('X-Content-Type-Options', 'nosniff');
    }
}));

router.use((error, _req, res, _next) => {
    if (error instanceof multer.MulterError || error.message === 'Only PDF files are allowed') {
        return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Upload failed' });
});

module.exports = router;
