import React from 'react';

export function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-card" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}