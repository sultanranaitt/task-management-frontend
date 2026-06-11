import React from 'react';
import { getInitials } from '../utils/helpers';

interface AvatarBadgeProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AvatarBadge: React.FC<AvatarBadgeProps> = ({ name, size = 'md' }) => {
  const sizeConfig = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const colors = [
    'bg-gradient-to-br from-blue-400 to-blue-600',
    'bg-gradient-to-br from-purple-400 to-purple-600',
    'bg-gradient-to-br from-pink-400 to-pink-600',
    'bg-gradient-to-br from-indigo-400 to-indigo-600',
    'bg-gradient-to-br from-cyan-400 to-cyan-600',
  ];

  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div
      className={`${sizeConfig[size]} ${colors[colorIndex]} rounded-full flex items-center justify-center text-white font-semibold`}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
};
