import { useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (inputValue.trim() === "") return;
    setTasks([...tasks, inputValue]);
    setInputValue("");
  };

  const deleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-100 flex items-center justify-center">
      <div className="max-w-md bg-white rounded-lg shadow-lg p-6 text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Task Master 🚀</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter a task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg transition duration-200"
          >
            Add Task
          </button>
        </div>

        <ul className="space-y-2">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-3 bg-gray-50 rounded-lg shadow-sm"
            >
              <span className="text-gray-800">{task}</span>
              <button
                onClick={() => deleteTask(index)}
                className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-lg transition duration-200"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <p className="text-sm text-gray-500 mt-4">
          You have {tasks.length} pending tasks.
        </p>
      </div>
    </div>
  );
}

export default App;