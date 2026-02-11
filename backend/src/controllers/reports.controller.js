const { pool } = require('../config/db');

const salesSummary = async (req, res, next) => {
  try {
    const { branchId, period = 'daily' } = req.query;
    const dateExpr = period === 'monthly' ? `date_trunc('month', o.created_at)` : `date_trunc('day', o.created_at)`;

    const { rows } = await pool.query(
      `SELECT ${dateExpr} AS bucket,
              COUNT(DISTINCT o.id) AS orders_count,
              COALESCE(SUM(o.total_amount), 0) AS total_sales
       FROM orders o
       WHERE o.branch_id = $1
         AND o.status IN ('EN_PREPARACION', 'LISTO_PARA_RETIRAR', 'ENTREGADO')
       GROUP BY 1
       ORDER BY 1 DESC
       LIMIT 60`,
      [branchId]
    );

    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
};

module.exports = { salesSummary };
