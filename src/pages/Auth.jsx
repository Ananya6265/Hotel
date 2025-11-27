import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { registerAPI, loginAPI } from "../services/allAPI";

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const insideRegister = location.pathname === "/register";

  const [userData, setUserData] = useState({ username: "", email: "", password: "" ,role: "user",});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUserData({
      username: "",
      email: "",
      password: "",
      role: "user",
    });
  }, [insideRegister]);

 const handleRegister = async () => {
    const { username, email, password } = userData;

    if (!username || !email || !password) {
      return toast.warning("Please fill all fields");
    }

    setLoading(true);
    try {
      const response = await registerAPI({
        username,
        email,
        password,
        role: "user"
      });

      if (response?.status === 201) {
        toast.success("Registration Successful!");
        navigate("/login");
        return;
      }

      toast.error(response?.data?.message || "Registration failed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

 const handleLogin = async (e) => {
  e.preventDefault();
  const { email, password } = userData;

  if (!email || !password) {
    return toast.warning("Please fill all fields");
  }

  setLoading(true);
  try {
    const response = await loginAPI({ email, password });

    if (response.token) {
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      toast.success("Login successful");

      if (response.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }

    } else {
      toast.error(response.message || "Login failed");
    }
  } catch (err) {
    toast.error(err.message || "Login error");
  } finally {
    setLoading(false);
  }
};



  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "30px",
        fontFamily: "Poppins",
      }}
    >
      <div
        style={{
          width: "95%",
          maxWidth: "26rem",
          padding: "2.8rem 2.5rem",
          borderRadius: "28px",
          background: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          color: "white",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        }}
      >
        <h2 className="text-center fw-bold mb-4" style={{ fontSize: "32px", color: "#f6f6f8ff" }}>
          {insideRegister ? "CREATE ACCOUNT" : "WELCOME"}
        </h2>

        <form >
          {insideRegister && (
            <input
              name="username"
              type="text"
              placeholder="Username"
              className="form-control mb-3"
              style={{ padding: "12px", borderRadius: "12px" }}
              value={userData.username}
              onChange={(e) =>
                setUserData({ ...userData, username: e.target.value })
              }
            />
          )}

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="form-control mb-3"
            style={{ padding: "12px", borderRadius: "12px" }}
            value={userData.email}
             onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            style={{ padding: "12px", borderRadius: "12px" }}
            value={userData.password}
             onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
          />

          <button
            type="submit"
             onClick={insideRegister ? handleRegister : handleLogin}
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
              <>
                Already have an account?
                <Link to="/login" className="fw-bold" style={{ color: "white" }}>
                  {" "}Login
                </Link>
              </>
            ) : (
              <>
                Don’t have an account?
                <Link to="/register" className="fw-bold" style={{ color: "white" }}>
                  {" "}Register
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
