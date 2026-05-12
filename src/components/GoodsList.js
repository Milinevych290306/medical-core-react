import React from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';

const services = [
  { id: 1, name: "Первинна консультація терапевта", price: 450, category: "Терапія" },
  { id: 2, name: "Огляд стоматолога-гігієніста", price: 600, category: "Стоматологія" },
  { id: 3, name: "Комплексний аналіз крові", price: 320, category: "Лабораторія" },
  { id: 4, name: "Ультразвукова діагностика", price: 750, category: "Діагностика" },
  { id: 5, name: "Електрокардіографія (ЕКГ)", price: 400, category: "Кардіологія" },
  { id: 6, name: "Профілактичне щеплення", price: 500, category: "Імунізація" }
];

function GoodsList() {
  const { addToBasket } = useBasket();

  return (
    <div className="fade-in">
      <div className="mb-5">
        <h1 className="h3 fw-light text-secondary">Медичні послуги</h1>
        <p className="text-muted">Оберіть необхідні процедури для запису</p>
      </div>
      <Row>
        {services.map(service => (
          <Col key={service.id} md={6} lg={4} className="mb-4">
            <Card className="border-0 shadow-sm h-100 service-card">
              <Card.Body className="d-flex flex-column p-4">
                <span className="text-uppercase small tracking-widest text-muted mb-2">{service.category}</span>
                <Card.Title className="h5 mb-3 fw-normal">{service.name}</Card.Title>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="h6 mb-0">{service.price} UAH</span>
                  <Button 
                    variant="dark" 
                    className="btn-sm px-3 rounded-0" 
                    onClick={() => addToBasket(service)}
                  >
                    Додати
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default GoodsList;