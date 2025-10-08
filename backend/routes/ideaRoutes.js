const express = require('express');
const router = express.Router();
const ideaController = require('../controllers/ideaController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/submit', authMiddleware, ideaController.submitIdea);
router.get('/', ideaController.listIdeas);
router.get('/status/:status', ideaController.listIdeasByStatus);
router.post('/vote', authMiddleware, ideaController.voteIdea);

module.exports = router;