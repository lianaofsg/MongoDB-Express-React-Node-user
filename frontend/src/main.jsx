// Lianlian Shen c0945951

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// Import Bootstrap CSS framework
import 'bootstrap/dist/css/bootstrap.min.css'
// Import Bootstrap icons
import 'bootstrap-icons/font/bootstrap-icons.css'
// Import AG-Grid styles for data table
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'

// Create React root and render App component with strict mode enabled
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
