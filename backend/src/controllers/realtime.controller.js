const { pool } = require('../config/db');

const streamOrders = async (req, res, next) => {
  try {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const interval = setInterval(async () => {
      const { rows } = await pool.query(
        `SELECT id, status, total_amount, created_at
         FROM orders
         WHERE branch_id = $1
         ORDER BY created_at DESC
         LIMIT 20`,
        [req.user.branchId]
      );
      res.write(`event: orders\n`);
      res.write(`data: ${JSON.stringify(rows)}\n\n`);
    }, 5000);

    req.on('close', () => clearInterval(interval));
  } catch (error) {
    return next(error);
  }
};

module.exports = { streamOrders };
