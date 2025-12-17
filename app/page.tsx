"use client";

import { useState, useEffect } from "react";
import { FiSun, FiMoon, FiEdit, FiTrash2, FiSave, FiPlus } from "react-icons/fi";


export default function Home() {
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");
  const [darkMode, setDarkMode] = useState<boolean>(false);


  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);



  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const startEdit = (index: number) => {
    setEditIndex(index);
    setEditText(tasks[index]);
  };
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const saveEdit = () => {
    if (editIndex === null) return;

    const updatedTasks = [...tasks];
    updatedTasks[editIndex] = editText;
    setTasks(updatedTasks);

    setEditIndex(null);
    setEditText("");
  };


  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 text-black dark:text-white
                    p-6 rounded-lg shadow-md w-full max-w-md
                    transition-colors duration-300">

        {/* Dark Mode Toggle */}
        <div className="flex justify-end mb-2">
          <button
            onClick={toggleDarkMode}
            className="text-sm px-3 py-1 rounded
                     bg-gray-200 dark:bg-gray-700 dark:text-white
                     hover:scale-105 active:scale-95 transition-all duration-200"
          >
         {darkMode ? <FiSun className="inline-block mr-1" /> : <FiMoon className="inline-block mr-1" />}
       {darkMode ? "Light" : "Dark"}

          </button>
        </div>

        <h1 className="text-2xl font-bold text-center mb-4">
          My Tasks
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask(); // ← Add task on Enter
            }}
            className="flex-1 border border-gray-300 dark:border-gray-600
             bg-white dark:bg-gray-700
             text-black dark:text-white
             rounded px-3 py-2
             focus:outline-none focus:ring-2 focus:ring-blue-400
             transition-colors duration-200"
          />


          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600
                     active:scale-95 transition-all duration-200
                     text-white px-4 py-2 rounded"
          >
        <FiPlus className="inline-block mr-1" /> Add

          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-2">
          {tasks.map((t, index) => (
            <li
              key={index}
              className="flex items-center justify-between
                       bg-gray-50 dark:bg-gray-700
                       border border-gray-200 dark:border-gray-600
                       rounded px-3 py-2
                       animate-fade-in transition-all duration-300"
            >
              {editIndex === index ? (
                <div className="flex gap-2 w-full animate-fade-in">
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 border border-gray-300 dark:border-gray-600
                             bg-white dark:bg-gray-600
                             text-black dark:text-white
                             rounded px-2 py-1"
                  />
                  <button
                    onClick={saveEdit}
                    className="bg-green-500 hover:bg-green-600
                             text-white px-3 rounded transition-all"
                  >
                   <FiSave />

                  </button>
                </div>
              ) : (
                <>
                  <span className="flex-1">{t}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(index)}
                      className="bg-yellow-400 hover:bg-yellow-500
                               text-white px-2 rounded transition-all"
                    >
                    <FiEdit />

                    </button>
                    <button
                      onClick={() => deleteTask(index)}
                      className="bg-red-500 hover:bg-red-600
                               active:scale-90 transition-all duration-200
                               text-white px-2 rounded"
                    >
                     <FiTrash2 />

                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>


    </div>
  );
}