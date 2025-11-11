import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-light pt-4 pb-2 mt-auto">
      <div className="container">
        {/* Top Section */}
        <div className="row text-center text-md-start">
          {/* About */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Civic Sense</h5>
            <p className="small">
              A platform to report civic issues such as road damage, water
              leaks, garbage accumulation, and more. Together, we can make our
              community better.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li>
                <NavLink
                  to="/guide"
                  onClick={handleScrollTop}
                  className="text-decoration-none text-light"
                >
                  Guide
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/raise-concern"
                  onClick={handleScrollTop}
                  className="text-decoration-none text-light"
                >
                  Raise Concern
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/complaints"
                  onClick={handleScrollTop}
                  className="text-decoration-none text-light"
                >
                  Complaints
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  onClick={handleScrollTop}
                  className="text-decoration-none text-light"
                >
                  About
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Contact</h6>
            <p className="small mb-1">📞 +91-999999999</p>
            <p className="small mb-1">📧 support@civicsense.com</p>
            <p className="small">📍 India</p>
          </div>
        </div>

        <hr className="border-secondary" />

        {/* Bottom Section */}
        <div className="text-center pb-2 small">
          © {new Date().getFullYear()} <strong>Civic Sense</strong>. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
