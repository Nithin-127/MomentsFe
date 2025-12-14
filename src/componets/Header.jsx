
import React from 'react';
import './Header.css';
import logo from '../assets/pages/logo.jpg';

const Header = () => {
  return (
    <header className="header-container">
      <a href="/" className="logo">
        Moments Wedding Studio
        <img src={logo} alt="" />
      </a>

      <nav>
        <ul className="nav-menu">
          <li>
            <a href="#about" className="nav-link">About</a>
          </li>
          <li>
            <a href="#contacts" className="nav-link">Contacts</a>
          </li>
          <li>
            <a href="#reviews" className="nav-link">Reviews</a>
          </li>
        </ul>
      </nav>

      <a href="tel:+917907688840" className="cta-button">Call Us</a>
    </header>
  );
};

export default Header;
