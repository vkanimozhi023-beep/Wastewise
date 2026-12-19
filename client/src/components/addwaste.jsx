import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function AddWaste() {
  const [area, setArea] = useState('')
  const [landmark, setLandmark] = useState('')
  const [description, setDescription] = useState('')
  const [wasteType, setWasteType] = useState('Household')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (description.trim().length < 10) {
      alert('Description must contain at least 10 characters')
      return
    }

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        alert('Please login first')
        return
      }

      const response = await fetch(
        'http://localhost:5000/api/reports',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            area,
            landmark,
            wasteType,
            description
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Report submission failed')
      }

      alert('Waste report submitted successfully!')

      setArea('')
      setLandmark('')
      setDescription('')
      setWasteType('Household')

    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="waste-container">

      <nav className="waste-navbar">
        <h2>♻️ WasteWise</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/addwaste">Report Garbage</Link>
          <Link to="/my-reports">My Reports</Link>
        </div>
      </nav>

      <div className="waste-content">
        <div className="waste-card">
          <div className="waste-icon">♻️</div>

          <h1>Report Garbage</h1>
          <p>Help us create a cleaner and greener city.</p>

          <form onSubmit={handleSubmit}>
            <label>Area</label>
            <input
              type="text"
              placeholder="Enter your area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              required
            />

            <label>Landmark</label>
            <input
              type="text"
              placeholder="Enter nearby landmark"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              required
            />

            <label>Waste Type</label>
            <select
              value={wasteType}
              onChange={(e) => setWasteType(e.target.value)}
            >
              <option>Household</option>
              <option>Plastic</option>
              <option>Construction</option>
              <option>Other</option>
            </select>

            <label>Description</label>
            <textarea
              placeholder="Describe the garbage problem"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              minLength="10"
            />

            <button type="submit">Submit Report →</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddWaste