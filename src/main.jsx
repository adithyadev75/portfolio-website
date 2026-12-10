import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'
import './styles/primitives.css'

const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    <App isContact={root.dataset.page === 'contact'} />
  </StrictMode>,
)
