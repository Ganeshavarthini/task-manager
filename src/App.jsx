import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Load initial tasks from localStorage or default to an empty array
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('react-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');

  // Sync tasks to localStorage whenever the tasks array changes
  useEffect(() => {
    localStorage.setItem('react-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTitle('');
    setPriority('Medium');
  };

  // Toggle task completion status
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Filter tasks based on selected tab
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Completed') return task.completed;
    if (filter === 'Pending') return !task.completed;
    return true;
  });

  return (
    <div className="container">
      <header>
        <h1>Task Manager</h1>
        <p>{tasks.filter((t) => !t.completed).length} tasks remaining</p>
      </header>

      {/* Task Input Form */}
      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      {/* Filter Controls */}
      <div className="filters">
        {['All', 'Pending', 'Completed'].map((status) => (
          <button
            key={status}
            className={filter === status ? 'active' : ''}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Task List */}
      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-msg">No tasks found in this view.</p>
        ) : (
          filteredTasks.map((task) => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <div className="task-info" onClick={() => toggleComplete(task.id)}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => {}}
                />
                <span>{task.title}</span>
                <span className={`badge ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;