import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EventsPage from '../pages/EventsPage';
import * as eventService from '../services/eventService';
import * as enrollmentService from '../services/enrollmentService';

jest.mock('../services/eventService');
jest.mock('../services/enrollmentService');

const mockEvents = [
  {
    id: 1,
    titulo: 'Conferencia de IA',
    tipo: 'Conferencia',
    publicoObjetivo: 'Estudiantes y Docentes',
    fecha: '2026-12-18',
    hora: '10:00',
    lugar: 'Auditorio A',
    ponente: 'Dr. Mendoza',
    cupos: 100,
    descripcion: 'IA en educación.'
  },
  {
    id: 2,
    titulo: 'Taller de React',
    tipo: 'Taller',
    publicoObjetivo: 'Estudiantes',
    fecha: '2026-12-20',
    hora: '15:00',
    lugar: 'Lab 302',
    ponente: 'Ing. Paredes',
    cupos: 30,
    descripcion: 'Desarrollo web.'
  }
];

describe('Integración de EventsPage', () => {
  beforeEach(() => {
    eventService.getEvents.mockResolvedValue(mockEvents);
    enrollmentService.getEnrollments.mockResolvedValue([]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('carga y muestra los eventos desde la API y permite filtrar por búsqueda', async () => {
    render(
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Conferencia de IA')).toBeInTheDocument();
      expect(screen.getByText('Taller de React')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/buscar evento/i), {
      target: { value: 'React' }
    });

    expect(screen.queryByText('Conferencia de IA')).not.toBeInTheDocument();
    expect(screen.getByText('Taller de React')).toBeInTheDocument();
  });
});
