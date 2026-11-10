import React from 'react';

const colors = [
  'bg-blue-600 text-white',
  'bg-emerald-600 text-white',
  'bg-violet-600 text-white',
  'bg-amber-600 text-white',
  'bg-rose-600 text-white',
  'bg-indigo-600 text-white',
];

export const Avatar = ({ name = 'User', size = 'md', className = '' }) => {
  const initials = name
    ? name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  // Deterministic color based on name
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colorClass = colors[Math.abs(hash) % colors.length];

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-xs font-semibold',
    lg: 'w-10 h-10 text-sm font-semibold',
  };

  return (
    <div
      title={name}
      className={`inline-flex items-center justify-center rounded-full select-none shadow-sm ${sizeClasses[size] || sizeClasses.md} ${colorClass} ${className}`}
    >
      {initials}
    </div>
  );
};

