import React, { useState } from "react";
import "./ToDoList.css";

function ToDoList() {
  const [tasks, setTasks] = useState([
    { text: "Learn React", completed: false },
    { text: "Learn Javascript", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");

  // Update input field value
  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  // Add new task
  function addTask() {
    if (newTask.trim() === "")
    {
        alert("No input");
    }
    setTasks((t) => [...t, { text: newTask, completed: false }]);
    setNewTask("");
  }

  // Delete a task
  function deleteTask(index) {
    setTasks((t) => t.filter((_, i) => i !== index));
  }

  // Move task up
  function moveTaskUp(index) {
    if (index === 0) return; // first item can't move up
    setTasks((t) => {
      const newTasks = [...t];
      [newTasks[index - 1], newTasks[index]] = [
        newTasks[index],
        newTasks[index - 1],
      ];
      return newTasks;
    });
  }

  // Move task down
  function moveTaskDown(index) {
    if (index === tasks.length - 1) return; // last item can't move down
    setTasks((t) => {
      const newTasks = [...t];
      [newTasks[index], newTasks[index + 1]] = [
        newTasks[index + 1],
        newTasks[index],
      ];
      return newTasks;
    });
  }

  return (
    <div className="to-do-list">
      <h1>To-DO-LIST</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter the task..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="add-button" onClick={addTask}>
          ADD TASK
        </button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task.text}</span>
            <div className="buttons">
              <button
                className="move-button"
                onClick={() => moveTaskUp(index)}
              >
                ↑
              </button>
              <button
                className="move-button"
                onClick={() => moveTaskDown(index)}
              >
                ↓
              </button>
              <button
                className="delete-button"
                onClick={() => deleteTask(index)}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
