# B2B E-Commerce Shipping Charge Estimator

This is a full-stack MERN application built to calculate shipping charges for delivering products in a B2B e-commerce marketplace (like Kirana stores). It calculates the nearest drop-off warehouse for a seller using MongoDB Geospatial queries and estimates shipping costs based on distance, transport mode, and delivery speed.

## 🚀 Features

- **Geospatial Queries:** Utilizes MongoDB's `$nearSphere` and GeoJSON formats to instantly locate the nearest warehouse to a seller.
- **Haversine Formula:** Accurately calculates the great-circle distance between coordinates (Warehouse to Customer) to determine shipping costs.
- **In-Memory Caching:** Implements `node-cache` on the nearest warehouse API to reduce database hits and improve response times.
- **Unit Testing:** Includes a Jest test suite to validate the core mathematical business logic.
- **React Dashboard:** A clean frontend interface to visualize end-to-end shipping estimations.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Frontend:** React.js, Vite, Axios
- **Tools/Libraries:** Jest (Testing), NodeCache (Caching), dotenv, CORS

---

## ⚙️ Installation & Setup

### 1. Backend Setup
1. Open your terminal in the root folder.
2. Install dependencies:
   ```bash
   npm install
3. Create a .env file in the root directory and add your MongoDB URI:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
4. Seed the Database (Important: Run this to populate dummy data):

Bash
node seed.js
5. Start the backend server:

Bash
npm run dev

### 2. Frontend Setup
1. Open a new terminal and navigate to the client folder:

Bash
cd client
2. Install dependencies:

Bash
npm install
3. Start the React development server:

Bash
npm run dev
### 3. Running Unit Tests
To run the Jest test suite for the business logic, run the following command in the root directory:

Bash
npm test

----------------------------------------------------
📡 API Endpoints

1. Get Nearest Warehouse
Finds the closest warehouse for a seller to drop off a product.

URL: GET /api/v1/warehouse/nearest

Query Params: sellerId, productId

Note: Responses are cached for faster subsequent lookups.

2. Get Shipping Charge
Calculates shipping charge based on distance from the warehouse to the customer.

URL: GET /api/v1/shipping-charge

Query Params: warehouseId, customerId, deliverySpeed (standard/express), weight (optional, defaults to 1kg)

3. Calculate End-to-End Shipping (Post)
Combines the logic of finding the nearest warehouse and calculating the total shipping cost.

URL: POST /api/v1/shipping-charge/calculate

Body:

JSON
{
  "sellerId": "Sell-1",
  "customerId": "Cust-123",
  "deliverySpeed": "express",
  "weight": 2.5
}

### You are officially done! 🏆

Make sure to remove your actual `MONGO_URI` from the `.env` file before zipping up the folder to send it to the recruiter (or if you are uploading it to GitHub, make sure `.env` is in your `.gitignore` file so your database password isn't public).

**Would you like any advice on how to structure your submission email to the recruiter, or are you all set to submit your masterpiece?**