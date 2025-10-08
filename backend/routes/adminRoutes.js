const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.put('/approve/:id', authMiddleware, roleMiddleware(['admin']), adminController.approveIdea);
router.put('/reject/:id', authMiddleware, roleMiddleware(['admin']), adminController.rejectIdea);

module.exports = router;