const express = require('express');
const router = express.Router();
const { getAllProducts, getMyProducts, getProductById, addProducts, updateProduct, deleteProduct, toggleLikeProduct, getwishlistProduct } = require('../controllers/productController');
const { protectAuth } = require('../middleware/auth');
// routes
router.get('/', getAllProducts);
router.get('/my', protectAuth, getMyProducts);
router.get('/wishlist', protectAuth, getwishlistProduct);
router.get('/:id', protectAuth, getProductById);
router.post('/', protectAuth, addProducts);
router.patch('/:id', protectAuth, updateProduct);
router.delete('/:id', protectAuth, deleteProduct);
router.post('/:id/like', protectAuth, toggleLikeProduct);

module.exports = router