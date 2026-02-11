const { Router } = require('express');
const { authJwt, requireAdmin } = require('../middlewares/authJwt');
const { streamOrders } = require('../controllers/realtime.controller');

const router = Router();

router.get('/orders', authJwt, requireAdmin, streamOrders);

module.exports = router;
