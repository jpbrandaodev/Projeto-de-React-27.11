import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// apagar import css aqui
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
