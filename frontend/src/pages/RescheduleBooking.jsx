import React from "react";
import "./form.css";
import api from "../services/api";
import { useState } from "react";

import { Form, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

function RescheduleBooking() {
  const [form, setForm] = useState({
    startDate: "",
    endDate: "",
  });
  const navigate = useNavigate();
  const { id } = useParams();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    //send patch request
    const res = await api.patch(`/bookings/${id}`, {
      startDate: form.startDate,
      endDate: form.endDate,
    });
    if (res.status === 200) {
      alert("Booking rescheduled successfully ✅");
      navigate("/bookings");
    } else {
      alert("Unexpected response. Please try again.");
    }
  };
  return (
    <div className="form-outerDiv bg-image">
      <div className="form-innerDiv">
        <Form onSubmit={handleSubmit}>
          <h2 className="form-heading text-center">Reschedule your bookings</h2>
          <Form.Group className="mb-3" controlId="startDate">
            <Form.Label className="form-label">Start Date</Form.Label>
            <Form.Control
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="endDate">
            <Form.Label>End Date</Form.Label>
            <Form.Control
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
            />
          </Form.Group>
          <Button className="form-buttons w-100 mb-2" type="submit">
            Reschedule
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default RescheduleBooking;
