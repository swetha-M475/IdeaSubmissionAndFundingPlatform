const db = require('../config/db');

const submitProof = async ({ ideaId, userId, proofText, proofFile }) => {
  const [result] = await db.query(
    'INSERT INTO proof_of_work (idea_id, user_id, proof_text, proof_file) VALUES (?, ?, ?, ?)',
    [ideaId, userId, proofText, proofFile || null]
  );
  return { id: result.insertId, ideaId, userId, proofText };
};

const getProofsByIdea = async (ideaId) => {
  const [rows] = await db.query(
    `SELECT p.*, u.name as userName FROM proof_of_work p
     LEFT JOIN users u ON u.id = p.user_id
     WHERE p.idea_id = ? ORDER BY p.created_at DESC`,
    [ideaId]
  );
  return rows;
};

const getPendingProofs = async () => {
  const [rows] = await db.query(
    `SELECT p.*, i.title as ideaTitle, u.name as userName 
     FROM proof_of_work p
     LEFT JOIN ideas i ON i.id = p.idea_id
     LEFT JOIN users u ON u.id = p.user_id
     WHERE p.status = 'pending' ORDER BY p.created_at DESC`
  );
  return rows;
};

const updateProofStatus = async (id, status, adminComment) => {
  await db.query(
    'UPDATE proof_of_work SET status = ?, admin_comment = ?, reviewed_at = NOW() WHERE id = ?',
    [status, adminComment || null, id]
  );
  
  if (status === 'approved') {
    const [proof] = await db.query('SELECT idea_id FROM proof_of_work WHERE id = ?', [id]);
    if (proof.length > 0) {
      await db.query(
        'UPDATE ideas SET completion_status = "verified" WHERE id = ?',
        [proof[0].idea_id]
      );
    }
  }
};

module.exports = { submitProof, getProofsByIdea, getPendingProofs, updateProofStatus };