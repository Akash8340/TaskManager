import React, { useState, useEffect } from "react";
import { Trash2, Edit, Save } from "lucide-react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL; // http://localhost:5000/tasks

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  //GET TASKS (on page load)
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const handlesubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const res = await axios.post(API, { title: inputValue });

    setTasks([res.data.data, ...tasks]); // add to UI instantly
    setInputValue("");
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTasks(tasks.filter((task) => task._id !== id));
  };

  // TOGGLE COMPLETE
  const toggleComplete = async (id) => {
    const res = await axios.patch(`${API}/${id}`);

    setTasks(
      tasks.map((task) => (task._id === id ? res.data.data : task))
    );
  };

  // START EDIT (frontend only)
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditValue(task.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveEdit = () => {
    // title update in assignment
    setTasks(
      tasks.map((task) =>
        task._id === editingId ? { ...task, title: editValue } : task
      )
    );
    cancelEdit();
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 px-4 py-5">
      <h1 className="text-4xl font-bold text-gray-800">
        Welcome to Task Manager
      </h1>

      <p className="text-gray-600 mt-4 mb-8">
        Manage your tasks efficiently
      </p>

      {/* ADD TASK */}
      <form onSubmit={handlesubmit} className="flex w-full max-w-xl gap-3 mb-8">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter your task"
          className="flex-1 px-4 py-3 border rounded-lg"
        />
        <button className="bg-blue-500 text-white px-6 py-3 rounded-lg">
          Add Task
        </button>
      </form>

      {/* TASK LIST */}
      <div className="w-full max-w-xl">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="flex items-center gap-3 bg-white p-4 rounded-lg shadow mb-2"
          >
            {editingId === task._id ? (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="flex-1 border px-2 py-1 rounded"
                />
                <button onClick={saveEdit} className="text-green-500">
                  <Save size={20} />
                </button>
                <button onClick={cancelEdit}>✕</button>
              </>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task._id)}
                />

                <span
                  className={`flex-1 ${
                    task.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {task.title}
                </span>

                <button
                  onClick={() => startEdit(task)}
                  className="text-blue-500"
                >
                  <Edit size={20} />
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="text-red-500"
                >
                  <Trash2 size={20} />
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;