const { pool } = require('../config/db');

const createOrder = async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { items, branchId, notes } = req.body;
    await client.query('BEGIN');

    const orderResult = await client.query(
      `INSERT INTO orders (user_id, branch_id, status, notes, total_amount)
       VALUES ($1, $2, 'PENDIENTE', $3, 0)
       RETURNING id`,
      [req.user.sub, branchId, notes || null]
    );

    const orderId = orderResult.rows[0].id;
    let total = 0;

    for (const item of items) {
      const productResult = await client.query(
        `SELECT id, name, price
         FROM products
         WHERE id = $1
           AND branch_id = $2
           AND is_available = TRUE`,
        [item.productId, branchId]
      );

      if (!productResult.rows.length) {
        const err = new Error(`Producto inválido para sucursal: ${item.productId}`);
        err.statusCode = 400;
        throw err;
      }

      const product = productResult.rows[0];
      const unitPrice = Number(product.price);
      const subtotal = unitPrice * item.quantity;
      total += subtotal;

      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name_snapshot, unit_price_snapshot, quantity, subtotal)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [orderId, product.id, product.name, unitPrice, item.quantity, subtotal]
      );
    }

    await client.query('UPDATE orders SET total_amount = $1 WHERE id = $2', [total, orderId]);
    await client.query('COMMIT');

    return res.status(201).json({ orderId, total, status: 'PENDIENTE' });
  } catch (error) {
    await client.query('ROLLBACK');
    return next(error);
  } finally {
    client.release();
  }
};

const orderHistory = async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, status, total_amount, created_at
       FROM orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.sub]
    );
    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
};

module.exports = { createOrder, orderHistory };
