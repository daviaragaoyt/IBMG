import './lib/movimento' // Precisa ser o primeiro: mantém as animações sempre ligadas
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css' // Importante para o Tailwind funcionar

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)