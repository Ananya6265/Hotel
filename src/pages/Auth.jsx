import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { registerAPI, loginAPI } from "../services/allAPI";

export default function Auth() {
  const nav = useNavigate();
  const location = useLocation();
  const insideRegister = location.pathname === "/register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("All fields are required");
      return;
    }

    const reqBody = { name, email, password };

    try {
      setLoading(true);
      const result = await registerAPI(reqBody);

      if (result.status === 200 || result.status === 201) {
        toast.success("Registration Successful!");
        nav("/login");
      } else {
        toast.error(result?.response?.data?.message || "Registration failed");
      }
    } catch (err) {
      toast.error("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  
 const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    toast.error("Please enter email and password");
    return;
  }

  const reqBody = { email, password };

  try {
    setLoading(true);
    const result = await loginAPI(reqBody);

   if (result.status === 200) {
  localStorage.setItem("token", result.data.token);
  localStorage.setItem("user", JSON.stringify(result.data.user));  // store full user object

  toast.success("Login Successful!");

  if (result.data.user.role === "admin") {
    nav("/admin");
  } else {
    nav("/home");
  }
}
 else {
      toast.error(result?.response?.data?.message || "Invalid Credentials");
    }
  } catch (err) {
    toast.error("Cannot connect to server");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "30px",
        fontFamily: "Poppins"
      }}
    >
      <div style={{
        width: "95%",
        maxWidth: "26rem",
        padding: "2.8rem 2.5rem",
        borderRadius: "28px",
        background: "rgba(0, 0, 0, 0.6)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        color: "white",
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}>
        <h2 className="text-center fw-bold mb-4"
          style={{ fontSize: "32px", color: "#f6f6f8ff" }}>
          {insideRegister ? "CREATE ACCOUNT" : "WELCOME"}
        </h2>

        <form onSubmit={insideRegister ? handleRegister : handleLogin}>
          {insideRegister && (
            <input
              type="text"
              placeholder="Username"
              className="form-control mb-3"
              style={{ padding: "12px", borderRadius: "12px" }}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="form-control mb-3"
            style={{ padding: "12px", borderRadius: "12px" }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            style={{ padding: "12px", borderRadius: "12px" }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{
              background: "linear-gradient(135deg, #98b1e2ff, #d6e0ecff)",
              color: "#002b80",
              borderRadius: "14px",
              padding: "12px",
              fontSize: "18px",
            }}
            disabled={loading}
          >
            {loading ? "Processing..." : insideRegister ? "Sign Up" : "Login"}
          </button>

          <p className="text-center mt-4" style={{ color: "#e7e8eeff" }}>
            {insideRegister ? (
              <>Already have an account? <Link to="/login" className="fw-bold" style={{ color: "white" }}>Login</Link></>
            ) : (
              <>Don’t have an account? <Link to="/register" className="fw-bold" style={{ color: "white" }}>Register</Link></>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
