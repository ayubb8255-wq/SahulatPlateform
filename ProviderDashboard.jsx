import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function ProviderDashboard() {
  const [file, setFile] = useState(null);
  const token = JSON.parse(localStorage.getItem('sahulat_user'))?.token;

  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('document', file);

    const res = await fetch('http://localhost:5000/api/provider/upload-docs', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
    const data = await res.json();
    alert(data.message);
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Provider Dashboard</h2>
        <form onSubmit={handleUpload} className="bg-white p-4 rounded shadow">
          <label className="block mb-2 font-semibold">Upload Verification Document (CNIC/License):</label>
          <input type="file" className="mb-4" onChange={e => setFile(e.target.files[0])} required />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>
        </form>
      </div>
    </div>
  );
}