import React, { useState } from "react";
import axios from "axios";

const WasherRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    status: "",
    rating: "",
    area: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.post("http://localhost:8080/api/washers/signup", formData);
      setMessage(res.data.message || "Washer registered successfully!");
      // If backend returns token, you can store it:
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Become a Washer - Register</h2>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" className="form-control mb-2" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" className="form-control mb-2" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" className="form-control mb-2" onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" className="form-control mb-2" onChange={handleChange} />
        <input type="text" name="status" placeholder="Status" className="form-control mb-2" onChange={handleChange} />
        <input type="number" step="0.1" name="rating" placeholder="Rating" className="form-control mb-2" onChange={handleChange} />
        <input type="text" name="area" placeholder="Area" className="form-control mb-2" onChange={handleChange} />
        
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  );
};

export default WasherRegister;
