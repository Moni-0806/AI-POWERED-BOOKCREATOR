const express = require('express');
const {
  generateOutline,
  generateChapterContent,
} = require('../controllers/aiController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.post('/generate-outline', generateOutline);
router.post('/generate-chapter', generateChapterContent);

module.exports = router;
