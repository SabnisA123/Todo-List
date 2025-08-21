import React, { useState, useEffect } from "react";
import { Create } from "./Create";
import axios from "axios";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { FaCircle } from "react-icons/fa";
import { FaRegCircleDot } from "react-icons/fa6";

export const Home = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/get")
      .then((result) => {
        setTodos(result.data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleEdit = (id) => {
    axios
      .put("http://localhost:3001/update/" + id)
      .then((result) => {
        console.log(result);
        location.reload();
      })
      .catch((err) => console.log(err));
  };

  const handleDelete = (id) => {
    axios
      .delete("http://localhost:3001/delete/" + id)
      .then((result) => {
        console.log(result);
        location.reload();
      })
      .catch((err) => console.log(err));
  };
  return (
    <>
      <h1 className="title">Todo List</h1>
      <Create />
      {todos.length === 0 ? (
        <div>
          <h2>No records</h2>
        </div>
      ) : (
        todos.map((todo) => (
          <div className="task-list">
            {todo.done === true ? (
              <FaRegCircleDot />
            ) : (
              <FaCircle
                onClick={() => {
                  handleEdit(todo._id);
                }}
              />
            )}
            {todo.task}
            <RiDeleteBin6Fill
              onClick={() => {
                handleDelete(todo._id);
              }}
            />
          </div>
        ))
      )}
    </>
  );
};
