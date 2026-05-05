import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import shopService from '../services/shopService';
import { Store, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

const CreateShopPage = () => {
  const [formData, setFormData] = useState({ name: '', category: '', location: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      await shopService.createShop(formData);
      setSuccess(true);
      setFormData({ name: '', category: '', location: '' });

      // Stay on page for 2 seconds to show success before redirecting
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      setError("Unable to save shop. Please check your network or backend console.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in py-10">
      <button onClick={() => navigate('/')} className="btn btn-secondary btn-sm mb-8">
        <ArrowLeft size={16} /> Back to Directory
      </button>

      <div className="card-container">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl mx-auto flex items-center justify-center mb-4">
            <Store className="text-primary" size={32} />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Open New Shop</h1>
          <p className="text-text-muted mt-2">Fill in the details to register your business.</p>
        </div>

        {success && (
          <div className="success-alert flex items-center justify-center gap-2 mb-8">
            <CheckCircle2 size={20} />
            <span>Registration Successful! Redirecting...</span>
          </div>
        )}
        
        {error && (
          <div className="error-alert flex items-center justify-center gap-2 mb-8">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="form-group">
            <label htmlFor="name">Business Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Starbucks, H&M"
              value={formData.name}
              onChange={handleInputChange}
              required
              disabled={isSubmitting || success}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Store Category</label>
            <input
              type="text"
              id="category"
              name="category"
              placeholder="e.g. Apparel, Food, Electronics"
              value={formData.category}
              onChange={handleInputChange}
              required
              disabled={isSubmitting || success}
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Floor / Level</label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="e.g. Ground Floor, Level 2"
              value={formData.location}
              onChange={handleInputChange}
              disabled={isSubmitting || success}
            />
          </div>

          <button 
            type="submit" 
            className="submit-btn h-14"
            disabled={isSubmitting || success}
          >
            {isSubmitting ? "Registering Business..." : "Create Shop"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateShopPage;
