const db = require('../config/db');

const createIdea = async ({ userId, title, description, category }) => {
  const [result] = await db.query(
    'INSERT INTO ideas (user_id, title, description, category) VALUES (?, ?, ?, ?)',
    [userId, title, description, category || null]
  );
  return { id: result.insertId, userId, title, description, category };
};

const getAllIdeas = async () => {
  const [rows] = await db.query(
    `SELECT i.*, u.name as ownerName FROM ideas i
     LEFT JOIN users u ON u.id = i.user_id
     ORDER BY i.id DESC`
  );
  return rows;
};

const getIdeasByStatus = async (status) => {
  const [rows] = await db.query(
    `SELECT i.*, u.name as ownerName FROM ideas i LEFT JOIN users u ON u.id = i.user_id WHERE i.status = ? ORDER BY i.id DESC`,
    [status]
  );
  return rows;
};

const updateIdeaStatus = async (id, status) => {
  await db.query('UPDATE ideas SET status = ? WHERE id = ?', [status, id]);
};

module.exports = { createIdea, getAllIdeas, getIdeasByStatus, updateIdeaStatus };
