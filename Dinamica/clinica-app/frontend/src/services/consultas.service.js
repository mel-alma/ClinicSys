import api from './api';

export const consultasService = {
  listar: (filtros = {}) => api.get('/consultas', { params: filtros }).then(r => r.data),
  obtener: (id) => api.get(`/consultas/${id}`).then(r => r.data),
  crear: (datos) => api.post('/consultas', datos).then(r => r.data),
  actualizar: (id, datos) => api.put(`/consultas/${id}`, datos).then(r => r.data),
  eliminar: (id) => api.delete(`/consultas/${id}`).then(r => r.data),
};
