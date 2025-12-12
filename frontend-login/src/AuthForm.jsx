// src/AuthForm.jsx (Versão Final e Limpa)

import React, { useState } from 'react';
import axios from 'axios';

function AuthForm({ onLoginSuccess }) { 
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({});
    setLoading(true);

    const endpoint = isLogin ? '/api/login' : '/api/register';
    const payload = { email, password };

    try {
      const response = await axios.post(endpoint, payload);
      
      // Se for Login e for bem-sucedido, chama a função de transição
      if (isLogin && onLoginSuccess) {
          // console.log("Login bem-sucedido. MUDANDO PARA O DASHBOARD."); <-- Removido
          onLoginSuccess(); 
          return; 
      }
      
      // Se for REGISTRO, apenas exibe a mensagem de sucesso
      const successMessage = response.data.message || 'Operação bem-sucedida!';
      setMessage({ type: 'success', text: successMessage });


    } catch (error) {
      // O AXIOS SÓ CAI AQUI SE O BACKEND RETORNAR 4XX OU 5XX
      // console.error("Erro na requisição AXIOS:", error); <-- Removido
      const errorMessage = error.response?.data?.error || 'Falha na comunicação com o servidor.';
      setMessage({ type: 'error', text: `Erro: ${errorMessage}` });
    } finally {
      setLoading(false);
    }
  };

  const alertClass = message.type === 'error' ? 'alert-error' : 'alert-success';

  return (
    <div className="auth-container">
      
      <h2>Acesso ao Sistema</h2>
      
      <form onSubmit={handleSubmit}>
        
        {/* Campos de Input */}
        <div>
          <label htmlFor="email">Email</label>
          <input 
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="seu.email@exemplo.com"
            disabled={loading}
          />
        </div>
        
        <div>
          <label htmlFor="password">Senha</label>
          <input 
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            disabled={loading}
          />
        </div>
        
        {/* Botão Principal */}
        <button 
          type="submit" 
          disabled={loading}
          className="main-button"
        >
          {loading ? 'Aguarde...' : (isLogin ? 'Entrar' : 'Registrar')}
        </button>
      </form>

      {/* Mensagem de Status */}
      {message.text && (
        <div className={`alert-box ${alertClass}`}>
          {message.text}
        </div>
      )}

      {/* Link para Alternar Modo */}
      <p className="switch-text">
        {isLogin ? 'Novo por aqui?' : 'Já possui uma conta?'}
        <button 
          onClick={() => setIsLogin(!isLogin)} 
          className="switch-button" 
        >
          {isLogin ? 'Crie uma conta' : 'Fazer Login'}
        </button>
      </p>
    </div>
  );
}

export default AuthForm;