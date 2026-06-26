import React, { useEffect, useState } from 'react'
import Taskform from './Components/Taskform'
import TaskList from './Components/TaskList'
import ProgressTracker from './Components/ProgressTracker'

export default function App() {
  const[tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });

  const addTask = (task) => {
    setTasks([...tasks,task]);
  }
  const updateTask = (index) => {
  setTasks(tasks.map((task, i) => 
    i === index ? {...task, completed: !task.completed} : task
  ));
}

const deleteTask = (index) => {
  setTasks(tasks.filter((task, i) => i !== index));
}

 const clearTasks = () => {
    setTasks([]);
  }

  return (
    <div>
      <h1>Task Buddy</h1>
      <p><i>Your friendly Task Manager</i></p>
      <Taskform addTask={addTask}/>
      <TaskList tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}/>
      <ProgressTracker tasks={tasks} />

      {tasks.length > 0 && (
        <button onClick={clearTasks} className='clear-btn'>
          Clear All Tasks
        </button>
      )}
    </div>
  )
}