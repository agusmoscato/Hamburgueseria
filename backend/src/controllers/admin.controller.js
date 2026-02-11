const { pool } = require('../config/db');

const listOrders = async (req, res, next) => {
  try {
    const { status, from, to, branchId } = req.query;
    const values = [];
    const filters = ['1=1'];

    if (req.user.isSuperAdmin) {
      if (branchId) {
        values.push(branchId);
        filters.push(`o.branch_id = $${values.length}`);
      }
    } else {
      values.push(req.user.branchId);
      filters.push(`o.branch_id = $${values.length}`);
    }

    if (status) {
      values.push(status);
      filters.push(`o.status = $${values.length}`);
    }
    if (from) {
      values.push(from);
      filters.push(`o.created_at >= $${values.length}`);
    }
    if (to) {
      values.push(to);
      filters.push(`o.created_at <= $${values.length}`);
    }

    const { rows } = await pool.query(
      `SELECT o.id, o.branch_id, o.status, o.total_amount, o.created_at,
              u.full_name AS customer_name, u.phone AS customer_phone,
              p.status AS payment_status
       FROM orders o
       JOIN users u ON u.id = o.user_id
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE ${filters.join(' AND ')}
       ORDER BY o.created_at DESC`,
      values
    );

    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
};

const getOrderDetail = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      `SELECT o.id, o.status, o.total_amount, o.notes, o.created_at,
              u.full_name AS customer_name, u.phone AS customer_phone,
              p.provider, p.status AS payment_status, p.amount AS payment_amount
       FROM orders o
       JOIN users u ON u.id = o.user_id
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE o.id = $1
       LIMIT 1`,
      [id]
    );

    if (!rows.length) return res.status(404).json({ message: 'Pedido no encontrado' });

    const itemsResult = await pool.query(
      `SELECT product_id, product_name_snapshot, unit_price_snapshot, quantity, subtotal
       FROM order_items
       WHERE order_id = $1`,
      [id]
    );

    return res.status(200).json({ ...rows[0], items: itemsResult.rows });
  } catch (error) {
    return next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const { rows } = await pool.query(
      'UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING id, status',
      [status, id]
    );

    if (!rows.length) return res.status(404).json({ message: 'Pedido no encontrado' });
    return res.status(200).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

const listProducts = async (req, res, next) => {
  try {
    const branchId = req.user.isSuperAdmin ? req.query.branchId : req.user.branchId;
    const { rows } = await pool.query(
      `SELECT id, category_id, name, description, price, is_available, image_url
       FROM products
       WHERE branch_id = $1
       ORDER BY name ASC`,
      [branchId]
    );
    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, isAvailable } = req.body;

    const query = `
      UPDATE products
      SET name = COALESCE($1, name),
          description = COALESCE($2, description),
          price = COALESCE($3, price),
          is_available = COALESCE($4, is_available),
          updated_at = NOW()
      WHERE id = $5
      RETURNING id, category_id, name, description, price, is_available
    `;

    const { rows } = await pool.query(query, [name, description, price, isAvailable, id]);
    if (!rows.length) return res.status(404).json({ message: 'Producto no encontrado' });

    return res.status(200).json(rows[0]);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  listOrders,
  getOrderDetail,
  updateOrderStatus,
  listProducts,
  updateProduct,
};
