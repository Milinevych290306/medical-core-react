import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';

const doctorsData = [
  { id: 1, name: "Вероніка Сисак", spec: "Терапевт", image:"/images/doc1.jpg" },
  { id: 2, name: "Меланія Середюк", spec: "Педіатр", image: "/images/doc2.jpg" },
  { id: 3, name: "Марко Петренко", spec: "Хірург", image: "/images/doc3.jpg" },
  { id: 4, name: "Марія Міліневич", spec: "Дерматолог", image:"/images/doc4.jpg" },
  { id: 5, name: "Андрій Мороз", spec: "Невролог", image: "/images/doc5.jpg" },
  { id: 6, name: "Дмитро Шевченко", spec: "Ендокринолог", image: "/images/doc6.jpg" },
  { id: 7, name: "Світлана Лопух", spec: "Травматолог", image:"/images/doc7.jpg" },
  { id: 8, name: "Іван Франко", spec: "Кардіолог", image: "/images/doc8.jpg" },
  { id: 9, name: "Олена Боднар", spec: "Офтальмолог", image: "/images/doc9.jpg" },
  
];

const timeSlots = ["08:00", "09:30", "11:00", "13:30", "15:00"];

function Doctors() {
  const { addToBasket } = useBasket();
  const [showInfo, setShowInfo] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [booking, setBooking] = useState({ date: '', time: '' });

  const confirm = () => {
    if (!booking.date || !booking.time) return alert("Оберіть дату та час!");
    addToBasket({ id: Date.now(), serviceName: `Прийом: ${selectedDoc.name}`, price: 700, date: booking.date, time: booking.time });
    setShowInfo(false);
    alert("Запис створено!");
  };

  return (
    <Container className="py-4">
      <Row>
        {doctorsData.map(doc => (
          <Col md={4} key={doc.id} className="mb-4">
            <Card className="border-0 shadow-sm" onClick={() => { setSelectedDoc(doc); setShowInfo(true); }} style={{cursor:'pointer'}}>
              <Card.Img src={doc.image} style={{height:'350px', objectFit:'cover'}} />
              <Card.Body>
                <Card.Title>{doc.name}</Card.Title>
                <Card.Text className="text-muted">{doc.spec}</Card.Text>
                <Button variant="link" className="p-0 text-primary">Дивитися детальніше</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showInfo} onHide={() => setShowInfo(false)} size="lg" centered>
        <Modal.Header closeButton />
        <Modal.Body className="p-0">
          <Row className="g-0">
            <Col md={5}><img src={selectedDoc?.image} className="w-100 h-100" style={{objectFit:'cover'}} alt="" /></Col>
            <Col md={7} className="p-4">
              <h3 className="text-uppercase fw-bold text-primary">{selectedDoc?.name}</h3>
              <p className="text-muted mb-4">{selectedDoc?.spec}</p>
              <div className="mb-4 small">{selectedDoc?.info}</div>
              
              <div className="bg-light p-3 rounded">
                <h6 className="mb-3">Оберіть час прийому:</h6>
                <input type="date" className="form-control mb-2" onChange={e => setBooking({...booking, date: e.target.value})} />
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {timeSlots.map(t => (
                    <Button key={t} variant={booking.time === t ? "primary" : "outline-primary"} size="sm" onClick={() => setBooking({...booking, time: t})}>{t}</Button>
                  ))}
                </div>
                <Button variant="success" className="w-100 text-uppercase fw-bold" onClick={confirm}>Записатися на прийом</Button>
              </div>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    </Container>
  );
}
export default Doctors;
