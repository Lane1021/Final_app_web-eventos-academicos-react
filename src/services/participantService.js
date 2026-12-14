import api from './api';

export const getParticipants = async () => {
  const response = await api.get('/participantes');
  return response.data;
};

export const createParticipant = async (participantData) => {
  const response = await api.post('/participantes', participantData);
  return response.data;
};

export const deleteParticipant = async (id) => {
  await api.delete(`/participantes/${id}`);
  return id;
};
