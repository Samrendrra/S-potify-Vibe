import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Mic2, List, Laptop2, Volume2, Maximize2 } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import './Player.css';

const formatTime = (time) => {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

export default function Player() {
  const { 
    currentTrack, 
    isPlaying, 
    progress, 
    duration, 
    volume, 
    togglePlay, 
    seek, 
    changeVolume,
    toggleLike,
    isLiked
  } = usePlayer();

  const handleProgressChange = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    seek(pos * duration);
  };

  const handleVolumeChange = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let pos = (e.clientX - rect.left) / rect.width;
    pos = Math.max(0, Math.min(1, pos));
    changeVolume(pos);
  };

  const progressPercent = duration ? (progress / duration) * 100 : 0;
  const volumePercent = volume * 100;

  return (
    <div className="player">
      <div className="player-left">
        {currentTrack ? (
          <>
            <div 
              className="now-playing-img" 
              style={currentTrack.artworkUrl100 ? { backgroundImage: `url(${currentTrack.artworkUrl100 || currentTrack.image})`, backgroundSize: 'cover' } : {}}
            ></div>
            <div className="now-playing-info">
              <a href="#" className="track-name">{currentTrack.trackName || currentTrack.title}</a>
              <a href="#" className="artist-name">{currentTrack.artistName || currentTrack.artist}</a>
            </div>
            <button 
              className="icon-btn-player heart-btn" 
              onClick={() => toggleLike(currentTrack)}
              style={{ color: isLiked(currentTrack) ? 'var(--essential-bright-accent)' : 'inherit' }}
            >
              <span>{isLiked(currentTrack) ? '❤️' : '🤍'}</span>
            </button>
          </>
        ) : (
          <div className="now-playing-info">
            <span className="track-name" style={{color: 'var(--text-subdued)'}}>No track playing</span>
          </div>
        )}
      </div>
      
      <div className="player-center">
        <div className="player-controls">
          <button className="icon-btn-player"><Shuffle size={20} /></button>
          <button className="icon-btn-player"><SkipBack size={20} /></button>
          <button className="play-btn-main" onClick={togglePlay} disabled={!currentTrack}>
            {isPlaying ? <Pause fill="black" size={20} /> : <Play fill="black" size={20} />}
          </button>
          <button className="icon-btn-player"><SkipForward size={20} /></button>
          <button className="icon-btn-player"><Repeat size={20} /></button>
        </div>
        <div className="playback-bar">
          <span className="time">{formatTime(progress)}</span>
          <div className="progress-bar-container" onClick={handleProgressChange}>
            <div className="progress-bar">
              <div className="progress" style={{width: `${progressPercent}%`}}></div>
              <div className="progress-handle" style={{left: `${progressPercent}%`}}></div>
            </div>
          </div>
          <span className="time">{formatTime(duration || 0)}</span>
        </div>
      </div>
      
      <div className="player-right">
        <button className="icon-btn-player"><Mic2 size={16} /></button>
        <button className="icon-btn-player"><List size={16} /></button>
        <button className="icon-btn-player"><Laptop2 size={16} /></button>
        <div className="volume-control">
          <button className="icon-btn-player"><Volume2 size={16} /></button>
          <div className="progress-bar-container volume-bar" onClick={handleVolumeChange}>
            <div className="progress-bar">
              <div className="progress" style={{width: `${volumePercent}%`}}></div>
              <div className="progress-handle" style={{left: `${volumePercent}%`}}></div>
            </div>
          </div>
        </div>
        <button className="icon-btn-player"><Maximize2 size={16} /></button>
      </div>
    </div>
  );
}
