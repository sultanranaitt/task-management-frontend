import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import { AVAILABLE_USERS } from '../utils/constants';
import { AvatarBadge } from './AvatarBadge';

export const UserSelector: React.FC = () => {
  const { currentUser, setCurrentUser } = useTaskContext();
  const current = AVAILABLE_USERS.find((u) => u.id === currentUser);

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border-l-4 border-blue-500">
      <div className="flex items-center gap-2">
        <svg
          className="w-5 h-5 text-slate-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <span className="text-sm font-medium text-slate-700">Acting as:</span>
      </div>

      <select
        value={currentUser}
        onChange={(e) => setCurrentUser(e.target.value)}
        className="px-3 py-1 border border-slate-300 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer bg-white"
      >
        {AVAILABLE_USERS.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      {current && (
        <div className="hidden md:flex items-center gap-2 ml-2 pl-2 border-l border-slate-300 flex-shrink-0">
          <AvatarBadge name={current.name} size="sm" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-900 truncate">{current.name}</p>
            <p className="text-xs text-slate-500 truncate">{current.email}</p>
          </div>
        </div>
      )}
    </div>
  );
};
