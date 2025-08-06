// src/Pages/Services/ServicesMain.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ServiceCard from '../../Componenets/ServiceCard';

export const ServicesMain = () => {
  const services = [
    {
      title: 'Water Wash',
      description: 'Complete exterior wash with high-pressure water and eco-friendly detergents.',
      image: 'https://images.unsplash.com/photo-1505761283622-7fe50142c97f?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Seat Deep Cleaning',
      description: 'Intensive seat shampooing and vacuuming to remove stains and dirt.',
      image: 'https://images.unsplash.com/photo-1608259243654-70c070e0f6ed?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Full Deep Cleaning',
      description: 'Comprehensive interior and exterior cleaning for a like-new feel.',
      image: 'https://images.unsplash.com/photo-1543857182-68106299b6b2?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Interior Only',
      description: 'Dashboard, seat, floor, and roof cleaning to give your cabin a fresh look.',
      image: 'https://images.unsplash.com/photo-1732357624591-f2137085659b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Exterior Only',
      description: 'Body wash, glass wipe, and tire shine to make your car sparkle outside.',
      image: 'https://plus.unsplash.com/premium_photo-1661594613495-d390917b5431?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Shampoo Wash',
      description: 'High-quality shampoo-based wash for better shine and cleaning.',
      image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  return (
    <>
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Our Services</h2>
        <Row>
          {services.map((service, index) => (
            <Col key={index} md={6} lg={4} className="mb-4">
              <ServiceCard {...service} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
    <section className="py-5 bg-white">
  <Container>
    <h3 className="text-center mb-4">Why Choose Us?</h3>
    <Row className="text-center">
      <Col md={4}>
        <h5>✅ Trusted Professionals</h5>
        <p>Our expert washers are trained and background-verified.</p>
      </Col>
      <Col md={4}>
        <h5>✅ Eco-Friendly Products</h5>
        <p>We use biodegradable and safe cleaning products.</p>
      </Col>
      <Col md={4}>
        <h5>✅ Time-Saving Service</h5>
        <p>Quick and reliable washing that fits your schedule.</p>
      </Col>
    </Row>
  </Container>
</section>

<section className="py-5 text-center bg-light text-dark">
  <Container>
    <h3 className="mb-3" style={{ fontWeight: '600' }}>Give Your Car the Shine It Deserves</h3>
    <p className="lead mb-4">
      From a quick rinse to full detailing, we’ve got the perfect service package for you. 
      Let our professionals bring out the best in your vehicle.
    </p>
    <img 
      src="https://cdn-icons-png.flaticon.com/512/2933/2933949.png" 
      alt="Car Wash Icon" 
      style={{ width: '80px', marginBottom: '20px' }}
    />
    <p className="mb-4">
      Book your appointment now and enjoy <strong>eco-friendly</strong>, <strong>fast</strong>, and <strong>affordable</strong> car care.
    </p>
    <a href="/booking" className="btn btn-dark btn-lg">
      🚗 Book Your Wash
    </a>
  </Container>
</section>

</>

  );
};
