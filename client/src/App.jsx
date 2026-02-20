import { useState } from 'react';
import axios from 'axios';
import './App.css'; // <-- Importing our new styles!

function App() {
  const [formData, setFormData] = useState({
    sellerId: 'Sell-1',
    customerId: 'Cust-123',
    deliverySpeed: 'standard',
    weight: 1
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateShipping = async (e) => {
    e.preventDefault();
    setResult(null);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/v1/shipping-charge/calculate', formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong connecting to the server.');
    }
  };

  return (
    <div className="app-container">
      <h2 className="app-title">B2B Shipping Estimator</h2>
      
      <form onSubmit={calculateShipping}>
        <div className="form-group">
          <label className="form-label">Seller ID</label>
          <input type="text" name="sellerId" className="form-input" value={formData.sellerId} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label className="form-label">Customer ID</label>
          <input type="text" name="customerId" className="form-input" value={formData.customerId} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">Weight (kg)</label>
          <input type="number" name="weight" step="0.1" className="form-input" value={formData.weight} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">Delivery Speed</label>
          <select name="deliverySpeed" className="form-select" value={formData.deliverySpeed} onChange={handleChange}>
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">
          Calculate Shipping
        </button>
      </form>

      {error && (
        <div className="alert-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div className="alert-success">
          <h3>Estimation Complete</h3>
          <p className="price-text">₹{result.shippingCharge}</p>
          <p className="warehouse-text">Drop-off at <b>{result.nearestWarehouse.warehouseName}</b></p>
        </div>
      )}
    </div>
  );
}

export default App;