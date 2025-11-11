import React, { useState, useContext } from 'react';
import { StoreContext } from '../Context/StoreContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = ({ setShowLogin }) => {
  const [current, setCurrent] = useState('Sign Up');
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const { url, setToken, setUser } = useContext(StoreContext);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onLogin = async (e) => {
    e.preventDefault();
    //add login logic here
    let newUrl = url;

    if (current === 'Sign Up') {
      newUrl += '/api/user/register';
    } else {
      newUrl += '/api/user/login';
    }

    try {
      const response = await axios.post(newUrl, data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        setShowLogin(false);
        toast.success(response.data.message);

        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        //Reset form
        setData({
          name: '',
          email: '',
          password: '',
        });
      }
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        'Something went wrong';
      toast.error(msg);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center px-3"
      style={{
        position: 'fixed',
        width: '100vw',
        height: '100vh',
        zIndex: '1050',
        backgroundColor: '#00000080',
      }}
    >
      <div
        className="card p-4 shadow position-relative"
        style={{ width: '100%', maxWidth: '400px' }}
      >
        <button
          type="button"
          className="btn-close position-absolute top-0 end-0 m-3"
          aria-label="Close"
          onClick={() => setShowLogin(false)}
        ></button>

        <h3 className="text-center mb-4">{current}</h3>

        <form onSubmit={onLogin}>
          {current === 'Sign Up' && (
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                required
                value={data.name}
                name="name"
                onChange={handleChange}
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
              value={data.email}
              name="email"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              required
              value={data.password}
              name="password"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {current === 'Sign Up' ? 'Register' : 'Login'}
          </button>

          <div className="text-center mt-3">
            {current === 'Sign Up' ? (
              <p>
                Already have an account?{' '}
                <span
                  style={{ color: 'blue', cursor: 'pointer' }}
                  onClick={() => setCurrent('Login')}
                >
                  Login here
                </span>
              </p>
            ) : (
              <p>
                Don't have an account?{' '}
                <span
                  style={{ color: 'blue', cursor: 'pointer' }}
                  onClick={() => setCurrent('Sign Up')}
                >
                  Sign Up here
                </span>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
