import ParticleBackground from '../components/ParticleBackground';
import GlowButton from '../components/GlowButton';
import ProgressRing from '../components/ProgressRing';
import GlassCard from '../components/GlassCard';

interface HomeScreenProps {
  onStartMeditation: () => void;
}

export default function HomeScreen({ onStartMeditation }: HomeScreenProps) {
  const quotes = [
    "Peace comes from within. Do not seek it without.",
    "The present moment is filled with joy and happiness.",
    "Quiet the mind, and the soul will speak.",
    "In stillness, the world resets.",
  ];

  const todayQuote = quotes[new Date().getDate() % quotes.length];

  return (
    <div className="home-screen">
      <ParticleBackground />
      
      <div className="home-content">
        {/* App branding */}
        <div className="app-branding">
          <img 
            src="/assets/generated/innerzen-app-icon.dim_1024x1024.png" 
            alt="InnerZen" 
            className="app-icon"
          />
          <h1 className="app-name">InnerZen</h1>
        </div>

        {/* Hero greeting */}
        <div className="hero-section">
          <h2 className="hero-greeting">
            Breathe. Relax. Heal.
          </h2>
        </div>

        {/* Start meditation button */}
        <div className="cta-section">
          <GlowButton onClick={onStartMeditation} className="start-button">
            <span className="button-text">Start Meditation</span>
          </GlowButton>
        </div>

        {/* Daily progress */}
        <div className="progress-section">
          <ProgressRing progress={65} />
        </div>

        {/* Motivational quote */}
        <GlassCard className="quote-card">
          <p className="quote-text">{todayQuote}</p>
        </GlassCard>
      </div>
    </div>
  );
}
