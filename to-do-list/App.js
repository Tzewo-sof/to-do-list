import React, { useState } from "react";
import "./App.css"; // This tells React to use the CSS file we just wrote!

function App() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  // 1. Handle Typing
  function handleTyping(e) {
    setTask(e.target.value);
  }

  // 2. Add Task
  function addTask() {
    if (task !== "") {
      const newTodos = [...todoList, task];
      setTodoList(newTodos);
      setTask("");
    }
  }

  // 3. DELETE Task (New Feature!)
  function deleteTask(indexToDelete) {
    // The 'filter' command creates a new list
    // It keeps every task EXCEPT the one we clicked
    const newTodos = todoList.filter((item, index) => index !== indexToDelete);
    setTodoList(newTodos);
  }

  return (
    <div className="app-container">
      <h1>My Tasks 📝</h1>

      <div className="input-wrapper">
        <input 
          type="text" 
          value={task} 
          onChange={handleTyping} 
          placeholder="What needs to be done?"
          // Let's make it add when you press 'Enter' key too!
          onKeyDown={(e) => { if (e.key === 'Enter') addTask() }}
        />
        <button className="add-btn" onClick={addTask}>Add</button>
      </div>

      <ul>
        {todoList.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            {/* When clicked, we call delete and pass the specific index number */}
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      
      {/* Show a message if list is empty */}
      {todoList.length === 0 && <p style={{color: 'gray'}}>No tasks yet! Relax. 🏖</p>}
    </div>
  );
}

export default App;
