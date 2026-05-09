import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Login({ setAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem('currentUser', email);
      setAuth(true);
      navigate('/');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-logo">Spotify Clone</h1>
        <h2 className="auth-title">Log in to Spotify</h2>
        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>Email or username</label>
            <input 
              type="text" 
              placeholder="Email or username" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="auth-actions">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <button type="submit" className="btn-primary">Log In</button>
          </div>
        </form>
        <div className="auth-divider"></div>
        <p className="auth-footer">
          Don't have an account? <Link to="/register">Sign up for Spotify</Link>
        </p>
      </div>
    </div>
  );
}
