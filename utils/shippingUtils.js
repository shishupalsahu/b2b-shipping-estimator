// Function to calculate the great-circle distance between two points on the Earth
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in km
    
    return distance;
};

// Function to calculate the final shipping cost
const calculateShippingCost = (distance, totalWeight, deliverySpeed) => {
    let transportRatePerKmPerKg = 0;

    // 1. Determine Transport Mode Rate
    if (distance > 500) {
        transportRatePerKmPerKg = 1; // Aeroplane
    } else if (distance > 100) {
        transportRatePerKmPerKg = 2; // Truck
    } else {
        transportRatePerKmPerKg = 3; // Mini Van
    }

    // Calculated shipping charge on items (Transport Rate * Distance * Weight)
    const baseShippingCharge = transportRatePerKmPerKg * distance * totalWeight;

    // 2. Add standard courier charge
    let totalCharge = 10 + baseShippingCharge;

    // 3. Add Express charges if applicable
    if (deliverySpeed.toLowerCase() === 'express') {
        totalCharge += (1.2 * totalWeight);
    }

    // Return rounded to 2 decimal places
    return parseFloat(totalCharge.toFixed(2));
};

module.exports = {
    calculateDistance,
    calculateShippingCost
};