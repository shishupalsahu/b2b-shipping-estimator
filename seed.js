require('dotenv').config();
const mongoose = require('mongoose');
const Warehouse = require('./models/Warehouse');
const Customer = require('./models/Customer');
const Seller = require('./models/Seller');
const Product = require('./models/Product');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected for seeding...'))
    .catch(err => console.log(err));

const seedData = async () => {
    try {
        // 1. Clear existing data to prevent duplicates
        await Warehouse.deleteMany();
        await Customer.deleteMany();
        await Seller.deleteMany();
        await Product.deleteMany();

        // 2. Insert Warehouses (Note: GeoJSON is [Longitude, Latitude])
        const warehouses = await Warehouse.insertMany([
            { name: 'BLR_Warehouse', location: { type: 'Point', coordinates: [37.923273, 12.99999] } },
            { name: 'MUMB_Warehouse', location: { type: 'Point', coordinates: [27.923273, 11.99999] } }
        ]);
        console.log('Warehouses seeded.');

        // 3. Insert Customers
        const customers = await Customer.insertMany([
            { customerId: 'Cust-123', name: 'Shree Kirana Store', phone: '9847123456', location: { type: 'Point', coordinates: [23.445495, 11.232] } },
            { customerId: 'Cust-124', name: 'Andheri Mini Mart', phone: '9101123456', location: { type: 'Point', coordinates: [33.445495, 17.232] } }
        ]);
        console.log('Customers seeded.');

        // 4. Insert Sellers 
        // (Adding dummy locations near the warehouses since the prompt implies they have locations to drop off items)
        const sellers = await Seller.insertMany([
            { sellerId: 'Sell-1', name: 'Nestle Seller', location: { type: 'Point', coordinates: [37.900000, 13.00000] } }, // Near BLR
            { sellerId: 'Sell-2', name: 'Rice Seller', location: { type: 'Point', coordinates: [27.900000, 12.00000] } },   // Near MUMB
            { sellerId: 'Sell-3', name: 'Sugar Seller', location: { type: 'Point', coordinates: [38.000000, 12.50000] } }    // Near BLR
        ]);
        console.log('Sellers seeded.');

        // 5. Insert Products linked to the Sellers we just created
        await Product.insertMany([
            { productId: 'Prod-1', name: 'Maggie 500g Packet', sellerId: sellers[0]._id, sellingPrice: 10, attributes: { weight: 0.5, dimensions: '10x10x10' } },
            { productId: 'Prod-2', name: 'Rice Bag 10Kg', sellerId: sellers[1]._id, sellingPrice: 500, attributes: { weight: 10, dimensions: '1000x800x500' } },
            { productId: 'Prod-3', name: 'Sugar Bag 25kg', sellerId: sellers[2]._id, sellingPrice: 700, attributes: { weight: 25, dimensions: '1000x900x600' } }
        ]);
        console.log('Products seeded.');

        console.log('✅ All dummy data successfully seeded!');
        process.exit();
    } catch (error) {
        console.error('❌ Error with seeding data: ', error);
        process.exit(1);
    }
};

seedData();