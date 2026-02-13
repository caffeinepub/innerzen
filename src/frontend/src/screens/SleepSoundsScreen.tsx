import { useState } from 'react';
import WaveBackground from '../components/WaveBackground';
import SoundCard from '../components/SoundCard';
import GlowButton from '../components/GlowButton';
import { Slider } from '@/components/ui/slider';
import { Sparkles } from 'lucide-react';

type Sound = 'rain' | 'ocean' | 'forest' | null;

interface SleepSoundsScreenProps {
  onNavigateToGuided: () => void;
}

export default function SleepSoundsScreen({ onNavigateToGuided }: SleepSoundsScreenProps) {
  const [playingSound, setPlayingSound] = useState<Sound>(null);
  const [volume, setVolume] = useState([70]);

  const sounds = [
    { id: 'rain' as Sound, title: 'Rain' },
    { id: 'ocean' as Sound, title: 'Ocean' },
    { id: 'forest' as Sound, title: 'Forest' },
  ];

  const handleToggleSound = (soundId: Sound) => {
    setPlayingSound(playingSound === soundId ? null : soundId);
  };

  return (
    <div className="sleep-sounds-screen">
      <WaveBackground />
      
      <div className="sleep-sounds-content">
        <h2 className="sleep-sounds-title">Sleep Sounds</h2>
        <p className="sleep-sounds-subtitle">Choose your peaceful companion</p>

        <div className="sound-cards-grid">
          {sounds.map((sound) => (
            <SoundCard
              key={sound.id}
              title={sound.title}
              isPlaying={playingSound === sound.id}
              onToggle={() => handleToggleSound(sound.id)}
            />
          ))}
        </div>

        {playingSound && (
          <div className="volume-control">
            <span className="volume-label">Volume</span>
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="volume-slider"
            />
            <span className="volume-value">{volume[0]}%</span>
          </div>
        )}

        <GlowButton onClick={onNavigateToGuided} variant="secondary" className="guided-nav-button">
          <Sparkles className="control-icon" />
          <span>Guided Sessions</span>
        </GlowButton>
      </div>
    </div>
  );
}
