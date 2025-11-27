import React from 'react'
import AddCard from '../components/AddCard'
import Navbar from '../components/Navbar'
function AdminDashboard() {
  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          padding: "40px",
          background:
            "linear-gradient(135deg, #f1f4f9, #dce3f0)",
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
          className="container"
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <AddCard />
        </div>
      </div>
    </>
  )
}

export default AdminDashboard;
