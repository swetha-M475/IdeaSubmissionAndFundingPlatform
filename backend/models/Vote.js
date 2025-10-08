const db = require('../config/db');

const addVote = async ({ ideaId, userId }) => {
  // prevent duplicate: try insert or ignore
  try {
    await db.query('INSERT INTO votes (idea_id, user_id) VALUES (?, ?)', [ideaId, userId]);
    return { success: true };
  } catch (err) {
    // duplicate key or other error
    return { success: false, error: err };
  }
};

const countVotesForIdea = async (ideaId) => {
  const [rows] = await db.query('SELECT COUNT(*) as cnt FROM votes WHERE idea_id = ?', [ideaId]);
  return rows[0].cnt;
};

module.exports = { addVote, countVotesForIdea };
