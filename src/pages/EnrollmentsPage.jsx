import React, { useEffect, useState } from 'react';
import { getEvents } from '../services/eventService';
import { getParticipants } from '../services/participantService';
import {
  getEnrollments,
  createEnrollment,
  deleteEnrollment
} from '../services/enrollmentService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

function EnrollmentsPage() {
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [eventoId, setEventoId] = useState('');
  const [participanteId, setParticipanteId] = useState('');
  const [filterEventId, setFilterEventId] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [evData, partData, insData] = await Promise.all([
          getEvents(),
          getParticipants(),
          getEnrollments()
        ]);
        setEventos(evData);
        setParticipantes(partData);
        setInscripciones(insData);
      } catch (err) {
        setFeedback({ type: 'danger', message: 'Error al cargar datos de inscripciones.' });
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, []);

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!eventoId || !participanteId) return;

    const exists = inscripciones.some(
      (ins) =>
        Number(ins.eventoId) === Number(eventoId) &&
        Number(ins.participanteId) === Number(participanteId)
    );

    if (exists) {
      setFeedback({
        type: 'warning',
        message: 'El participante ya se encuentra inscrito en el evento seleccionado.'
      });
      return;
    }

    const selectedEvent = eventos.find((ev) => Number(ev.id) === Number(eventoId));
    const currentCount = inscripciones.filter(
      (ins) => Number(ins.eventoId) === Number(eventoId)
    ).length;

    if (selectedEvent && currentCount >= selectedEvent.cupos) {
      setFeedback({
        type: 'danger',
        message: 'El evento alcanzó el máximo de cupos permitidos.'
      });
      return;
    }

    try {
      const nueva = await createEnrollment({
        eventoId: Number(eventoId),
        participanteId: Number(participanteId),
        fechaInscripcion: new Date().toISOString().split('T')[0]
      });
      setInscripciones((prev) => [...prev, nueva]);
      setParticipanteId('');
      setFeedback({ type: 'success', message: 'Inscripción registrada correctamente.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'No se pudo completar la inscripción.' });
    }
  };

  const handleCancel = async (id) => {
    try {
      await deleteEnrollment(id);
      setInscripciones((prev) => prev.filter((ins) => ins.id !== id));
      setFeedback({ type: 'success', message: 'Inscripción cancelada.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'Error al cancelar inscripción.' });
    }
  };

  const visibleEnrollments = inscripciones.filter((ins) =>
    filterEventId === 'Todos' ? true : Number(ins.eventoId) === Number(filterEventId)
  );

  if (loading) return <LoadingSpinner text="Cargando módulo de inscripciones..." />;

  return (
    <div>
      <h2 className="fw-bold mb-1">Inscripción y Consulta de Participantes</h2>
      <p className="text-muted mb-4">
        Inscribe estudiantes o docentes en eventos académicos y consulta la lista de asistentes por evento.
      </p>

      <AlertMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ type: '', message: '' })}
      />

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Nueva Inscripción</h5>
              <form onSubmit={handleEnroll}>
                <div className="mb-3">
                  <label htmlFor="eventoSelect" className="form-label small fw-semibold">
                    Evento académico *
                  </label>
                  <select
                    id="eventoSelect"
                    className="form-select"
                    value={eventoId}
                    onChange={(e) => setEventoId(e.target.value)}
                    required
                  >
                    <option value="">-- Seleccionar evento --</option>
                    {eventos.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.titulo} ({ev.fecha})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="participanteSelect" className="form-label small fw-semibold">
                    Participante *
                  </label>
                  <select
                    id="participanteSelect"
                    className="form-select"
                    value={participanteId}
                    onChange={(e) => setParticipanteId(e.target.value)}
                    required
                  >
                    <option value="">-- Seleccionar participante --</option>
                    {participantes.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre} ({p.rol})
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Inscribir en Evento
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
                <h5 className="fw-bold mb-0">
                  Lista de Inscritos ({visibleEnrollments.length})
                </h5>
                <select
                  aria-label="Filtrar inscritos por evento"
                  className="form-select form-select-sm"
                  style={{ maxWidth: '280px' }}
                  value={filterEventId}
                  onChange={(e) => setFilterEventId(e.target.value)}
                >
                  <option value="Todos">Todos los eventos</option>
                  {eventos.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.titulo}
                    </option>
                  ))}
                </select>
              </div>

              {visibleEnrollments.length === 0 ? (
                <p className="text-muted mb-0">No hay inscripciones registradas para este filtro.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Participante</th>
                        <th>Evento</th>
                        <th>Fecha</th>
                        <th className="text-end">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleEnrollments.map((ins) => {
                        const part = participantes.find(
                          (p) => Number(p.id) === Number(ins.participanteId)
                        );
                        const ev = eventos.find((e) => Number(e.id) === Number(ins.eventoId));
                        return (
                          <tr key={ins.id}>
                            <td>
                              <div className="fw-semibold">
                                {part ? part.nombre : `Participante #${ins.participanteId}`}
                              </div>
                              <div className="small text-muted">{part?.rol}</div>
                            </td>
                            <td className="small">
                              {ev ? ev.titulo : `Evento #${ins.eventoId}`}
                            </td>
                            <td className="small">{ins.fechaInscripcion}</td>
                            <td className="text-end">
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleCancel(ins.id)}
                              >
                                Cancelar
                              </button>
                            </td>
                          </tr>
                        );
                      })}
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

export default EnrollmentsPage;
