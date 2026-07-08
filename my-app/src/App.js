

import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [todoItems, setTodoItems] = useState([
    { id: 1, text: "Plan your day", completed: false },
    { id: 2, text: "Review your goals", completed: true },
  ]);

  const handleAddTask = () => {
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    setTodoItems((prev) => [
      ...prev,
      { id: Date.now(), text: trimmedTask, completed: false },
    ]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTodoItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const removeTask = (id) => {
    setTodoItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setTodoItems((prev) => prev.filter((item) => !item.completed));
  };

  const visibleTasks = todoItems.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  const remainingCount = todoItems.filter((item) => !item.completed).length;
  const completedCount = todoItems.filter((item) => item.completed).length;

  return (
    <div className={`app-shell ${darkMode ? "dark" : "light"}`}>
      <div className={`app-card ${darkMode ? "dark" : "light"}`}>
        <header className="hero">
          <div>
            <p className="eyebrow">Productivity Hub</p>
            <h1>Stay on top of your day</h1>
            <p>
              Organize your tasks, track progress, and keep your focus in one calm space.
            </p>
          </div>

          <div className="top-actions">
            <button className="theme-toggle" onClick={() => setDarkMode((prev) => !prev)}>
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>

          <div className="stats">
            <div>
              <strong>{remainingCount}</strong>
              <span>Remaining</span>
            </div>
            <div>
              <strong>{completedCount}</strong>
              <span>Done</span>
            </div>
            <div>
              <strong>{todoItems.length}</strong>
              <span>Total</span>
            </div>
          </div>
        </header>

        <section className="composer">
          <input
            type="text"
            placeholder="Add a new task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          />
          <button onClick={handleAddTask}>＋ Add Task</button>
        </section>

        <div className="toolbar">
          <div className="filters">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
              All
            </button>
            <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>
              Active
            </button>
            <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>
              Completed
            </button>
          </div>
          <button className="ghost" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>

        {visibleTasks.length === 0 ? (
          <div className="empty-state">No tasks here yet. Add one to get started.</div>
        ) : (
          <ul className="task-list">
            {visibleTasks.map((item) => (
              <li key={item.id} className={`task-item ${item.completed ? "completed" : ""}`}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTask(item.id)}
                  />
                  <span>{item.text}</span>
                </label>
                <button onClick={() => removeTask(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;



