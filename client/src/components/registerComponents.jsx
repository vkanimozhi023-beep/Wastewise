import React, { useState } from 'react'
import { Link ,useNavigate} from 'react-router-dom'

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()

    if (cleanName.length < 2 || cleanName.length > 50) {
      alert('Name must contain 2 to 50 characters')
      return
    }

    if (!/^[a-zA-Z ]+$/.test(cleanName)) {
      alert('Name should contain only letters')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      alert('Enter a valid email address')
      return
    }

    if (password.length < 8) {
      alert('Password must be at least 8 characters')
      return
    }

    if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      alert('Password must contain uppercase, lowercase and number')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            password,
            role: 'user'
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      ('Registration successful! Please login')
      navigate('/login')
      setName('')
      setEmail('')
      setPassword('')

    } catch (error) {
      alert(error.message || 'Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-icon">♻️</div>

        <h1>Create Account</h1>

        <p className="login-subtitle">
          Join WasteWise and help keep your city clean.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Create Account →'}
          </button>
        </form>

        <p className="login-bottom">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <p className="login-bottom">
          WasteWise ♻️ | Clean City, Green City
        </p>
      </div>
    </div>
  )
}

export default Register