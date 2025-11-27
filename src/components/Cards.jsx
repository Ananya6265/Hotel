import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRoomsAPI } from "../services/allAPI";

export default function Cards({ onBook }) {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const data = await getRoomsAPI();
      setRooms(data);
    } catch (err) {
      console.error("Failed to fetch rooms:", err);
    }
  };

  return (
    <>
      <style>{`
        .cards-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          max-width: 1100px;
          margin: 0 auto;
          padding: 1rem;
        }

        @media(min-width: 768px) {
          .cards-row { grid-template-columns: repeat(3, 1fr); }
        }

        .card {
          background: linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(2,6,23,0.35);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          flex-direction: column;
          transition: transform .18s ease, box-shadow .18s ease;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px rgba(2,6,23,0.45);
        }

        .card-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          display: block;
        }

        .card-body {
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .card-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: #f4f6fb;
          margin: 0;
        }

        .book-btn {
          background: linear-gradient(135deg, #98b1e2ff, #d6e0ecff);
          color: #002b80;
          border: none;
          padding: 0.55rem 0.9rem;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 700;
          box-shadow: 0 6px 18px rgba(4,10,44,0.12);
        }

        .book-btn:active { transform: translateY(1px); }
        .card-meta {
          display:flex;
          align-items:center;
          gap:0.5rem;
        }
      `}</style>

      <div className="cards-row">
        {rooms.map((room) => (
          <div className="card" key={room._id}>
            <img className="card-img" src={room.image} alt={room.name} />
            <div className="card-body">
              <div>
                <p className="card-title">{room.name}</p>
                <small style={{ color: "rgba(255,255,255,0.7)" }}>₹ {room.rate} </small>
              </div>

              <div className="card-meta">
                <Link to="/book">
                  <button
                    className="book-btn"
                    onClick={() => onBook ? onBook(room) : alert(`Book now: ${room.name}`)}
                  >
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
