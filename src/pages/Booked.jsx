import React, { useState } from "react";
import Navbar from "../components/Navbar";

function Booked() {
  const [bookings] = useState([
    { id: 1, name: "John Doe", rooms: 2, status: "Booked" },
    { id: 2, name: "Jane Smith", rooms: 1, status: "Cancelled" },
    { id: 3, name: "Alice Johnson", rooms: 3, status: "Booked" },
    { id: 4, name: "Samuel Green", rooms: 1, status: "Cancelled" },
  ]);

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          padding: "40px",
          background: "linear-gradient(135deg, #f1f4f9, #dce3f0)",
          fontFamily: "Poppins",
        }}
      >
        <div className="text-center mb-5">
          <h1
            className="fw-bold"
            style={{
              fontSize: "38px",
              color: "#003366",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Booked Rooms
          </h1>

          <p
            style={{
              color: "#555",
              fontSize: "18px",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            See booked and cancelled rooms.
          </p>
        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            overflowX: "auto",
          }}
        >
          <table
            className="table table-bordered"
            style={{ minWidth: "500px", textAlign: "center" }}
          >
            <thead style={{ backgroundColor: "#003366", color: "white" }}>
              <tr>
                <th>Name</th>
                <th>Rooms</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.name}</td>
                  <td>{b.rooms}</td>
                  <td>
                    <span
                      className={`badge ${
                        b.status === "Booked" ? "bg-success" : "bg-danger"
                      }`}
                      style={{ padding: "8px 12px", fontSize: "14px" }}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Booked;
