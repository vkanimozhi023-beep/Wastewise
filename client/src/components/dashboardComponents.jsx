import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')

  let user = {}
  try {
    user = JSON.parse(localStorage.getItem('user') || '{}')
  } catch {
    user = {}
  }

  const isAdmin = user.role?.toLowerCase() === 'admin'

  useEffect(() => {
    const fetchReports = async () => {
      try {
        if (!token) {
          navigate('/login')
          return
        }

        const url = isAdmin
          ? 'http://localhost:5000/api/reports'
          : 'http://localhost:5000/api/reports/my'

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load reports')
        }

        setReports(data.reports || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const countStatus = (status) =>
    reports.filter(report => report.status === status).length

  if (loading) {
    return <div className="dashboard">
      <h2>Loading Dashboard...</h2>
    </div>
  }

  return (
    <div className="dashboard">

      <h1>{isAdmin ? 'Admin Dashboard' : 'User Dashboard'}</h1>

      <p>
        {isAdmin
          ? 'Welcome to WasteWise Admin Panel'
          : 'Track your waste collection reports'}
      </p>

      {error && <p>{error}</p>}

     <div className="dashboard-cards">

  <div className="card">
    <div className="card-icon">📋</div>
    <h3>Total Reports</h3>
    <h2>{reports.length}</h2>
  </div>

  <div className="card">
    <div className="card-icon">📝</div>
    <h3>Reported</h3>
    <h2>{countStatus('Reported')}</h2>
  </div>

  <div className="card">
    <div className="card-icon">🚛</div>
    <h3>In Progress</h3>
    <h2>{countStatus('In Progress')}</h2>
  </div>

  <div className="card">
    <div className="card-icon">✅</div>
    <h3>Collected</h3>
    <h2>{countStatus('Collected')}</h2>
  </div>

</div>

      {isAdmin ? (
        <button onClick={() => navigate('/all-reports')}>
          View All Reports →
        </button>
      ) : (
        <button onClick={() => navigate('/addwaste')}>
          + Add New Report
        </button>
      )}

      <h2>Recent 5 Reports</h2>

      {reports.length === 0 ? (
        <p>No reports found.</p>
      ) : (
        reports.slice(0, 5).map(report => (
          <div className="report-card" key={report._id}>
            <h3>{report.area}</h3>
            <p>Waste Type: {report.wasteType}</p>
            <p>
              Date: {report.createdAt
                ? new Date(report.createdAt).toLocaleDateString('en-IN')
                : 'N/A'}
            </p>
            <p>
              Status: <span className="status">{report.status}</span>
            </p>
          </div>
        ))
      )}

    </div>
  )
}

export default Dashboard