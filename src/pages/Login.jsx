import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, GraduationCap } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password, role);
      // Force navigation based on the selected role
      navigate(`/${user.role}`);
    } catch (err) {
      alert("Login failed. Make sure your Django server is running.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-mesh p-4">
      <div className="max-w-md w-full glass-card rounded-[2.5rem] p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="bg-indigo-600 w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-800">CIT-Eval</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Faculty Evaluation System</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
          {['student', 'faculty'].map((r) => (
            <button key={r} type="button" onClick={() => setRole(r)} 
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${role === r ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}>
              {r.toUpperCase()}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-slate-400" size={18} />
            <input type="text" placeholder="Username" className="input-primary pl-12" onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-400" size={18} />
            <input type="password" placeholder="Password" className="input-primary pl-12" onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="w-full btn-gradient py-4 rounded-2xl font-black text-lg mt-4">
            SIGN IN AS {role.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}