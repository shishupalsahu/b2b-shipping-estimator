const mongoose = require('mongoose');

const sellerSchema = new mongoose.Schema({
    sellerId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: {
            type: String,
            enum: ['Point'], 
            required: true,
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    }
}, { timestamps: true });

// Index for finding the nearest warehouse to this seller
sellerSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Seller', sellerSchema);