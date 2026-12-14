import api from './api';

export const getEnrollments = async () => {
  const response = await api.get('/inscripciones');
  return response.data;
};

export const getEnrollmentsByEvent = async (eventoId) => {
  const response = await api.get(`/inscripciones?eventoId=${eventoId}`);
  return response.data;
};

export const createEnrollment = async (enrollmentData) => {
  const response = await api.post('/inscripciones', enrollmentData);
  return response.data;
};

export const deleteEnrollment = async (id) => {
  await api.delete(`/inscripciones/${id}`);
  return id;
};
