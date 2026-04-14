import React, { useState, useEffect } from 'react';
import './App.css';
import { LocaleProvider } from './context/LocaleContext';
import LoginScreen from './components/LoginScreen';
import GroupScreen from './components/GroupScreen';
import Dashboard from './components/Dashboard';

function AppContent() {
  const [user, setUser] = useState(null);
  const [groupId, setGroupId] = useState(null);
  
  useEffect(() => {
    // Check initialization
    const storedUser = localStorage.getItem('shopping_user');
    const storedGroup = localStorage.getItem('shopping_group');
    if(storedUser) setUser(JSON.parse(storedUser));
    if(storedGroup) setGroupId(storedGroup);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('shopping_user');
    localStorage.removeItem('shopping_group');
    setUser(null);
    setGroupId(null);
  };

  return (
    <div className="app-container">
      {!user ? (
        <LoginScreen onLogin={setUser} />
      ) : !groupId ? (
        <GroupScreen onGroupSet={setGroupId} />
      ) : (
        <Dashboard user={user} groupId={groupId} onLogout={handleLogout} />
      )}
    </div>
  );
}

function App() {
  return (
    <LocaleProvider>
      <AppContent />
    </LocaleProvider>
  );
}

export default App;
