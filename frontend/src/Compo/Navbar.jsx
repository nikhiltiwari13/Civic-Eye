import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import '../Style/Nav.css';
import { StoreContext } from '../Context/StoreContext';

const Navbar = ({ setShowLogin }) => {
  const { token, setToken, user, setUser } = useContext(StoreContext);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);

    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-2">
      <div className="container-fluid px-3">
        {/* LOGO */}
        <NavLink className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/LogoCivic.png"
            alt="Civic Logo"
            style={{ height: '50px', width: 'auto' }}
          />
        </NavLink>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul
            className="navbar-nav mx-auto text-center gap-lg-3"
            style={{ fontSize: '18px', fontWeight: '600' }}
          >
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/guide"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Guide
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/raise-concern"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Raise Concern
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/complaints"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Complaints
              </NavLink>
            </li>

            {user?.isAdmin && (
              <li className="nav-item">
                <NavLink
                  to="/admin/complaints"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  Admin
                </NavLink>
              </li>
            )}

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                About
              </NavLink>
            </li>
          </ul>

          {/* RIGHT SIDE BUTTONS */}
          <div className="d-flex justify-content-center mt-3 mt-lg-0">
            {token && user ? (
              <div className="d-flex align-items-center gap-2">
                <span className="text-white mb-0 d-none d-lg-block">
                  Hi, <strong>{user.name}</strong>
                </span>
                <button
                  className="btn btn-outline-light px-4 py-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                className="btn btn-primary px-4 py-2"
                onClick={() => setShowLogin(true)}
              >
                Sign Up
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
