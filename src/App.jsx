import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Landing from "./pages/Landing";
import AdminDashboard from "./pages/AdminDashboard";
import Booking from "./pages/Booking";
import Booked from "./pages/Booked";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const PrivateRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" />;
  if (role && user?.role !== role) return <Navigate to="/home" />;
  
  return children;
};

function App() {
  return (
    <>
      <Router>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          closeOnClick={false}
          theme="colored"
        />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/admin" element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          } />
          <Route path="/book" element={
            <PrivateRoute>
              <Booking />
            </PrivateRoute>
          } />
          <Route path="/booked" element={
            <PrivateRoute>
              <Booked />
            </PrivateRoute>
          } />
        </Routes>
      </Router>
    </>
  );
}

export default App;
