const mongoose = require('mongoose');
const Book = require('../models/Book');

/**
 * Create a new Book for the authenticated user.
 */
const createBook = async (req, res, next) => {
  try {
    const { title, subtitle, author, coverImage, coverTheme, chapters, status } =
      req.body;

    if (!title || !author) {
      return res
        .status(400)
        .json({ message: 'Title and author are required.' });
    }

    const book = await Book.create({
      userId: req.user.id,
      title: title.trim(),
      subtitle: subtitle ? subtitle.trim() : '',
      author: author.trim(),
      coverImage: coverImage || '',
      coverTheme: coverTheme || 'violet',
      chapters: Array.isArray(chapters) ? chapters : [],
      status: status || 'Draft',
    });

    return res.status(201).json(book);
  } catch (error) {
    return next(error);
  }
};

/**
 * Get all Books belonging to the authenticated user.
 */
const getBooks = async (req, res, next) => {
  try {
    const books = await Book.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    return res.json(books);
  } catch (error) {
    return next(error);
  }
};

/**
 * Get a single Book by ID if owned by the authenticated user.
 */
const getBookById = async (req, res, next) => {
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

    return res.json(book);
  } catch (error) {
    return next(error);
  }
};

/**
 * Update an existing Book owned by the authenticated user.
 */
const updateBook = async (req, res, next) => {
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

    const allowedFields = [
      'title',
      'subtitle',
      'author',
      'coverImage',
      'coverTheme',
      'chapters',
      'status',
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        book[field] = req.body[field];
      }
    }

    const updated = await book.save();
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
};

/**
 * Delete a Book owned by the authenticated user.
 */
const deleteBook = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    const deleted = await Book.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    return res.json({ message: 'Book deleted successfully.' });
  } catch (error) {
    return next(error);
  }
};

/**
 * Upload and attach a cover image to a user-owned Book.
 */
const uploadBookCover = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Please select an image file.' });
    }

    const book = await Book.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    book.coverImage = `/uploads/${req.file.filename}`;
    const updated = await book.save();
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  uploadBookCover,
};
