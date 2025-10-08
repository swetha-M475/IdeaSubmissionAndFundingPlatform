const db = require('../config/db');

const addComment = async ({ ideaId, userId, comment }) => {
  const [result] = await db.query(
    'INSERT INTO comments (idea_id, user_id, comment) VALUES (?, ?, ?)',
    [ideaId, userId, comment]
  );
  return { id: result.insertId, ideaId, userId, comment };
};

const getCommentsForIdea = async (ideaId) => {
  const [rows] = await db.query(
    `SELECT c.*, u.name as userName FROM comments c 
     LEFT JOIN users u ON u.id = c.user_id 
     WHERE c.idea_id = ? ORDER BY c.created_at DESC`,
    [ideaId]
  );
  return rows;
};

module.exports = { addComment, getCommentsForIdea };