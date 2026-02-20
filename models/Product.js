const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    sellerId: {
        type: String, 
        required: true,
        ref: 'Seller' // This links the product back to the Seller model
    },
    sellingPrice: {
        type: Number,
        required: true
    },
    attributes: {
        weight: {
            type: Number, // Storing in kg
            required: true
        },
        dimensions: {
            // We can store dimensions as a string like "10x10x10" or separate numbers.
            // Strings match the prompt's simplicity well.
            type: String, 
            required: true
        }
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);