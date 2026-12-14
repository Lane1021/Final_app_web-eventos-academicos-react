import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchFilterBar from '../components/SearchFilterBar';

describe('Componente SearchFilterBar', () => {
  test('notifica cambios en la barra de búsqueda y en los filtros', () => {
    const onSearchChange = jest.fn();
    const onTypeChange = jest.fn();
    const onAudienceChange = jest.fn();

    render(
      <SearchFilterBar
        searchTerm=""
        onSearchChange={onSearchChange}
        selectedType="Todos"
        onTypeChange={onTypeChange}
        selectedAudience="Todos"
        onAudienceChange={onAudienceChange}
      />
    );

    fireEvent.change(screen.getByLabelText(/buscar evento/i), {
      target: { value: 'Inteligencia' }
    });
    expect(onSearchChange).toHaveBeenCalledWith('Inteligencia');

    fireEvent.change(screen.getByLabelText(/tipo de evento/i), {
      target: { value: 'Conferencia' }
    });
    expect(onTypeChange).toHaveBeenCalledWith('Conferencia');

    fireEvent.change(screen.getByLabelText(/público objetivo/i), {
      target: { value: 'Docentes' }
    });
    expect(onAudienceChange).toHaveBeenCalledWith('Docentes');
  });
});
