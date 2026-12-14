import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import EnrollmentsPage from '../pages/EnrollmentsPage';
import * as eventService from '../services/eventService';
import * as participantService from '../services/participantService';
import * as enrollmentService from '../services/enrollmentService';

jest.mock('../services/eventService');
jest.mock('../services/participantService');
jest.mock('../services/enrollmentService');

describe('Integración de EnrollmentsPage', () => {
  beforeEach(() => {
    eventService.getEvents.mockResolvedValue([
      { id: 1, titulo: 'Seminario de Investigación', fecha: '2026-12-22', cupos: 50 }
    ]);
    participantService.getParticipants.mockResolvedValue([
      { id: 10, nombre: 'Johan Torres', rol: 'Estudiante' }
    ]);
    enrollmentService.getEnrollments.mockResolvedValue([]);
    enrollmentService.createEnrollment.mockResolvedValue({
      id: 99,
      eventoId: 1,
      participanteId: 10,
      fechaInscripcion: '2026-12-13'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('permite inscribir un participante en un evento y mostrarlo en la tabla', async () => {
    render(<EnrollmentsPage />);

    await waitFor(() => {
      expect(screen.getByLabelText(/evento académico/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/evento académico/i), {
      target: { value: '1' }
    });
    fireEvent.change(screen.getByLabelText(/participante/i), {
      target: { value: '10' }
    });

    fireEvent.click(screen.getByRole('button', { name: /inscribir en evento/i }));

    await waitFor(() => {
      expect(enrollmentService.createEnrollment).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Johan Torres')).toBeInTheDocument();
      expect(screen.getAllByText('Seminario de Investigación').length).toBeGreaterThan(0);
    });
  });
});