const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { env } = require('../config/env');

const register = async (req, res, next) => {
  try {
    const { email, password, fullName, branchId } = req.body;
    const hash = await bcrypt.hash(password, 12);

    const query = `
      INSERT INTO users (email, password_hash, full_name, branch_id)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, full_name, branch_id
    `;
    const { rows } = await pool.query(query, [email.toLowerCase(), hash, fullName, branchId]);
    return res.status(201).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1 AND is_active = TRUE', [email.toLowerCase()]);
    if (!rows.length) return res.status(401).json({ message: 'Credenciales inválidas' });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ message: 'Credenciales inválidas' });

    const token = jwt.sign(
      { sub: user.id, email: user.email, role: 'customer', branchId: user.branch_id },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    return res.status(200).json({ token, user: { id: user.id, email: user.email, fullName: user.full_name } });
  } catch (error) {
    return next(error);
  }
};

module.exports = { register, login };
