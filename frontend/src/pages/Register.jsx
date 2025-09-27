import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";

import { Form, Button } from "react-bootstrap";
import './form.css'

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email format";
    if (!/^\d{10}$/.test(form.phoneNumber))
      newErrors.phoneNumber = "Mobile number must be 10 digits";
    if (!form.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const res = await api.post("/users", form);
        if (res.status === 201 || res.status === 200) {
        alert("Registration successful! Please log in.");
        navigate("/login");
      } else {
        alert("Unexpected response. Please try again.");
      }        
      } catch (error) {
        console.log("error while registering user: ", error);
        alert("Server error. Please try again later.");
      }
    }
  };

  return (
    <div className="form-outerDiv bg-image">
      <div className="form-innerDiv">
        <Form onSubmit={handleSubmit}>
          <h2 className="form-heading text-center">Welcome to BonStay</h2>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label className="form-label">Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
              {errors.name && <p className="error text-danger">{errors.name}</p>}
          </Form.Group>

          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
              {errors.email && <p className="error text-danger">{errors.email}</p>}
          </Form.Group>

          <Form.Group className="mb-3" controlId="password">
            <Form.Label>password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <p className="error text-danger">{errors.password}</p>}
          </Form.Group>

          <Form.Group className="mb-3" controlId="address">
            <Form.Label>address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
            />
            {errors.address && <p className="error text-danger">{errors.address}</p>}

          </Form.Group>
          
          <Form.Group className="mb-3" controlId="phoneNumber">
            <Form.Label>phoneNumber</Form.Label>
            <Form.Control
              type="number"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
            />
              {errors.phoneNumber && <p className="error text-danger">{errors.phoneNumber}</p>}
          </Form.Group>

          <Button type="submit" className="form-buttons w-100 mb-2">Register</Button>
        </Form>
        <p className="mb-2">
          Already have an account? <Link to="/login">LogIn</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
