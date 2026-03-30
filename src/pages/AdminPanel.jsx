import { useState } from 'react';
import api from '../api/axios';
import { Upload, Users, Calendar, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminPanel() {
  const { logout } = useAuth();
  const [file, setFile] = useState(null);

  const handleUpload = async (type) => {
    if (!file) return alert("Select a file first");
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      await api.post(`/admin/upload/${type}`, formData);
      alert(`${type} list updated successfully!`);
    } catch (err) {
      alert("Upload failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-10 text-indigo-400">Admin Central</h2>
        <nav className="space-y-4">
          <div className="flex items-center gap-3 text-slate-300 cursor-pointer hover:text-white"><Users size={20}/> Users</div>
          <div className="flex items-center gap-3 text-slate-300 cursor-pointer hover:text-white"><Calendar size={20}/> Windows</div>
          <button onClick={logout} className="flex items-center gap-3 text-red-400 mt-10"><LogOut size={20}/> Logout</button>
        </nav>
      </div>

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8 text-slate-800">System Management</h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-700">
              <Upload size={18} className="text-indigo-600"/> Import Student CSV
            </h3>
            <input 
              type="file" 
              accept=".csv"
              onChange={(e) => setFile(e.target.files[0])}
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <button 
              onClick={() => handleUpload('students')}
              className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 w-full transition"
            >
              Upload Student List
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-4 text-slate-700">Evaluation Control</h3>
            <p className="text-sm text-slate-500 mb-4">Set the start and end date for student evaluations.</p>
            <div className="space-y-3">
              <input type="date" className="w-full border p-2 rounded-lg" />
              <input type="date" className="w-full border p-2 rounded-lg" />
              <button className="w-full bg-slate-800 text-white py-2 rounded-lg">Set Active Window</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}