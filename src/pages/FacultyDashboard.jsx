import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MessageSquare, LogOut, TrendingUp } from 'lucide-react';

export default function FacultyDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState([]);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    api.get('/my-stats/').then(res => {
      setStats(res.data.stats);
      setComments(res.data.comments);
    }).catch(() => {
      setStats([{ name: 'Teaching', score: 4.5 }, { name: 'Punctuality', score: 4.8 }, { name: 'Content', score: 4.2 }]);
      setComments(["Very helpful professor!", "Class is always engaging.", "Great materials."]);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-72 bg-white border-r p-8 flex flex-col">
        <h1 className="text-3xl font-black text-indigo-600 mb-12 italic">CIT-EVAL</h1>
        <nav className="flex-1 space-y-4 font-bold text-slate-400">
          <div className="flex items-center gap-3 text-indigo-600 bg-indigo-50 p-4 rounded-2xl"><TrendingUp size={20}/> Overview</div>
        </nav>
        <button onClick={logout} className="flex items-center gap-3 text-red-500 font-bold p-4 hover:bg-red-50 rounded-2xl transition-all"><LogOut size={20}/> Logout</button>
      </aside>

      <main className="flex-1 p-10 overflow-y-auto">
        <header className="mb-12">
          <h2 className="text-4xl font-black text-slate-800">Faculty Dashboard</h2>
          <p className="text-slate-400 font-medium italic">Welcome back, Prof. {user?.username}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 'bold'}} />
                <YAxis hide domain={[0, 5]} />
                <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="score" fill="#4f46e5" radius={[12, 12, 12, 12]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-white flex flex-col justify-center shadow-xl shadow-indigo-100">
            <p className="text-indigo-200 font-bold uppercase tracking-widest text-xs">Total Score</p>
            <h3 className="text-7xl font-black mt-2">4.5</h3>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3"><MessageSquare className="text-indigo-600"/> Anonymous Feedback</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {comments.map((c, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-3xl text-slate-600 italic font-medium border border-transparent hover:border-indigo-100 transition-all">"{c}"</div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}