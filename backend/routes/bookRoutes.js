const express = require('express');
const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  uploadBookCover,
} = require('../controllers/bookController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.use(protect);
router.route('/').get(getBooks).post(createBook);
router.post('/:id/cover', upload.single('coverImage'), uploadBookCover);
router.route('/:id').get(getBookById).put(updateBook).delete(deleteBook);

module.exports = router;
