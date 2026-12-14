import React, { useEffect, useState } from 'react';
import {
  getParticipants,
  createParticipant,
  deleteParticipant
} from '../services/participantService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const INITIAL_PARTICIPANT = {
  nombre: '',
  correo: '',
  rol: 'Estudiante',
  codigo: '',
  facultad: ''
};

function ParticipantsPage() {
  const [participantes, setParticipantes] = useState([]);
  const [formData, setFormData] = useState(INITIAL_PARTICIPANT);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    const loadParticipants = async () => {
      try {
        const data = await getParticipants();
        setParticipantes(data);
      } catch (err) {
        setFeedback({ type: 'danger', message: 'Error al cargar participantes.' });
      } finally {
        setLoading(false);
      }
    };

    loadParticipants();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.correo.trim() || !formData.codigo.trim()) {
      setFeedback({ type: 'warning', message: 'Completa nombre, correo y código universitario.' });
      return;
    }

    try {
      const created = await createParticipant(formData);
      setParticipantes((prev) => [...prev, created]);
      setFormData(INITIAL_PARTICIPANT);
      setFeedback({ type: 'success', message: 'Participante registrado exitosamente.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'No se pudo registrar al participante.' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteParticipant(id);
      setParticipantes((prev) => prev.filter((p) => p.id !== id));
      setFeedback({ type: 'success', message: 'Participante eliminado.' });
    } catch (err) {
      setFeedback({ type: 'danger', message: 'Error al eliminar participante.' });
    }
  };

  const filtered = participantes.filter(
    (p) =>
      p.nombre.toLowerCase().includes(search.toLowerCase()) ||
      p.correo.toLowerCase().includes(search.toLowerCase()) ||
      p.codigo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="fw-bold mb-1">Gestión de Participantes</h2>
      <p className="text-muted mb-4">
        Registra estudiantes y docentes para habilitarlos en las inscripciones a eventos académicos.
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
              <h5 className="fw-bold mb-3">Registrar Participante</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label small fw-semibold">
                    Nombre completo *
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    className="form-control"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="correo" className="form-label small fw-semibold">
                    Correo institucional *
                  </label>
                  <input
                    id="correo"
                    name="correo"
                    type="email"
                    className="form-control"
                    value={formData.correo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="rol" className="form-label small fw-semibold">
                    Rol académico
                  </label>
                  <select
                    id="rol"
                    name="rol"
                    className="form-select"
                    value={formData.rol}
                    onChange={handleChange}
                  >
                    <option value="Estudiante">Estudiante</option>
                    <option value="Docente">Docente</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="codigo" className="form-label small fw-semibold">
                    Código universitario *
                  </label>
                  <input
                    id="codigo"
                    name="codigo"
                    type="text"
                    className="form-control"
                    placeholder="Ej. 202410999 o DOC-0102"
                    value={formData.codigo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="facultad" className="form-label small fw-semibold">
                    Facultad / Escuela
                  </label>
                  <input
                    id="facultad"
                    name="facultad"
                    type="text"
                    className="form-control"
                    value={formData.facultad}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Guardar Participante
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
                <h5 className="fw-bold mb-0">Directorio ({filtered.length})</h5>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  style={{ maxWidth: '260px' }}
                  placeholder="Buscar por nombre o código..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {loading ? (
                <LoadingSpinner text="Cargando participantes..." />
              ) : filtered.length === 0 ? (
                <p className="text-muted mb-0">No hay participantes registrados.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Participante</th>
                        <th>Rol</th>
                        <th>Código</th>
                        <th>Facultad</th>
                        <th className="text-end">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <div className="fw-semibold">{p.nombre}</div>
                            <div className="small text-muted">{p.correo}</div>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                p.rol === 'Docente' ? 'bg-info text-dark' : 'bg-primary'
                              }`}
                            >
                              {p.rol}
                            </span>
                          </td>
                          <td className="small">{p.codigo}</td>
                          <td className="small">{p.facultad || '-'}</td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(p.id)}
                            >
                              Eliminar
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

export default ParticipantsPage;
