import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    rooms: "",
    dates: "",
    members: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Details:", booking);
    alert("Booking Submitted Successfully!");
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #f0f4ff, #dce6f5)",
          padding: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Poppins",
        }}
      >
        <div
          style={{
            width: "95%",
            maxWidth: "550px",
            background: "white",
            padding: "35px",
            borderRadius: "20px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
          }}
        >
          <h2
            className="text-center fw-bold mb-4"
            style={{ color: "#003366", fontSize: "28px" }}
          >
            Room Booking Form
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                required
                style={{ padding: "12px", borderRadius: "10px" }}
                onChange={(e) =>
                  setBooking({ ...booking, name: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
                style={{ padding: "12px", borderRadius: "10px" }}
                onChange={(e) =>
                  setBooking({ ...booking, email: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter your phone number"
                required
                style={{ padding: "12px", borderRadius: "10px" }}
                onChange={(e) =>
                  setBooking({ ...booking, phone: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Number of Rooms</label>
              <input
                type="number"
                className="form-control"
                placeholder="How many rooms?"
                required
                min="1"
                style={{ padding: "12px", borderRadius: "10px" }}
                onChange={(e) =>
                  setBooking({ ...booking, rooms: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Number of Days</label>
              <input
                type="number"
                className="form-control"
                placeholder="How many days?"
                required
                min="1"
                style={{ padding: "12px", borderRadius: "10px" }}
                onChange={(e) =>
                  setBooking({ ...booking, dates: e.target.value })
                }
              />
            </div>

            {/* Number of Members */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Number of Members
              </label>
              <input
                type="number"
                className="form-control"
                placeholder="Total members staying"
                required
                min="1"
                style={{ padding: "12px", borderRadius: "10px" }}
                onChange={(e) =>
                  setBooking({ ...booking, members: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className="btn w-100 fw-bold"
              style={{
                background: "linear-gradient(135deg, #8ca7e4, #d6e0eb)",
                color: "#002b80",
                padding: "12px",
                borderRadius: "12px",
                fontSize: "18px",
              }}
            >
              Book Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
