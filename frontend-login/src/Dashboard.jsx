// src/Dashboard.jsx

import React from 'react';

// Recebe a função 'onLogout' para voltar à tela de login
function Dashboard({ onLogout }) { 
  return (
    // Reutiliza a classe de container para manter o visual Neon/Dark
    <div className="auth-container" style={{ textAlign: 'center', padding: '60px 40px' }}>
      
      <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>
          Login Efetuado com Sucesso!
      </h2>
      
      <p style={{ color: '#c0c0c0', fontSize: '1.1rem', marginBottom: '40px' }}>
          Seu acesso foi liberado.
      </p>
      
      {/* Botão SAIR */}
      <button 
        onClick={onLogout} 
        className="main-button" // Reutiliza o estilo do botão Neon
        style={{ maxWidth: '200px', margin: '0 auto' }}
      >
        SAIR
      </button>

    </div>
  );
}

export default Dashboard;