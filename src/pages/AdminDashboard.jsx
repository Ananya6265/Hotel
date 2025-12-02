import React, { useState } from 'react';
import AddCard from '../components/AddCard';
import Navbar from '../components/Navbar';

function AdminDashboard() {
  // Sample data for demonstration
  const [bookings, setBookings] = useState([
    { id: 1, name: "John Doe", phone: "1234567890", rooms: 2, members: 4, status: "Booked" },
    { id: 2, name: "Jane Smith", phone: "9876543210", rooms: 1, members: 2, status: "Cancelled" },
    { id: 3, name: "Alice Johnson", phone: "5556667777", rooms: 3, members: 5, status: "Booked" },
  ]);

  const toggleBookingStatus = (id) => {
    setBookings(bookings.map(b =>
      b.id === id ? { ...b, status: b.status === "Booked" ? "Cancelled" : "Booked" } : b
    ));
  };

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
            Admin Dashboard
          </h1>

          <p
            style={{
              color: "#555",
              fontSize: "18px",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            Manage Room Listings, Add New Rooms, Update Pricing & Maintain Raynott Hotel Luxury Standards.
          </p>
        </div>

        <div
          className="container mb-5"
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <AddCard />
        </div>

        <div
          className="container"
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <h3 className="mb-4" style={{ color: "#003366" }}>Bookings</h3>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone Number</th>
                <th>No. of Rooms</th>
                <th>No. of Members</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.name}</td>
                  <td>{booking.phone}</td>
                  <td>{booking.rooms}</td>
                  <td>{booking.members}</td>
                  <td>
                    <button
                      className={`btn btn-${booking.status === "Booked" ? "danger" : "success"}`}
                      onClick={() => toggleBookingStatus(booking.id)}
                    >
                      {booking.status === "Booked" ? "Cancel" : "Book"}
                    </button>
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

export default AdminDashboard;
