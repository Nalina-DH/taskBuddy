import React from 'react';

export default function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    // Toggle logic goes here
  };

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index}>
          <div>
            <span>
              {task.text} ({task.priority}, {task.category})
            </span>
            <div>
              <button onClick={() => toggleComplete(index)}>
                {task.completed ? "Incomplete" : "Complete"}
              </button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}