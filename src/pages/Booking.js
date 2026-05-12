import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useBasket } from '../context/BasketContext';
import { CalendarDays, Clock3 } from 'lucide-react';

// Заглушка лікарів
const doctors = { 
    '1': { name: "Олександра Коваль", spec: "Терапевт" },
    '2': { name: "Марія Бондар", spec: "Педіатр" },
    '3': { name: "Іван Петренко", spec: "Хірург" }
};

// Заглушка вільних слотів на найближчі дні
const availableSlots = {
    '2024-06-15': ['10:00', '11:00', '14:00', '16:00'],
    '2024-06-16': ['09:00', '13:00', '15:00'],
    '2024-06-17': ['10:00', '12:00', '17:00'],
};

function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, addBooking } = useBasket();

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const docId = searchParams.get('doctorId');
    if (docId && doctors[docId]) {
      setSelectedDoctor({ ...doctors[docId], id: docId });
    }
  }, [searchParams]);

  const handleBook = () => {
    setError('');
    if (!user) {
      setError('Для запису необхідно увійти через Google');
      return;
    }
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      setError('Будь ласка, оберіть лікаря, дату та час');
      return;
    }

    addBooking({
      doctorName: selectedDoctor.name,
      doctorSpec: selectedDoctor.spec,
      date: selectedDate,
      time: selectedTime,
      userName: user.name,
      userEmail: user.email
    });

    alert("Запис успішно створено! Перегляньте у кабінеті.");
    navigate('/dashboard');
  };

  return (
    <Container className="py-4 fade-in">
      <div className="mb-5">
        <h1 className="h3 fw-light text-secondary">Оформлення візиту</h1>
        <p className="text-muted">Оберіть зручний час</p>
      </div>

      <Row>
        <Col md={8}>
          <Card className="booking-form border-0 shadow-sm p-4">
            <Form>
              {/* Вибір лікаря (якщо не передано через query) */}
              {!selectedDoctor && (
                <Form.Group className="mb-4">
                  <Form.Label className="small text-muted text-uppercase">Оберіть фахівця</Form.Label>
                  <Form.Select onChange={(e) => setSelectedDoctor({ ...doctors[e.target.value], id: e.target.value })}>
                    <option>Вибрати...</option>
                    {Object.entries(doctors).map(([id, doc]) => (
                      <option key={id} value={id}>{doc.name} ({doc.spec})</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              )}

              {/* Обраний лікар */}
              {selectedDoctor && (
                <div className="d-flex align-items-center gap-3 bg-light p-3 mb-4 rounded">
                  <div className="text-muted">[PHOTO]</div>
                  <div>
                    <h6 className="mb-0 fw-normal">{selectedDoctor.name}</h6>
                    <small className="text-muted">{selectedDoctor.spec}</small>
                  </div>
                </div>
              )}

              {/* Вибір дати */}
              <Form.Group className="mb-4">
                <Form.Label className="small text-muted text-uppercase d-flex align-items-center gap-2">
                  <CalendarDays size={16} strokeWidth={1}/> Дата візиту
                </Form.Label>
                <Row className="g-2">
                  {Object.keys(availableSlots).map(date => (
                    <Col key={date} xs={4}>
                      <Button 
                        variant={selectedDate === date ? "dark" : "outline-dark"} 
                        className="w-100 rounded-0"
                        onClick={() => { setSelectedDate(date); setSelectedTime(''); }}
                      >
                        {date.split('-').reverse().join('.')}
                      </Button>
                    </Col>
                  ))}
                </Row>
              </Form.Group>

              {/* Вибір часу (з'являється після дати) */}
              {selectedDate && (
                <Form.Group className="mb-5">
                  <Form.Label className="small text-muted text-uppercase d-flex align-items-center gap-2">
                    <Clock3 size={16} strokeWidth={1}/> Час
                  </Form.Label>
                  <Row className="g-2">
                    {availableSlots[selectedDate].map(time => (
                      <Col key={time} xs={3}>
                        <Button 
                          variant={selectedTime === time ? "dark" : "outline-dark"} 
                          className="w-100 rounded-0"
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      </Col>
                    ))}
                  </Row>
                </Form.Group>
              )}

              {error && <Alert variant="danger" className="border-0 small">{error}</Alert>}

              <Button 
                variant="dark" 
                size="lg" 
                className="w-100 rounded-0 px-4 mt-3"
                onClick={handleBook}
                disabled={!selectedTime}
              >
                Підтвердити запис
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Booking;