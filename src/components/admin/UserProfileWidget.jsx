// src/components/Admin/UserProfileWidget.jsx
import React from 'react';
import { Cog6ToothIcon } from '@heroicons/react/24/outline'; // Assuming Heroicons

export default function UserProfileWidget({ user }) {
  return (
    <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-white">
      {/* Left: Name and Role */}
      <div className="flex flex-col">
        <span className="text-sm font-bold text-gray-900">
            {user?.name || 'Kristin Watson'}
        </span>
        <span className="text-xs font-medium text-gray-500">
            {user?.role || 'Admin'}
        </span>
      </div>

      {/* Right: Avatar and Settings */}
      <div className="flex items-center gap-3">
        <img
          src={user?.avatar || "https://i.pravatar.cc/150?u=a042581f4e29026024d"}
          alt="Profile"
          className="h-10 w-10 rounded-full object-cover border border-gray-200"
        />
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <Cog6ToothIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}