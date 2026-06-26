const express = require('express');
const { getDb } = require('../db');

const router = express.Router();
const db = getDb();

function validateTaskPayload(payload) {
  const errors = [];

  if (!payload.title || payload.title.trim() === '') {
    errors.push('Title is required.');
  }

  if (!payload.description || payload.description.trim().length < 20) {
    errors.push('Description must be at least 20 characters.');
  }

  if (!['Pending', 'In Progress'].includes(payload.status)) {
    errors.push('Status must be Pending or In Progress.');
  }

  return errors;
}

router.get('/', (_req, res) => {
  const query = 'SELECT * FROM tasks ORDER BY created_at DESC';

  db.all(query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Unable to fetch tasks.' });
    }

    res.json(rows);
  });
});

router.post('/', (req, res) => {
  const payload = {
    title: req.body.title,
    description: req.body.description,
    status: req.body.status || 'Pending'
  };

  const errors = validateTaskPayload(payload);

  if (errors.length) {
    return res.status(400).json({ errors });
  }

  const query = 'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)';
  db.run(query, [payload.title.trim(), payload.description.trim(), payload.status], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Unable to create task.' });
    }

    res.status(201).json({ id: this.lastID, ...payload, created_at: new Date().toISOString() });
  });
});

router.put('/:id', (req, res) => {
  const id = req.params.id;
  const status = req.body.status;

  if (!status || !['Pending', 'In Progress', 'Completed'].includes(status)) {
    return res.status(400).json({ error: 'Status must be Pending, In Progress, or Completed.' });
  }

  const query = 'UPDATE tasks SET status = ? WHERE id = ?';
  db.run(query, [status, id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Unable to update task.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json({ id: Number(id), status });
  });
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;
  const query = 'DELETE FROM tasks WHERE id = ?';

  db.run(query, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Unable to delete task.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json({ id: Number(id), deleted: true });
  });
});

module.exports = router;
