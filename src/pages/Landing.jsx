import React from "react";
import { Link } from "react-router-dom";
function Landing() {
  return (
    <div className="w-100">
      <div
        className="d-flex align-items-center justify-content-center text-white"
        style={{
          height: "90vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center p-5 rounded" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <h1 className="display-3 fw-bold mb-3">Raynott Hotel</h1>
          <p className="lead mb-4">Experience World-Class Hospitality & Comfort</p>
          <Link to="/login"><button className="btn btn-light btn-lg px-4 py-2 fw-semibold shadow">
            Book Now
          </button></Link>
        </div>
      </div>

      <div className="container text-center py-5">
        <h2 className="fw-bold mb-4 fs-2">Welcome to Your Home Away From Home</h2>
        <p className="text-secondary fs-5">
          Nestled in the heart of the city, International Luxury Hotel offers premium rooms,
          fine dining, and world-class service. Whether you're traveling for leisure or
          business, we ensure your stay is unforgettable.
        </p>
      </div>

      <div className="container pb-5">
        <div className="row g-4">
          {[ 
            {
              title: "Luxury Rooms",
              desc: "Spacious, elegant, and designed for comfort.",
              img: "https://img.freepik.com/premium-photo/luxurious-bedroom-pastel-colours-neoclassical-style-with-large-bed-dressing-table-with-tv-unit-3d-render_295714-2224.jpg?semt=ais_hybrid&w=740&q=80 " ,
            },
            {
              title: "Fine Dining",
              desc: "Taste gourmet dishes from world-class chefs.",
              img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Relaxing Spa",
              desc: "Rejuvenate with our premium spa treatments.",
              img: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=80",
            },
          ].map((feature, index) => (
            <div className="col-md-4" key={index}>
              <div className="card shadow-lg border-0 rounded overflow-hidden h-100">
                <img src={feature.img} className="card-img-top" alt={feature.title} />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold fs-4">{feature.title}</h5>
                  <p className="text-secondary">{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


 <div className="container my-5">
      <div className="row align-items-center">

        <div className="col-lg-6 text-center mt-4 mt-lg-0">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D"
            alt="Hotel"
            className="img-fluid shadow rounded"
            style={{
              borderRadius: "20px",
              objectFit: "cover",
              width: "100%",
              maxHeight: "450px"
            }}
          />
        </div>


        <div className="col-lg-6">
          <h2 className="fw-bold mb-4" style={{ color: "#062c94ff" }}>About Us</h2>

          <p style={{ textAlign: "justify" }}>
           International Hotel Raynott is a refined sanctuary in the heart of the city, blending timeless elegance with modern comforts. From beautifully appointed rooms and world-class dining to attentive, personalized service, Raynott creates an atmosphere where every guest feels valued and pampered. Whether visiting for business or leisure, guests enjoy thoughtfully curated amenities—spa treatments, a fitness center, and seamless concierge services—designed to make each stay effortless and memorable. Experience warm hospitality, exquisite design, and thoughtful touches that turn a simple stay into a luxurious escape.
          </p>

          <p style={{ textAlign: "justify" }}>
            we believe hospitality is more than service — it's an experience.
            Our mission is to redefine luxury through comfort, care, and attention to detail.
            We aim to create a peaceful escape where guests feel valued, refreshed, and inspired.
          </p>

         
        </div>

     

      </div>
    </div>


      <footer className="bg-dark text-white text-center py-3 mt-4">
        <p className="m-0">© 2025 Raynott Hotel. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Landing;
