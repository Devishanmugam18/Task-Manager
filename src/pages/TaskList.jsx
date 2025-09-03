import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api/task";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all"); // all | completed | pending
  const [user, setUser] = useState(null);

  useEffect(() => {
    // fetch user from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  // Add task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    await addTask({ title: newTask, completed: false });
    setNewTask("");
    fetchTasks();
  };

  // Toggle complete
  const toggleComplete = async (task) => {
    await updateTask(task.id, { ...task, completed: !task.completed });
    fetchTasks();
  };

  // Delete task
  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  // Apply filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="max-w-xl mx-auto mt-8">
      {/* Greeting */}
      {user && (
        <h2 className="text-lg font-semibold mb-2">
          👋 Welcome, <span className="text-blue-600">{user.name}</span>
        </h2>
      )}

      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>

      {/* Add Task */}
      <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
        <input
          type="text"
          className="border rounded px-3 py-2 flex-grow"
          placeholder="Add new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      {/* Filter buttons */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded ${
            filter === "all" ? "bg-gray-800 text-white" : "bg-gray-200"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-3 py-1 rounded ${
            filter === "completed" ? "bg-gray-800 text-white" : "bg-gray-200"
          }`}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`px-3 py-1 rounded ${
            filter === "pending" ? "bg-gray-800 text-white" : "bg-gray-200"
          }`}
        >
          Pending
        </button>
      </div>

      {/* Task List */}
      <ul className="space-y-2">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <span
              onClick={() => toggleComplete(task)}
              className={`cursor-pointer ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </span>
            <button
              onClick={() => handleDelete(task.id)}
              className="text-red-500"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
