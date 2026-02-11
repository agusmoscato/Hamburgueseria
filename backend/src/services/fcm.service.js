const { pool } = require('../config/db');
const { initFirebase } = require('../config/firebase');
const logger = require('../utils/logger');

const sendPaymentApprovedNotification = async (orderId) => {
  const firebase = initFirebase();

  const { rows } = await pool.query(
    `SELECT u.fcm_token, u.full_name
     FROM orders o
     JOIN users u ON u.id = o.user_id
     WHERE o.id = $1`,
    [orderId]
  );

  const user = rows[0];
  if (!user?.fcm_token) {
    logger.info({ orderId }, 'User has no FCM token registered');
    return;
  }

  const message = {
    token: user.fcm_token,
    notification: {
      title: '¡Pago confirmado!',
      body: `Tu pedido #${orderId} está en preparación.`,
    },
    data: {
      orderId: String(orderId),
      event: 'PAYMENT_APPROVED',
      customerName: user.full_name,
    },
  };

  if (!firebase) {
    logger.info({ orderId, token: user.fcm_token }, 'FCM disabled - simulated notification');
    return;
  }

  await firebase.messaging().send(message);
};

module.exports = { sendPaymentApprovedNotification };
