import React from "react";

interface ModalProps {
  titulo: string;
  texto: string;
  onConfirmar: () => void;
  onCancelar: () => void;
  tipo?: "danger" | "normal";
  labelConfirmar?: string;
}

const Modal: React.FC<ModalProps> = ({
  titulo,
  texto,
  onConfirmar,
  onCancelar,
  tipo = "normal",
  labelConfirmar = "Confirmar",
}) => {
  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          className="modal-title"
          style={{ color: tipo === "danger" ? "var(--danger)" : "var(--text)" }}
        >
          <i
            className={
              tipo === "danger"
                ? "fas fa-exclamation-triangle"
                : "fas fa-info-circle"
            }
            style={{ marginRight: "0.5rem" }}
          />
          {titulo}
        </div>
        <p className="modal-text">{texto}</p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
          <button
            className={`btn ${tipo === "danger" ? "btn-danger" : "btn-primary"}`}
            onClick={onConfirmar}
          >
            {labelConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
