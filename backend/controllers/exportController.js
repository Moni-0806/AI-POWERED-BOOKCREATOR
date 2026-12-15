const mongoose = require('mongoose');
const Book = require('../models/Book');
const { streamBookPdf } = require('../utils/pdfGenerator');
const { buildBookDocxBuffer } = require('../utils/docxGenerator');

const sanitizeFilename = (title) =>
  (title || 'book').replace(/[^a-z0-9-_]+/gi, '_').replace(/^_+|_+$/g, '') ||
  'book';

/**
 * Export a user-owned book as a PDF download.
 */
const exportAsPdf = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    const book = await Book.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    const filename = `${sanitizeFilename(book.title)}.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    return streamBookPdf(book, res);
  } catch (error) {
    return next(error);
  }
};

/**
 * Export a user-owned book as a DOCX download.
 */
const exportAsDocx = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    const book = await Book.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    const buffer = await buildBookDocxBuffer(book);
    const filename = `${sanitizeFilename(book.title)}.docx`;
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    return res.send(buffer);
  } catch (error) {
    return next(error);
  }
};

module.exports = { exportAsPdf, exportAsDocx };
