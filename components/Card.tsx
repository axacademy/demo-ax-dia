import React from 'react';

interface CardProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className = '', style }) => {
  return (
    <div style={style} className={`bg-slate-800/60 rounded-xl border border-slate-700 backdrop-blur-sm p-6 sm:p-8 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
