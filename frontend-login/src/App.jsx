// src/App.jsx (Versão Final e Limpa)

import React, { useState } from 'react';
import AuthForm from './AuthForm.jsx';
import Dashboard from './Dashboard.jsx'; 

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    // console.log("App.jsx: Login bem-sucedido. Mudando estado para true."); <-- Removido
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    // console.log("App.jsx: Logout efetuado. Mudando estado para false."); <-- Removido
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <AuthForm onLoginSuccess={handleLoginSuccess} />
      )}
    </>
  );
}

export default App;