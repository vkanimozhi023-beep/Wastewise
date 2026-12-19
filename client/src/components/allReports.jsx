import React, { useEffect, useState } from 'react'

function AllReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')

  const fetchReports = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://localhost:5000/api/reports',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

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

  useEffect(() => {
    fetchReports()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      await fetchReports()
      alert('Status updated successfully!')
    } catch (err) {
      alert(err.message)
      fetchReports()
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <h2>Loading Reports...</h2>
      </div>
    )
  }

  return (
    <div className="all-reports-page">
      <h1>All Waste Reports</h1>
      <p className="page-subtitle">View and manage all user waste reports.</p>

      {error && <p>{error}</p>}

      {reports.length === 0 && !error && (
        <p>No reports found.</p>
      )}

      {reports.map(report => (
        <div className="all-report-card" key={report._id}>
          <h3>{report.area}</h3>

          <p>User: {report.user?.name || report.user?.email || 'N/A'}</p>
          <p>Landmark: {report.landmark}</p>
          <p>Waste Type: {report.wasteType}</p>
          <p>Description: {report.description}</p>

          <p>
            Date: {report.createdAt
              ? new Date(report.createdAt).toLocaleDateString('en-IN')
              : 'N/A'}
          </p>

          <p>
            Status: <span className="status">{report.status}</span>
          </p>

          <label>Update Status:</label>

          <select
            value={report.status}
            onChange={e => updateStatus(report._id, e.target.value)}
          >
            <option value="Reported">Reported</option>
            <option value="In Progress">In Progress</option>
            <option value="Collected">Collected</option>
          </select>
        </div>
      ))}
    </div>
  )
}

export default AllReports