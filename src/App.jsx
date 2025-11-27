import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Landing from "./pages/Landing"
import AdminDashboard from "./pages/AdminDashboard";
import Booking from "./pages/Booking";
import Booked from "./pages/Booked";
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
<Route path="/register" element={<Auth insideRegister={true} />} />      
<Route path="/admin" element={<AdminDashboard />} />
<Route path="/book" element={<Booking />} />
<Route path="/booked" element={<Booked />} />



</Routes>


    </Router>
     
    </>
  )
}

export default App
