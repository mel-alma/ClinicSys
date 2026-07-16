import api from './api';

export const doctoresService = {
  listar: (busqueda = '') => api.get('/doctores', { params: { busqueda } }).then(r => r.data),
  obtener: (id) => api.get(`/doctores/${id}`).then(r => r.data),
  crear: (datos) => api.post('/doctores', datos).then(r => r.data),
  actualizar: (id, datos) => api.put(`/doctores/${id}`, datos).then(r => r.data),
  eliminar: (id) => api.delete(`/doctores/${id}`).then(r => r.data),
};

export const especialidadesService = {
  listar: () => api.get('/especialidades').then(r => r.data),
};
