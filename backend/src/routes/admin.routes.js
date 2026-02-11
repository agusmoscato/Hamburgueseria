const { Router } = require('express');
const { authJwt, requireAdmin } = require('../middlewares/authJwt');
const { validate } = require('../middlewares/validate');
const { adminLogin } = require('../controllers/adminAuth.controller');
const { authRateLimit } = require('../middlewares/rateLimit');
const {
  listOrders,
  getOrderDetail,
  updateOrderStatus,
  listProducts,
  updateProduct,
} = require('../controllers/admin.controller');
const {
  adminLoginSchema,
  updateOrderStatusSchema,
  productUpdateSchema,
} = require('../validators/admin.validator');

const router = Router();

router.post('/login', authRateLimit, validate(adminLoginSchema), adminLogin);

router.get('/orders', authJwt, requireAdmin, listOrders);
router.get('/orders/:id', authJwt, requireAdmin, getOrderDetail);
router.patch('/orders/:id/status', authJwt, requireAdmin, validate(updateOrderStatusSchema), updateOrderStatus);

router.get('/products', authJwt, requireAdmin, listProducts);
router.patch('/products/:id', authJwt, requireAdmin, validate(productUpdateSchema), updateProduct);

module.exports = router;
