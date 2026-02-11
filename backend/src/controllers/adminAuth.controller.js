const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { env } = require('../config/env');

const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { rows } = await pool.query(
      'SELECT id, email, full_name, password_hash, branch_id, is_superadmin FROM admins WHERE email = $1 AND is_active = TRUE',
      [email.toLowerCase()]
    );

    if (!rows.length) return res.status(401).json({ message: 'Credenciales inválidas' });

    const admin = rows[0];
    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid) return res.status(401).json({ message: 'Credenciales inválidas' });

    const token = jwt.sign(
      {
        sub: admin.id,
        email: admin.email,
        role: 'admin',
        branchId: admin.branch_id,
        isSuperAdmin: admin.is_superadmin,
      },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        fullName: admin.full_name,
        branchId: admin.branch_id,
        isSuperAdmin: admin.is_superadmin,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { adminLogin };
