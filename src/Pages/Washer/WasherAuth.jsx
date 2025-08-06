// src/pages/washer/WasherAuth.jsx
import React from "react";
import { Link } from "react-router-dom";

const WasherAuth = () => {
  return (
    <div className="container py-5">
      <h2 className="mb-3">Washer Portal</h2>
      <div className="d-flex gap-3">
        <Link className="btn btn-primary" to="/washer/signup">Sign up</Link>
        <Link className="btn btn-outline-primary" to="/washer/signin">Sign in</Link>
      </div>
      <p className="mt-4">
        If you already have an account, sign in. Otherwise register as a washer.
      </p>
    </div>
  );
};

export default WasherAuth;
