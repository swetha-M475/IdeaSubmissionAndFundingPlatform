const Idea = require('../models/Idea');

exports.approveIdea = async (req, res) => {
  try {
    const id = req.params.id;
    await Idea.updateIdeaStatus(id, 'approved');
    res.json({ message: 'Idea approved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.rejectIdea = async (req, res) => {
  try {
    const id = req.params.id;
    await Idea.updateIdeaStatus(id, 'rejected');
    res.json({ message: 'Idea rejected' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
