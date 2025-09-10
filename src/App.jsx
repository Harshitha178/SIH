import { useState } from 'react'
import './App.css'
import MonthlyPlanning from './components/MonthlyPlanning'
import GoalSetting from './components/GoalSetting'
import Login from './components/Login'
import Signup from './components/Signup'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('login')

  const handleLogin = () => {
    setIsLoggedIn(true);
    setActiveTab('monthly');
  };
  const handleSignup = () => {
    setIsLoggedIn(true);
    setActiveTab('monthly');
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setActiveTab('login');
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <header style={{
        backgroundColor: '#f8f9fa',
        padding: '10px 20px',
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1>Territory Finance</h1>
        <nav>
          {!isLoggedIn ? (
            <>
              <button
                style={{
                  marginRight: '10px',
                  padding: '10px 20px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  backgroundColor: activeTab === 'login' ? '#007bff' : '#e0e0e0',
                  color: activeTab === 'login' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '4px',
                }}
                onClick={() => setActiveTab('login')}
              >
                Sign In
              </button>
              <button
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  backgroundColor: activeTab === 'signup' ? '#007bff' : '#e0e0e0',
                  color: activeTab === 'signup' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '4px',
                }}
                onClick={() => setActiveTab('signup')}
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              <button
                style={{
                  marginRight: '10px',
                  padding: '10px 20px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  backgroundColor: activeTab === 'monthly' ? '#007bff' : '#e0e0e0',
                  color: activeTab === 'monthly' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '4px',
                }}
                onClick={() => setActiveTab('monthly')}
              >
                Monthly Planning
              </button>
              <button
                style={{
                  marginRight: '10px',
                  padding: '10px 20px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  backgroundColor: activeTab === 'goals' ? '#007bff' : '#e0e0e0',
                  color: activeTab === 'goals' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '4px',
                }}
                onClick={() => setActiveTab('goals')}
              >
                Goal Setting
              </button>
              <button
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </header>
      <main style={{ padding: '20px' }}>
        {!isLoggedIn ? (
          activeTab === 'login' ? <Login onLogin={handleLogin} /> : <Signup onSignup={handleSignup} />
        ) : (
          activeTab === 'monthly' ? <MonthlyPlanning /> : <GoalSetting />
        )}
      </main>
    </div>
  );
}

export default App
