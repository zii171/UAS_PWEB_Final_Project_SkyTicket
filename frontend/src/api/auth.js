import axiosInstance from './axiosInstance';

export const registerRequest = (payload) =>
  axiosInstance.post('/auth/register', payload).then((res) => res.data);

export const loginRequest = (payload) =>
  axiosInstance.post('/auth/login', payload).then((res) => res.data);

export const getProfileRequest = () =>
  axiosInstance.get('/auth/profile').then((res) => res.data);
