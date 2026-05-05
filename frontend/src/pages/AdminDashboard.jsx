import React, { useState, useEffect } from 'react'
import { shopService } from '../services/api'
const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  useEffect(() => { fetchPending(); }, []);
  const fetchPending = async () => {
    const res = await shopService.getPending();
    setRequests(res.data);
  };
  const handleStatus = async (id, status) => {
    await shopService.updateStatus(id, status);
    fetchPending();
  };
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h2 className="text-3xl font-bold mb-10">Admin Approval Panel</h2>
      <div className="glass-card">
        {requests.length === 0 ? <p>No pending shop requests.</p> : (
          requests.map(r => (
            <div key={r.id} className="flex justify-between items-center p-4 border-b border-glass-border">
              <div>
                <p className="font-bold">{r.name}</p>
                <p className="text-xs text-text-muted">{r.category} • {r.location}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleStatus(r.id, 'APPROVED')} className="btn btn-primary btn-sm bg-success">Approve</button>
                <button onClick={() => handleStatus(r.id, 'REJECTED')} className="btn btn-primary btn-sm bg-error">Reject</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default AdminDashboard;
