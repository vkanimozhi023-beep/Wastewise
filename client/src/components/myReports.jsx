import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function MyReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editId, setEditId] = useState(null)

  const [editData, setEditData] = useState({
    area: '',
    landmark: '',
    wasteType: '',
    description: ''
  })

  const token = localStorage.getItem('token')

  const fetchReports = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/reports/my',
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
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReports()
  }, [])

  const startEdit = (report) => {
    setEditId(report._id)

    setEditData({
      area: report.area || '',
      landmark: report.landmark || '',
      wasteType: report.wasteType || '',
      description: report.description || ''
    })
  }

  const saveEdit = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(editData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Update failed')
      }

      alert('Report updated successfully')
      setEditId(null)
      setLoading(true)
      await fetchReports()

    } catch (err) {
      alert(err.message)
    }
  }

  const deleteReport = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      alert('Report deleted successfully')
      setLoading(true)
      await fetchReports()

    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="reports-container">

      <nav className="reports-navbar">
        <h2>♻️ WasteWise</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/addwaste">Report Garbage</Link>
          <Link to="/my-reports">My Reports</Link>
        </div>
      </nav>

      <div className="reports-content">

        <h1>My Reports</h1>
        <p>Track your garbage complaints here.</p>

        {loading ? (
          <p>Loading reports...</p>
        ) : error ? (
          <p className="reports-error">Error: {error}</p>
        ) : reports.length === 0 ? (
          <div className="empty-reports">
            <span>📋</span>
            <h3>No Reports Found</h3>
            <p>You haven't submitted any garbage reports yet.</p>
            <Link to="/addwaste">Report Garbage →</Link>
          </div>
        ) : (

          <div className="reports-list">

            {reports.map((report) => (

              <div className="report-card" key={report._id}>

                {editId === report._id ? (

                  <>
                    <h3>Edit Report</h3>

                    <input
                      placeholder="Area"
                      value={editData.area}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          area: e.target.value
                        })
                      }
                    />

                    <input
                      placeholder="Landmark"
                      value={editData.landmark}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          landmark: e.target.value
                        })
                      }
                    />

                    <input
                      placeholder="Waste Type"
                      value={editData.wasteType}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          wasteType: e.target.value
                        })
                      }
                    />

                    <textarea
                      placeholder="Description"
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          description: e.target.value
                        })
                      }
                    />

                    <button onClick={() => saveEdit(report._id)}>
                      Save Changes
                    </button>

                    <button onClick={() => setEditId(null)}>
                      Cancel
                    </button>
                  </>

                ) : (

                  <>
                    <h3>📍 {report.area}</h3>

                    <p><strong>Landmark:</strong> {report.landmark}</p>
                    <p><strong>Waste Type:</strong> {report.wasteType}</p>
                    <p><strong>Description:</strong> {report.description}</p>

                    <p>
                      <strong>Date:</strong>{' '}
                      {report.createdAt
                        ? new Date(report.createdAt).toLocaleDateString('en-IN')
                        : 'Date not available'}
                    </p>

                    <p>
                      <strong>Status:</strong>
                      <span className="status">{report.status}</span>
                    </p>

                    <div className="report-actions">
                      <button onClick={() => startEdit(report)}>
                        Edit
                      </button>

                      <button onClick={() => deleteReport(report._id)}>
                        Delete
                      </button>
                    </div>
                  </>

                )}

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  )
}

export default MyReports