const Seller = require('../models/Seller');
const Product = require('../models/Product');
const Warehouse = require('../models/Warehouse');
const NodeCache = require('node-cache');

// Create a cache instance. 
// stdTTL: 3600 means the cache will live for 1 hour (3600 seconds) before expiring.
const cache = new NodeCache({ stdTTL: 3600 });

exports.getNearestWarehouse = async (req, res) => {
    try {
        const { sellerId, productId } = req.query;

        // 1. Validate request
        if (!sellerId || !productId) {
            return res.status(400).json({ error: "sellerId and productId are required in the query parameters." });
        }

        // 2. CHECK CACHE FIRST
        // Create a unique key for this exact combination
        const cacheKey = `nearest_${sellerId}_${productId}`;
        
        if (cache.has(cacheKey)) {
            console.log(`⚡ Serving nearest warehouse for ${sellerId} from CACHE`);
            return res.status(200).json(cache.get(cacheKey));
        }

        // --- If not in cache, we run the database queries ---
        console.log(`🔍 Querying MongoDB for nearest warehouse for ${sellerId}`);

        // 3. Find the seller to get their coordinates
        const seller = await Seller.findOne({ sellerId });
        if (!seller) {
            return res.status(404).json({ error: "Seller not found." });
        }

        // 4. Verify the product belongs to this seller
        const product = await Product.findOne({ productId, sellerId: seller._id });
        if (!product) {
            return res.status(404).json({ error: "Product not found or does not belong to this seller." });
        }

        // 5. Find nearest warehouse using MongoDB Geospatial query ($near)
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
            return res.status(404).json({ error: "No warehouses found in the system." });
        }

        // 6. Format the response data
        const responseData = {
            warehouseId: nearestWarehouse._id,
            warehouseName: nearestWarehouse.name,
            warehouseLocation: {
                lat: nearestWarehouse.location.coordinates[1],
                long: nearestWarehouse.location.coordinates[0]
            }
        };

        // 7. SAVE TO CACHE for next time
        cache.set(cacheKey, responseData);

        // 8. Send response
        res.status(200).json(responseData);

    } catch (error) {
        console.error("Error finding nearest warehouse:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};