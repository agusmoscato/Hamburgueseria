const { pool } = require('../config/db');
const { preferenceClient } = require('../config/mercadopago');

const createPaymentPreference = async ({ orderId, userId }) => {
  const { rows } = await pool.query(
    `SELECT o.id, o.total_amount, u.email
     FROM orders o
     JOIN users u ON u.id = o.user_id
     WHERE o.id = $1 AND o.user_id = $2`,
    [orderId, userId]
  );

  if (!rows.length) {
    const error = new Error('Orden no encontrada');
    error.statusCode = 404;
    throw error;
  }

  const order = rows[0];
  const body = {
    items: [
      {
        id: `order-${order.id}`,
        title: `Pedido #${order.id}`,
        quantity: 1,
        unit_price: Number(order.total_amount),
        currency_id: 'ARS',
      },
    ],
    payer: { email: order.email },
    external_reference: String(order.id),
    notification_url: `${process.env.PUBLIC_BACKEND_URL}/api/v1/webhooks/mercadopago`,
    back_urls: {
      success: `${process.env.PUBLIC_APP_URL}/payment/success`,
      failure: `${process.env.PUBLIC_APP_URL}/payment/failure`,
      pending: `${process.env.PUBLIC_APP_URL}/payment/pending`,
    },
    auto_return: 'approved',
  };

  const preference = await preferenceClient.create({ body });

  await pool.query(
    `INSERT INTO payments (order_id, provider, provider_payment_id, status, amount, metadata)
     VALUES ($1, 'MERCADO_PAGO', $2, 'PENDING', $3, $4)`,
    [order.id, preference.id, Number(order.total_amount), { init_point: preference.init_point }]
  );

  return {
    preferenceId: preference.id,
    initPoint: preference.init_point,
    sandboxInitPoint: preference.sandbox_init_point,
  };
};

module.exports = { createPaymentPreference };
