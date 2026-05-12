import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';
const servicesData = [
  { id: 101, name: "Загальна консультація", price: 500, type: "exam" },
  { id: 102, name: "Аналіз крові", price: 850, type: "lab" },
  { id: 103, name: "УЗД черевної порожнини", price: 600, type: "exam" },
  { id: 104, name: "МРТ головного мозку", price: 2500, type: "exam" },
  { id: 105, name: "Кардіограма (ЕКГ)", price: 400, type: "exam" },
  { id: 106, name: "Рентген легень", price: 550, type: "exam" },
  { id: 107, name: "Консультація вузького спеціаліста", price: 700, type: "exam" },
  { id: 108, name: "Вакцинація від грипу", price: 900, type: "lab" }
];

const availableSlots = ["09:00", "10:30", "12:00", "14:30", "16:00"];

function Services() {
  const { addToBasket } = useBasket();
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [booking, setBooking] = useState({ date: '', time: '' });

  const startBooking = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const confirm = () => {
    if (!booking.date || !booking.time) return alert("Оберіть дату та час!");
    addToBasket({
      id: Date.now(),
      serviceName: selectedService.name,
      price: selectedService.price,
      date: booking.date,
      time: booking.time
    });
    setShowModal(false);
    alert("Послугу додано!");
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4 fw-light text-uppercase">Медичні послуги</h2>
      <Row>
        {servicesData.map(s => (
          <Col md={3} key={s.id} className="mb-4">
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body>
                <div className="text-primary mb-2 fs-4">⚕️</div>
                <Card.Title className="fs-6">{s.name}</Card.Title>
                <h5 className="text-primary mt-3">{s.price} грн</h5>
                <Button variant="outline-primary" size="sm" className="mt-3 w-100" onClick={() => startBooking(s)}>Записатись</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>Запис: {selectedService?.name}</Modal.Title></Modal.Header>
        <Modal.Body>
          <label className="small mb-1">Виберіть дату:</label>
          <input type="date" className="form-control mb-3" onChange={e => setBooking({...booking, date: e.target.value})} />
          <label className="small mb-1">Доступні години:</label>
          <div className="d-flex flex-wrap gap-2">
            {availableSlots.map(t => (
              <Button key={t} variant={booking.time === t ? "primary" : "outline-secondary"} size="sm" onClick={() => setBooking({...booking, time: t})}>{t}</Button>
            ))}
          </div>
        </Modal.Body>
        <Modal.Footer><Button variant="primary" className="w-100" onClick={confirm}>Підтвердити запис</Button></Modal.Footer>
      </Modal>
    </Container>
  );
}
export default Services;