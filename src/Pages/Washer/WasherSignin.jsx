// src/pages/washer/WasherSignin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const WasherSignin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();
  setErr("");
  try {
    const res = await fetch("http://localhost:8080/api/washers/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    // basic status logging for debug
    console.log("status:", res.status);

    const text = await res.text();
    console.log("raw response:", text);

    if (!text) {
      throw new Error("Empty response from server");
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("Server returned non-JSON response: " + text);
    }

    if (!res.ok) {
      const msg = data?.message || data?.error || `Login failed (status ${res.status})`;
      throw new Error(msg);
    }

    // Accept multiple token field names (server uses jwtToken)
    const token = data?.token ?? data?.jwtToken ?? data?.accessToken ?? data?.authToken ?? data?.data?.token;

    if (!token) {
      console.warn("No token field found in response JSON", data);
      throw new Error("Login succeeded but server did not return a token");
    }

    // Normalize to a single key used across your app
    localStorage.setItem("token", token);
    navigate("/washer/dashboard");
  } catch (err) {
    console.error("signin error:", err);
    setErr(err.message || "Login failed");
  }
};


  return (
    <div className="container py-5" style={{maxWidth: 600}}>
      <h3>Washer Sign In</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={handleSubmit} className="mt-3">
        <input name="email" value={email} onChange={e=>setEmail(e.target.value)} className="form-control mb-2" placeholder="Email" type="email" required />
        <input name="password" value={password} onChange={e=>setPassword(e.target.value)} className="form-control mb-2" placeholder="Password" type="password" required />
        <div className="d-flex gap-2">
          <button className="btn btn-primary" type="submit">Login</button>
        </div>
      </form>
    </div>
  );
};

export default WasherSignin;