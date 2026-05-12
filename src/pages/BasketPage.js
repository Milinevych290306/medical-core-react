import React from 'react';
import { Container, Table, Button, Card } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';
import { useNavigate } from 'react-router-dom';

function BasketPage() {
  const { basket, removeFromBasket, confirmBooking } = useBasket();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (basket.length === 0) return;
    confirmBooking(); // Очищує кошик і зберігає в історію
    alert("Ваш запис успішно підтверджено!");
    navigate('/dashboard');
  };

  return (
    <Container className="py-4">
      <Card className="border-0 shadow-sm p-4">
        <h3 className="mb-4">Ваші записи</h3>
        {basket.length === 0 ? (
          <p className="text-center py-5 text-muted">Кошик порожній</p>
        ) : (
          <>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Послуга / Лікар</th>
                  <th>Дата/Час</th>
                  <th>Ціна</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {basket.map(item => (
                  <tr key={item.id}>
                    <td>{item.serviceName}</td>
                    <td>{item.date} {item.time}</td>
                    <td>{item.price} грн</td>
                    <td>
                      <Button variant="link" className="text-danger p-0" onClick={() => removeFromBasket(item.id)}>Видалити</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Button variant="primary" className="w-100 py-3 fw-bold mt-3 shadow" onClick={handleCheckout}>
              ПІДТВЕРДИТИ ЗАПИС ТА ОПЛАТИТИ
            </Button>
          </>
        )}
      </Card>
    </Container>
  );
}

export default BasketPage;