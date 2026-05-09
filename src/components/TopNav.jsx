import { ChevronLeft, ChevronRight, User, Bell, Search } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import './TopNav.css';

export default function TopNav() {
  const { searchQuery, setSearchQuery, activeView } = usePlayer();

  return (
    <div className="top-nav">
      <div className="nav-controls">
        <button className="nav-btn"><ChevronLeft size={24} /></button>
        <button className="nav-btn disabled"><ChevronRight size={24} /></button>
        
        {activeView === 'search' && (
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="What do you want to listen to?" 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}
      </div>
      
      <div className="nav-actions">
        <button className="premium-btn">Explore Premium</button>
        <button className="install-btn">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
            <path d="M4.995 8.745a.75.75 0 0 1 1.06 0L7.25 9.939V4a.75.75 0 0 1 1.5 0v5.94l1.195-1.195a.75.75 0 1 1 1.06 1.06L8 12.866l-3.005-3.06a.75.75 0 0 1 0-1.061z"></path>
            <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"></path>
          </svg>
          Install App
        </button>
        <button className="icon-btn-nav"><Bell size={16} /></button>
        <button 
          className="profile-btn" 
          onClick={() => {
            localStorage.removeItem('currentUser');
            window.location.href = '/login';
          }}
          title="Logout"
          style={{ width: 'auto', padding: '0 12px', borderRadius: '500px', fontWeight: 'bold' }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
