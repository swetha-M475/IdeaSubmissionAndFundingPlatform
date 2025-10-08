const ProofOfWork = require('../models/ProofOfWork');
const Complaint = require('../models/Complaint');
const Collaboration = require('../models/Collaboration');

// Proof of Work
exports.submitProof = async (req, res) => {
  try {
    const userId = req.user.id;
    const { ideaId, proofText, proofFile } = req.body;
    
    if (!ideaId || !proofText) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    await ProofOfWork.submitProof({ ideaId, userId, proofText, proofFile });
    res.status(201).json({ message: 'Proof of work submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getProofsByIdea = async (req, res) => {
  try {
    const ideaId = req.params.ideaId;
    const proofs = await ProofOfWork.getProofsByIdea(ideaId);
    res.json(proofs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPendingProofs = async (req, res) => {
  try {
    const proofs = await ProofOfWork.getPendingProofs();
    res.json(proofs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.reviewProof = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminComment } = req.body;
    
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    
    await ProofOfWork.updateProofStatus(id, status, adminComment);
    res.json({ message: `Proof ${status} successfully` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Complaints
exports.createComplaint = async (req, res) => {
  try {
    const complainantId = req.user.id;
    const complainantType = req.user.role === 'funder' ? 'funder' : 'user';
    const { ideaId, complaintText } = req.body;
    
    if (!ideaId || !complaintText) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    await Complaint.createComplaint({ ideaId, complainantId, complainantType, complaintText });
    res.status(201).json({ message: 'Complaint submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyComplaints = async (req, res) => {
  try {
    const userId = req.user.id;
    const complaints = await Complaint.getComplaintsByUser(userId);
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.getAllComplaints();
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminResponse } = req.body;
    
    await Complaint.updateComplaintStatus(id, status, adminResponse);
    res.json({ message: 'Complaint updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Collaboration
exports.requestCollaboration = async (req, res) => {
  try {
    const requesterId = req.user.id;
    const { ideaId, message } = req.body;
    
    if (!ideaId) {
      return res.status(400).json({ message: 'Idea ID required' });
    }
    
    await Collaboration.createCollaborationRequest({ ideaId, requesterId, message });
    res.status(201).json({ message: 'Collaboration request sent' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCollaborationRequests = async (req, res) => {
  try {
    const ideaId = req.params.ideaId;
    const requests = await Collaboration.getRequestsForIdea(ideaId);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyCollaborationRequests = async (req, res) => {
  try {
    const userId = req.user.id;
    const requests = await Collaboration.getMyRequests(userId);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.respondToCollaboration = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, responseMessage } = req.body;
    
    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    
    await Collaboration.updateRequestStatus(id, status, responseMessage);
    res.json({ message: `Request ${status}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCollaborators = async (req, res) => {
  try {
    const ideaId = req.params.ideaId;
    const collaborators = await Collaboration.getCollaborators(ideaId);
    res.json(collaborators);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};