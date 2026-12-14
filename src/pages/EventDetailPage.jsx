import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEventById } from '../services/eventService';
import { getParticipants } from '../services/participantService';
import {
  getEnrollmentsByEvent,
  createEnrollment,
  deleteEnrollment
} from '../services/enrollmentService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

function EventDetailPage() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [selectedParticipantId, setSelectedParticipantId] = useState('');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadDetail = async () => {
    try {
      setLoading(true);
      const [evData, partData, insData] = await Promise.all([
        getEventById(id),
        getParticipants(),
        getEnrollmentsByEvent(id)
      ]);
      setEvento(evData);
      setParticipantes(partData);
      setInscripciones(insData);
    } catch (err) {
      setFeedback({ type: 'danger', message: 'No se pudo cargar el detalle del evento.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [id]);

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!selectedParticipantId) return;

    const alreadyEnrolled = inscripciones.some(
      (ins) => Number(ins.participanteId) === Number(selectedParticipantId)
    );
    if (alreadyEnrolled) {
      setFeedback({ type: 'warning', message: 'Este participante ya está inscrito en el evento.' });
      return;
    }

    if (inscripciones.length >= evento.cupos) {
      setFeedback({ type: 'danger', message: 'No quedan cupos disponibles para este evento.' });
      return;
    }

    try {
      const nueva = await createEnrollment({
        eventoId: Number(id),
        participanteId: Number(selectedParticipantId),
        fechaInscripcion: new Date().toISOString().split('T')[0]
      });
      setInscripciones((prev) => [...prev, nueva]);
      setSelectedParticipantId('');
      setFeedback({ type: 'success', message: 'Participante inscrito correctamente.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'Error al registrar la inscripción.' });
    }
  };

  const handleRemoveEnrollment = async (enrollmentId) => {
    try {
      await deleteEnrollment(enrollmentId);
      setInscripciones((prev) => prev.filter((ins) => ins.id !== enrollmentId));
      setFeedback({ type: 'success', message: 'Inscripción cancelada.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'No se pudo cancelar la inscripción.' });
    }
  };

  if (loading) return <LoadingSpinner text="Cargando detalle del evento..." />;
  if (!evento) return <AlertMessage type="danger" message="Evento no encontrado." />;

  const enrolledDetails = inscripciones.map((ins) => {
    const person = participantes.find((p) => Number(p.id) === Number(ins.participanteId));
    return { ...ins, participante: person };
  });

  return (
    <div>
      <div className="mb-3">
        <Link to="/eventos" className="btn btn-sm btn-outline-secondary">
          &larr; Volver a eventos
        </Link>
      </div>

      <AlertMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ type: '', message: '' })}
      />

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
            <div>
              <span className="badge bg-primary me-2">{evento.tipo}</span>
              <span className="badge bg-light text-dark border">{evento.publicoObjetivo}</span>
              <h2 className="fw-bold mt-2 mb-1">{evento.titulo}</h2>
            </div>
            <Link to={`/eventos/editar/${evento.id}`} className="btn btn-outline-primary btn-sm">
              Editar evento
            </Link>
          </div>

          <p className="text-muted mb-4">{evento.descripcion}</p>

          <div className="row g-3 small">
            <div className="col-md-3">
              <strong>Fecha y Hora:</strong>
              <div>{evento.fecha} - {evento.hora}</div>
            </div>
            <div className="col-md-3">
              <strong>Ponente:</strong>
              <div>{evento.ponente}</div>
            </div>
            <div className="col-md-3">
              <strong>Lugar:</strong>
              <div>{evento.lugar}</div>
            </div>
            <div className="col-md-3">
              <strong>Aforo:</strong>
              <div>{inscripciones.length} / {evento.cupos} inscritos</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Inscribir Participante</h5>
              <form onSubmit={handleEnroll}>
                <div className="mb-3">
                  <label htmlFor="selectParticipant" className="form-label small fw-semibold">
                    Seleccionar estudiante o docente
                  </label>
                  <select
                    id="selectParticipant"
                    className="form-select"
                    value={selectedParticipantId}
                    onChange={(e) => setSelectedParticipantId(e.target.value)}
                    required
                  >
                    <option value="">-- Elegir participante --</option>
                    {participantes.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre} ({p.rol} - {p.codigo})
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Confirmar Inscripción
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Participantes Inscritos ({enrolledDetails.length})</h5>
              {enrolledDetails.length === 0 ? (
                <p className="text-muted mb-0">Todavía no hay participantes inscritos en este evento.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Nombre</th>
                        <th>Rol</th>
                        <th>Fecha</th>
                        <th className="text-end">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrolledDetails.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div className="fw-semibold">
                              {item.participante ? item.participante.nombre : `ID #${item.participanteId}`}
                            </div>
                            <div className="small text-muted">
                              {item.participante?.correo}
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-light text-dark border">
                              {item.participante?.rol || 'N/A'}
                            </span>
                          </td>
                          <td className="small">{item.fechaInscripcion}</td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleRemoveEnrollment(item.id)}
                            >
                              Retirar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetailPage;
