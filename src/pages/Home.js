import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { UserCircle, CalendarDays, Stethoscope } from 'lucide-react';
import { useBasket } from '../context/BasketContext';

function Home() {
  const { user } = useBasket();

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <Container className="text-center py-5 mb-5 border-bottom">
        <h1 className="display-4 fw-light text-secondary mb-3">MEDICAL.CORE</h1>
        <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
          Екосистема вашого здоров'я. Професійна допомога, прозорий запис, персоналізований план.
        </p>
        {!user && (
          <p className="text-uppercase small tracking-widest text-muted mt-4">Увійдіть для доступу до кабінету</p>
        )}
      </Container>

      {/* Quick Access */}
      <Container className="mb-5">
        <Row className="text-center g-4">
          <Col md={4}>
            <Card as={Link} to="/doctors" className="quick-card border-0 shadow-sm p-4">
              <Stethoscope size={40} className="text-muted mb-3 mx-auto" strokeWidth={1} />
              <Card.Title className="h6 text-uppercase tracking-wider">Наші лікарі</Card.Title>
            </Card>
          </Col>
          <Col md={4}>
            <Card as={Link} to="/services" className="quick-card border-0 shadow-sm p-4">
              <CalendarDays size={40} className="text-muted mb-3 mx-auto" strokeWidth={1} />
              <Card.Title className="h6 text-uppercase tracking-wider">Послуги та запис</Card.Title>
            </Card>
          </Col>
          <Col md={4}>
            <Card as={Link} to="/dashboard" className="quick-card border-0 shadow-sm p-4">
              <UserCircle size={40} className="text-muted mb-3 mx-auto" strokeWidth={1} />
              <Card.Title className="h6 text-uppercase tracking-wider">Мій кабінет</Card.Title>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;