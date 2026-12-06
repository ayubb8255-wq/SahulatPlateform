import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalBookings: 0, pendingProviders: [] });
  const token = JSON.parse(localStorage.getItem('sahulat_user'))?.token;

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await fetch('http://localhost:5000/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) setStats(data);
  };

  const handleVerify = async (id, status) => {
    const res = await fetch(`http://localhost:5000/api/admin/verify-provider/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    });
    if (res.ok) fetchStats();
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow">Total Users: {stats.totalUsers}</div>
          <div className="bg-white p-4 rounded shadow">Total Bookings: {stats.totalBookings}</div>
        </div>
        <h3 className="text-xl font-semibold mb-2">Pending Providers</h3>
        <div className="bg-white rounded shadow divide-y">
          {stats.pendingProviders?.map(p => (
            <div key={p._id} className="p-4 flex justify-between items-center">
              <div>
                <p className="font-bold">{p.name}</p>
                <p className="text-sm text-gray-500">{p.email}</p>
                {p.documentsUrl && <a href={p.documentsUrl} target="_blank" rel="noreferrer" className="text-blue-500 underline text-sm">View Document</a>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleVerify(p._id, 'approved')} className="bg-green-600 text-white px-3 py-1 rounded">Approve</button>
                <button onClick={() => handleVerify(p._id, 'rejected')} className="bg-red-600 text-white px-3 py-1 rounded">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}