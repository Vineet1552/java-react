// src/pages/Home.jsx
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ImageSlider from './ImageSlider';
import AboutUs from './AboutUs';
import AllPackages from '../AllPackages';

const HomeMain = () => {
  return (
    <div>
      <div className="home-banner" style={{ position: 'relative' }}>
      <img
        src="https://plus.unsplash.com/premium_photo-1661501041641-3e731115e687?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // sample car wash image
        alt="Car Wash Banner"
        className="w-100"
        style={{ height: '80vh', objectFit: 'cover', filter: 'brightness(70%)' }}
      />

      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '10%',
          color: 'white',
          maxWidth: '600px',
        }}
      >
        <h1>DriveFresh Car Wash</h1>
        <p>
          At DriveFresh, we believe in delivering more than just a wash. Our skilled technicians use premium products, modern equipment, and water-saving techniques to ensure your vehicle not only looks great but is also cared for responsibly.
        </p>
        <Button variant="primary" href="/services">Explore Services</Button>
      </div>
    </div>


    
    {/* about us */}
    <AboutUs/>

    {/* <AllPackages/> */}

    

    {/* slider image page */}
    {/* <ImageSlider/> */}



    </div>
  );
};

export default HomeMain;
