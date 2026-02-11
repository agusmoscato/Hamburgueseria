const { Router } = require('express');
const { authJwt, requireAdmin } = require('../middlewares/authJwt');
const { salesSummary } = require('../controllers/reports.controller');

const router = Router();

router.get('/sales-summary', authJwt, requireAdmin, salesSummary);

module.exports = router;
