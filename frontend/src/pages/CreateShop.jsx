import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CreateShop = () => {
  const [formData, setFormData] = useState({ name: '', category: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(false);
    setError(null);
    setSuccess(false);

    try {
      setLoading(true);
      // Detailed logging for debugging
      console.log("Sending data:", formData);
      
      const response = await axios.post('http://localhost:8080/api/shops', formData);
      
      console.log("Response:", response.data);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err) {
      console.error("Full error object:", err);
      const msg = err.response?.data?.message || err.message || "Unknown error occurred";
      setError(`Failed to create shop: ${msg}`);
      alert(`Error: ${msg}\n\nCheck if your backend is running at http://localhost:8080`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <h1 className="page-title">Register New Shop</h1>
      
      <div className="form-card">
        {success && (
          <div className="success-msg">
            ✨ Shop created successfully! Redirecting...
          </div>
        )}

        {error && (
          <div style={{ background: '#fef2f2', color: '#dc2626', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            ⚠️ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Shop Name</label>
            <input 
              type="text" 
              placeholder="e.g. Blue Tokai" 
              required 
              value={formData.name}
              onChange={(v) => setFormData({...formData, name: v.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label>Category</label>
            <input 
              type="text" 
              placeholder="e.g. Coffee Shop, Bookstore" 
              required 
              value={formData.category}
              onChange={(v) => setFormData({...formData, category: v.target.value})}
            />
          </div>
          
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Shop"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateShop
