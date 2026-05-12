import React from 'react';
import { ListGroup, Form } from 'react-bootstrap';
import { useBasket } from '../context/BasketContext';

function Task({ task }) {
  const { toggleTask } = useBasket();

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center py-3 border-0 border-bottom bg-transparent">
      <Form.Check
        type="checkbox"
        id={`task-${task.id}`}
        label={task.name}
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        style={{ 
          textDecoration: task.completed ? 'line-through' : 'none',
          color: task.completed ? '#adb5bd' : '#212529',
          cursor: 'pointer'
        }}
        className="small"
      />
    </ListGroup.Item>
  );
}

export default Task;