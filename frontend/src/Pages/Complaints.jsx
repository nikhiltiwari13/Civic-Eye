import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { StoreContext } from '../Context/StoreContext';
import '../Style/Complaints.css';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Complaints = () => {
  const { url, user, token } = useContext(StoreContext);
  const navigate = useNavigate();

  // State to store all complaints fetched from DB
  const [complaints, setComplaints] = useState([]);

  // Fetch complaints from backend API
  const fetchComplaints = async () => {
    try {
      const res = await axios.get(`${url}/api/complaint/fetch`);
      // If data exists, store it. If not, just set empty array
      setComplaints(res.data || []);
    } catch (err) {
      console.log('Error fetching complaints', err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint?'))
      return;

    try {
      const res = await axios.delete(`${url}/api/complaint/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      //Remove complaint from UI
      setComplaints((prev) => prev.filter((c) => c._id !== id));
      toast.success(res.data.message);
    } catch (err) {
      const res = err?.response?.data;
      if (res?.errors?.length > 0) {
        toast.error(res.errors[0]);
      } else if (res?.message) {
        toast.error(res.message);
      } else {
        toast.error('Something went wrong');
      }
    }
  };
  // Runs only once → fetch complaints on component load
  useEffect(() => {
    fetchComplaints();
  }, []);

  // Returns a colored Bootstrap badge based on complaint status
  const getStatusBadge = (status) => {
    if (!status) return null;

    const map = {
      Resolved: 'success',
      'In Progress': 'warning',
      Pending: 'danger',
    };

    return (
      <span className={`badge bg-${map[status] || 'secondary'}`}>{status}</span>
    );
  };

  return (
    <div className="container py-4">
      <h2 className="text-center fw-bold mb-4">Community Complaints</h2>

      <div className="row g-4">
        {/* Show message if no complaints found */}
        {complaints.length === 0 && (
          <p style={{ textAlign: 'center' }}>No complaints found.</p>
        )}

        {/* Loop through complaint list and show each card */}
        {complaints.map((item) => (
          <div className="col-md-4" key={item._id}>
            {/* Main card container with hover style */}
            <div className="card h-100 shadow-sm complaint-card">
              {/* Show image if present — clicking opens image in new tab */}
              {item.image && (
                <img
                  src={`${url}/uploads/${item.image}`}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                  onClick={() => {
                    window.open(`${url}/uploads/${item.image}`, '_blank'); // View full image
                  }}
                />
              )}

              <div className="card-body">
                {/* Basic details */}
                <h5 className="card-title fw-bold">{item.title}</h5>
                <p className="card-text">{item.description}</p>

                <p>
                  <strong>Category:</strong> {item.category}
                </p>
                <p>
                  <strong>Location:</strong> {item.location}
                </p>

                <p>
                  <strong>Status: </strong>
                  {getStatusBadge(item.status)}
                </p>

                {/* View location on Google Maps */}
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => {
                    window.open(
                      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        item.location
                      )}`,
                      '_blank'
                    );
                  }}
                >
                  📍 View on Map
                </button>

                {/* If logged-in user is owner → show Edit + Delete buttons */}
                {user &&
                  item?.user &&
                  item.user._id === user.id &&
                  item.status === 'Pending' && (
                    <div className="mt-3 d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary px-3 py-1"
                        onClick={() => navigate(`/complaint/edit/${item._id}`)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger px-3 py-1"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
              </div>

              {/* User who submitted the complaint */}
              <div className="card-footer text-muted small">
                Posted by: {item?.user?.name || 'Unknown'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Complaints;
