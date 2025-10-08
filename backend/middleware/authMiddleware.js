const jwt = require('jsonwebtoken');
const { findUserById } = require('../models/User');

module.exports = async function (req, res, next) {
  const auth = req.headers.authorization || req.headers.Authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.split(' ')[1] : auth;
  if (!token) return res.status(401).json({ message: 'No token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    const user = await findUserById(decoded.id);
    if (!user) return res.status(401).json({ message: 'Invalid token' });
    req.user = { id: user.id, role: user.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invalid' });
  }
};
