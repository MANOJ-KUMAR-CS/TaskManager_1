import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";
import "../style/Login.css";
import Input from "./Input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock } from "@fortawesome/free-solid-svg-icons";


const Login = ({ setLogin, setId, setName, showAlert }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  //Haandle login and api call
  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      showAlert("Please enter both username and password.");
      return;
    }

    try {
      const user = { username, password };

      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Incorrect username or password");
      }

      if (data.verified) {
        setLogin(true);
        setId(data.id);
        setName(username);
        showAlert(data.message || "Login successfully");
      } else {
        showAlert("Incorrect username or password");
      }
    } catch (error) {
      console.error("Login Error:", error);
      showAlert(error.message || "Login failed. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "username") {
      setUsername(value);
    } else {
      setPassword(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <div className="loginform">
      <h1>Welcome to Task Manager</h1>
      <h2>Please Login to continue</h2>
      <form onSubmit={handleSubmit}>
        <h1>Log-In</h1>

        <Input
          label={<><FontAwesomeIcon icon={faUser} /> Username:</>}
          type="text"
          name="username"
          value={username}
          handleChange={handleChange}
          placeholder="Enter username"
        />

        <Input
          label={<><FontAwesomeIcon icon={faLock} /> Password:</>}
          type="password"
          name="password"
          value={password}
          handleChange={handleChange}
          placeholder="Enter your password"
        />

        <Button className="loginbtn" btnname="Log-In" type="submit" />

        <p>
          Don't have an account? <Link to="/register" className="registerlink">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
