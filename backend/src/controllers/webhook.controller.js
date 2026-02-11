const { processMercadoPagoWebhook } = require('../services/webhook.service');

const mercadoPagoWebhook = async (req, res, next) => {
  try {
    await processMercadoPagoWebhook(req);
    return res.status(200).json({ received: true });
  } catch (error) {
    return next(error);
  }
};

module.exports = { mercadoPagoWebhook };
