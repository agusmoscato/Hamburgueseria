const crypto = require('crypto');
const { paymentClient } = require('../config/mercadopago');
const { pool } = require('../config/db');
const { sendPaymentApprovedNotification } = require('./fcm.service');
const logger = require('../utils/logger');

const verifyWebhookSignature = (req) => {
  const secret = process.env.MP_WEBHOOK_SECRET;
  if (!secret) return true;

  const signature = req.headers['x-signature'];
  const dataId = req.query['data.id'] || req.body?.data?.id || '';
  const requestId = req.headers['x-request-id'] || '';
  const manifest = `id:${dataId};request-id:${requestId};`;

  const hmac = crypto.createHmac('sha256', secret).update(manifest).digest('hex');
  return typeof signature === 'string' && signature.includes(`v1=${hmac}`);
};

const processMercadoPagoWebhook = async (req) => {
  if (!verifyWebhookSignature(req)) {
    const error = new Error('Firma de webhook inválida');
    error.statusCode = 401;
    throw error;
  }

  const paymentId = req.query['data.id'] || req.body?.data?.id;
  const eventType = req.query.type || req.body?.type;

  if (!paymentId || eventType !== 'payment') {
    logger.info({ paymentId, eventType }, 'Ignored webhook event');
    return;
  }

  const payment = await paymentClient.get({ id: paymentId });
  const orderId = Number(payment.external_reference);
  if (!orderId) return;

  const mappedStatus = payment.status === 'approved' ? 'APPROVED' : payment.status.toUpperCase();

  await pool.query(
    `UPDATE payments
     SET provider_payment_id = $1, status = $2, amount = $3, metadata = $4, updated_at = NOW()
     WHERE order_id = $5`,
    [String(payment.id), mappedStatus, Number(payment.transaction_amount || 0), payment, orderId]
  );

  if (payment.status === 'approved') {
    await pool.query("UPDATE orders SET status = 'EN_PREPARACION', updated_at = NOW() WHERE id = $1", [orderId]);
    await sendPaymentApprovedNotification(orderId);
  }
};

module.exports = { processMercadoPagoWebhook };
