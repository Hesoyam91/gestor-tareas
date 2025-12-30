import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";

const STORAGE_KEY = "tasks";

const initialTasks = [
  { id: 1, title: "Aprender React", completed: false },
  { id: 2, title: "Subir proyecto a GitHub", completed: true }
];

function Tasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const editTask = (id, newTitle) => {
  setTasks(
    tasks.map(task =>
      task.id === id ? { ...task, title: newTitle } : task
    )
  );
};


  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>Mis tareas</h1>

      <TaskForm onAddTask={addTask} />

      <div className="task-filters">
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("pending")}>Pendientes</button>
        <button onClick={() => setFilter("completed")}>Completadas</button>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </ul>

      <div className="hero-actions">
        <Link to="/" className="btn btn-secondary">
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default Tasks;
