import React from 'react';
import { MonitorPlay, Sparkles, GraduationCap } from 'lucide-react';
import './Products.css';

const products = [
  {
    id: 'hiverse',
    name: 'HiVerse',
    description: "OTT for immersive media content. The world's largest public distribution network of self-operated VR Kiosks, solving the distribution problem for immersive media.",
    icon: <MonitorPlay size={32} />,
    glowColor: 'var(--glow-pink)'
  },
  {
    id: 'himirror',
    name: 'HiMirror',
    description: "Generative AI powered Smart Mirror for Salons, Jewelry shops, or Skin Clinics. Analyzes looks, augments try-ons, and performs skincare analysis using the power of Generative AI.",
    icon: <Sparkles size={32} />,
    glowColor: 'var(--glow-cyan)'
  },
  {
    id: 'hiskill',
    name: 'HiSkill',
    description: "Training and Upskilling platform targeting industries focused on reducing training costs. Making it easy to transfer knowledge of SOPs in skilled workers.",
    icon: <GraduationCap size={32} />,
    glowColor: 'var(--glow-yellow)'
  }
];

export const Products: React.FC = () => {
  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Ecosystem</h2>
          <p className="section-subtitle">Discover our flagship consumer products designed to revolutionize the way you interact with technology.</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              {/* This div creates the rainbow glow backing that animates on hover */}
              <div 
                className="product-glow" 
                style={{ '--dynamic-glow': product.glowColor } as React.CSSProperties}
              ></div>
              
              <div className="product-content glass-panel">
                <div className="product-icon-wrapper" style={{ color: product.glowColor }}>
                  {product.icon}
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-action">
                  <span className="learn-more">Learn more →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
