import React, { useState, useEffect } from 'react'
import { 
  Plus, Trash2, Edit3, Package, Users, BarChart3, 
  Store, CheckCircle2, UserCircle2, AlertCircle, 
  ChevronRight, Save, X, Phone, Mail, MapPin, 
  Settings as SettingsIcon, LogOut, Briefcase
} from 'lucide-react'
import { shopService, productService, employeeService, customerService } from '../services/api'

const ShopDashboard = ({ user }) => {
  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  
  // Edit States
  const [editingItem, setEditingItem] = useState(null); // { type, data }
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => { 
    fetchAll(); 
  }, [user.id]);

  const fetchAll = async () => {
    try {
      const res = await shopService.getByOwner(user.id);
      if (res.data) {
        setShop(res.data);
        if (res.data.status === 'APPROVED') {
          const [p, e, c] = await Promise.all([
            productService.getByShop(res.data.id),
            employeeService.getByShop(res.data.id),
            customerService.getByShop(res.data.id)
          ]);
          setProducts(p.data); setEmployees(e.data); setCustomers(c.data);
        }
      }
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const handleCreateShop = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const data = { 
        name: e.target.name.value, 
        category: e.target.category.value, 
        location: e.target.location.value, 
        description: e.target.description.value,
        owner: { id: user.id } 
      };
      await shopService.request(data);
      fetchAll();
    } catch (err) { alert("Action failed."); } finally { setIsProcessing(false); }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm(`Delete this ${type}?`)) return;
    try {
      if (type === 'product') await productService.delete(id);
      if (type === 'employee') await employeeService.delete(id);
      if (type === 'customer') await customerService.delete(id);
      fetchAll();
    } catch (err) { alert("Delete failed."); }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const { type, data } = editingItem;
      const formData = new FormData(e.target);
      const updatedData = Object.fromEntries(formData);
      
      if (type === 'product') await productService.update(data.id, updatedData);
      if (type === 'employee') await employeeService.update(data.id, updatedData);
      if (type === 'shop') await shopService.update(data.id, updatedData);
      
      setEditingItem(null);
      fetchAll();
    } catch (err) { alert("Update failed."); } finally { setIsProcessing(false); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div></div>;

  if (!shop) return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass-card max-w-lg w-full p-10 animate-fade-in">
        <h2 className="text-3xl font-bold mb-2">Build Your Shop</h2>
        <p className="text-text-muted mb-8">Start your journey in the digital mall.</p>
        <form onSubmit={handleCreateShop} className="space-y-4">
          <input name="name" placeholder="Shop Name" required />
          <input name="category" placeholder="Business Category" required />
          <input name="location" placeholder="Floor / Zone" required />
          <textarea name="description" placeholder="Brief Description" rows="3" />
          <button className="btn btn-primary w-full py-4" disabled={isProcessing}>{isProcessing ? 'Processing...' : 'Launch Shop'}</button>
        </form>
      </div>
    </div>
  );

  if (shop.status === 'PENDING') return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div className="glass-card p-12 max-w-md animate-fade-in">
        <AlertCircle className="mx-auto text-accent mb-6" size={64} />
        <h2 className="text-3xl font-bold mb-4">Under Review</h2>
        <p className="text-text-muted mb-8">Admin is reviewing <strong>{shop.name}</strong>. Use the Admin panel to approve it manually.</p>
        <button onClick={() => window.location.href = '/admin'} className="btn btn-secondary">Go to Admin Panel</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background text-text">
      {/* Sidebar */}
      <aside className="w-72 bg-sidebar border-r border-glass-border hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20"><Store size={22}/></div>
            <span className="text-xl font-bold">MallHub</span>
          </div>
          <nav className="space-y-2">
            <SidebarLink active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<BarChart3 size={20}/>} label="Overview" />
            <SidebarLink active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} icon={<Package size={20}/>} label="Products" />
            <SidebarLink active={activeTab === 'staff'} onClick={() => setActiveTab('staff')} icon={<Users size={20}/>} label="Team Members" />
            <SidebarLink active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} icon={<UserCircle2 size={20}/>} label="Customers" />
            <SidebarLink active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<SettingsIcon size={20}/>} label="Shop Profile" />
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-glass-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center text-xs font-bold">SO</div>
            <div><p className="text-sm font-bold">{user.username}</p><p className="text-[10px] text-text-muted">Shop Owner</p></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-extrabold mb-2">{shop.name}</h1>
            <div className="flex items-center gap-3 text-sm text-text-muted">
              <span className="flex items-center gap-1"><MapPin size={14}/> {shop.location}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Tag size={14}/> {shop.category}</span>
            </div>
          </div>
          <span className="badge badge-success">Live Status</span>
        </header>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
            <StatCard label="Total Products" value={products.length} icon={<Package className="text-primary"/>} trend="+12% this month" />
            <StatCard label="Total Staff" value={employees.length} icon={<Users className="text-secondary"/>} trend="Full Team" />
            <StatCard label="Member Count" value={customers.length} icon={<UserCircle2 className="text-accent"/>} trend="+5 New" />
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Inventory Management</h2>
              <button onClick={() => setEditingItem({ type: 'product', data: {} })} className="btn btn-primary"><Plus size={18}/> New Product</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p.id} className="glass-card p-6 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl">📦</div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingItem({ type: 'product', data: p })} className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-colors"><Edit3 size={18}/></button>
                      <button onClick={() => handleDelete('product', p.id)} className="p-2 hover:bg-error/10 text-text-muted hover:text-error rounded-lg transition-colors"><Trash2 size={18}/></button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{p.name}</h3>
                  <p className="text-sm text-text-muted mb-4">{p.description || 'No description'}</p>
                  <div className="mt-auto flex justify-between items-center pt-4 border-t border-glass-border">
                    <span className="text-xl font-extrabold text-primary">${p.price}</span>
                    <span className="text-xs font-bold uppercase text-text-muted">Stock: {p.stockQuantity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'staff' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Team Members</h2>
              <button onClick={() => setEditingItem({ type: 'employee', data: {} })} className="btn btn-primary"><Plus size={18}/> Add Member</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {employees.map(e => (
                <div key={e.id} className="glass-card p-6 flex items-center gap-6">
                  <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center text-2xl font-bold">{e.name.charAt(0)}</div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold">{e.name}</h3>
                    <p className="text-sm text-text-muted uppercase tracking-widest flex items-center gap-2"><Briefcase size={12}/> {e.role}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingItem({ type: 'employee', data: e })} className="btn btn-secondary p-3"><Edit3 size={18}/></button>
                    <button onClick={() => handleDelete('employee', e.id)} className="btn btn-secondary p-3 text-error"><Trash2 size={18}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-fade-in">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Shop Profile</h2>
              <button onClick={() => setEditingItem({ type: 'shop', data: shop })} className="btn btn-primary"><Edit3 size={18}/> Edit Profile</button>
            </div>
            <div className="glass-card p-10 space-y-8">
              <div><p className="text-xs font-bold uppercase text-text-muted mb-2">Description</p><p className="leading-relaxed text-lg">{shop.description || 'Tell people about your shop...'}</p></div>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-glass-border">
                <div><p className="text-xs font-bold uppercase text-text-muted mb-2">Contact Info</p><p className="flex items-center gap-2"><Phone size={14}/> {shop.contactInfo || 'Not Set'}</p></div>
                <div><p className="text-xs font-bold uppercase text-text-muted mb-2">Location</p><p className="flex items-center gap-2"><MapPin size={14}/> {shop.location}</p></div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Unified Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-md bg-background/80">
          <div className="glass-card max-w-md w-full p-8 shadow-2xl animate-fade-in">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">{editingItem.data.id ? 'Edit' : 'New'} {editingItem.type}</h2>
              <button onClick={() => setEditingItem(null)} className="p-2 hover:bg-white/5 rounded-full"><X/></button>
            </div>
            <form onSubmit={editingItem.data.id ? handleUpdate : async (e) => {
              e.preventDefault(); setIsProcessing(true);
              const updatedData = Object.fromEntries(new FormData(e.target));
              if (editingItem.type === 'product') await productService.add({ ...updatedData, shop: { id: shop.id } });
              if (editingItem.type === 'employee') await employeeService.add({ ...updatedData, shop: { id: shop.id } });
              setEditingItem(null); fetchAll(); setIsProcessing(false);
            }} className="space-y-4">
              {editingItem.type === 'product' && (
                <>
                  <input name="name" defaultValue={editingItem.data.name} placeholder="Product Name" required />
                  <input name="price" defaultValue={editingItem.data.price} placeholder="Price" type="number" step="0.01" required />
                  <input name="stockQuantity" defaultValue={editingItem.data.stockQuantity} placeholder="Stock Quantity" type="number" required />
                  <textarea name="description" defaultValue={editingItem.data.description} placeholder="Description" rows="3" />
                </>
              )}
              {editingItem.type === 'employee' && (
                <>
                  <input name="name" defaultValue={editingItem.data.name} placeholder="Full Name" required />
                  <input name="role" defaultValue={editingItem.data.role} placeholder="Role" required />
                  <input name="contact" defaultValue={editingItem.data.contact} placeholder="Contact Info" />
                </>
              )}
              {editingItem.type === 'shop' && (
                <>
                  <input name="name" defaultValue={editingItem.data.name} placeholder="Shop Name" required />
                  <input name="category" defaultValue={editingItem.data.category} placeholder="Category" required />
                  <input name="location" defaultValue={editingItem.data.location} placeholder="Location" required />
                  <input name="contactInfo" defaultValue={editingItem.data.contactInfo} placeholder="Contact" />
                  <textarea name="description" defaultValue={editingItem.data.description} placeholder="Description" rows="3" />
                </>
              )}
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setEditingItem(null)} className="btn btn-secondary flex-grow">Cancel</button>
                <button className="btn btn-primary flex-grow justify-center" disabled={isProcessing}>{isProcessing ? 'Saving...' : 'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const SidebarLink = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`sidebar-item w-full ${active ? 'active' : ''}`}>{icon} <span>{label}</span></button>
);

const StatCard = ({ label, value, icon, trend }) => (
  <div className="glass-card stat-card">
    <div className="flex justify-between items-start">
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">{icon}</div>
      <span className="text-[10px] font-bold text-success bg-success/10 px-2 py-1 rounded-full">{trend}</span>
    </div>
    <p className="text-3xl font-extrabold mt-4">{value}</p>
    <p className="text-sm text-text-muted">{label}</p>
  </div>
);

export default ShopDashboard;
