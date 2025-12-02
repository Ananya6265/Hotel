import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      style={{
        backdropFilter: "blur(10px)",
        background: "rgba(22, 1, 137, 0.96)",
        borderBottom: "1px solid rgba(255,255,255,0.3)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}
      className="navbar navbar-expand-lg navbar-light fixed-top p-3"
    >
      <div className="container-fluid">
        <Link
          className="navbar-brand fw-bold text-light"
          style={{ fontSize: "24px", letterSpacing: "1px" }}
          to="/"
        >
          Raynott
        </Link>

        <button
          className="navbar-toggler bg-info"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            
              <li className="nav-item">
                <Link className="nav-link fw-bold text-light mx-2" to="/home">
                  Home
                </Link>
              </li>
            

           <li className="nav-item">
                <Link className="nav-link fw-bold text-light mx-2" to="/booked">
                  Booking
                </Link>
              </li>
            



            {user && (
              <li className="nav-item">
                <button
                  className="btn btn-danger ms-3 px-3"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            )}

           
          </ul>
        </div>
      </div>
    </nav>
  );
}
