import { Link,useNavigate } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";

import { Form, Button } from "react-bootstrap";
import './form.css';
import { useAuth } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({
    name: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const {login} = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const res = await api.get("/users");
        const user = res.data;
        const matchedUser = user.find(
          (u) => u.name === form.name && u.password === form.password
        );
        if (matchedUser) {
          login(matchedUser)
          navigate("/home");
        } else {
          alert("invalid credentials");
        }
      } catch (error) {
        console.log("error while login: ", error);
        alert("Server error. Please try again later.");
      }
    }
  };

  return (
    <div  className="form-outerDiv bg-image">
      <div className="form-innerDiv">
        <Form onSubmit={handleSubmit}>
          <h2 className="form-heading text-center">BonStay with us</h2>
          <Form.Group className="mb-3" controlId="username">
            <Form.Label className="form-label">Username</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <p className="text-danger">{errors.name && <p className="error">{errors.name}</p>}</p>
          </Form.Group>
                    
          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            <p className="text-danger">{errors.password && <p className="error">{errors.password}</p>}</p>
          </Form.Group>

          <Button className="form-buttons w-100 mb-2" type="submit">
            LogIn
          </Button>
        </Form>
        <p>
          Dont have an account? <Link to="/">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
