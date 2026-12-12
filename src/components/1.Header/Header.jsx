import { useState } from "react";
import logoImage from "../../assets/Logo.png";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((isOpen) => !isOpen);
  };

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="header_left">
        <a href="/#home" className="logo" onClick={() => handleScroll("home")}>
          <img src={logoImage} alt="ETERNAL KNOWLEDGE Construction" className="header_logo" />
        </a>
      </div>
      <button
        type="button"
        className="burger-menu"
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
        onClick={toggleMenu}
      >
        ☰
      </button>
      <nav className={`header_nav ${isMenuOpen ? "open" : ""}`}>
        <ul>
          <li>
            <a href="/#home" onClick={() => handleScroll("home")}>
              Home
            </a>
          </li>
          <li>
            <a href="/#service" onClick={() => handleScroll("service")}>
              Services
            </a>
          </li>
          <li>
            <a href="/#project" onClick={() => handleScroll("project")}>
              Projects
            </a>
          </li>
          <li>
            <a href="/#ceo-message" onClick={() => handleScroll("ceo-message")}>
              CEO Message
            </a>
          </li>
          <li>
            <a href="/#contact" onClick={() => handleScroll("contact")}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;


