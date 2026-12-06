import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { socket } from '../socket';

export default function CustomerDashboard() {
  const [bookings, setBookings] = useState([]);
  const [serviceName, setServiceName] = useState('');
  const [amount, setAmount] = useState('');
  const token = JSON.parse(localStorage.getItem('sahulat_user'))?.token;

  useEffect(() => {
    fetchBookings();
    socket.on('newBooking', (booking) => {
      setBookings(prev => [booking, ...prev]);
    });
    return () => socket.off('newBooking');
  }, []);

  const fetchBookings = async () => {
    const res = await fetch('http://localhost:5000/api/bookings', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) setBookings(data);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ serviceName, amount: Number(amount) })
    });
    if (res.ok) {
      setServiceName('');
      setAmount('');
      fetchBookings();
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Customer Dashboard</h2>
        <form onSubmit={handleBooking} className="bg-white p-4 rounded shadow mb-6 flex gap-4">
          <input type="text" placeholder="Service Name (e.g., Plumber)" className="p-2 border rounded flex-1" value={serviceName} onChange={e => setServiceName(e.target.value)} required />
          <input type="number" placeholder="Amount" className="p-2 border rounded w-32" value={amount} onChange={e => setAmount(e.target.value)} required />
          <button type="submit" className="bg-green-600 text-white px-4 rounded">Book Service</button>
        </form>
        <h3 className="text-xl font-semibold mb-2">My Bookings</h3>
        <div className="bg-white rounded shadow divide-y">
          {bookings.map(b => (
            <div key={b._id} className="p-4 flex justify-between items-center">
              <div>
                <p className="font-bold">{b.serviceName}</p>
                <p className="text-sm text-gray-500">Tracking ID: {b.trackingId}</p>
              </div>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded">{b.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}