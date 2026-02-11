const { Router } = require('express');
const { authJwt } = require('../middlewares/authJwt');
const { validate } = require('../middlewares/validate');
const { createOrderSchema } = require('../validators/order.validator');
const { createOrder, orderHistory } = require('../controllers/orders.controller');

const router = Router();

router.post('/', authJwt, validate(createOrderSchema), createOrder);
router.get('/history', authJwt, orderHistory);

module.exports = router;
