// Small API client for Restful-booker, so tests talk in business terms
// (createBooking, deleteBooking) instead of raw HTTP details.
const axios = require('axios');
const env = require('../env');

const http = axios.create({
  baseURL: env.booker.baseUrl,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  timeout: 20_000,
  validateStatus: () => true, // never throw on 4xx/5xx: tests assert the status themselves
});

const authHeader = (token) => ({ Cookie: `token=${token}` });

module.exports = {
  ping: () => http.get('/ping'),

  auth: (username, password) => http.post('/auth', { username, password }),

  /** Returns a valid token or throws: used in test setup, not as a check. */
  async getToken() {
    const res = await http.post('/auth', { username: env.booker.user, password: env.booker.password });
    if (res.status !== 200 || !res.data.token) {
      throw new Error(`Could not get token: ${res.status} ${JSON.stringify(res.data)}`);
    }
    return res.data.token;
  },

  listBookings: (params) => http.get('/booking', { params }),
  getBooking: (id) => http.get(`/booking/${id}`),
  createBooking: (booking) => http.post('/booking', booking),
  updateBooking: (id, booking, token) => http.put(`/booking/${id}`, booking, { headers: token ? authHeader(token) : {} }),
  patchBooking: (id, fields, token) => http.patch(`/booking/${id}`, fields, { headers: token ? authHeader(token) : {} }),
  deleteBooking: (id, token) => http.delete(`/booking/${id}`, { headers: token ? authHeader(token) : {} }),
};
