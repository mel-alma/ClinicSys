import api from './api';

export const pacientesService = {
  listar: (busqueda = '') => api.get('/pacientes', { params: { busqueda } }).then(r => r.data),
  obtener: (id) => api.get(`/pacientes/${id}`).then(r => r.data),
  crear: (datos) => api.post('/pacientes', datos).then(r => r.data),
  actualizar: (id, datos) => api.put(`/pacientes/${id}`, datos).then(r => r.data),
  eliminar: (id) => api.delete(`/pacientes/${id}`).then(r => r.data),
};
