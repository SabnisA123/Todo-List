import React, { useState, useEffect } from "react";
import { Create } from "./Create";
import axios from "axios";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { FaCircle } from "react-icons/fa";
import { FaRegCircleDot } from "react-icons/fa6";

export const Home = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/get")
      .then((res) => setTodos(res.data.data || []))
      .catch(console.error);
  }, []);

  const handleEdit = (id) => {
    axios.put("http://localhost:3001/update/" + id)
      .then(() => setTodos((prev) =>
        prev.map(t => t._id === id ? { ...t, done: !t.done } : t)
      ))
      .catch(console.error);
  };

  const handleDelete = (id) => {
    axios.delete("http://localhost:3001/delete/" + id)
      .then(() => setTodos((prev) => prev.filter(t => t._id !== id)))
      .catch(console.error);
  };

  return (
    <div className="app">
      <div className="card">
        <div className="card-header">
          <h1 className="title">Todo List</h1>
          <p className="subtitle">Organize your day with focus.</p>
        </div>

        <div className="controls">
          <Create onAdded={(newItem) => setTodos((prev) => [newItem, ...prev])} />
        </div>

        <div className="list">
          {todos.length === 0 ? (
            <div className="empty">No records</div>
          ) : (
            todos.map((todo) => (
              <div className="task-list" key={todo._id}>
                <span
                  className="task-toggle"
                  title={todo.done ? "Mark as pending" : "Mark as done"}
                  onClick={() => handleEdit(todo._id)}
                >
                  {todo.done ? <FaRegCircleDot /> : <FaCircle />}
                </span>

                <span className={`task-text ${todo.done ? "muted" : ""}`}>
                  {todo.task}
                </span>

                <span
                  className="task-delete"
                  title="Delete task"
                  onClick={() => handleDelete(todo._id)}
                >
                  <RiDeleteBin6Fill />
                </span>
              </div>
            ))
          )}
        </div>

        <div className="card-footer">
          <span>Stay consistent.</span>
          <span className="badge">{todos.filter(t => !t.done).length} pending</span>
        </div>
      </div>
    </div>
  );
};
