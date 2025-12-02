import React, { useState, useEffect } from "react";
import { getRoomsAPI } from "../services/allAPI";
import { Link } from "react-router-dom";

function HomeRooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const data = await getRoomsAPI();
      setRooms(data);
    } catch (err) {
      console.error("Failed to fetch rooms", err);
    }
  };

  return (
    <div className="home-rooms-container container py-4">
      <div className="row">
        {rooms.map((room) => (
          <div className="col-md-4 mb-4" key={room._id}>
            <div
              className="card shadow-sm border-0"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
              }}
            >
              <img
                src={room.image}
                className="card-img-top"
                alt={room.name}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5
                  className="card-title fw-bold"
                  style={{ color: "rgba(22, 1, 137, 0.96)" }}
                >
                  {room.name}
                </h5>
                <p className="card-text fs-5 text-muted mb-3">
                  ₹ {room.rate}
                </p>

                <Link to="/book">
                  <button
                    className="w-100"
                    style={{
                      background: "linear-gradient(135deg, #6151E3, #8C79F6)",
                      border: "none",
                      color: "white",
                      padding: "10px 15px",
                      fontSize: "16px",
                      borderRadius: "12px",
                      transition: "0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.03)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                    }}
                  >
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeRooms;
