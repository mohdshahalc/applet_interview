import React, { useState, useEffect } from "react";
import axios from "axios";

const List = () => {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");


  const getTasks = () => {
    axios.get("http://localhost:3000/api/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = (e) => {
    e.preventDefault();

    axios.post("http://localhost:3000/api/addtask", { title })
      .then(res => {
        setTasks([...tasks, res.data]);
        setTitle("");
      })
      .catch(err => console.log(err));
  };


  const deleteTask = (id) => {
    axios.delete(`http://localhost:3000/api/deletetask/${id}`)
      .then(() => {
        setTasks(tasks.filter(task => task._id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div>

      <h1>Todo List</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button>Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <div key={task._id}>
            <li>{task.title}</li>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </div>
        ))}
      </ul>

    </div>
  );
};

export default List;