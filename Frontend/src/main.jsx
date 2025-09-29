import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AuthContext from './Context/AuthContext.jsx'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import SocketContext from './Context/SocketContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>  
    <AuthContext>
      <SocketContext>
      <App />
      </SocketContext>
    </AuthContext> 
    </BrowserRouter>
  </StrictMode>,
)
