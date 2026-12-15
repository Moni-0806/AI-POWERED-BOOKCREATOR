const express = require('express');
const { exportAsPdf, exportAsDocx } = require('../controllers/exportController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.get('/:id/pdf', exportAsPdf);
router.get('/:id/docx', exportAsDocx);

module.exports = router;
