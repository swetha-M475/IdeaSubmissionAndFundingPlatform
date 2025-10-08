const db = require('../config/db');

const addFunding = async ({ ideaId, funderId, amount, message }) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    
    await conn.query(
      'INSERT INTO fundings (idea_id, funder_id, amount, message) VALUES (?, ?, ?, ?)',
      [ideaId, funderId, amount, message || null]
    );
    
    await conn.query(
      'UPDATE ideas SET current_funding = current_funding + ? WHERE id = ?',
      [amount, ideaId]
    );
    
    await conn.commit();
    return { success: true };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

const getFundingsForIdea = async (ideaId) => {
  const [rows] = await db.query(
    `SELECT f.*, u.name as funderName FROM fundings f 
     LEFT JOIN users u ON u.id = f.funder_id 
     WHERE f.idea_id = ? ORDER BY f.created_at DESC`,
    [ideaId]
  );
  return rows;
};

const getFundingsByFunder = async (funderId) => {
  const [rows] = await db.query(
    `SELECT f.*, i.title as ideaTitle FROM fundings f 
     LEFT JOIN ideas i ON i.id = f.idea_id 
     WHERE f.funder_id = ? ORDER BY f.created_at DESC`,
    [funderId]
  );
  return rows;
};

module.exports = { addFunding, getFundingsForIdea, getFundingsByFunder };