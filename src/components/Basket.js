import React from 'react';
import { Row, Col, ListGroup, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useBasket } from '../context/BasketContext';

function Basket() {
  const { basket, removeItem, clearBasket, totalPrice } = useBasket();

  if (basket.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="display-1 text-muted">🛒</div>
        <h3 className="mt-3">Ваш список послуг порожній</h3>
        <Button as={Link} to="/" variant="primary" className="mt-3 rounded-pill">Обрати послуги</Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 fw-bold">🛒 Оформлення візиту</h2>
      <Row>
        <Col lg={8}>
          <ListGroup variant="flush" className="shadow-sm rounded border">
            {basket.map((item) => (
              <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center py-3">
                <div className="d-flex align-items-center">
                  <span className="fs-1 me-3">{item.image}</span>
                  <div>
                    <h6 className="mb-0 fw-bold">{item.name}</h6>
                    <small className="text-muted">{item.price} грн × {item.quantity}</small>
                  </div>
                </div>
                <div className="text-end">
                  <div className="fw-bold">{item.price * item.quantity} грн</div>
                  <Button variant="link" size="sm" className="text-danger p-0 text-decoration-none" onClick={() => removeItem(item.id)}>
                    Видалити
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm p-4 mt-4 mt-lg-0 bg-light">
            <h4 className="fw-bold mb-3">Підсумок</h4>
            <div className="d-flex justify-content-between mb-2">
              <span>Кількість послуг:</span>
              <span>{basket.length}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between mb-4 fs-4 fw-bold">
              <span>До сплати:</span>
              <span className="text-primary">{totalPrice} грн</span>
            </div>
            <Button variant="success" size="lg" className="w-100 rounded-pill shadow" onClick={() => {
              alert("Дякуємо! Ви записані на прийом.");
              clearBasket();
            }}>
              Підтвердити запис
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Basket;