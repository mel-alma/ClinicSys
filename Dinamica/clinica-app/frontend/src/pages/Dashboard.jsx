import { useEffect, useState } from 'react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Users, Stethoscope, CalendarCheck, Clock } from 'lucide-react';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import { dashboardService } from '../services/dashboard.service';

const ESTADO_COLORS = {
  pendiente: '#d69b1f',
  en_curso: '#3b6fd6',
  completada: '#2f9e5c',
  cancelada: '#d64545',
};

const ESTADO_LABELS = {
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  completada: 'Completada',
  cancelada: 'Cancelada',
};

export default function Dashboard() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    dashboardService.estadisticas()
      .then(setDatos)
      .catch(() => setError('No se pudieron cargar las estadisticas. Verifica que el backend y MySQL esten activos.'))
      .finally(() => setCargando(false));
  }, []);

  return (
    <>
      <Topbar title="Dashboard" subtitle="Resumen general de la clinica" />
      <div className="page-content">
        {error && <div className="login-error" style={{ marginBottom: 18 }}>{error}</div>}
        {cargando && <div className="loading-state">Cargando estadisticas...</div>}

        {datos && (
          <>
            <div className="stats-grid">
              <StatCard icon={Users} label="Pacientes registrados" value={datos.totales.pacientes} color="accent" />
              <StatCard icon={Stethoscope} label="Doctores activos" value={datos.totales.doctores} color="blue" />
              <StatCard icon={CalendarCheck} label="Consultas hoy" value={datos.totales.consultasHoy} color="purple" />
              <StatCard icon={Clock} label="Consultas pendientes" value={datos.totales.consultasPendientes} color="orange" />
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Consultas por mes</div>
                </div>
                {datos.consultasPorMes.length === 0 ? (
                  <div className="empty-state">Aun no hay consultas registradas.</div>
                ) : (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={datos.consultasPorMes}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="total" fill="#2f7d6b" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-title">Consultas por estado</div>
                </div>
                {datos.consultasPorEstado.length === 0 ? (
                  <div className="empty-state">Sin datos todavia.</div>
                ) : (
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={datos.consultasPorEstado}
                        dataKey="total"
                        nameKey="estado"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                      >
                        {datos.consultasPorEstado.map((entry) => (
                          <Cell key={entry.estado} fill={ESTADO_COLORS[entry.estado] || '#999'} />
                        ))}
                      </Pie>
                      <Legend
                        formatter={(value) => ESTADO_LABELS[value] || value}
                        wrapperStyle={{ fontSize: 12 }}
                      />
                      <Tooltip formatter={(value, name) => [value, ESTADO_LABELS[name] || name]} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="card" style={{ marginTop: 20 }}>
              <div className="card-header">
                <div className="card-title">Proximas consultas</div>
              </div>
              {datos.proximasConsultas.length === 0 ? (
                <div className="empty-state">No hay consultas proximas agendadas.</div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Paciente</th>
                        <th>Doctor</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {datos.proximasConsultas.map((c) => (
                        <tr key={c.id}>
                          <td>{c.paciente_nombre} {c.paciente_apellido}</td>
                          <td>Dr(a). {c.doctor_nombre} {c.doctor_apellido}</td>
                          <td>{c.fecha}</td>
                          <td>{c.hora}</td>
                          <td>
                            <span className={`badge badge-${c.estado === 'en_curso' ? 'info' : 'warning'}`}>
                              {ESTADO_LABELS[c.estado]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
