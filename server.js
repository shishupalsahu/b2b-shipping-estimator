const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
connectDB();
const PORT = process.env.PORT || 5000;

const warehouseRoutes = require('./routes/warehouseRoutes');
const shippingRoutes = require('./routes/shippingRoutes');
// Middleware
app.use(cors());
app.use(express.json()); // Allows us to accept JSON data in requests
app.use('/api/v1/warehouse', warehouseRoutes);
app.use('/api/v1/shipping-charge', shippingRoutes);
// Basic test route
app.get('/', (req, res) => {
    res.send('E-commerce Shipping Charge Estimator API is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});