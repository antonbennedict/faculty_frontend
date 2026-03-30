import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ links }) {
  const { logout, user } = useAuth();

  return (
    <div className="w-72 h-screen bg-white border-r border-slate-200 flex flex-col p-6 sticky top-0">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">C</div>
        <span className="text-xl font-black text-slate-800 tracking-tight">CIT-Eval</span>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
              isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {link.icon} {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm"></div>
          <div>
            <p className="text-sm font-bold text-slate-800 truncate w-32">{user?.name || 'User Name'}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
          </div>
        </div>
        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 font-bold hover:bg-red-50 rounded-xl transition-colors">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
}