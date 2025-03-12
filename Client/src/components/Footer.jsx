import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import '../style/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <h2>Task-<span>Manager</span></h2>
            <p>Stay Organized, Stay Ahead.</p>
            <p><span><FontAwesomeIcon icon={faEnvelope} /></span>  Email : taskmanager2025@gmail.com</p>

            <div className="footer-bottom">
                <p>© 2025 TaskManager. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
