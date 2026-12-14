import api from './api';

export const getEvents = async () => {
  const response = await api.get('/eventos');
  return response.data;
};

export const getEventById = async (id) => {
  const response = await api.get(`/eventos/${id}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await api.post('/eventos', eventData);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/eventos/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  await api.delete(`/eventos/${id}`);
  return id;
};
