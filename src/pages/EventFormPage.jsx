import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createEvent, getEventById, updateEvent } from '../services/eventService';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';

const INITIAL_FORM = {
  titulo: '',
  tipo: 'Conferencia',
  publicoObjetivo: 'Estudiantes y Docentes',
  fecha: '',
  hora: '',
  lugar: '',
  ponente: '',
  cupos: 50,
  descripcion: ''
};

function EventFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) return;

    const loadEvent = async () => {
      try {
        const data = await getEventById(id);
        setFormData({
          titulo: data.titulo || '',
          tipo: data.tipo || 'Conferencia',
          publicoObjetivo: data.publicoObjetivo || 'Estudiantes y Docentes',
          fecha: data.fecha || '',
          hora: data.hora || '',
          lugar: data.lugar || '',
          ponente: data.ponente || '',
          cupos: data.cupos || 50,
          descripcion: data.descripcion || ''
        });
      } catch (err) {
        setError('No se pudo cargar la información del evento.');
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'cupos' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.titulo.trim() || !formData.fecha || !formData.ponente.trim()) {
      setError('Por favor completa todos los campos obligatorios.');
      return;
    }

    try {
      setSubmitting(true);
      if (isEditing) {
        await updateEvent(id, formData);
      } else {
        await createEvent(formData);
      }
      navigate('/eventos');
    } catch (err) {
      setError('Ocurrió un error al guardar el evento. Verifica la conexión con el servidor.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Cargando datos del evento..." />;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h4 fw-bold mb-0">
                {isEditing ? 'Actualizar Evento Académico' : 'Registrar Nuevo Evento Académico'}
              </h2>
              <Link to="/eventos" className="btn btn-sm btn-outline-secondary">
                Volver
              </Link>
            </div>

            <AlertMessage type="danger" message={error} onClose={() => setError('')} />

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="titulo" className="form-label fw-semibold">
                  Título del evento *
                </label>
                <input
                  id="titulo"
                  name="titulo"
                  type="text"
                  className="form-control"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-4">
                  <label htmlFor="tipo" className="form-label fw-semibold">
                    Tipo de evento
                  </label>
                  <select
                    id="tipo"
                    name="tipo"
                    className="form-select"
                    value={formData.tipo}
                    onChange={handleChange}
                  >
                    <option value="Conferencia">Conferencia</option>
                    <option value="Taller">Taller</option>
                    <option value="Seminario">Seminario</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label htmlFor="publicoObjetivo" className="form-label fw-semibold">
                    Público objetivo
                  </label>
                  <select
                    id="publicoObjetivo"
                    name="publicoObjetivo"
                    className="form-select"
                    value={formData.publicoObjetivo}
                    onChange={handleChange}
                  >
                    <option value="Estudiantes">Estudiantes</option>
                    <option value="Docentes">Docentes</option>
                    <option value="Estudiantes y Docentes">Estudiantes y Docentes</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label htmlFor="cupos" className="form-label fw-semibold">
                    Cupos disponibles *
                  </label>
                  <input
                    id="cupos"
                    name="cupos"
                    type="number"
                    min="1"
                    className="form-control"
                    value={formData.cupos}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="fecha" className="form-label fw-semibold">
                    Fecha *
                  </label>
                  <input
                    id="fecha"
                    name="fecha"
                    type="date"
                    className="form-control"
                    value={formData.fecha}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="hora" className="form-label fw-semibold">
                    Hora *
                  </label>
                  <input
                    id="hora"
                    name="hora"
                    type="time"
                    className="form-control"
                    value={formData.hora}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="ponente" className="form-label fw-semibold">
                    Ponente / Expositor *
                  </label>
                  <input
                    id="ponente"
                    name="ponente"
                    type="text"
                    className="form-control"
                    value={formData.ponente}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="lugar" className="form-label fw-semibold">
                    Lugar o enlace virtual *
                  </label>
                  <input
                    id="lugar"
                    name="lugar"
                    type="text"
                    className="form-control"
                    value={formData.lugar}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="descripcion" className="form-label fw-semibold">
                  Descripción
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  rows="3"
                  className="form-control"
                  value={formData.descripcion}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <Link to="/eventos" className="btn btn-outline-secondary">
                  Cancelar
                </Link>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting
                    ? 'Guardando...'
                    : isEditing
                    ? 'Guardar Cambios'
                    : 'Registrar Evento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventFormPage;
