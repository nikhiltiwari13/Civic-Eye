import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';
import { toast } from 'react-toastify';

const EditComplaint = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { url, token } = useContext(StoreContext);

  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const [oldImage, setOldImage] = useState(null);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(`${url}/api/complaint/fetch/${id}`);
      const data = res.data;

      setForm({
        title: data.title,
        description: data.description,
        location: data.location,
        category: data.category,
        image: null,
      });
      setOldImage(data.image);
    } catch (err) {
      toast.error('Error loading complaint');
      navigate('/complaints');
    }
  };
  useEffect(() => {
    fetchComplaints();
  }, [id]);

  //  Handle text change
  const handleForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //  Handle file
  const handleFile = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const submit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('location', form.location);
      formData.append('category', form.category);
      if (form.image) formData.append('image', form.image);

      const response = await axios.put(
        `${url}/api/complaint/update/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        navigate('/complaints');
      } else {
        toast.error(response.data?.errors?.[0] || response.data?.message);
      }
    } catch (err) {
      const res = err?.response?.data;

      if (res?.errors && res.errors.length > 0) {
        toast.error(res.errors[0]);
      } else if (res?.message) {
        toast.error(res.message);
      } else {
        toast.error('Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 650 }}>
      <h2 className="text-center fw-bold mb-4">Edit Complaint</h2>

      <form onSubmit={submit}>
        {/* Title */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Title</label>
          <input
            type="text"
            name="title"
            className="form-control"
            value={form.title}
            onChange={handleForm}
            required
          />
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="4"
            value={form.description}
            onChange={handleForm}
            required
          />
        </div>

        {/* Location */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Location</label>
          <input
            type="text"
            name="location"
            className="form-control"
            value={form.location}
            onChange={handleForm}
            required
          />
        </div>

        {/* Category */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Category</label>
          <select
            name="category"
            className="form-select"
            value={form.category}
            onChange={handleForm}
            required
          >
            <option value="Road">Road</option>
            <option value="Garbage">Garbage</option>
            <option value="Water">Water</option>
            <option value="Electricity">Electricity</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Existing / Preview Image */}
        {oldImage && (
          <div className="mb-3">
            <label className="form-label fw-semibold">Current Image</label>
            <div className="text-center">
              <img
                src={`${url}/uploads/${oldImage}`}
                alt="complaint"
                style={{
                  width: '100%',
                  maxHeight: '220px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                }}
              />
            </div>
          </div>
        )}

        {/* Upload New Image */}
        <div className="mb-4">
          <label className="form-label fw-semibold">Upload New Image</label>
          <input
            type="file"
            className="form-control"
            name="image"
            onChange={handleFile}
            accept="image/*"
          />
        </div>

        {/* Submit */}
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Updating...' : 'Update'}
        </button>
      </form>
    </div>
  );
};

export default EditComplaint;
