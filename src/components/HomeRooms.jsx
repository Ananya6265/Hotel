import React, { useState, useEffect } from "react";
import { getRoomsAPI } from "../services/allAPI";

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
    <div className="home-rooms-container">
      <div className="row">
        {rooms.map((room) => (
          <div className="col-md-4 mb-3" key={room._id}>
            <div className="card">
              <img
                src={room.image}
                className="card-img-top"
                alt={room.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title" style={{color:"rgba(22, 1, 137, 0.96)"}}>{room.name}</h5>
                <p className="card-text">₹ {room.rate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeRooms;
