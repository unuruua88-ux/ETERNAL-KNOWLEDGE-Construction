import "./Footer.css";
import { FaPhone, FaEnvelope, FaFax, FaPhoneSquareAlt } from "react-icons/fa";
import logoImage from "../../assets/Logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section - Company Info */}
        <div className="footer-left">
          <img
            src={logoImage}
            alt="ETERNAL KNOWLEDGE Construction"
            className="footer-logo"
          />
          <p className="footer-company-name">ETERNAL KNOWLEDGE Construction</p>
        </div>

        {/* Center Section - Navigation */}
        <div className="footer-nav">
          <a href="/#home">Home</a>
          <a href="/#services">Services</a>
          <a href="/#projects">Projects</a>
          <a href="/#contact">Contact</a>
        </div>

        {/* Right Section - Contact Info */}
        <div className="footer-contact">
          <p>123 Main Street, City, Country</p>
          <p>
            <FaPhoneSquareAlt /> +123-456-7890
          </p>
          <p>
            <FaPhone /> +123-456-7891
          </p>
          <p>
            <FaFax /> +123-456-7892
          </p>
          <p>
            <FaEnvelope /> contact@abscompany.com
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ETERNAL KNOWLEDGE Construction. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;