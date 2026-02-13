import { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export default function GlowButton({ 
  children, 
  onClick, 
  className = '',
  variant = 'primary'
}: GlowButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`glow-button ${variant} ${className}`}
    >
      {children}
    </button>
  );
}
