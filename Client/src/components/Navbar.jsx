import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faRightFromBracket, faArrowLeftLong, faBars } from "@fortawesome/free-solid-svg-icons";
import "../style/Navbar.css";
import Button from "./Button";


const Navbar = ({ name, setLogin, setId, showAlert, setName }) => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        setId('');
        setName('');
        setLogin(false);
        showAlert("Logout successfully");
    };

    return (
        <>
            <nav className="navbar">
                <FontAwesomeIcon icon={faBars} className="menu" onClick={() => setOpen(true)} />
                <h2>Task-<span>Manager</span></h2>
                <ul>
                    <li><Link className="navli" to="/">Home</Link></li>
                    <li><Link className="navli" to="/task">Task</Link></li>
                    <li><Link className="navli" to="/addtask">Add Task</Link></li>
                </ul>
                <div className="loginbtn">
                    {name ? (
                        <>
                            <div className="loged">
                                <FontAwesomeIcon icon={faUser} />
                                <h3>{name}</h3>
                            </div>
                            <Button btnname="Log-out" className="logout" icon={<FontAwesomeIcon icon={faRightFromBracket} size="1x" />} handleSubmit={() => { handleLogout(); navigate("/") }} />
                        </>
                    ) : (
                        <Button btnname="Log-In" icon={<FontAwesomeIcon icon={faUser} />} handleSubmit={() => navigate("/login")} />
                    )}
                </div>
            </nav>

            <div className={`sidenav ${open ? "active" : ""}`}>
                <h2>Task-<span>Manager</span></h2>
                <hr />
                <FontAwesomeIcon icon={faArrowLeftLong} className="icon" onClick={() => setOpen(false)} />
                <ul>
                    <li><Link className="navli" to="/" onClick={() => setOpen(false)}>Home</Link></li>
                    <li><Link className="navli" to="/task" onClick={() => setOpen(false)}>Task</Link></li>
                    <li><Link className="navli" to="/addtask" onClick={() => setOpen(false)}>Add Task</Link></li>
                </ul>
                <hr />
                <div className="loginbtn">
                    {name ? (
                        <>
                            <Button btnname="Log-out" icon={<FontAwesomeIcon icon={faRightFromBracket} size="1x" />} handleSubmit={() => { handleLogout(); setOpen(false); navigate("/"); }} />
                        </>
                    ) : (
                            <Button btnname="Log-In" icon={<FontAwesomeIcon icon={faUser} />} handleSubmit={() => { navigate("/login"); setOpen(false) }} />
                    )}
                </div>
            </div>
        </>
    );
};

export default Navbar;
