import React from 'react';

export const UserIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" fill="currentColor" />
    <path d="M20 20C20 16.6863 16.4183 14 12 14C7.58172 14 4 16.6863 4 20H20Z" fill="currentColor" />
  </svg>
);

export const SparksIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.5 9.5H22L16 14L18 22L12 17.5L6 22L8 14L2 9.5H9.5L12 2Z" fill="url(#sparks_gradient)" />
    <defs>
      <linearGradient id="sparks_gradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ff4a4a" />
        <stop offset="1" stopColor="#ff2a2a" />
      </linearGradient>
    </defs>
  </svg>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor" />
  </svg>
);

export const LoadingIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <div className={`flex space-x-1 ${className}`}>
        <div className="w-1 h-1 bg-sparks-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-1 h-1 bg-sparks-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-1 h-1 bg-sparks-gray-400 rounded-full animate-bounce"></div>
    </div>
);