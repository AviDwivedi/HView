import React from 'react';
import { Layers } from 'lucide-react';
import './Services.css';

export const Services: React.FC = () => {
  return (
    <section className="services-section" id="services">
      <div className="container services-grid">
        <div className="services-content">
          <div className="icon-badge">
            <Layers size={24} />
            <span>XR, AI & Automation</span>
          </div>
          <h2 className="section-title">Product Development & Custom Solutions</h2>
          <p className="services-description">
            Apart from our core product range, Himation offers custom XR, AI, and Automation solutions tailored for industries, governments, and forward-thinking enterprises.
            Whether you need custom VR simulations, intelligent AI-driven workflows, or sophisticated 3D web experiences, our expert team brings the same premium quality to your vision.
          </p>
          <ul className="services-list">
            <li><span className="bullet"></span>Custom VR/AR Applications</li>
            <li><span className="bullet"></span>Enterprise AI Integration</li>
            <li><span className="bullet"></span>Intelligent Automation Workflows</li>
            <li><span className="bullet"></span>WebGL & 3D Web Experiences</li>
          </ul>
          <button className="btn-primary mt-4">Start a Project</button>
        </div>
        
        <div className="services-visual">
          {/* Decorative container representing custom services */}
          <div className="abstract-card main-card glass-panel">
            <div className="card-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="card-body">
              <div className="mock-line length-l"></div>
              <div className="mock-line length-m"></div>
              <div className="mock-box gradient-pulse"></div>
              <div className="mock-line length-s"></div>
            </div>
          </div>
          
          <div className="abstract-card floating-card front-card">
            <div className="mock-circle glow-cyan"></div>
          </div>
          
          <div className="abstract-card floating-card back-card">
            <div className="mock-circle glow-pink"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
