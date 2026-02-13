import { useState } from 'react';
import BreathingOrb from '../components/BreathingOrb';
import TimerSelector from '../components/TimerSelector';
import GlowButton from '../components/GlowButton';
import { Play, Pause, Sparkles } from 'lucide-react';

interface BreathingScreenProps {
  onNavigateToGuided: () => void;
}

export default function BreathingScreen({ onNavigateToGuided }: BreathingScreenProps) {
  const [selectedMinutes, setSelectedMinutes] = useState(3);
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="breathing-screen">
      <div className="breathing-blur-bg" />
      
      <div className="breathing-content">
        <h2 className="breathing-title">Breathing Exercise</h2>

        <div className="breathing-orb-section">
          <BreathingOrb isActive={isActive} />
        </div>

        <div className="breathing-controls">
          <TimerSelector 
            selectedMinutes={selectedMinutes} 
            onSelect={setSelectedMinutes} 
          />

          <button 
            onClick={() => setIsActive(!isActive)}
            className="breathing-toggle"
          >
            {isActive ? (
              <>
                <Pause className="control-icon" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="control-icon" />
                <span>Start</span>
              </>
            )}
          </button>

          <GlowButton onClick={onNavigateToGuided} variant="secondary" className="guided-nav-button">
            <Sparkles className="control-icon" />
            <span>Guided Sessions</span>
          </GlowButton>
        </div>
      </div>
    </div>
  );
}
