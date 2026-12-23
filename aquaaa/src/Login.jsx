import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css";

const API = "http://localhost:5000/api";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? `${API}/register` : `${API}/login`;

    try {
      const res = await axios.post(endpoint, form);
      alert(isRegister ? "Registration successful!" : "Login successful!");
      onLogin(res.data.user || res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Authentication failed!");
    }
  };

  return (
    <div className="add-product">
      <h2>{isRegister ? "Create Account" : "Login"}</h2>

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
        )}

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">{isRegister ? "Register" : "Login"}</button>
      </form>

      <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
        {isRegister ? "Already have an account? " : "Don't have an account? "}
        <span
          onClick={() => setIsRegister(!isRegister)}
          style={{ color: "#e76b35", cursor: "pointer", fontWeight: "bold" }}
        >
          {isRegister ? "Login" : "Register"}
        </span>
      </p>
    </div>
  );
}

export default Login;
