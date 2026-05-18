const express = require('express');
const { getAIRecommendation } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/recommend', protect, getAIRecommendation);

module.exports = router;
