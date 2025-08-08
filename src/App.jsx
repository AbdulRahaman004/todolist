import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    setTasks(prev => [...prev, trimmed]);
    setInputValue('');
  };

  const removeTask = (idx) => {
    setTasks(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="App">
      <h2>My To-Do List</h2>
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add something!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((item, idx) => (
            <li key={idx}>
              {item}
              <button onClick={() => removeTask(idx)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
