import { Play, Pause, Music } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';
import './MainView.css';

// Dynamically load all local songs from src/assets/songs directory
const localSongsModules = import.meta.glob('../assets/songs/*.{mp3,wav,ogg,m4a}', { eager: true, import: 'default' });

const localSongs = Object.keys(localSongsModules).map((filePath, index) => {
  const fileName = filePath.split('/').pop().split('.').slice(0, -1).join('.');
  return {
    trackId: `local-${index}`,
    trackName: fileName,
    artistName: 'Local Audio',
    previewUrl: localSongsModules[filePath],
    artworkUrl100: '', // Fallback for local files
    isLocal: true
  };
});

export default function MainView() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllSearch, setShowAllSearch] = useState(false);
  const { currentTrack, isPlaying, playTrack, searchQuery, likedSongs, toggleLike, isLiked, activeView } = usePlayer();
  const greeting = "Good afternoon";

  useEffect(() => {
    setShowAllSearch(false);
  }, [searchQuery]);

  useEffect(() => {
    const fetchSongs = async () => {
      setLoading(true);
      try {
        let term = searchQuery.trim() || 'pop';
        if (activeView === 'discover-weekly') term = 'discover';
        if (activeView === 'chill-vibes') term = 'chill';
        
        const limit = activeView === 'search' ? 30 : 12;
        const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&limit=${limit}&entity=song`);
        const data = await response.json();
        setSongs(data.results);
      } catch (error) {
        console.error("Failed to fetch songs:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchSongs();
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, activeView]);

  const handlePlay = (e, track) => {
    e.stopPropagation();
    playTrack(track);
  };

  const handleLikeClick = (e, track) => {
    e.stopPropagation();
    toggleLike(track);
  };

  const renderCard = (item) => {
    const isCurrentTrack = currentTrack?.trackId === item.trackId;
    const isCurrentlyPlaying = isCurrentTrack && isPlaying;
    const itemIsLiked = isLiked(item);

    return (
      <div className="shelf-card" key={item.trackId} onClick={(e) => handlePlay(e, item)}>
        <div className="card-img-wrapper">
          {item.isLocal ? (
            <div 
              className="card-img local-card-img" 
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333' }}
            >
              <Music size={48} color="var(--text-subdued)" />
            </div>
          ) : (
            <div 
              className="card-img" 
              style={{ backgroundImage: `url(${item.artworkUrl100?.replace('100x100', '300x300') || ''})`, backgroundSize: 'cover' }}
            ></div>
          )}
          <button className="play-btn" onClick={(e) => handlePlay(e, item)}>
            {isCurrentlyPlaying ? <Pause fill="black" size={24} /> : <Play fill="black" size={24} />}
          </button>
        </div>
        <div className="card-info">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ color: isCurrentTrack ? 'var(--essential-bright-accent)' : 'var(--text-highlight)' }}>
              {item.trackName}
            </h3>
            <button 
              onClick={(e) => handleLikeClick(e, item)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: itemIsLiked ? 'var(--essential-bright-accent)' : 'var(--text-subdued)', padding: '0 4px', fontSize: '16px' }}
            >
              {itemIsLiked ? '❤️' : '🤍'}
            </button>
          </div>
          <p className="card-desc">{item.artistName}</p>
        </div>
      </div>
    );
  };

  if (activeView === 'search') {
    const displaySongs = showAllSearch ? songs : songs.slice(0, 6);
    return (
      <div className="main-view">
        <div className="main-content">
          <h1 className="greeting">{searchQuery ? `Search Results for "${searchQuery}"` : "Browse All"}</h1>
          {loading ? (
            <p style={{ color: 'var(--text-subdued)' }}>Loading tracks...</p>
          ) : (
            <section className="shelf">
              <div className="shelf-header">
                <h2>{searchQuery ? "Top Results" : "Suggested"}</h2>
                {!showAllSearch && songs.length > 6 && (
                  <a href="#" onClick={(e) => { e.preventDefault(); setShowAllSearch(true); }}>Show all</a>
                )}
              </div>
              <div className="shelf-grid">
                {displaySongs.map(renderCard)}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  if (activeView === 'liked') {
    return (
      <div className="main-view">
        <div className="main-content">
          <h1 className="greeting">Liked Songs</h1>
          {likedSongs.length === 0 ? (
            <p style={{ color: 'var(--text-subdued)', marginTop: '20px' }}>You haven't liked any songs yet. Like some songs to see them here!</p>
          ) : (
            <div className="shelf-grid">
              {likedSongs.map(renderCard)}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeView === 'discover-weekly' || activeView === 'chill-vibes') {
    const title = activeView === 'discover-weekly' ? 'Discover Weekly' : 'Chill Vibes';
    return (
      <div className="main-view">
        <div className="main-content">
          <h1 className="greeting">{title}</h1>
          {loading ? (
            <p style={{ color: 'var(--text-subdued)' }}>Loading tracks...</p>
          ) : (
            <div className="shelf-grid">
              {songs.slice(0, 12).map(renderCard)}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Home or Search View
  return (
    <div className="main-view">
      <div className="main-content">
        <h1 className="greeting">{greeting}</h1>

        {likedSongs.length > 0 && !searchQuery && (
          <section className="shelf">
            <div className="shelf-header">
              <h2>Your Liked Songs</h2>
              <a href="#" onClick={(e) => { e.preventDefault(); /* Could navigate to liked */ }}>Show all</a>
            </div>
            <div className="shelf-grid">
              {likedSongs.slice(0, 6).map(renderCard)}
            </div>
          </section>
        )}
        
        {localSongs.length > 0 && !searchQuery && (
          <section className="shelf">
            <div className="shelf-header">
              <h2>Your Local Files</h2>
              <a href="#">Show all</a>
            </div>
            <div className="shelf-grid">
              {localSongs.map(renderCard)}
            </div>
          </section>
        )}

        {loading ? (
          <p style={{ color: 'var(--text-subdued)' }}>Loading tracks...</p>
        ) : (
          <>
            <section className="shelf">
              <div className="shelf-header">
                <h2>{searchQuery ? "Search Results" : "Featured Tracks"}</h2>
                <a href="#">Show all</a>
              </div>
              <div className="shelf-grid">
                {songs.slice(0, 6).map(renderCard)}
              </div>
            </section>

            {!searchQuery && songs.length > 6 && (
              <section className="shelf">
                <div className="shelf-header">
                  <h2>Trending Now</h2>
                  <a href="#">Show all</a>
                </div>
                <div className="shelf-grid">
                  {songs.slice(6, 12).map(renderCard)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
