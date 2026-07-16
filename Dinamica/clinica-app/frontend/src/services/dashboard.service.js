import api from './api';

export const dashboardService = {
  estadisticas: () => api.get('/dashboard/estadisticas').then(r => r.data),
};
