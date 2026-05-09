import { createContext, useContext, useState, useRef, useEffect } from 'react';

const PlayerContext = createContext();

export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const currentUser = localStorage.getItem('currentUser') || 'default_user';
  
  const getInitialLikedSongs = () => {
    const saved = localStorage.getItem(`spotify_liked_${currentUser}`);
    return saved ? JSON.parse(saved) : [];
  };

  const getInitialTrack = () => {
    const saved = localStorage.getItem(`spotify_lastTrack_${currentUser}`);
    return saved ? JSON.parse(saved) : null;
  };

  const [currentTrack, setCurrentTrack] = useState(getInitialTrack());
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [likedSongs, setLikedSongs] = useState(getInitialLikedSongs());
  const [activeView, setActiveView] = useState('home');
  
  const audioRef = useRef(new Audio());

  useEffect(() => {
    localStorage.setItem(`spotify_liked_${currentUser}`, JSON.stringify(likedSongs));
  }, [likedSongs, currentUser]);

  useEffect(() => {
    if (currentTrack) {
      localStorage.setItem(`spotify_lastTrack_${currentUser}`, JSON.stringify(currentTrack));
    }
  }, [currentTrack, currentUser]);

  useEffect(() => {
    const audio = audioRef.current;
    
    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
    };
    
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (currentTrack) {
      audioRef.current.src = currentTrack.previewUrl;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Playback error:', e));
      }
    }
  }, [currentTrack]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(e => console.log('Playback error:', e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const playTrack = (track) => {
    if (currentTrack?.trackId === track.trackId) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (currentTrack) {
      setIsPlaying(!isPlaying);
    }
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setProgress(time);
  };

  const changeVolume = (newVolume) => {
    setVolume(newVolume);
  };

  const toggleLike = (track) => {
    if (!track) return;
    setLikedSongs(prev => {
      const isAlreadyLiked = prev.some(t => t.trackId === track.trackId);
      if (isAlreadyLiked) {
        return prev.filter(t => t.trackId !== track.trackId);
      } else {
        return [...prev, track];
      }
    });
  };

  const isLiked = (track) => {
    if (!track) return false;
    return likedSongs.some(t => t.trackId === track.trackId);
  };

  return (
    <PlayerContext.Provider value={{
      currentTrack,
      isPlaying,
      progress,
      duration,
      volume,
      searchQuery,
      likedSongs,
      activeView,
      playTrack,
      togglePlay,
      seek,
      changeVolume,
      setSearchQuery,
      toggleLike,
      isLiked,
      setActiveView
    }}>
      {children}
    </PlayerContext.Provider>
  );
};
