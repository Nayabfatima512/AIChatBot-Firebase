import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthPorvider } from './context/AuthContext'

createRoot(document.getElementById('root')).render(
  <AuthPorvider>
<App />
  </AuthPorvider>
    
 
)
