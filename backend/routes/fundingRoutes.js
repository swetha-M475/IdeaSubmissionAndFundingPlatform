const express = require('express');
const router = express.Router();
const fundingController = require('../controllers/fundingController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/fund', authMiddleware, fundingController.fundIdea);
router.get('/idea/:ideaId', fundingController.getFundings);
router.get('/my-fundings', authMiddleware, fundingController.getMyFundings);
router.post('/comment', authMiddleware, fundingController.addComment);
router.get('/comments/:ideaId', fundingController.getComments);

module.exports = router;