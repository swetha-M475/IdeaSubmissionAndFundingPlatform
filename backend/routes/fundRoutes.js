const express = require('express');
const db = require('../config/db');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const router = express.Router();

// fund an idea (funder)
router.post('/', auth, role(['funder']), async (req, res) => {
  try {
    const { ideaId, amount } = req.body;
    const funderId = req.user.id;
    await db.query('INSERT INTO funding (idea_id, funder_id, amount) VALUES (?, ?, ?)', [ideaId, funderId, amount]);
    await db.query('UPDATE ideas SET status = ? WHERE id = ?', ['funded', ideaId]);
    res.json({ message: 'Idea funded' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
