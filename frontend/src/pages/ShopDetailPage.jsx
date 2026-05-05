import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import shopService from '../services/shopService';
import { 
  Store, Tag, MapPin, Users, Package, 
  Trash2, ArrowLeft, Plus, CheckCircle2, 
  Clock, Shield, User, Briefcase, Mail 
} from 'lucide-react';

const ShopDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    fetchShop();
  }, [id]);

  const fetchShop = async () => {
    try {
      const data = await shopService.getShopById(id);
      setShop(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load shop details.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this shop?")) {
      await shopService.deleteShop(id);
      navigate('/');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin text-primary"><Store size={48}/></div></div>;
  if (!shop) return <div className="text-center py-20">Shop not found.</div>;

  return (
    <div className="animate-fade-in py-10">
      <div className="flex justify-between items-center mb-8">
        <button onClick={() => navigate('/')} className="btn btn-secondary btn-sm flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Mall
        </button>
        <button onClick={handleDelete} className="btn btn-secondary btn-sm text-error hover:bg-error/10">
          <Trash2 size={16} /> Delete Shop
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        {/* Header Section */}
        <div className="bg-primary/5 p-8 border-b border-glass-border">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20">
              <Store size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight">{shop.name}</h1>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-text-muted">
                <span className="flex items-center gap-1.5"><Tag size={16}/> {shop.category}</span>
                <span className="flex items-center gap-1.5"><MapPin size={16}/> {shop.location || 'Central Wing'}</span>
                <span className={`badge ${shop.status === 'APPROVED' ? 'badge-success' : 'badge-pending'}`}>
                  {shop.status || 'PENDING'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-glass-border px-8">
          <button onClick={() => setActiveTab('details')} className={`px-6 py-4 font-bold transition-all border-b-2 ${activeTab === 'details' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text'}`}>Overview</button>
          <button onClick={() => setActiveTab('employees')} className={`px-6 py-4 font-bold transition-all border-b-2 ${activeTab === 'employees' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text'}`}>Staff ({shop.employees?.length || 0})</button>
          <button onClick={() => setActiveTab('items')} className={`px-6 py-4 font-bold transition-all border-b-2 ${activeTab === 'items' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text'}`}>Products ({shop.products?.length || 0})</button>
        </div>

        <div className="p-8">
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-fade-in">
              <div className="space-y-8">
                <section>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Shield size={20} className="text-primary"/> Store Identification</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface p-4 rounded-xl border border-glass-border">
                      <p className="text-[10px] font-bold text-text-muted uppercase">Primary Key (ID)</p>
                      <p className="text-lg font-bold">#{shop.id}</p>
                    </div>
                    <div className="bg-surface p-4 rounded-xl border border-glass-border">
                      <p className="text-[10px] font-bold text-text-muted uppercase">Lease Status</p>
                      <p className="text-lg font-bold text-success">{shop.leaseStatus || 'ACTIVE'}</p>
                    </div>
                  </div>
                </section>
                <section>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><User size={20} className="text-primary"/> Ownership</h3>
                  <div className="bg-surface p-4 rounded-xl border border-glass-border flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">SO</div>
                    <div>
                      <p className="font-bold">{shop.owner?.username || 'Mall Tenant'}</p>
                      <p className="text-xs text-text-muted">Registered Shop Owner</p>
                    </div>
                  </div>
                </section>
              </div>
              <div className="space-y-8">
                <section>
                  <h3 className="text-xl font-bold mb-4">About the Store</h3>
                  <p className="text-text-muted leading-relaxed">
                    {shop.description || "No description provided for this store. This business is currently operating in our premium shopping mall environment."}
                  </p>
                </section>
                <div className="grid grid-cols-2 gap-4">
                  <StatItem label="Team Size" value={shop.employees?.length || 0} icon={<Users size={16}/>} />
                  <StatItem label="Item Count" value={shop.products?.length || 0} icon={<Package size={16}/>} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'employees' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Manage Staff</h3>
                <AddButton onClick={() => {
                  const name = prompt("Employee Name:");
                  const role = prompt("Role:");
                  if(name && role) {
                    shopService.addEmployee(shop.id, { name, role }).then(fetchShop);
                  }
                }} label="Add Staff" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {shop.employees?.map(emp => (
                  <div key={emp.id} className="bg-surface p-6 rounded-2xl border border-glass-border flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center font-bold">
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold">{emp.name}</p>
                      <p className="text-xs text-text-muted uppercase tracking-widest">{emp.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'items' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Inventory Items</h3>
                <AddButton onClick={() => {
                  const name = prompt("Item Name:");
                  const price = prompt("Price:");
                  if(name && price) {
                    shopService.addItem(shop.id, { name, price }).then(fetchShop);
                  }
                }} label="Add Item" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {shop.products?.map(item => (
                  <div key={item.id} className="bg-surface p-6 rounded-2xl border border-glass-border">
                    <Package className="text-primary mb-4" size={24}/>
                    <h4 className="font-bold text-lg">{item.name}</h4>
                    <p className="text-2xl font-extrabold text-primary mt-2">${item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ label, value, icon }) => (
  <div className="bg-surface p-4 rounded-xl border border-glass-border flex items-center gap-4">
    <div className="text-primary">{icon}</div>
    <div><p className="text-xs text-text-muted">{label}</p><p className="font-bold">{value}</p></div>
  </div>
);

const AddButton = ({ onClick, label }) => (
  <button onClick={onClick} className="btn btn-primary btn-sm flex items-center gap-2">
    <Plus size={16} /> {label}
  </button>
);

export default ShopDetailPage;
