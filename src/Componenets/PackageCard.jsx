// src/Components/PackageCard.jsx
import React from 'react';
import { Card, Button } from 'react-bootstrap';

const PackageCard = ({ packageData }) => {
  return (
    <Card className="shadow-sm border-0 rounded-4 m-3" style={{ minWidth: '280px' }}>
      <Card.Body>
        <Card.Title className="mb-3 fs-4 fw-semibold text-primary">
          {packageData.name}
        </Card.Title>
        <Card.Text className="mb-2 text-muted">
          {packageData.description}
        </Card.Text>
        <Card.Text>
          <strong>Price:</strong> ₹{packageData.price}
        </Card.Text>
        <Card.Text>
          <strong>Duration:</strong> {packageData.duration} hour(s)
        </Card.Text>
        <Button variant="primary" className="mt-3 w-100">
          Book Now
        </Button>
      </Card.Body>
    </Card>
  );
};

export default PackageCard;
