// src/Components/Footer.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <Container>
        <Row className="text-center text-md-start">
          {/* Company Info */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">DriveFresh</h5>
            <p>Your car deserves the best care. We provide eco-friendly and professional car wash services tailored to your needs.</p>
          </Col>

          {/* Navigation Links */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/services" className="text-white text-decoration-none">Services</a></li>
              <li><a href="/packages" className="text-white text-decoration-none">Book Slot</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About Us</a></li>
            </ul>
          </Col>

          {/* Contact + Social */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p><strong>Phone:</strong> +91 99999 99992</p>
            <p><strong>Email:</strong> support@drivefresh.com</p>
            <div className="d-flex gap-3 mt-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white fs-5"><FaFacebookF /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white fs-5"><FaInstagram /></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-white fs-5"><FaYoutube /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white fs-5"><FaLinkedin /></a>
            </div>
          </Col>
        </Row>

        <hr className="border-top border-secondary" />

        <Row>
          <Col className="text-center">
            <small>&copy; {new Date().getFullYear()} DriveFresh. All rights reserved.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
