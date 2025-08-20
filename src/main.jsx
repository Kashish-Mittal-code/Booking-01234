import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes } from "react-router-dom";
import App from "./App.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Registration.jsx";
import AppointmentBooking from "./components/AppointmentBooking.jsx";
import Prescriptions from "./components/Prescription.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/appointment-booking" element={<AppointmentBooking />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
        </Routes>
      </main>
    </BrowserRouter>
  </React.StrictMode>
);
