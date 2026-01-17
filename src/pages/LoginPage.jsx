import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/households');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-page">
      <div className="glass-panel login-card animate-fade-in">
        <div className="login-header">
          <div className="logo-icon big">🏡</div>
          <h1>Quản lý hộ dân</h1>
          <p>Phường Bến Cát</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          {error && <div className="error-msg">{error}</div>}

          <button type="submit" className="btn btn-primary full-width">
            Login
          </button>

          <div className="hint">
            Hint: Use <strong>admin</strong> / <strong>admin</strong>
          </div>
        </form>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        
        .login-card {
          width: 100%;
          max-width: 400px;
          padding: 3rem 2rem;
          background: rgba(255, 255, 255, 0.85);
        }
        
        .login-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        
        .logo-icon.big {
          width: 60px;
          height: 60px;
          margin: 0 auto 1rem;
          font-size: 2rem;
        }
        
        .login-header h1 {
          color: var(--color-primary);
          margin-bottom: 0.5rem;
        }
        
        .login-header p {
          color: var(--color-text-muted);
        }
        
        .error-msg {
          color: #ef4444;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          text-align: center;
          background: rgba(239, 68, 68, 0.1);
          padding: 0.5rem;
          border-radius: 0.5rem;
        }
        
        .full-width {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
        }
        
        .hint {
          margin-top: 1.5rem;
          text-align: center;
          font-size: 0.85rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
