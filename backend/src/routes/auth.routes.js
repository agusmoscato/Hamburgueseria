const { Router } = require('express');
const { register, login } = require('../controllers/auth.controller');
const { authRateLimit } = require('../middlewares/rateLimit');
const { validate } = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validators/auth.validator');

const router = Router();

router.post('/register', authRateLimit, validate(registerSchema), register);
router.post('/login', authRateLimit, validate(loginSchema), login);

module.exports = router;
