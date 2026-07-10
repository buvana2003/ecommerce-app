import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./loginSignup.css";

const LoginSignup = () => {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      console.log("Signup Data:", formData);
      alert("Signup Successful!");

      // Clear form
      setFormData({
        name: "",
        email: "",
        password: "",
      });

      // Switch to Login
      setIsSignup(false);
    } else {
      console.log("Login Data:", formData);
      alert("Login Successful!");

      // Navigate to Home Page
      navigate("/");
    }
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>{isSignup ? "Sign Up" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p
          className="toggle"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? (
            <>
              Already have an account? <span>Login</span>
            </>
          ) : (
            <>
              Don't have an account? <span>Sign Up</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;