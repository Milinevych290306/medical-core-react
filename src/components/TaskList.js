import React from 'react';
import { Card, Form, Row, Col } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';

const predefinedTasks = [
  "Паспорт або ID-карта",
  "Медична карта (за наявності)",
  "Результати попередніх аналізів",
  "Список ліків",
  "Вдягти зручний одяг"
];

function TaskList() {
  const { tasks, togglePredefinedTask } = useBasket();

  return (
    <div className="mx-auto" style={{ maxWidth: '600px' }}>
      <h3 className="text-center mb-4">Підготовка до візиту</h3>
      <Card className="p-4 shadow-sm border-0">
        <Form>
          <Row className="g-3">
            {predefinedTasks.map(task => (
              <Col xs={12} key={task}>
                <Form.Check 
                  type="checkbox"
                  label={task}
                  checked={tasks.some(t => t.name === task)}
                  onChange={() => togglePredefinedTask(task)}
                  className="p-2 border rounded"
                />
              </Col>
            ))}
          </Row>
        </Form>
      </Card>
    </div>
  );
}

export default TaskList;