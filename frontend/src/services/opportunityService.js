import api from './api.js';

export const fetchOpportunities = (params) => api.get('/opportunities', { params });
export const fetchOpportunity = (id) => api.get(`/opportunities/${id}`);
export const createOpportunity = (payload) => api.post('/opportunities', payload);
export const updateOpportunity = (id, payload) => api.put(`/opportunities/${id}`, payload);
export const deleteOpportunity = (id) => api.delete(`/opportunities/${id}`);
