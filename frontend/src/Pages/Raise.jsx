import React, { useContext, useState } from 'react';
import { StoreContext } from '../Context/StoreContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Raise = () => {
  const navigate = useNavigate(); //use to navigate to home page after raise complaint

  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    image: null,
  });

  const [loading, setLoading] = useState(false); //to disable raise complaint btn

  const handleForm = (e) => {
    //To handle form data but normal text inputs
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    //This mainly handles the image input as e.target.value doesn't containt that file data
    setForm((prev) => ({ ...prev, image: e.target.files[0] }));
  };
  const { url, token } = useContext(StoreContext);

  const onRaise = async (e) => {
    //This will mainly handle the calling to api.
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('location', form.location);
    formData.append('category', form.category);
    if (form.image) formData.append('image', form.image);

    try {
      const response = await axios.post(`${url}/api/complaint/add`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        toast.success(response.data.message);
        navigate('/complaints');
        setForm({
          title: '',
          description: '',
          location: '',
          category: '',
          image: null,
        });
      } else {
        toast.error(response.data?.errors?.[0] || response.data?.message);
      }
    } catch (err) {
      const res = err?.response?.data;
      if (res?.errors?.length > 0) {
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
    <>
      <div className="container py-5">
        <div
          className="card shadow-lg p-4 mx-auto"
          style={{ maxWidth: '700px' }}
        >
          <h2 className="text-center mb-4 text-primary fw-bold">
            Raise a Concern
          </h2>

          <form onSubmit={onRaise}>
            {/* Title */}
            <div className="mb-3">
              <label htmlFor="title" className="form-label fw-semibold">
                Title
              </label>
              <input
                type="text"
                className="form-control"
                id="title"
                name="title"
                placeholder="Enter issue title"
                value={form.title}
                onChange={handleForm}
                required
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label htmlFor="description" className="form-label fw-semibold">
                Description
              </label>
              <textarea
                className="form-control"
                id="description"
                name="description"
                rows="4"
                placeholder="Describe the issue"
                value={form.description}
                onChange={handleForm}
                required
              ></textarea>
            </div>

            {/* Location */}
            <div className="mb-3">
              <label htmlFor="location" className="form-label fw-semibold">
                Location
              </label>
              <input
                type="text"
                className="form-control"
                id="location"
                name="location"
                placeholder="Enter location"
                value={form.location}
                onChange={handleForm}
                required
              />
            </div>

            {/* Category */}
            <div className="mb-3">
              <label htmlFor="category" className="form-label fw-semibold">
                Category
              </label>
              <select
                className="form-select"
                id="category"
                name="category"
                value={form.category}
                onChange={handleForm}
                required
              >
                <option value="">Select category</option>
                <option value="Water">Water</option>
                <option value="Road">Road</option>
                <option value="Garbage">Garbage</option>
                <option value="Electricity">Electricity</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Image Upload */}
            <div className="mb-4">
              <label htmlFor="image" className="form-label fw-semibold">
                Upload Image
              </label>
              <input
                type="file"
                className="form-control"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="btn btn-primary w-50"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Raise Complaint'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Raise;
