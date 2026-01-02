import React, { useState } from 'react';
import Landing from './screens/Landing';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Profile from './screens/Profile';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [animating, setAnimating] = useState(false);

  const handleNavigate = (view) => {
    // Simple basic navigation, could add animation delays here
    setCurrentView(view);
  };

  const renderScreen = () => {
    switch (currentView) {
      case 'landing':
        return <Landing onNavigate={handleNavigate} />;
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'signup':
        return <Signup onNavigate={handleNavigate} />;
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;
      default:
        return <Landing onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-container">
      <div className={`screen-wrapper fade-in`} key={currentView}>
        {renderScreen()}
      </div>
    </div>
  );
}

export default App;
