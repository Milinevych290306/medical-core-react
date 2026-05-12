import React from 'react';
import { Container, Row, Col, ListGroup, Form } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';

const UserDashboard = () => {
  const { user } = useBasket();
  if (!user) return <Container className="py-5 text-center">Будь ласка, увійдіть у систему.</Container>;

  return (
    <Container>
      <h2 className="mb-4">Вітаємо, {user.displayName} </h2>
      
      <Row>
        <Col lg={8}>
          {/* МОЇ ВІЗИТИ */}
          <div className="glass-card">
            <h4>Мої візити</h4>
            <ListGroup variant="flush">
              <ListGroup.Item className="bg-transparent d-flex justify-content-between align-items-center py-3">
                <div><strong>Прийом: Меланія Середюк</strong><br/><small className="text-muted">2026-05-21 о 09:30</small></div>
                <span className="badge bg-success">Підтверджено</span>
              </ListGroup.Item>
              <ListGroup.Item className="bg-transparent d-flex justify-content-between align-items-center py-3">
                <div><strong>Аналіз крові</strong><br/><small className="text-muted">2026-05-17 о 16:00</small></div>
                <span className="badge bg-success">Підтверджено</span>
              </ListGroup.Item>
            </ListGroup>
          </div>

          {/* ОКРЕМЕ ВІКОНЕЧКО: РЕКОМЕНДАЦІЇ */}
          <div className="glass-card info-box">
            <h4 className="text-primary"> Рекомендації лікарів</h4>
            <hr />
            <p><strong>Терапевт:</strong> Більше відпочинку та водний баланс (2л на день).</p>
            <p><strong>Кардіолог:</strong> Уникати стресів та важких навантажень протягом 2 тижнів.</p>
          </div>
        </Col>

        <Col lg={4}>
          {/* ОКРЕМЕ ВІКОНЕЧКО: ЛІКИ */}
          <div className="glass-card info-box" style={{borderLeftColor: '#198754'}}>
            <h4 className="text-success"> Призначені ліки</h4>
            <hr />
            <ul className="list-unstyled">
              <li className="mb-2">🔹 <strong>Вітамін C</strong> — 1 таб. зранку після їжі</li>
              <li className="mb-2">🔹 <strong>Магній B6</strong> — 1 таб. перед сном</li>
              <li className="mb-2">🔹 <strong>Аспірин</strong> — за потреби при болях</li>
            </ul>
          </div>

          {/* ЧЕК-ЛИСТ */}
          <div className="glass-card">
            <h4> Що потрібно зробити</h4>
            <Form>
              {['Взяти паспорт та ідентифікаційний код', 'Прийти за 15 хвилин до прийому', 'Не їсти за 4 години до здачі аналізів', 'Взяти результати попередніх обстежень'].map((task, idx) => (
                <Form.Check key={idx} type="checkbox" label={task} className="mb-2" defaultChecked={idx < 2} />
              ))}
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default UserDashboard;