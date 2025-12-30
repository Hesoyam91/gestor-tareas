import { createPortal } from "react-dom";

function ConfirmModal({ show, onConfirm, onCancel }) {
  if (!show) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>¿Eliminar tarea?</h3>
        <p>Esta acción no se puede deshacer.</p>

        <div className="modal-actions">
          <button onClick={onCancel}>Cancelar</button>
          <button onClick={onConfirm}>Eliminar</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ConfirmModal;
