// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // <-- ESTA LINHA É CRUCIAL
// Não deve haver NENHUMA linha de importação do Chakra UI aqui.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* AQUI VOCÊ SÓ RENDERIZA O COMPONENTE PRINCIPAL */}
    <App />
  </React.StrictMode>,
);