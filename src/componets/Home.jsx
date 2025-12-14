
import React from 'react';
import './Home.css';

// Importing images from assets/pages/
import img1 from '../assets/pages/IMG_2149.JPG';
import img2 from '../assets/pages/IMG_2150.JPG';
import img3 from '../assets/pages/IMG_2151.JPG';
import img4 from '../assets/pages/IMG_2152.JPG';
import img5 from '../assets/pages/IMG_2153.JPG';
import img6 from '../assets/pages/IMG_2156.JPG';
import img7 from '../assets/pages/IMG_2157.JPG';
import img8 from '../assets/pages/IMG_2158.JPG';
import img9 from '../assets/pages/IMG_2159.JPG';
import img10 from '../assets/pages/IMG_2160.JPG';
import img11 from '../assets/pages/IMG_2161.JPG';
import img12 from '../assets/pages/IMG_2162.JPG';

const portfolioItems = [
  { id: 1, src: img1, title: 'Candid Emotions' },
  { id: 2, src: img2, title: 'The Vows' },
  { id: 3, src: img3, title: 'Eternal Love' },
  { id: 4, src: img4, title: 'Ceremonial Bliss' },
  { id: 5, src: img5, title: 'Joyful Whispers' },
  { id: 6, src: img6, title: 'Golden Hour Glow' },
  { id: 7, src: img7, title: 'Intimate Glances' },
  { id: 8, src: img8, title: 'Celebration of Love' },
  { id: 9, src: img9, title: 'Little Joys' },
  { id: 10, src: img10, title: 'Innocent Smiles' },
  { id: 11, src: img11, title: 'Playful Moments' },
  { id: 12, src: img12, title: 'Pure Happiness' },
];

import bg1 from '../assets/pages/backgroundimage.JPG';
import bg2 from '../assets/pages/backgroundimage1.JPG';
import bg3 from '../assets/pages/backgroundimage2.JPG';
import { useState, useEffect } from 'react';

const Home = () => {
  const backgroundImages = [bg1, bg2, bg3];
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <div className="home-container">
      {/* Background Slideshow */}
      <div className="background-slideshow">
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className={`background-slide ${index === currentBgIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="background-overlay"></div>
      </div>

      <section className="hero-section">
        <h1 className="hero-title" style={{ color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Capturing Life's Most Beautiful Moments</h1>
        <p className="hero-subtitle" style={{ color: '#f0f0f0', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
          Welcome to Moments Wedding Studio. We craft timeless memories through our lens, turning your special days into everlasting stories.
        </p>
      </section>

      <section className="gallery-grid">
        {portfolioItems.map((item) => (
          <div key={item.id} className="gallery-item">
            <img src={item.src} alt={item.title} className="gallery-image" />
            <div className="gallery-overlay">
              <span className="gallery-caption">{item.title}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
