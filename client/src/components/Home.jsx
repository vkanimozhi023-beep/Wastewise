import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  console.log('Logged in user:', user)

  const isAdmin = user?.role?.toLowerCase() === 'admin'

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div className="home-container">

      <nav className="home-navbar">
        <h2>♻️ WasteWise</h2>

        <div className="home-links">
          <Link to="/">Home</Link>

          {user ? (
  <>
    <Link to="/dashboard">Dashboard</Link>

    {isAdmin ? (
      <Link to="/dashboard">All Reports</Link>
    ) : (
      <>
        <Link to="/addwaste">Report Garbage</Link>
        <Link to="/my-reports">My Reports</Link>
      </>
    )}

    <button onClick={handleLogout}>Logout</button>
  </>
) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tag">SMART WASTE MANAGEMENT</p>

          <h1>
            Let's Build a
            <span> Cleaner Future</span>
          </h1>

          <p className="hero-description">
            Together, we can create cleaner streets,
            greener cities and a better tomorrow.
          </p>

          <div className="hero-buttons">
            <Link
              to={isAdmin ? '/dashboard' : user ? '/addwaste' : '/login'}
              className="report-btn"
            >
              {isAdmin ? 'Admin Dashboard →' : 'Report Garbage →'}
            </Link>

            <a href="#how-it-works" className="explore-btn">
              Explore More
            </a>
          </div>
        </div>

        <div className="earth-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="earth">🌍</div>
          <div className="floating-icon recycle">♻️</div>
          <div className="floating-icon leaf">🌱</div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <h2>How WasteWise Works</h2>
        <p>Three simple steps towards a cleaner city.</p>

        <div className="steps-container">
          <div className="step-card">
            <span>📍</span>
            <h3>Report</h3>
            <p>Report garbage-filled areas in your locality.</p>
          </div>

          <div className="step-card">
            <span>📊</span>
            <h3>Track</h3>
            <p>Track your complaint status easily.</p>
          </div>

          <div className="step-card">
            <span>🚛</span>
            <h3>Collect</h3>
            <p>Help make your surroundings clean.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <h3>WasteWise ♻️</h3>
        <p>Small actions. Cleaner cities. Greener future.</p>
      </footer>

    </div>
  )
}

export default Home