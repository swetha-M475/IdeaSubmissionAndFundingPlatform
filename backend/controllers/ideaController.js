const Idea = require('../models/Idea');
const Vote = require('../models/Vote');

// submit idea
exports.submitIdea = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, category } = req.body;
    if (!title || !description) return res.status(400).json({ message: 'Missing fields' });
    const idea = await Idea.createIdea({ userId, title, description, category });
    res.status(201).json({ message: 'Idea submitted', idea });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// list all ideas
exports.listIdeas = async (req, res) => {
  try {
    const ideas = await Idea.getAllIdeas();
    // attach vote counts
    const withVotes = await Promise.all(ideas.map(async (i) => {
      const votes = await Vote.countVotesForIdea(i.id);
      return { ...i, votes };
    }));
    res.json(withVotes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listIdeasByStatus = async (req, res) => {
  try {
    const status = req.params.status; // 'pending' | 'approved' ...
    const ideas = await Idea.getIdeasByStatus(status);
    const withVotes = await Promise.all(ideas.map(async (i) => {
      const votes = await Vote.countVotesForIdea(i.id);
      return { ...i, votes };
    }));
    res.json(withVotes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.voteIdea = async (req, res) => {
  try {
    const userId = req.user.id;
    const { ideaId } = req.body;
    if (!ideaId) return res.status(400).json({ message: 'Missing ideaId' });
    const result = await Vote.addVote({ ideaId, userId });
    if (!result.success) return res.status(400).json({ message: 'You have already voted or error' });
    res.json({ message: 'Vote recorded' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
