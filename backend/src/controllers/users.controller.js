const { pool } = require('../config/db');

const me = async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, email, full_name, phone, branch_id, fcm_token
       FROM users
       WHERE id = $1`,
      [req.user.sub]
    );
    return res.status(200).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const { fullName, phone, fcmToken } = req.body;
    const { rows } = await pool.query(
      `UPDATE users
       SET full_name = $1,
           phone = $2,
           fcm_token = $3,
           updated_at = NOW()
       WHERE id = $4
       RETURNING id, email, full_name, phone, branch_id, fcm_token`,
      [fullName, phone || null, fcmToken || null, req.user.sub]
    );
    return res.status(200).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

module.exports = { me, updateMe };
