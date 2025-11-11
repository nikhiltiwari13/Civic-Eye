import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './Compo/Navbar.jsx';
import Footer from './Compo/Footer.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Login from './Pages/Login.jsx';
import Complaints from './Pages/Complaints.jsx';
import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import { useContext, useEffect } from 'react';
import { StoreContext } from './Context/StoreContext.jsx';
import Raise from './Pages/Raise.jsx';
import Guide from './Pages/Guide.jsx';
import EditComplaint from './Pages/EditComplaint.jsx';
import AdminComplaints from './Pages/AdminComplaints.jsx';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const { user, loadingAuth } = useContext(StoreContext);

  // ✅ Close popup whenever user is restored / logged in
  useEffect(() => {
    if (user) {
      setShowLogin(false);
    }
  }, [user]);
  return (
    <>
      {showLogin && <Login setShowLogin={setShowLogin} />}
      <Navbar setShowLogin={setShowLogin} />
      <div className="d-flex flex-column min-vh-100">
        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home setShowLogin={setShowLogin} />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/about" element={<About />} />
            <Route path="/complaints" element={<Complaints />} />

            <Route
              path="/raise-concern"
              element={
                loadingAuth ? null : user ? (
                  <Raise />
                ) : (
                  <Navigate to="/" state={{ showLogin: true }} />
                )
              }
            />

            <Route
              path="/complaint/edit/:id"
              element={
                loadingAuth ? null : user ? (
                  <EditComplaint />
                ) : (
                  <Navigate to="/" state={{ showLogin: true }} />
                )
              }
            />

            <Route
              path="/admin/complaints"
              element={
                loadingAuth ? null : user?.isAdmin ? (
                  <AdminComplaints />
                ) : (
                  <Navigate to="/" />
                )
              }
            />
          </Routes>
        </div>
      </div>
      <Footer />

      <ToastContainer position="top-right" autoClose={4000} />
    </>
  );
}

export default App;
