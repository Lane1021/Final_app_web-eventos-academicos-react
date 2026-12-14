import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/eventService';
import { getParticipants } from '../services/participantService';
import { getEnrollments } from '../services/enrollmentService';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

function HomePage() {
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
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
        setError('No se pudo conectar con la API REST (verifica que json-server esté ejecutándose en el puerto 3001).');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <LoadingSpinner text="Cargando panel académico..." />;

  return (
    <div>
      <div className="hero-banner p-4 p-md-5 mb-4 shadow-sm">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <h1 className="display-6 fw-bold mb-2">Plataforma de Eventos Académicos Universitarios</h1>
            <p className="lead mb-4 opacity-90">
              Gestiona conferencias, talleres y seminarios para estudiantes y docentes, y controla las inscripciones en tiempo real.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/eventos/nuevo" className="btn btn-light text-primary fw-semibold">
                + Registrar nuevo evento
              </Link>
              <Link to="/inscripciones" className="btn btn-outline-light">
                Gestionar inscripciones
              </Link>
            </div>
          </div>
        </div>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card stat-card p-3 bg-white">
            <span className="text-muted small text-uppercase fw-semibold">Eventos Programados</span>
            <h2 className="fw-bold text-primary mt-1 mb-0">{eventos.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card p-3 bg-white">
            <span className="text-muted small text-uppercase fw-semibold">Participantes Registrados</span>
            <h2 className="fw-bold text-success mt-1 mb-0">{participantes.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card p-3 bg-white">
            <span className="text-muted small text-uppercase fw-semibold">Inscripciones Activas</span>
            <h2 className="fw-bold text-info mt-1 mb-0">{inscripciones.length}</h2>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="h4 fw-bold mb-0">Próximos Eventos</h3>
        <Link to="/eventos" className="btn btn-sm btn-outline-primary">
          Ver todos
        </Link>
      </div>

      <div className="row g-4">
        {eventos.slice(0, 3).map((evento) => {
          const count = inscripciones.filter((ins) => Number(ins.eventoId) === Number(evento.id)).length;
          return (
            <div className="col-md-4" key={evento.id}>
              <EventCard evento={evento} inscritosCount={count} />
            </div>
          );
        })}
        {eventos.length === 0 && !error && (
          <div className="col-12">
            <div className="alert alert-info">Aún no hay eventos registrados.</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
