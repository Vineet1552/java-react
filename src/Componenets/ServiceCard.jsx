// src/Components/ServiceCard.jsx
import React from 'react';
import { Card } from 'react-bootstrap';

const ServiceCard = ({ title, description, image }) => {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Img variant="top" src={image} height="200px" style={{ objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text style={{ fontSize: '0.95rem' }}>{description}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ServiceCard;
