import React from 'react';
import './Hero.css'; // Import the new CSS file
import SearchBar from './SearchBar';

interface HeroProps {
  onSearch: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  return (
    <div className="hero-container">
      <video autoPlay loop muted className="video-background">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-crowd-of-people-at-a-music-festival-1049-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-content text-white">
        <h1 className="display-5 fw-bold">Welcome to the Party!</h1>
        <div className="col-lg-6 mx-auto">
          <p className="lead mb-4">Experience the vibrant festivals and events of Tenerife. Find your next unforgettable moment!</p>
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </div>
  );
};

export default Hero;