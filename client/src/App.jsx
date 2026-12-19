import React, { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom'

import './App.css'
import AddWaste from './components/addwaste'
import MyReports from './components/myReports'
import Dashboard from './components/dashboardComponents'
import Register from './components/registerComponents'
import Home from './components/Home'
import AllReports from './components/allReports'
function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Login failed')
        return
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

     navigate('/')
    } catch (error) {
      setMessage('Server connection failed')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-icon">♻️</div>

        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Together for a cleaner and greener future.
        </p>

        <div className="login-form">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login →</button>

          <p className="login-message">{message}</p>
        </div>

        <p className="login-bottom">
          WasteWise ♻️ | Clean City, Green City
        </p>
      </div>
    </div>
  )
}



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/addwaste" element={<AddWaste />} />
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/all-reports" element={<AllReports />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App