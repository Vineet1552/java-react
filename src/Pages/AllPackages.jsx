// src/Pages/Packages/AllPackages.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import PackageCard from '../Componenets/PackageCard';

const AllPackages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/api/washer/packages")
      .then((response) => {
        setPackages(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch packages.");
        setLoading(false);
        console.log(err);
      });
  }, []);

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">Our Packages</h2>
        {loading && <Spinner animation="border" className="d-block mx-auto" />}
        {error && <Alert variant="danger" className="text-center">{error}</Alert>}
        <Row className="justify-content-center">
          {packages.map((pkg) => (
            <Col key={pkg.id} md={4} sm={6}>
              <PackageCard packageData={pkg} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default AllPackages;
