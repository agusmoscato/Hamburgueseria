const { Router } = require('express');
const { mercadoPagoWebhook } = require('../controllers/webhook.controller');
const { webhookRateLimit } = require('../middlewares/rateLimit');

const router = Router();

router.post('/mercadopago', webhookRateLimit, mercadoPagoWebhook);

module.exports = router;
