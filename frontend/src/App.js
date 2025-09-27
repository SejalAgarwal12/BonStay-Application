import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/AppNavbar";
import Footer from "../src/components/Footer";

import Register from "../src/pages/Register";
import Login from "../src/pages/Login";
import Home from "../src/pages/Home";
import Hotels from "../src/pages/Hotels";
import AddReview from "../src/pages/AddReview";
import BookRoom from "./pages/BookRoom";
import Bookings from "./pages/Bookings";
import RescheduleBooking from "./pages/RescheduleBooking";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import {AuthProvider} from '../src/context/AuthContext'


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/bookRoom/:id" element={<BookRoom />} />
          <Route path="/addReview/:id" element={<AddReview />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/reschedule/:id" element={<RescheduleBooking />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
