import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (err) {
      setError('Unable to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(API_URL, form);
      setTasks([response.data, ...tasks]);
      setForm({ title: '', description: '', status: 'Pending' });
      setSuccess('Task created successfully.');
    } catch (err) {
      const messages = err.response?.data?.errors || [err.response?.data?.error || 'Failed to create task.'];
      setError(messages.join(' '));
    }
  };

  const handleComplete = async (taskId) => {
    try {
      await axios.put(`${API_URL}/${taskId}`, { status: 'Completed' });
      setTasks(tasks.map((task) => (task.id === taskId ? { ...task, status: 'Completed' } : task)));
      setSuccess('Task marked as completed.');
    } catch (err) {
      setError('Unable to update task.');
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/${taskId}`);
      setTasks(tasks.filter((task) => task.id !== taskId));
      setSuccess('Task deleted.');
    } catch (err) {
      setError('Unable to delete task.');
    }
  };

  const filteredTasks = tasks.filter((task) => filter === 'All' || task.status === filter);

  return (
    <div className="app-shell">
      <header className="hero-card">
        <div>
          <p className="eyebrow">o2h Full Stack Assessment</p>
          <h1>Project Management Portal</h1>
          <p>Track, create, and complete project tasks with a simple workflow.</p>
        </div>
        <div className="summary-grid">
          <div>
            <strong>{tasks.length}</strong>
            <span>Total Tasks</span>
          </div>
          <div>
            <strong>{tasks.filter((task) => task.status !== 'Completed').length}</strong>
            <span>Pending</span>
          </div>
          <div>
            <strong>{tasks.filter((task) => task.status === 'Completed').length}</strong>
            <span>Completed</span>
          </div>
        </div>
      </header>

      <main className="content-grid">
        <section className="panel">
          <div className="section-header">
            <h2>Create Task</h2>
          </div>
          <form onSubmit={handleSubmit} className="task-form">
            <label>
              Task Title
              <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Enter task title" required />
            </label>
            <label>
              Description
              <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} minLength="20" placeholder="Describe the task in at least 20 characters" required />
            </label>
            <label>
              Status
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
              </select>
            </label>
            <button type="submit">Add Task</button>
          </form>
          {error ? <p className="message error">{error}</p> : null}
          {success ? <p className="message success">{success}</p> : null}
        </section>

        <section className="panel">
          <div className="section-header">
            <h2>Task Dashboard</h2>
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {loading ? (
            <div className="loading">Loading tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">No tasks to display for this filter.</div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article key={task.id} className="task-card">
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <div className="meta">
                      <span className={`badge ${task.status.toLowerCase().replace(/\s+/g, '-')}`}>{task.status}</span>
                      <span>{new Date(task.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="actions">
                    <button className="secondary" onClick={() => handleComplete(task.id)} disabled={task.status === 'Completed'}>
                      Complete
                    </button>
                    <button className="danger" onClick={() => handleDelete(task.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
