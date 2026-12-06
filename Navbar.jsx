import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate('/')}>Sahulat Platform</h1>
      {user && (
        <div className="flex items-center gap-4">
          <span>{user.name} ({user.role})</span>
          {user.role === 'customer' && <span className="bg-blue-700 px-3 py-1 rounded">Wallet: Rs. {user.walletBalance}</span>}
          <button onClick={() => { logout(); navigate('/login'); }} className="bg-red-500 px-4 py-1 rounded hover:bg-red-600">Logout</button>
        </div>
      )}
    </nav>
  );
}