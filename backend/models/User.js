// simple model wrapper using queries
const db = require('../config/db');
const bcrypt = require('bcryptjs');

const createUser = async ({ name, email, password, role }) => {
  const hashed = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    'INSERT INTO users (name,email,password,role) VALUES (?, ?, ?, ?)',
    [name, email, hashed, role || 'user']
  );
  return { id: result.insertId, name, email, role: role || 'user' };
};

const findUserByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

const findUserById = async (id) => {
  const [rows] = await db.query('SELECT id, name, email, role FROM users WHERE id = ?', [id]);
  return rows[0];
};

module.exports = { createUser, findUserByEmail, findUserById };
