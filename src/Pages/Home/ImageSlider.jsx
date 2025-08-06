// src/components/ImageSlider.jsx
import React from 'react';
import { Carousel } from 'react-bootstrap';

const ImageSlider = () => {
  return (
    <Carousel fade interval={2000}>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://plus.unsplash.com/premium_photo-1661501041641-3e731115e687?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="First slide"
          style={{ height: '70vh', objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h3>Premium Car Wash</h3>
          <p>Experience top-notch cleaning with eco-friendly products.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://plus.unsplash.com/premium_photo-1682142564647-6f4396a34d02?q=80&w=1203&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Second slide"
          style={{ height: '70vh', objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h3>Interior & Exterior Care</h3>
          <p>Give your car the shine it deserves — inside and out.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Third slide"
          style={{ height: '70vh', objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h3>DriveFresh Guarantee</h3>
          <p>Fast, affordable, and professional service — every time.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default ImageSlider;
