const db = require('../config/db');

const createCollaborationRequest = async ({ ideaId, requesterId, message }) => {
  const [result] = await db.query(
    'INSERT INTO collaboration_requests (idea_id, requester_id, message) VALUES (?, ?, ?)',
    [ideaId, requesterId, message || null]
  );
  return { id: result.insertId };
};

const getRequestsForIdea = async (ideaId) => {
  const [rows] = await db.query(
    `SELECT cr.*, u.name as requesterName, u.email as requesterEmail
     FROM collaboration_requests cr
     LEFT JOIN users u ON u.id = cr.requester_id
     WHERE cr.idea_id = ? ORDER BY cr.created_at DESC`,
    [ideaId]
  );
  return rows;
};

const getMyRequests = async (userId) => {
  const [rows] = await db.query(
    `SELECT cr.*, i.title as ideaTitle, u.name as ownerName
     FROM collaboration_requests cr
     LEFT JOIN ideas i ON i.id = cr.idea_id
     LEFT JOIN users u ON u.id = i.user_id
     WHERE cr.requester_id = ? ORDER BY cr.created_at DESC`,
    [userId]
  );
  return rows;
};

const updateRequestStatus = async (id, status, responseMessage) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    
    await conn.query(
      'UPDATE collaboration_requests SET status = ?, response_message = ?, responded_at = NOW() WHERE id = ?',
      [status, responseMessage || null, id]
    );
    
    if (status === 'accepted') {
      const [request] = await conn.query(
        'SELECT idea_id, requester_id FROM collaboration_requests WHERE id = ?',
        [id]
      );
      
      if (request.length > 0) {
        await conn.query(
          'INSERT IGNORE INTO collaborators (idea_id, user_id, role) VALUES (?, ?, ?)',
          [request[0].idea_id, request[0].requester_id, 'Collaborator']
        );
      }
    }
    
    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

const getCollaborators = async (ideaId) => {
  const [rows] = await db.query(
    `SELECT c.*, u.name, u.email FROM collaborators c
     LEFT JOIN users u ON u.id = c.user_id
     WHERE c.idea_id = ? ORDER BY c.added_at DESC`,
    [ideaId]
  );
  return rows;
};

module.exports = {
  createCollaborationRequest,
  getRequestsForIdea,
  getMyRequests,
  updateRequestStatus,
  getCollaborators
};