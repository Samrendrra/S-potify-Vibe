import './Dashboard.css';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';
import MainView from '../components/MainView';
import Player from '../components/Player';

export default function Dashboard() {
  return (
    <div className="dashboard-layout">
      <div className="dashboard-main">
        <Sidebar />
        <div className="dashboard-content-wrapper">
          <TopNav />
          <MainView />
        </div>
      </div>
      <Player />
    </div>
  );
}
