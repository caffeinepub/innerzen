import { Play, Pause } from 'lucide-react';

interface SoundCardProps {
  title: string;
  isPlaying: boolean;
  onToggle: () => void;
}

export default function SoundCard({ title, isPlaying, onToggle }: SoundCardProps) {
  return (
    <button onClick={onToggle} className="sound-card">
      <div className="sound-card-content">
        <h3 className="sound-title">{title}</h3>
        <div className="sound-icon-wrapper">
          {isPlaying ? (
            <Pause className="sound-icon" />
          ) : (
            <Play className="sound-icon" />
          )}
        </div>
      </div>
    </button>
  );
}
