import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Auto-register a mock user for convenience in this demo context
  useEffect(() => {
    if (!isLoggedIn) {
      axios.post('/api/auth/register', { username: 'admin', password: 'password' })
        .catch(() => {}); // Ignore if already exists
    }
  }, [isLoggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('/api/auth/login', { username, password });
      const { token } = res.data;
      localStorage.setItem('token', token);
      setIsLoggedIn(true);
    } catch (err) {
      setError('Identifiants invalides');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setData(null);
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/api1/data', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        handleLogout();
      }
      setError('Erreur lors de la récupération des données');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">GreenOps</h1>
          <p className="auth-subtitle">Connectez-vous à votre plateforme</p>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Utilisateur</label>
              <input
                className="form-input"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <input
                className="form-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p style={{ color: 'var(--error)', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</p>}
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
          <p style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            Hint: admin / password
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <nav className="nav">
        <h1 style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>GreenOps Dashboard</h1>
        <button className="btn" style={{ width: 'auto', padding: '0.5rem 1rem' }} onClick={handleLogout}>Déconnexion</button>
      </nav>

      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">Statut Système</p>
          <p className="stat-value" style={{ color: 'var(--primary)' }}>OPÉRATIONNEL</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Microservices</p>
          <p className="stat-value">4 Actifs</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Latence Moyenne</p>
          <p className="stat-value">24ms</p>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <button className="btn" style={{ width: 'auto' }} onClick={fetchDashboardData} disabled={loading}>
          {loading ? 'Chargement...' : 'Actualiser les données API1'}
        </button>
      </div>

      {data && (
        <div className="data-table">
          <div style={{ padding: '1rem', borderBottom: '1px solid #374151', fontWeight: 'bold' }}>
            Données du Service API1 (Source: {data.source})
          </div>
          <pre>{JSON.stringify(data.data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
