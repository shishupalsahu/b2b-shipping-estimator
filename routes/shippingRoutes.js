const express = require('express');
const router = express.Router();
const { getShippingCharge, calculateFullShipping } = require('../controllers/shippingController');

// Route for API 2: GET /api/v1/shipping-charge
router.get('/', getShippingCharge);

// Route for API 3: POST /api/v1/shipping-charge/calculate
router.post('/calculate', calculateFullShipping);

module.exports = router;