import React, { useState } from 'react';
import Login from './components/login';
import Signup from './components/signup';
import Dashboard from './components/dashboard';
import Leaderboard from './components/leaderboard';
import Analytics from './components/analytics';
import SkillsAnalysis from './components/skillsAnalysis';
import AddCandidate from './components/addCandidate';
import AdminPanel from './components/adminPanel';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>🚀 Web Dev Intern Portal</h1>
            <p>Track your progress in web development & CS skills</p>
          </div>
          
          <div className="auth-tabs">
            <button 
              className={`auth-tab ${page === 'login' ? 'active' : ''}`}
              onClick={() => setPage('login')}
            >
              Login
            </button>
            <button 
              className={`auth-tab ${page === 'signup' ? 'active' : ''}`}
              onClick={() => setPage('signup')}
            >
              Signup
            </button>
          </div>
          
          <div className="auth-content">
            {page === 'login' ? (
              <Login onLogin={() => setLoggedIn(true)} />
            ) : (
              <Signup onSignup={() => setLoggedIn(true)} />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>🎯 Web Dev Intern Portal</h2>
        </div>
        
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${page === 'dashboard' ? 'active' : ''}`}
            onClick={() => setPage('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`nav-tab ${page === 'leaderboard' ? 'active' : ''}`}
            onClick={() => setPage('leaderboard')}
          >
            🏆 Leaderboard
          </button>
          <button 
            className={`nav-tab ${page === 'analytics' ? 'active' : ''}`}
            onClick={() => setPage('analytics')}
          >
            📈 Analytics
          </button>
          <button 
            className={`nav-tab ${page === 'skills' ? 'active' : ''}`}
            onClick={() => setPage('skills')}
          >
            🎯 Skills Analysis
          </button>
          <button 
            className={`nav-tab ${page === 'add' ? 'active' : ''}`}
            onClick={() => setPage('add')}
          >
            ➕ Add Candidate
          </button>
          <button 
            className={`nav-tab ${page === 'admin' ? 'active' : ''}`}
            onClick={() => setPage('admin')}
          >
            🔧 Admin
          </button>
        </div>
        
        <button className="logout-btn" onClick={() => setLoggedIn(false)}>
          🚪 Logout
        </button>
      </nav>

      <main className="main-content">
        {page === 'dashboard' && <Dashboard />}
        {page === 'leaderboard' && <Leaderboard />}
        {page === 'analytics' && <Analytics />}
        {page === 'skills' && <SkillsAnalysis />}
        {page === 'add' && <AddCandidate />}
        {page === 'admin' && <AdminPanel />}
      </main>
    </div>
  );
}

export default App;
