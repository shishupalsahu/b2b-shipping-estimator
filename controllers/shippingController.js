const Warehouse = require('../models/Warehouse');
const Customer = require('../models/Customer');
const Seller = require('../models/Seller');
const { calculateDistance, calculateShippingCost } = require('../utils/shippingUtils');

// API 2: Get the Shipping Charge for a Customer from a Warehouse
exports.getShippingCharge = async (req, res) => {
    try {
        const { warehouseId, customerId, deliverySpeed } = req.query;
        const weight = parseFloat(req.query.weight) || 1; // Default to 1kg if not provided

        if (!warehouseId || !customerId || !deliverySpeed) {
            return res.status(400).json({ error: "warehouseId, customerId, and deliverySpeed are required." });
        }

        // 1. Fetch Warehouse and Customer
        const warehouse = await Warehouse.findById(warehouseId);
        const customer = await Customer.findOne({ customerId });

        if (!warehouse) return res.status(404).json({ error: "Warehouse not found." });
        if (!customer) return res.status(404).json({ error: "Customer not found." });

        // 2. Extract coordinates (GeoJSON is [longitude, latitude])
        const wLat = warehouse.location.coordinates[1];
        const wLon = warehouse.location.coordinates[0];
        const cLat = customer.location.coordinates[1];
        const cLon = customer.location.coordinates[0];

        // 3. Calculate Distance and Cost
        const distance = calculateDistance(wLat, wLon, cLat, cLon);
        const shippingCharge = calculateShippingCost(distance, weight, deliverySpeed);

        // 4. Send Response
        res.status(200).json({ shippingCharge });

    } catch (error) {
        console.error("Error calculating shipping charge:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

// API 3: Get the Shipping Charges for a Seller and Customer (End-to-End)
exports.calculateFullShipping = async (req, res) => {
    try {
        const { sellerId, customerId, deliverySpeed, weight = 1 } = req.body;

        if (!sellerId || !customerId || !deliverySpeed) {
            return res.status(400).json({ error: "sellerId, customerId, and deliverySpeed are required." });
        }

        // 1. Fetch Seller and Customer
        const seller = await Seller.findOne({ sellerId });
        const customer = await Customer.findOne({ customerId });

        if (!seller) return res.status(404).json({ error: "Seller not found." });
        if (!customer) return res.status(404).json({ error: "Customer not found." });

        // 2. Find the Nearest Warehouse to the Seller
        const nearestWarehouse = await Warehouse.findOne({
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: seller.location.coordinates
                    }
                }
            }
        });

        if (!nearestWarehouse) {
            return res.status(404).json({ error: "No nearby warehouses found." });
        }

        // 3. Calculate Distance from Warehouse to Customer
        const wLat = nearestWarehouse.location.coordinates[1];
        const wLon = nearestWarehouse.location.coordinates[0];
        const cLat = customer.location.coordinates[1];
        const cLon = customer.location.coordinates[0];

        const distance = calculateDistance(wLat, wLon, cLat, cLon);
        
        // 4. Calculate Final Cost
        const shippingCharge = calculateShippingCost(distance, weight, deliverySpeed);

        // 5. Send Response
        res.status(200).json({
            shippingCharge,
            nearestWarehouse: {
                warehouseId: nearestWarehouse._id,
                warehouseName: nearestWarehouse.name,
                warehouseLocation: {
                    lat: wLat,
                    long: wLon
                }
            }
        });

    } catch (error) {
        console.error("Error calculating full shipping:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};