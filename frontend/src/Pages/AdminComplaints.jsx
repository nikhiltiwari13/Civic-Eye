import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { StoreContext } from '../Context/StoreContext';
import { toast } from 'react-toastify';

const AdminComplaints = () => {
  const { url, token } = useContext(StoreContext);
  const [complaints, setComplaints] = useState([]);

  // Fetch all complaints
  const fetchData = async () => {
    try {
      const res = await axios.get(`${url}/api/admin/complaints`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setComplaints(res.data.complaints || []);
    } catch (err) {
      toast.error('Error fetching complaints');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update status
  const updateStatus = async (id, status) => {
    try {
      const res = await axios.put(
        `${url}/api/admin/complaints/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success(res.data.message);

      // Update UI
      setComplaints((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status } : c))
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error updating status');
    }
  };

  // Delete Complaint
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      const res = await axios.delete(`${url}/api/admin/complaints/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success(res.data.message);
      setComplaints((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Error deleting');
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-center fw-bold mb-4">Admin — Manage Complaints</h2>

      {complaints.length === 0 && (
        <p className="text-center">No complaints found</p>
      )}

      {/* ✅ Desktop Table */}
      <div className="d-none d-md-block table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>User</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((c) => (
              <tr key={c._id}>
                <td>{c.title}</td>
                <td>{c?.user?.name || 'Unknown'}</td>
                <td>{c.category}</td>
                <td>{c.location}</td>
                <td>
                  {c.status === 'Resolved' ? (
                    <span className="badge bg-success">Resolved</span>
                  ) : (
                    <select
                      className="form-select form-select-sm"
                      value={c.status}
                      onChange={(e) => updateStatus(c._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  )}
                </td>

                <td>
                  {c.image ? (
                    <img
                      src={`${url}/uploads/${c.image}`}
                      style={{ height: 50, width: 70, objectFit: 'cover' }}
                      alt="img"
                    />
                  ) : (
                    '—'
                  )}
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(c._id)}
                    disabled={c.status !== 'Pending'}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Mobile Cards */}
      <div className="d-md-none">
        {complaints.map((c) => (
          <div key={c._id} className="card mb-3 shadow-sm p-2">
            <div className="row g-2">
              <div className="col-4">
                {c.image ? (
                  <img
                    src={`${url}/uploads/${c.image}`}
                    style={{ width: '100%', height: 80, objectFit: 'cover' }}
                    alt="img"
                  />
                ) : (
                  <div className="text-center">No Img</div>
                )}
              </div>

              <div className="col-8">
                <h6 className="fw-bold mb-1">{c.title}</h6>
                <p className="mb-1 small">👤 {c?.user?.name || 'Unknown'}</p>
                <p className="mb-1 small">📍 {c.location}</p>
                <p className="mb-1 small">🏷 {c.category}</p>

                <div className="mb-2">
                  {c.status === 'Resolved' ? (
                    <span className="badge bg-success">Resolved</span>
                  ) : (
                    <select
                      className="form-select form-select-sm"
                      value={c.status}
                      onChange={(e) => updateStatus(c._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  )}
                </div>

                <button
                  className="btn btn-sm btn-danger w-100"
                  onClick={() => handleDelete(c._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminComplaints;
