import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";

import { Form, Button } from "react-bootstrap";
import "./form.css";

function AddReview() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    reviews: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      // if you use put post or patch , it will overwrite pervios reviews
      //get hotel Details
      const hotelRes = await api.get(`/hotels/${id}`);
      const hotel = hotelRes.data;
      //append new review to existing array
      const updatedReviews = [...(hotel.reviews || []), form.reviews];
      //send patch request with updated array
      const res = await api.patch(`/hotels/${id}`, { reviews: updatedReviews });
      if (res.status === 201 || res.status === 200) {
        alert("Review Added");
        navigate("/hotels");
      } else {
        alert("Unexpected response. Please try again.");
      }
    } catch (error) {
      console.error("Error adding review:", error);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="form-outerDiv bg-image">
      <div className="form-innerDiv">
        <Form onSubmit={handleSubmit}>
          <h2 className="form-heading text-center">
            Your Reviews Matter to Us{" "}
          </h2>
          <Form.Group className="mb-3" controlId="reviews">
            <Form.Label className="form-label">Add Review</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="reviews"
              value={form.reviews}
              onChange={handleChange}
            />
          </Form.Group>
          <Button className="form-buttons w-100 mb-2" type="submit">
            Add Reviews{" "}
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default AddReview;
