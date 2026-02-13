import { useEffect, useState } from 'react';

interface BreathingOrbProps {
  isActive?: boolean;
}

export default function BreathingOrb({ isActive = true }: BreathingOrbProps) {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  useEffect(() => {
    if (!isActive) return;

    const cycle = () => {
      // Inhale: 4s
      setPhase('inhale');
      setTimeout(() => {
        // Hold: 2s
        setPhase('hold');
        setTimeout(() => {
          // Exhale: 4s
          setPhase('exhale');
          setTimeout(cycle, 4000);
        }, 2000);
      }, 4000);
    };

    cycle();
  }, [isActive]);

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
    }
  };

  return (
    <div className="breathing-orb-container">
      <div className={`breathing-orb ${phase}`}>
        <div className="orb-inner" />
        <div className="orb-glow" />
      </div>
      <p className="breathing-instruction">{getPhaseText()}</p>
    </div>
  );
}
