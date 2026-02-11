const { Router } = require('express');
const { authJwt } = require('../middlewares/authJwt');
const { createPreference } = require('../controllers/payments.controller');

const router = Router();

router.post('/preferences', authJwt, createPreference);

module.exports = router;
