const { pool } = require('../config/db');

const listCategories = async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, description, sort_order
       FROM categories
       WHERE is_active = TRUE
       ORDER BY sort_order ASC, name ASC`
    );
    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
};

const listProducts = async (req, res, next) => {
  try {
    const { branchId, categoryId } = req.query;
    if (!branchId) return res.status(400).json({ message: 'branchId es requerido' });

    const values = [branchId];
    const filters = ['p.branch_id = $1', 'p.is_available = TRUE'];

    if (categoryId) {
      values.push(categoryId);
      filters.push(`p.category_id = $${values.length}`);
    }

    const { rows } = await pool.query(
      `SELECT p.id, p.name, p.description, p.price, p.image_url, p.category_id, c.name AS category_name
       FROM products p
       JOIN categories c ON c.id = p.category_id
       WHERE ${filters.join(' AND ')}
       ORDER BY c.sort_order ASC, p.name ASC`,
      values
    );

    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
};

module.exports = { listCategories, listProducts };
