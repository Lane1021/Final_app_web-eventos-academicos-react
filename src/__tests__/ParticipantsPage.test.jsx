import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import ParticipantsPage from '../pages/ParticipantsPage';
import * as participantService from '../services/participantService';

jest.mock('../services/participantService');

describe('Integración de ParticipantsPage', () => {
  beforeEach(() => {
    participantService.getParticipants.mockResolvedValue([
      {
        id: 1,
        nombre: 'Diego Flores',
        correo: 'dflores@universidad.edu.pe',
        rol: 'Estudiante',
        codigo: '202410452',
        facultad: 'Ingeniería'
      }
    ]);
    participantService.createParticipant.mockResolvedValue({
      id: 2,
      nombre: 'Ana Quispe',
      correo: 'aquispe@universidad.edu.pe',
      rol: 'Docente',
      codigo: 'DOC-0200',
      facultad: 'Sistemas'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('permite registrar un nuevo participante y lo agrega a la lista', async () => {
    render(<ParticipantsPage />);

    await waitFor(() => {
      expect(screen.getByText('Diego Flores')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/nombre completo/i), {
      target: { value: 'Ana Quispe' }
    });
    fireEvent.change(screen.getByLabelText(/correo institucional/i), {
      target: { value: 'aquispe@universidad.edu.pe' }
    });
    fireEvent.change(screen.getByLabelText(/rol académico/i), {
      target: { value: 'Docente' }
    });
    fireEvent.change(screen.getByLabelText(/código universitario/i), {
      target: { value: 'DOC-0200' }
    });
    fireEvent.change(screen.getByLabelText(/facultad/i), {
      target: { value: 'Sistemas' }
    });

    fireEvent.click(screen.getByRole('button', { name: /guardar participante/i }));

    await waitFor(() => {
      expect(participantService.createParticipant).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Ana Quispe')).toBeInTheDocument();
    });
  });
});
