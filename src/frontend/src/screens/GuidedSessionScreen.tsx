import { useState, useEffect } from 'react';
import { Play, Pause, X } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import GlowButton from '../components/GlowButton';
import ProgressRing from '../components/ProgressRing';
import { useIntroSound } from '../hooks/useIntroSound';

interface GuidedSession {
  id: string;
  title: string;
  description: string;
  duration: number; // in seconds
}

const SESSIONS: GuidedSession[] = [
  {
    id: 'morning-calm',
    title: 'Morning Calm',
    description: 'Start your day with peaceful awareness and gentle breathing exercises.',
    duration: 600, // 10 minutes
  },
  {
    id: 'stress-relief',
    title: 'Stress Relief',
    description: 'Release tension and find your center with guided relaxation techniques.',
    duration: 900, // 15 minutes
  },
  {
    id: 'deep-rest',
    title: 'Deep Rest',
    description: 'Journey into profound relaxation and restorative meditation.',
    duration: 1200, // 20 minutes
  },
];

interface GuidedSessionScreenProps {
  onBack: () => void;
}

export default function GuidedSessionScreen({ onBack }: GuidedSessionScreenProps) {
  const [selectedSession, setSelectedSession] = useState<GuidedSession | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const { play: playIntroSound } = useIntroSound();

  useEffect(() => {
    let interval: number | undefined;
    
    if (isPlaying && selectedSession) {
      interval = window.setInterval(() => {
        setElapsedTime((prev) => {
          if (prev >= selectedSession.duration) {
            setIsPlaying(false);
            return selectedSession.duration;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, selectedSession]);

  const handleSelectSession = (session: GuidedSession) => {
    setSelectedSession(session);
    setIsPlaying(false);
    setElapsedTime(0);
  };

  const handleTogglePlay = () => {
    // Play intro sound only when starting from the beginning (not on resume)
    if (!isPlaying && elapsedTime === 0) {
      playIntroSound();
    }
    setIsPlaying(!isPlaying);
  };

  const handleBackToList = () => {
    setSelectedSession(null);
    setIsPlaying(false);
    setElapsedTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = selectedSession 
    ? (elapsedTime / selectedSession.duration) * 100 
    : 0;

  return (
    <div className="guided-session-screen">
      <div className="guided-session-blur-bg" />
      
      <div className="guided-session-content">
        <div className="guided-session-header">
          <button onClick={onBack} className="back-button" aria-label="Go back">
            <X className="back-icon" />
          </button>
          <h2 className="guided-session-title">Guided Sessions</h2>
        </div>

        {!selectedSession ? (
          <div className="session-list">
            <p className="session-list-subtitle">Choose your journey</p>
            {SESSIONS.map((session) => (
              <GlassCard key={session.id} className="session-card">
                <button
                  onClick={() => handleSelectSession(session)}
                  className="session-card-button"
                >
                  <div className="session-card-content">
                    <h3 className="session-card-title">{session.title}</h3>
                    <p className="session-card-duration">
                      {Math.floor(session.duration / 60)} min
                    </p>
                  </div>
                  <div className="session-card-arrow">
                    <Play className="session-arrow-icon" />
                  </div>
                </button>
              </GlassCard>
            ))}
          </div>
        ) : (
          <div className="session-player">
            <button onClick={handleBackToList} className="player-back-button">
              <X className="player-back-icon" />
              <span>Back to Sessions</span>
            </button>

            <div className="player-progress-section">
              <ProgressRing progress={progress} size={160} />
            </div>

            <GlassCard className="player-info-card">
              <h3 className="player-session-title">{selectedSession.title}</h3>
              <p className="player-session-description">{selectedSession.description}</p>
              
              <div className="player-time-display">
                <span className="player-time-elapsed">{formatTime(elapsedTime)}</span>
                <span className="player-time-separator">/</span>
                <span className="player-time-total">{formatTime(selectedSession.duration)}</span>
              </div>
            </GlassCard>

            <div className="player-controls">
              <GlowButton onClick={handleTogglePlay} variant="primary">
                {isPlaying ? (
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
              </GlowButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
