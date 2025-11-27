import React from "react";
import Navbar from "../components/Navbar";
import HomeRooms from "../components/HomeRooms";

function Home() {
  return (
    <div>
      <Navbar />

      <section
        className="hero-section"
        style={{
          position: "relative",
          height: "60vh",
          backgroundImage: "url('https://digital.ihg.com/is/image/ihg/ihgor-member-rate-web-offers-1440x720?fit=crop,1&wid=1440&hei=720')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
      

       
        <div
          style={{
            position: "relative",
            textAlign: "center",
            zIndex: 1,
          }}
        >
          <h1 className="display-4 fw-bold">Welcome to Our Hotel</h1>
          <p className="lead">Comfort, Luxury, and Peace – All in One Place</p>
        </div>
      </section>

      <section className="container my-5">
        <h2 className="text-center mb-4 fw-bold" style={{color:"rgba(22, 1, 137, 0.96)"}}>Our Rooms</h2>
        <HomeRooms />
      </section>

      <footer className="text-center py-4 bg-dark text-white mt-5">
        &copy; {new Date().getFullYear()} Your Hotel Name. All Rights Reserved.
      </footer>
    </div>
  );
}

export default Home;
