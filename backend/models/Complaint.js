const db = require('../config/db');

const createComplaint = async ({ ideaId, complainantId, complainantType, complaintText }) => {
  const [result] = await db.query(
    'INSERT INTO complaints (idea_id, complainant_id, complainant_type, complaint_text) VALUES (?, ?, ?, ?)',
    [ideaId, complainantId, complainantType, complaintText]
  );
  return { id: result.insertId };
};

const getAllComplaints = async () => {
  const [rows] = await db.query(
    `SELECT c.*, i.title as ideaTitle, u.name as complainantName 
     FROM complaints c
     LEFT JOIN ideas i ON i.id = c.idea_id
     LEFT JOIN users u ON u.id = c.complainant_id
     ORDER BY c.created_at DESC`
  );
  return rows;
};

const getPendingComplaints = async () => {
  const [rows] = await db.query(
    `SELECT c.*, i.title as ideaTitle, u.name as complainantName 
     FROM complaints c
     LEFT JOIN ideas i ON i.id = c.idea_id
     LEFT JOIN users u ON u.id = c.complainant_id
     WHERE c.status IN ('pending', 'reviewing')
     ORDER BY c.created_at DESC`
  );
  return rows;
};

const updateComplaintStatus = async (id, status, adminResponse) => {
  await db.query(
    'UPDATE complaints SET status = ?, admin_response = ?, resolved_at = NOW() WHERE id = ?',
    [status, adminResponse || null, id]
  );
};

const getComplaintsByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT c.*, i.title as ideaTitle FROM complaints c
     LEFT JOIN ideas i ON i.id = c.idea_id
     WHERE c.complainant_id = ? ORDER BY c.created_at DESC`,
    [userId]
  );
  return rows;
};

module.exports = { 
  createComplaint, 
  getAllComplaints, 
  getPendingComplaints, 
  updateComplaintStatus,
  getComplaintsByUser 
};