// src/Button.tsx
import React from 'react';

interface ButtonProps {
  text: string;
  onClick: () => void;
}

function Button({ text, onClick }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      style={{
        padding: '12px 24px',
        fontSize: '16px',
        backgroundColor: '#667eea',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        marginTop: '20px',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#5568d3';
        e.currentTarget.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#667eea';
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {text}
    </button>
  );
}

export default Button;