import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Home = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/shops');
      setShops(response.data);
    } catch (error) {
      console.error("Error fetching shops:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <h1 className="page-title">Available Shops</h1>
      
      {loading ? (
        <div className="empty-state">Loading shops...</div>
      ) : shops.length === 0 ? (
        <div className="empty-state">
          <p>No shops found. Be the first to create one!</p>
        </div>
      ) : (
        <div className="shop-grid">
          {shops.map(shop => (
            <div key={shop.id} className="shop-card">
              <h3>{shop.name}</h3>
              <span className="shop-category">{shop.category}</span>
              <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#64748b' }}>
                {shop.location || 'Central Mall, Ground Floor'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
