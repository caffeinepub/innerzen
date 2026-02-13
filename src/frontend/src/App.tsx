import { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import BreathingScreen from './screens/BreathingScreen';
import SleepSoundsScreen from './screens/SleepSoundsScreen';
import ProfileScreen from './screens/ProfileScreen';
import GuidedSessionScreen from './screens/GuidedSessionScreen';
import BottomNav from './components/BottomNav';
import FadeScreen from './components/FadeScreen';

type Screen = 'home' | 'breathing' | 'sleep' | 'profile' | 'guided';
type PreviousScreen = 'breathing' | 'sleep';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [previousScreen, setPreviousScreen] = useState<PreviousScreen>('breathing');

  const navigateToGuided = (from: PreviousScreen) => {
    setPreviousScreen(from);
    setCurrentScreen('guided');
  };

  const navigateFromGuided = () => {
    setCurrentScreen(previousScreen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onStartMeditation={() => setCurrentScreen('breathing')} />;
      case 'breathing':
        return <BreathingScreen onNavigateToGuided={() => navigateToGuided('breathing')} />;
      case 'sleep':
        return <SleepSoundsScreen onNavigateToGuided={() => navigateToGuided('sleep')} />;
      case 'profile':
        return <ProfileScreen />;
      case 'guided':
        return <GuidedSessionScreen onBack={navigateFromGuided} />;
      default:
        return <HomeScreen onStartMeditation={() => setCurrentScreen('breathing')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Subtle noise texture overlay */}
      <div className="noise-overlay" />
      
      <div className="screen-wrapper">
        <FadeScreen key={currentScreen}>
          {renderScreen()}
        </FadeScreen>
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}

export default App;
