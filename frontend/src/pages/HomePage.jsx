import React, { useState, useEffect } from 'react';
import shopService from '../services/shopService';
import { Store, Tag, MapPin, AlertCircle, Loader2 } from 'lucide-react';

const HomePage = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadShops();
  }, []);

  const loadShops = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await shopService.getAllShops();
      setShops(data);
    } catch (err) {
      setError("Cannot connect to backend. Please make sure your Spring Boot app is running on port 8080.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">Mall Directory</h1>
        <button onClick={loadShops} className="btn btn-secondary btn-sm">Refresh List</button>
      </div>

      {error && (
        <div className="error-alert flex items-center gap-3">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-text-muted gap-4">
          <Loader2 className="animate-spin" size={48} />
          <p>Fetching the latest shops...</p>
        </div>
      ) : shops.length === 0 ? (
        <div className="glass-card text-center py-20">
          <Store className="mx-auto text-text-muted mb-6" size={64} />
          <h2 className="text-2xl font-bold mb-2">No Shops Registered</h2>
          <p className="text-text-muted mb-8">Be the first to open a store in our mall!</p>
          <a href="/create" className="btn btn-primary">Open a Shop Now</a>
        </div>
      ) : (
        <div className="shop-grid">
          {shops.map((shop) => (
            <div 
              key={shop.id} 
              className="shop-card animate-fade-in cursor-pointer"
              onClick={() => window.location.href = `/shop/${shop.id}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Store size={24} />
                </div>
                <span className={`badge ${shop.status === 'APPROVED' ? 'badge-success' : 'badge-pending'}`}>
                  {shop.status || 'PENDING'}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">{shop.name}</h3>
              <div className="space-y-3 mt-4">
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Tag size={16} className="text-primary" />
                  <span className="font-semibold uppercase tracking-wider text-[10px] bg-surface px-2 py-0.5 rounded-md">
                    {shop.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <MapPin size={16} />
                  <span>{shop.location || 'Central Wing, Level 1'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
