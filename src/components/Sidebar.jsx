import { Home, Search, Library, Plus, ArrowRight } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import './Sidebar.css';

export default function Sidebar() {
  const { activeView, setActiveView, likedSongs } = usePlayer();

  return (
    <div className="sidebar">
      <div className="sidebar-nav">
        <ul>
          <li className={activeView === 'home' ? 'active' : ''} onClick={() => setActiveView('home')}>
            <Home size={24} />
            <span>Home</span>
          </li>
          <li className={activeView === 'search' ? 'active' : ''} onClick={() => setActiveView('search')}>
            <Search size={24} />
            <span>Search</span>
          </li>
        </ul>
      </div>

      <div className="sidebar-library">
        <div className="library-header">
          <div className="library-title">
            <Library size={24} />
            <span>Your Library</span>
          </div>
          <div className="library-actions">
            <button className="icon-btn"><Plus size={20} /></button>
            <button className="icon-btn"><ArrowRight size={20} /></button>
          </div>
        </div>
        
        <div className="library-filters">
          <span className="filter-chip">Playlists</span>
          <span className="filter-chip">Artists</span>
        </div>

        <div className="library-content">
          <div className="library-item" onClick={() => setActiveView('liked')} style={{ background: activeView === 'liked' ? 'rgba(255, 255, 255, 0.1)' : '' }}>
            <div className="item-img liked-songs">
              <span>❤️</span>
            </div>
            <div className="item-info">
              <span className="item-title" style={{ color: activeView === 'liked' ? 'var(--essential-bright-accent)' : '' }}>Liked Songs</span>
              <span className="item-subtitle">Playlist • {likedSongs.length} songs</span>
            </div>
          </div>
          <div className="library-item" onClick={() => setActiveView('discover-weekly')} style={{ background: activeView === 'discover-weekly' ? 'rgba(255, 255, 255, 0.1)' : '' }}>
            <div className="item-img dummy-cover-1"></div>
            <div className="item-info">
              <span className="item-title" style={{ color: activeView === 'discover-weekly' ? 'var(--essential-bright-accent)' : '' }}>Discover Weekly</span>
              <span className="item-subtitle">Playlist • Spotify</span>
            </div>
          </div>
          <div className="library-item" onClick={() => setActiveView('chill-vibes')} style={{ background: activeView === 'chill-vibes' ? 'rgba(255, 255, 255, 0.1)' : '' }}>
            <div className="item-img dummy-cover-2"></div>
            <div className="item-info">
              <span className="item-title" style={{ color: activeView === 'chill-vibes' ? 'var(--essential-bright-accent)' : '' }}>Chill Vibes</span>
              <span className="item-subtitle">Playlist • You</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
