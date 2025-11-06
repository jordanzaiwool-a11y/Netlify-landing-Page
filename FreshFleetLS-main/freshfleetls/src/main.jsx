import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Renders the root of the application.
 *
 * This function creates a React root, renders the `App` component into it,
 * and wraps the entire application in `StrictMode` for development-time checks.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
