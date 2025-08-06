import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const AboutUs = () => {
  return (
    <section className="py-5 bg-light text-dark">
      <Container>
        <Row className="justify-content-center text-center mb-4">
          <Col lg={8}>
            <h2 className="display-5 fw-bold mb-3">About DriveFresh</h2>
            <p className="lead">
              Your car deserves more than just a wash — it deserves care.
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={10}>
            <p className="fs-5">
              At <strong>DriveFresh</strong>, we believe car care should be effortless, effective, and eco-friendly. 
              From exterior rinses to deep interior detailing, we combine modern technology with trusted techniques 
              to keep your vehicle looking its best.
            </p>

            <p className="fs-5">
              Our team is passionate about delivering professional-grade service with a personal touch. Whether you're 
              on the go or relaxing at home, our mobile car wash units bring quality and convenience to your doorstep.
            </p>

            <p className="fs-5">
              <strong>Why DriveFresh?</strong> We're affordable, fast, and committed to a cleaner environment — using 
              water-saving methods and biodegradable products.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUs;
