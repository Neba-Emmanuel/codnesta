import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

const cardsData = [
  {
    id: 1,
    title: "Premium Web Development",
    description: "Full-stack web development with React, Node.js, and modern technologies. Responsive design included.",
    price: "$499",
    badge: "Popular",
    buttonText: "Get Started",
    iconClass: "bi-code-square"
  },
  {
    id: 2,
    title: "Mobile App Design",
    description: "Beautiful and intuitive mobile app designs for iOS and Android platforms. User-centered approach.",
    price: "$399",
    badge: "Best Seller",
    buttonText: "Learn More",
    iconClass: "bi-phone"
  },
  {
    id: 3,
    title: "Cloud Consulting",
    description: "Expert cloud architecture consulting for AWS, Azure, and Google Cloud platforms.",
    price: "$599",
    badge: "New",
    buttonText: "Contact Us",
    iconClass: "bi-cloud"
  },
  {
    id: 4,
    title: "Data Analytics",
    description: "Advanced data analytics and visualization services to drive business decisions.",
    price: "$449",
    badge: "Limited",
    buttonText: "View Details",
    iconClass: "bi-graph-up"
  },
  {
    id: 5,
    title: "SEO Optimization",
    description: "Improve your search engine ranking with our proven SEO strategies and techniques.",
    price: "$299",
    badge: "Sale",
    buttonText: "Check Pricing",
    iconClass: "bi-search"
  },
  {
    id: 6,
    title: "24/7 Support",
    description: "Round-the-clock technical support and maintenance for your digital products.",
    price: "$199",
    badge: "Best Value",
    buttonText: "Subscribe",
    iconClass: "bi-headset"
  }
];

const CardGrid = () => {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-5">Our Services</h2>
      <Row className="g-4">
        {cardsData.map((card) => (
          <Col
            key={card.id}
            xs={12}
            sm={6}
            md={4}
          >
            <Card className="h-100 shadow-sm card-hover">
              <Card.Body>
                <div className="text-center mb-3">
                  <i className={`${card.iconClass} display-4 text-primary`}></i>
                </div>
                <Card.Title className="text-center mb-3">
                  {card.title}
                </Card.Title>
                <div className="text-center mb-2">
                  <Badge bg="info" pill className="me-2">
                    {card.price}
                  </Badge>
                  <Badge bg="warning" text="dark" pill>
                    {card.badge}
                  </Badge>
                </div>
                <Card.Text className="text-muted">
                  {card.description}
                </Card.Text>
                <div className="d-grid gap-2">
                  <button className="btn btn-primary">
                    {card.buttonText}
                  </button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CardGrid;
