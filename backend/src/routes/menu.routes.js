const { Router } = require('express');
const { listCategories, listProducts } = require('../controllers/menu.controller');

const router = Router();

router.get('/categories', listCategories);
router.get('/products', listProducts);

module.exports = router;
