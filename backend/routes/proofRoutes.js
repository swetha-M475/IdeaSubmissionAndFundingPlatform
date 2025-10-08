const express = require('express');
const router = express.Router();
const proofController = require('../controllers/proofController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Proof of Work routes
router.post('/submit', authMiddleware, proofController.submitProof);
router.get('/idea/:ideaId', proofController.getProofsByIdea);
router.get('/pending', authMiddleware, roleMiddleware(['admin']), proofController.getPendingProofs);
router.put('/review/:id', authMiddleware, roleMiddleware(['admin']), proofController.reviewProof);

// Complaint routes
router.post('/complaint', authMiddleware, proofController.createComplaint);
router.get('/my-complaints', authMiddleware, proofController.getMyComplaints);
router.get('/complaints', authMiddleware, roleMiddleware(['admin']), proofController.getAllComplaints);
router.put('/complaint/:id', authMiddleware, roleMiddleware(['admin']), proofController.updateComplaint);

// Collaboration routes
router.post('/collaborate', authMiddleware, proofController.requestCollaboration);
router.get('/collaboration-requests/:ideaId', authMiddleware, proofController.getCollaborationRequests);
router.get('/my-collaboration-requests', authMiddleware, proofController.getMyCollaborationRequests);
router.put('/collaboration/:id', authMiddleware, proofController.respondToCollaboration);
router.get('/collaborators/:ideaId', proofController.getCollaborators);

module.exports = router;