import axiosInstance from './axiosInstance';

export const getBookings = () =>
  axiosInstance.get('/bookings').then((res) => res.data);

export const getBookingById = (id) =>
  axiosInstance.get(`/bookings/${id}`).then((res) => res.data);

export const createBooking = (payload) =>
  axiosInstance.post('/bookings', payload).then((res) => res.data);

export const updateBooking = (id, payload) =>
  axiosInstance.put(`/bookings/${id}`, payload).then((res) => res.data);

export const deleteBooking = (id) =>
  axiosInstance.delete(`/bookings/${id}`).then((res) => res.data);

export const confirmBooking = (id) =>
  axiosInstance.put(`/bookings/${id}/confirm`).then((res) => res.data);

export const checkoutBooking = (id, payload) =>
  axiosInstance.put(`/bookings/${id}/checkout`, payload).then((res) => res.data);

export const previewPromoCode = (id, code) =>
  axiosInstance
    .get(`/bookings/${id}/promo-preview`, { params: { code } })
    .then((res) => res.data);

export const payBooking = (id, paymentMethod) =>
  axiosInstance.post(`/bookings/${id}/pay`, { paymentMethod }).then((res) => res.data);

export const downloadETicket = (id) =>
  axiosInstance
    .get(`/bookings/${id}/eticket`, { responseType: 'blob' })
    .then((res) => res.data);