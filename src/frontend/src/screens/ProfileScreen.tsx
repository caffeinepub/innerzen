import StatCard from '../components/StatCard';
import { Flame, Clock, Target, Award } from 'lucide-react';

export default function ProfileScreen() {
  return (
    <div className="profile-screen">
      <div className="profile-content">
        <h2 className="profile-title">Your Journey</h2>

        {/* Streak counter with gold highlight */}
        <div className="streak-section">
          <div className="streak-icon-wrapper">
            <Flame className="streak-icon" />
          </div>
          <div className="streak-content">
            <div className="streak-number">14</div>
            <div className="streak-label">Day Streak</div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="stats-grid">
          <StatCard
            label="Total Minutes"
            value="420"
            icon={<Clock className="stat-icon-svg" />}
          />
          <StatCard
            label="Sessions"
            value="28"
            icon={<Target className="stat-icon-svg" />}
          />
          <StatCard
            label="Achievements"
            value="5"
            icon={<Award className="stat-icon-svg" />}
          />
        </div>

        {/* Additional info */}
        <div className="profile-info">
          <p className="info-text">
            You've been meditating for <span className="highlight-text">2 weeks</span>
          </p>
          <p className="info-text">
            Keep going to unlock more achievements
          </p>
        </div>
      </div>
    </div>
  );
}
