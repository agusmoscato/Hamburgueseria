const { Router } = require('express');
const authRoutes = require('./auth.routes');
const ordersRoutes = require('./orders.routes');
const paymentsRoutes = require('./payments.routes');
const webhookRoutes = require('./webhooks.routes');
const adminRoutes = require('./admin.routes');
const menuRoutes = require('./menu.routes');
const usersRoutes = require('./users.routes');
const reportsRoutes = require('./reports.routes');
const realtimeRoutes = require('./realtime.routes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/menu', menuRoutes);
router.use('/users', usersRoutes);
router.use('/orders', ordersRoutes);
router.use('/payments', paymentsRoutes);
router.use('/webhooks', webhookRoutes);
router.use('/admin', adminRoutes);
router.use('/reports', reportsRoutes);
router.use('/realtime', realtimeRoutes);

module.exports = router;
