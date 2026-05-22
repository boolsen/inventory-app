const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller.js');

//messageRouter.get('/', controller.getAllMessages);
router.get('/', controller.indexGet);
router.get('/categories/:id', controller.categoryIdGet);
router.get('/categories', controller.categoriesGet);
router.get('categories/:id/products', controller.productsGet);

router.post('/categories/new', controller.categoryNewPost);
router.post('/categories/:id/udpate', controller.categoryUpdatePost);
router.post('/categories/:id/delete', controller.categoryDeletePost);

router.get('products/:id', controller.productIdGet);
router.post('/products/new', controller.productNewPost);
router.post('/products/:id/udpate', controller.productUpdatePost);
router.post('/products/:id/delete', controller.productDeletePost);

module.exports = messageRouter;