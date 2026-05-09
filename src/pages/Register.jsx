import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (email && password && username) {
      // Typically you'd create an account here
      navigate('/login');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-logo">Spotify Clone</h1>
        <h2 className="auth-title">Sign up for free to start listening.</h2>
        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-group">
            <label>What's your email?</label>
            <input 
              type="email" 
              placeholder="Enter your email." 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Create a password</label>
            <input 
              type="password" 
              placeholder="Create a password."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>What should we call you?</label>
            <input 
              type="text" 
              placeholder="Enter a profile name."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <small>This appears on your profile.</small>
          </div>
          <div className="auth-actions" style={{justifyContent: 'center', marginTop: '20px'}}>
            <button type="submit" className="btn-primary" style={{width: '100%', padding: '16px'}}>Sign Up</button>
          </div>
        </form>
        <div className="auth-divider"></div>
        <p className="auth-footer">
          Have an account? <Link to="/login">Log in.</Link>
        </p>
      </div>
    </div>
  );
}
