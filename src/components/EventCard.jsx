import React from 'react';
import { Link } from 'react-router-dom';

function EventCard({ evento, inscritosCount = 0, onDelete }) {
  const getBadgeClass = (tipo) => {
    switch (tipo) {
      case 'Conferencia':
        return 'badge-conferencia';
      case 'Taller':
        return 'badge-taller';
      case 'Seminario':
        return 'badge-seminario';
      default:
        return 'bg-secondary text-white';
    }
  };

  const porcentaje = evento.cupos > 0
    ? Math.min(100, Math.round((inscritosCount / evento.cupos) * 100))
    : 0;

  return (
    <div className="card event-card h-100 bg-white">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className={`badge rounded-pill px-3 py-2 ${getBadgeClass(evento.tipo)}`}>
            {evento.tipo}
          </span>
          <span className="badge bg-light text-dark border">{evento.publicoObjetivo}</span>
        </div>

        <h5 className="card-title fw-bold mb-2">{evento.titulo}</h5>
        <p className="card-text text-muted small flex-grow-1">{evento.descripcion}</p>

        <ul className="list-unstyled small text-secondary mb-3">
          <li><strong>Fecha:</strong> {evento.fecha} | {evento.hora}</li>
          <li><strong>Lugar:</strong> {evento.lugar}</li>
          <li><strong>Ponente:</strong> {evento.ponente}</li>
        </ul>

        <div className="mb-3">
          <div className="d-flex justify-content-between small mb-1">
            <span>Inscritos: {inscritosCount} / {evento.cupos}</span>
            <span>{porcentaje}%</span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className="progress-bar bg-primary"
              role="progressbar"
              style={{ width: `${porcentaje}%` }}
              aria-valuenow={porcentaje}
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

        <div className="d-flex gap-2 mt-auto">
          <Link to={`/eventos/${evento.id}`} className="btn btn-sm btn-primary flex-grow-1">
            Ver detalle
          </Link>
          <Link to={`/eventos/editar/${evento.id}`} className="btn btn-sm btn-outline-secondary">
            Editar
          </Link>
          {onDelete && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(evento.id)}
            >
              Eliminar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventCard;
