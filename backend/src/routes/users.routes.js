const { Router } = require('express');
const { authJwt } = require('../middlewares/authJwt');
const { validate } = require('../middlewares/validate');
const { updateProfileSchema } = require('../validators/user.validator');
const { me, updateMe } = require('../controllers/users.controller');

const router = Router();

router.get('/me', authJwt, me);
router.put('/me', authJwt, validate(updateProfileSchema), updateMe);

module.exports = router;
