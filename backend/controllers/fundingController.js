const Funding = require('../models/Funding');
const Comment = require('../models/Comment');

exports.fundIdea = async (req, res) => {
  try {
    const funderId = req.user.id;
    const { ideaId, amount, message } = req.body;
    
    if (!ideaId || !amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid data' });
    }
    
    await Funding.addFunding({ ideaId, funderId, amount, message });
    res.json({ message: 'Funding added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getFundings = async (req, res) => {
  try {
    const ideaId = req.params.ideaId;
    const fundings = await Funding.getFundingsForIdea(ideaId);
    res.json(fundings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyFundings = async (req, res) => {
  try {
    const funderId = req.user.id;
    const fundings = await Funding.getFundingsByFunder(funderId);
    res.json(fundings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { ideaId, comment } = req.body;
    
    if (!ideaId || !comment) {
      return res.status(400).json({ message: 'Missing fields' });
    }
    
    const result = await Comment.addComment({ ideaId, userId, comment });
    res.status(201).json({ message: 'Comment added', comment: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const ideaId = req.params.ideaId;
    const comments = await Comment.getCommentsForIdea(ideaId);
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};