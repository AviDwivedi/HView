import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">Himation</h2>
          <p className="footer-tagline">Pioneering XR & AI Solutions for an Immersive Future.</p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h3>Products</h3>
            <ul>
              <li><a href="#hiverse">HiVerse</a></li>
              <li><a href="#himirror">HiMirror</a></li>
              <li><a href="#hiskill">HiSkill</a></li>
            </ul>
          </div>
          
          <div className="link-group">
            <h3>Services</h3>
            <ul>
              <li><a href="#services">XR On-Demand</a></li>
              <li><a href="#services">Consulting</a></li>
            </ul>
          </div>
          
          <div className="link-group">
            <h3>Company</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom border-t">
        <div className="container flex-between">
          <p>&copy; {new Date().getFullYear()} Himation Technologies. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
