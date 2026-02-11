const { createPaymentPreference } = require('../services/mercadoPago.service');

const createPreference = async (req, res, next) => {
  try {
    const { orderId } = req.body;
    const payload = await createPaymentPreference({ orderId, userId: req.user.sub });
    return res.status(201).json(payload);
  } catch (error) {
    return next(error);
  }
};

module.exports = { createPreference };
