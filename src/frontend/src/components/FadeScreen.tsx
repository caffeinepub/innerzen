import { ReactNode } from 'react';

interface FadeScreenProps {
  children: ReactNode;
}

export default function FadeScreen({ children }: FadeScreenProps) {
  return (
    <div className="fade-screen">
      {children}
    </div>
  );
}
