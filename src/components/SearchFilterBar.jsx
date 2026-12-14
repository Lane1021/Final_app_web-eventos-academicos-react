import React from 'react';

function SearchFilterBar({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedAudience,
  onAudienceChange
}) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="searchEvents" className="form-label small fw-semibold text-muted">
              Buscar evento
            </label>
            <input
              id="searchEvents"
              type="text"
              className="form-control"
              placeholder="Buscar por título, ponente o lugar..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label htmlFor="filterType" className="form-label small fw-semibold text-muted">
              Tipo de evento
            </label>
            <select
              id="filterType"
              className="form-select"
              value={selectedType}
              onChange={(e) => onTypeChange(e.target.value)}
            >
              <option value="Todos">Todos los tipos</option>
              <option value="Conferencia">Conferencia</option>
              <option value="Taller">Taller</option>
              <option value="Seminario">Seminario</option>
            </select>
          </div>

          <div className="col-md-3">
            <label htmlFor="filterAudience" className="form-label small fw-semibold text-muted">
              Público objetivo
            </label>
            <select
              id="filterAudience"
              className="form-select"
              value={selectedAudience}
              onChange={(e) => onAudienceChange(e.target.value)}
            >
              <option value="Todos">Todos</option>
              <option value="Estudiantes">Estudiantes</option>
              <option value="Docentes">Docentes</option>
              <option value="Estudiantes y Docentes">Estudiantes y Docentes</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchFilterBar;
