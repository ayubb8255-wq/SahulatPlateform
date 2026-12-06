import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import React from 'react';
export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'customer', adminInviteCode: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignup ? '/api/auth/register' : '/api/auth/login';
    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        login(data);
        if (data.role === 'admin') navigate('/admin');
        else if (data.role === 'provider') navigate('/provider');
        else navigate('/customer');
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">{isSignup ? 'Register' : 'Login'}</h2>
        {isSignup && (
          <>
            <input type="text" placeholder="Name" className="w-full mb-3 p-2 border rounded" onChange={e => setFormData({...formData, name: e.target.value})} required />
            <select className="w-full mb-3 p-2 border rounded" onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="customer">Customer</option>
              <option value="provider">Provider</option>
              <option value="admin">Admin</option>
            </select>
            {formData.role === 'admin' && (
              <input type="text" placeholder="Admin Invite Code" className="w-full mb-3 p-2 border rounded" onChange={e => setFormData({...formData, adminInviteCode: e.target.value})} required />
            )}
          </>
        )}
        <input type="email" placeholder="Email" className="w-full mb-3 p-2 border rounded" onChange={e => setFormData({...formData, email: e.target.value})} required />
        <input type="password" placeholder="Password" className="w-full mb-3 p-2 border rounded" onChange={e => setFormData({...formData, password: e.target.value})} required />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">{isSignup ? 'Register' : 'Login'}</button>
        <p className="mt-4 text-center cursor-pointer text-blue-500" onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? 'Already have an account? Login' : "Don't have an account? Register"}
        </p>
      </form>
    </div>
  );
}