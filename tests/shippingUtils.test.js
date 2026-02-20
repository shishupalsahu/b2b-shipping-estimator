const { calculateDistance, calculateShippingCost } = require('../utils/shippingUtils');

describe('Shipping Utilities - Business Logic Tests', () => {

    describe('calculateDistance', () => {
        it('should calculate the distance between two identical points as 0', () => {
            const distance = calculateDistance(12.99, 37.92, 12.99, 37.92);
            expect(distance).toBe(0);
        });

        it('should return a positive number for two different coordinates', () => {
            // Testing distance from BLR to MUMB dummy coordinates
            const distance = calculateDistance(12.99999, 37.923273, 11.99999, 27.923273);
            expect(distance).toBeGreaterThan(0);
        });
    });

    describe('calculateShippingCost', () => {
        it('should calculate Standard shipping correctly for Mini Van (Distance < 100km)', () => {
            // Distance: 50km, Weight: 1kg, Speed: standard
            // Formula: 10 (base) + (3 Rs * 50km * 1kg) = 160
            const cost = calculateShippingCost(50, 1, 'standard');
            expect(cost).toBe(160);
        });

        it('should calculate Express shipping correctly for Truck (Distance between 100km - 500km)', () => {
            // Distance: 200km, Weight: 2kg, Speed: express
            // Formula: 10 (base) + (2 Rs * 200km * 2kg) + (1.2 Rs * 2kg express fee) = 812.4
            const cost = calculateShippingCost(200, 2, 'express');
            expect(cost).toBe(812.4);
        });

        it('should calculate Standard shipping correctly for Aeroplane (Distance > 500km)', () => {
            // Distance: 600km, Weight: 10kg, Speed: standard
            // Formula: 10 (base) + (1 Rs * 600km * 10kg) = 6010
            const cost = calculateShippingCost(600, 10, 'standard');
            expect(cost).toBe(6010);
        });
    });

});