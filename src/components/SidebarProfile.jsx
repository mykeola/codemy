import React from 'react';
import { Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SidebarProfile = ({ isOpen }) => {
  const { user, logout } = useAuth();

  // Fallback values prevents crash if user is loading
  const name = user?.name || 'Admin User';
  const role = user?.role === 'super_admin' ? 'Super Admin' : 'Administrator';
  const avatar = user?.avatar || `https://ui-avatars.com/api/?name=${name}&background=random`;

  return (
    <div className={`flex items-center ${isOpen ? 'justify-between' : 'justify-center'} p-4 border-t border-slate-100 mt-auto bg-white`}>
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/150?u=admin"
          alt="Profile"
          className="h-10 w-10 rounded-full object-cover border border-slate-200"
        />
        
        {/* Hide text if sidebar is closed */}
        {isOpen && (
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-bold text-slate-700 whitespace-nowrap">
              {name}
            </span>
            <span className="text-xs font-medium text-slate-400">
              {role}
            </span>
          </div>
        )}
      </div>

      {/* Hide settings icon if sidebar is closed (or center it if you prefer) */}
      {isOpen && (
        <button className="text-slate-400 hover:text-primary transition-colors">
          <Settings size={20} />
        </button>
      )}

      {/* Logout Button */}
      {isOpen && (
        <button 
            onClick={logout} 
            className="text-slate-400 hover:text-red-500 transition-colors p-1" 
            title="Logout"
        >
          <LogOut size={18} />
        </button>
      )}
    </div>
  );
};

export default SidebarProfile;