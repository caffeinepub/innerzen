import { useRef, useCallback } from 'react';

/**
 * Hook that provides a play function for the guided session intro sound.
 * The audio element is lazily created and cached, and the play function
 * is safe to call from user-gesture click handlers.
 */
export function useIntroSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback(() => {
    // Lazily create the audio element on first play
    if (!audioRef.current) {
      audioRef.current = new Audio('/assets/guided-session-intro.mp3');
      audioRef.current.loop = false;
      audioRef.current.volume = 0.6;
    }

    // Reset to start and play
    audioRef.current.currentTime = 0;
    
    // Play and ignore promise rejection if blocked by browser
    audioRef.current.play().catch((error) => {
      // Silently ignore autoplay restrictions
      console.debug('Intro sound play blocked:', error);
    });
  }, []);

  return { play };
}
