import React from 'react';
import './Hero.css'; // Import the new CSS file

const Hero = () => {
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
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <button type="button" className="btn btn-primary btn-lg px-4 gap-3">Explore Events</button>
            <button type="button" className="btn btn-outline-light btn-lg px-4">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
