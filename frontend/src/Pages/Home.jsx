import React, { useEffect } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import '../Style/Home.css';
import { useLocation, useNavigate } from 'react-router-dom';

const Home = ({ setShowLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    //This is used to show login pop up when logged out user tries to access protected route
    if (location.state?.showLogin) {
      setShowLogin(true);
    }
  }, [location.state]);

  return (
    <>
      {/* ✅ HERO SECTION WITH IMAGE */}
      <div className="home">
        <div className="overlay"></div>

        <div className="content text-center">
          <h1 className="display-4 fw-bold text-white">
            Make Civic Sense{' '}
            <span style={{ color: '#ffc107' }}>
              <Typewriter
                words={[
                  'a Daily Habit',
                  'a Community Effort',
                  "Everyone's Responsibility",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={50}
                deleteSpeed={40}
                delaySpeed={1000}
              />
            </span>
          </h1>

          <button
            onClick={() => navigate('/raise-concern')}
            className="btn btn-warning btn-lg mt-3"
          >
            Report an Issue
          </button>
        </div>
      </div>

      {/* ✅ WHY SECTION (below image) */}
      <section className="container py-5">
        <h2 className="text-center mb-4 fw-semibold">
          Why This Platform Matters
        </h2>
        <p className="text-center fs-5">
          Real change starts when citizens take responsibility. Report issues
          like garbage dumping, broken streetlights, potholes, and more — and
          track their resolution publicly.
        </p>
      </section>

      {/* ✅ ACTION CARDS SECTION */}
      <section className="container py-4">
        <div className="row g-4">
          {/* REPORT */}
          <div className="col-md-6">
            <div className="card h-100 text-center">
              <div className="card-body">
                <h5 className="card-title fw-bold">Report an Issue</h5>
                <p className="card-text">
                  Raise complaints instantly and help your city stay clean,
                  safe, and functional.
                </p>
                <button
                  onClick={() => navigate('/raise-concern')}
                  className="btn btn-outline-danger"
                >
                  Raise Complaint
                </button>
              </div>
            </div>
          </div>

          {/* VIEW */}
          <div className="col-md-6">
            <div className="card h-100 text-center">
              <div className="card-body">
                <h5 className="card-title fw-bold">View Community Issues</h5>
                <p className="card-text">
                  Explore complaints across your city and monitor what’s pending
                  or resolved.
                </p>
                <button
                  onClick={() => navigate('/complaints')}
                  className="btn btn-outline-primary"
                >
                  View Complaints
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
