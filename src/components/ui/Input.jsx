import React from 'react';

export function Input(props) {
  return <input {...props} className={`twk-field ${props.className || ''}`.trim()} />;
}

export function Textarea(props) {
  return <textarea {...props} className={`twk-field ${props.className || ''}`.trim()} />;
}

export function Select(props) {
  return <select {...props} className={`twk-field ${props.className || ''}`.trim()} />;
}