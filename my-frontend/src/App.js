import React, { useState } from "react";
import { registerUser, loginUser } from "./services/api";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Register from "./Register";

function App() {
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    try {
      const response = await registerUser({
        name: "Bhavani",
        email: "bhavani@gmail.com",
        password: "123456",
      });
      setMessage("✅ User registered successfully!");
      console.log(response);
    } catch (err) {
      console.error(err);
      setMessage("❌ Registration failed!");
    }
  };

  const handleLogin = async () => {
    try {
      const response = await loginUser({
        email: "bhavani@gmail.com",
        password: "123456",
      });
      setMessage("✅ Login successful!");
      console.log(response);
    } catch (err) {
      console.error(err);
      setMessage("❌ Login failed!");
    }
  };

  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>User Auth Test</h1>

        {/* Buttons for testing */}
        <button onClick={handleRegister}>Register</button>
        <button onClick={handleLogin} style={{ marginLeft: "10px" }}>
          Login
        </button>

        <p>{message}</p>

        {/* Example route setup */}
        <Routes>
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
