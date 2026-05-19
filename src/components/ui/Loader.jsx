import React from 'react';
import { Icon } from '../../lib/icons.jsx';

export function Loader({ label = 'लोड होत आहे...' }) {
  return (
    <div className="flex items-center gap-2 text-[var(--ink-2)]">
      <Icon id="loader" className="ic" />
      <span>{label}</span>
    </div>
  );
}