import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents, deleteEvent } from '../services/eventService';
import { getEnrollments } from '../services/enrollmentService';
import EventCard from '../components/EventCard';
import SearchFilterBar from '../components/SearchFilterBar';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

function EventsPage() {
  const [eventos, setEventos] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('Todos');
  const [selectedAudience, setSelectedAudience] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadData = async () => {
    try {
      setLoading(true);
      const [evData, insData] = await Promise.all([getEvents(), getEnrollments()]);
      setEventos(evData);
      setInscripciones(insData);
    } catch (err) {
      setFeedback({
        type: 'danger',
        message: 'Error al cargar los eventos desde el servidor.'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm('¿Estás seguro de eliminar este evento académico?');
    if (!confirmed) return;

    try {
      await deleteEvent(id);
      setEventos((prev) => prev.filter((e) => e.id !== id));
      setFeedback({ type: 'success', message: 'Evento eliminado correctamente.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'No se pudo eliminar el evento.' });
    }
  };

  const filteredEvents = eventos.filter((ev) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      ev.titulo.toLowerCase().includes(term) ||
      ev.ponente.toLowerCase().includes(term) ||
      ev.lugar.toLowerCase().includes(term);

    const matchesType = selectedType === 'Todos' || ev.tipo === selectedType;
    const matchesAudience =
      selectedAudience === 'Todos' || ev.publicoObjetivo === selectedAudience;

    return matchesSearch && matchesType && matchesAudience;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-1">Gestión de Eventos Académicos</h2>
          <p className="text-muted mb-0">
            Visualiza, busca, registra, actualiza o elimina conferencias, talleres y seminarios.
          </p>
        </div>
        <Link to="/eventos/nuevo" className="btn btn-primary fw-semibold">
          + Nuevo Evento
        </Link>
      </div>

      <AlertMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ type: '', message: '' })}
      />

      <SearchFilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedAudience={selectedAudience}
        onAudienceChange={setSelectedAudience}
      />

      {loading ? (
        <LoadingSpinner text="Cargando catálogo de eventos..." />
      ) : filteredEvents.length === 0 ? (
        <div className="alert alert-warning">
          No se encontraron eventos que coincidan con los criterios de búsqueda.
        </div>
      ) : (
        <div className="row g-4">
          {filteredEvents.map((evento) => {
            const count = inscripciones.filter(
              (ins) => Number(ins.eventoId) === Number(evento.id)
            ).length;
            return (
              <div className="col-md-6 col-lg-4" key={evento.id}>
                <EventCard
                  evento={evento}
                  inscritosCount={count}
                  onDelete={handleDelete}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default EventsPage;
