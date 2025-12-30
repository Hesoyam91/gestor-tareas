import { useState } from "react";
import ConfirmModal from "./ConfirmModal";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [showModal, setShowModal] = useState(false);
  const [removing, setRemoving] = useState(false);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(task.id), 300);
  };

  return (
    <>
      <li className={`task-item ${removing ? "removing" : ""}`}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        {isEditing ? (
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        ) : (
          <span className={task.completed ? "completed" : ""}>
            {task.title}
          </span>
        )}

        {isEditing ? (
          <button
            onClick={() => {
              onEdit(task.id, title);
              setIsEditing(false);
            }}
          >
            Guardar
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Editar</button>
        )}

        <button onClick={() => setShowModal(true)}>Eliminar</button>
      </li>

      <ConfirmModal
        show={showModal}
        onCancel={() => setShowModal(false)}
        onConfirm={() => {
          setShowModal(false);
          handleDelete();
        }}
      />
    </>
  );
}

export default TaskItem;
