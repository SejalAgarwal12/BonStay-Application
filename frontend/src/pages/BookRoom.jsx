import React, { useEffect } from "react";
import "./form.css";
import api from "../services/api";
import { useState } from "react";

import { Form, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function BookRoom() {
  const [form, setForm] = useState({
    startDate: "",
    endDate: "",
    noOfRooms: "",
    noOfPersons: "",
    typeOfRoom: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();
  const { id } = useParams();
  const {authUser} = useAuth();

  useEffect(() => {
    console.log("hotelID: ", id);
    if (id) {
      setForm((prev) => ({ ...prev, hotelId: id, userId: authUser.id}));
    }
  }, [id,authUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/bookings", form);
      if (res.status === 201 || res.status === 200) {
        alert("Bookings succesfull");
        navigate("/bookings");
      } else {
        alert("Unexpected response. Please try again.");
      }
    } catch (error) {
      console.log("error while bookings: ", error);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="form-outerDiv bg-image">
      <div className="form-innerDiv">
        <Form onSubmit={handleSubmit}>
          <h2 className="form-heading text-center">Book Room with BonStay</h2>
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
          <Form.Group className="mb-3" controlId="rooms">
            <Form.Label>No. Of Rooms</Form.Label>
            <Form.Control
              type="number"
              name="noOfRooms"
              value={form.noOfRooms}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="persons">
            <Form.Label>No. Of Persons</Form.Label>
            <Form.Control
              type="number"
              name="noOfPersons"
              value={form.noOfPersons}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="roomType">
            <Form.Label>Type Of Rooms</Form.Label>
            <Form.Select
              name="typeOfRoom"
              value={form.typeOfRoom}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Room Type --</option>
              <option value="standard">Standard</option>
              <option value="deluxe">Deluxe</option>
              <option value="suite">Suite</option>
            </Form.Select>
          </Form.Group>

          <Button className="form-buttons w-100 mb-2" type="submit">
            Book Room
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default BookRoom;
