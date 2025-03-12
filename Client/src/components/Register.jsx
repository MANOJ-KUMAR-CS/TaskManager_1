import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "./Input";
import Button from "./Button";
import "../style/Register.css";
import Post from "../Api/Post";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

const Register = ({ setLogin, setId, setName, showAlert }) => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    //Handling api call
    const handleregister = async (e) => {
        e.preventDefault();
        try {
            const registerUrl = "http://localhost:5000/api/register/";
            const user = { username, email, password };
            const registerData = await Post(registerUrl, user);
            console.log("Register");
            if (registerData.register) {
                showAlert(registerData.message||"Registered successfully");
                const loginUrl = "http://localhost:5000/api/login/";
                const loginUser = { username, password };
                const loginData = await Post(loginUrl, loginUser);
                if (loginData.verified) {
                    setLogin(true);
                    setId(loginData.id);
                    setName(username);
                    navigate("/");
                    return;
                } else {
                    showAlert(loginData.message || "Login failed. Please try again.");
                }
            } else {
                showAlert(registerData.message || "Registration failed. Please try again.");
            }
        } catch (err) {
            console.error("Error in handleregister:", err); // Debugging log
            showAlert("Something went wrong. Please try again.");
        }
    };

    //Manage changes made to the input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "username") setUsername(value);
        else if (name === "email") setEmail(value);
        else setPassword(value);
    };


    return (
        <div className="register">
            <h1>Welcome to Task Manager</h1>
            <h2>Create Your New Account</h2>

            <form onSubmit={handleregister}>
                <h1>Register</h1>
                <Input
                    label={<><span><FontAwesomeIcon icon={faUser} /></span> Username:</>}
                    type="text"
                    name="username"
                    value={username}
                    handleChange={handleChange}
                    placeholder="Create username"
                />

                <Input
                    label={<><span><FontAwesomeIcon icon={faEnvelope} /></span> Email:</>}
                    type="email"
                    name="email"
                    value={email}
                    handleChange={handleChange}
                    placeholder="Enter email"
                />

                <Input
                    label={<><span><FontAwesomeIcon icon={faLock} /></span> Password:</>}
                    type="password"
                    name="password"
                    value={password}
                    handleChange={handleChange}
                    placeholder="Create password"
                />

                <Button className="registerbtn" btnname="Register" handleSubmit={handleregister} />
            </form>
        </div>
    );
};

export default Register;
