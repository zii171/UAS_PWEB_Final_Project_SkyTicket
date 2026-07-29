import axiosInstance from './axiosInstance';

export const getFlights = (params = {}) =>
  axiosInstance.get('/flights', { params }).then((res) => res.data);

export const getFlightById = (id) =>
  axiosInstance.get(`/flights/${id}`).then((res) => res.data);

export const createFlight = (payload) =>
  axiosInstance.post('/flights', payload).then((res) => res.data);

export const updateFlight = (id, payload) =>
  axiosInstance.put(`/flights/${id}`, payload).then((res) => res.data);

export const deleteFlight = (id) =>
  axiosInstance.delete(`/flights/${id}`).then((res) => res.data);
