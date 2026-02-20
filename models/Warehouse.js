const mongoose = require('mongoose');

const warehouseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        // This is the GeoJSON format required by MongoDB for spatial queries
        type: {
            type: String,
            enum: ['Point'], 
            required: true,
            default: 'Point'
        },
        coordinates: {
            type: [Number], // Note: Must be [longitude, latitude]
            required: true
        }
    }
}, { timestamps: true });

// This index is the magic that allows us to search "what is nearest to this point?"
warehouseSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Warehouse', warehouseSchema);