import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EventCard from '../components/EventCard';

const mockEvent = {
  id: 1,
  titulo: 'Taller de React Avanzado',
  tipo: 'Taller',
  publicoObjetivo: 'Estudiantes',
  fecha: '2026-12-20',
  hora: '15:00',
  lugar: 'Lab 302',
  ponente: 'Ing. Lucía Paredes',
  cupos: 40,
  descripcion: 'Práctica intensiva con hooks y testing.'
};

describe('Componente EventCard', () => {
  test('muestra la información principal del evento y el conteo de inscritos', () => {
    render(
      <MemoryRouter>
        <EventCard evento={mockEvent} inscritosCount={10} />
      </MemoryRouter>
    );

    expect(screen.getByText('Taller de React Avanzado')).toBeInTheDocument();
    expect(screen.getByText('Taller')).toBeInTheDocument();
    expect(screen.getByText(/Ing\. Lucía Paredes/i)).toBeInTheDocument();
    expect(screen.getByText('Inscritos: 10 / 40')).toBeInTheDocument();
  });

  test('ejecuta onDelete cuando el usuario hace clic en Eliminar', () => {
    const handleDelete = jest.fn();
    render(
      <MemoryRouter>
        <EventCard evento={mockEvent} inscritosCount={5} onDelete={handleDelete} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /eliminar/i }));
    expect(handleDelete).toHaveBeenCalledWith(1);
  });
});
