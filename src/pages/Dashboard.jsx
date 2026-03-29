import { useState, useEffect } from 'react';
import { getRequests, deleteRequest, updateRequestStatus } from '../services/api';

const Dashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await getRequests();
      setRequests(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch requests.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this requests?')) return;
    try {
      await deleteRequest(id);
      setRequests(requests.filter(req => req.id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete request.');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateRequestStatus(id, newStatus);
      setRequests(requests.map(req => req.id === id ? { ...req, status: newStatus } : req));
    } catch (err) {
      console.error(err);
      alert('Failed to update status.');
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'status-badge success';
      case 'working': return 'status-badge primary';
      case 'approved': return 'status-badge success';
      case 'rejected': return 'status-badge danger';
      default: return 'status-badge warning';
    }
  };

  if (loading) return <div className="loading">Loading requests...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Manage existing creative requests</p>
      </div>

      {requests.length === 0 ? (
        <div className="no-data">No requests found.</div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Club Name</th>
                <th>Type</th>
                <th>Description</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id}>
                  <td>#{req.id}</td>
                  <td className="fw-bold">{req.clubName}</td>
                  <td>{req.requestType}</td>
                  <td>{req.description}</td>
                  <td>{req.deadline}</td>
                  <td>
                    <span className={getStatusColor(req.status)}>{req.status || 'Pending'}</span>
                  </td>
                  <td className="actions">
                    {req.status !== 'Completed' && (
                      <select 
                        value={req.status || 'Pending'} 
                        onChange={(e) => handleStatusChange(req.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                        {req.status === 'Working' && (
                          <option value="Working" hidden>Working</option>
                        )}
                      </select>
                    )}

                    {req.status === 'Approved' && (
                      <button onClick={() => handleStatusChange(req.id, 'Working')} className="btn-action primary">
                        Start Working
                      </button>
                    )}
                    {req.status === 'Working' && (
                      <button onClick={() => handleStatusChange(req.id, 'Completed')} className="btn-action success">
                        Mark Complete
                      </button>
                    )}
                    <button onClick={() => handleDelete(req.id)} className="btn-action danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
