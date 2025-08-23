import React, { useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from './FCButton';
import { audioPlayerService } from '../../services/audio';
import { useAnalytics } from '../../services/analytics';

export interface PlayerToggleProps {
  className?: string;
  audioUrl?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
}

export const PlayerToggle: React.FC<PlayerToggleProps> = ({
  className,
  audioUrl,
  variant = 'gold',
  size = 'md',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    // Subscribe to audio player state changes
    const unsubscribe = audioPlayerService.subscribe((playing) => {
      setIsPlaying(playing);
    });

    // Initialize state
    setIsPlaying(audioPlayerService.getIsPlaying());

    return unsubscribe;
  }, []);

  const handleToggle = async () => {
    try {
      await audioPlayerService.play(audioUrl);
      trackEvent('audio_toggle', { 
        action: isPlaying ? 'pause' : 'play',
        audioUrl: audioUrl || 'demo'
      });
    } catch (error) {
      console.error('Error toggling audio:', error);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggle}
      className={className}
      aria-label={isPlaying ? 'Pausar música' : 'Reproduzir música'}
    >
      {isPlaying ? (
        <>
          <Pause className="w-4 h-4 mr-2" />
          Pausar
        </>
      ) : (
        <>
          <Play className="w-4 h-4 mr-2" />
          Play Music
        </>
      )}
    </Button>
  );
};

