import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import Topbar from '../components/Topbar';
import Modal from '../components/Modal';
import { doctoresService, especialidadesService } from '../services/doctores.service';

const VACIO = {
  nombre: '', apellido: '', especialidad_id: '', telefono: '', email: '',
  cedula_profesional: '', horario_inicio: '09:00', horario_fin: '18:00', estado: 'activo',
};

export default function Doctores() {
  const [doctores, setDoctores] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState('');

  const cargar = useCallback((q = '') => {
    setCargando(true);
    doctoresService.listar(q)
      .then(setDoctores)
      .catch(() => setError('No se pudieron cargar los doctores.'))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    cargar();
    especialidadesService.listar().then(setEspecialidades).catch(() => {});
  }, [cargar]);

  useEffect(() => {
    const t = setTimeout(() => cargar(busqueda), 350);
    return () => clearTimeout(t);
  }, [busqueda, cargar]);

  function abrirNuevo() {
    setEditando(null);
    setForm(VACIO);
    setModalAbierto(true);
  }

  function abrirEditar(d) {
    setEditando(d);
    setForm({
      ...VACIO,
      ...d,
      especialidad_id: d.especialidad_id || '',
      horario_inicio: d.horario_inicio?.substring(0, 5) || '09:00',
      horario_fin: d.horario_fin?.substring(0, 5) || '18:00',
    });
    setModalAbierto(true);
  }

  async function guardar(e) {
    e.preventDefault();
    try {
      if (editando) {
        await doctoresService.actualizar(editando.id, form);
      } else {
        await doctoresService.crear(form);
      }
      setModalAbierto(false);
      cargar(busqueda);
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al guardar el doctor.');
    }
  }

  async function eliminar(d) {
    if (!confirm(`¿Eliminar al Dr(a). ${d.nombre} ${d.apellido}?`)) return;
    try {
      await doctoresService.eliminar(d.id);
      cargar(busqueda);
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al eliminar el doctor.');
    }
  }

  function iniciales(d) {
    return `${d.nombre?.[0] || ''}${d.apellido?.[0] || ''}`.toUpperCase();
  }

  return (
    <>
      <Topbar title="Doctores" subtitle="Administra el personal medico de la clinica" />
      <div className="page-content">
        {error && <div className="login-error" style={{ marginBottom: 18 }}>{error}</div>}

        <div className="form-toolbar">
          <div className="search-bar">
            <Search size={16} />
            <input
              placeholder="Buscar por nombre o especialidad..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={abrirNuevo}>
            <Plus size={16} /> Nuevo doctor
          </button>
        </div>

        <div className="card">
          {cargando ? (
            <div className="loading-state">Cargando doctores...</div>
          ) : doctores.length === 0 ? (
            <div className="empty-state">No hay doctores registrados todavia.</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Doctor</th>
                    <th>Especialidad</th>
                    <th>Telefono</th>
                    <th>Horario</th>
                    <th>Estado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {doctores.map((d) => (
                    <tr key={d.id}>
                      <td>
                        <div className="avatar-cell">
                          <div className="avatar-circle">{iniciales(d)}</div>
                          <div>
                            <div style={{ fontWeight: 600 }}>Dr(a). {d.nombre} {d.apellido}</div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              {d.email || 'Sin email'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{d.especialidad_nombre || '—'}</td>
                      <td>{d.telefono || '—'}</td>
                      <td>{d.horario_inicio?.substring(0, 5)} - {d.horario_fin?.substring(0, 5)}</td>
                      <td>
                        <span className={`badge ${d.estado === 'activo' ? 'badge-success' : 'badge-muted'}`}>
                          {d.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon" onClick={() => abrirEditar(d)} title="Editar">
                            <Pencil size={16} />
                          </button>
                          <button className="btn-icon" onClick={() => eliminar(d)} title="Eliminar">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modalAbierto && (
        <Modal
          titulo={editando ? 'Editar doctor' : 'Nuevo doctor'}
          onClose={() => setModalAbierto(false)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModalAbierto(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={guardar}>Guardar</button>
            </>
          }
        >
          <form className="form-grid" onSubmit={guardar} id="form-doctor">
            <div className="form-field">
              <label>Nombre *</label>
              <input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Apellido *</label>
              <input required value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Especialidad</label>
              <select value={form.especialidad_id} onChange={(e) => setForm({ ...form, especialidad_id: e.target.value })}>
                <option value="">Selecciona...</option>
                {especialidades.map((esp) => (
                  <option key={esp.id} value={esp.id}>{esp.nombre}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Cedula profesional</label>
              <input value={form.cedula_profesional} onChange={(e) => setForm({ ...form, cedula_profesional: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Telefono</label>
              <input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Horario inicio</label>
              <input type="time" value={form.horario_inicio} onChange={(e) => setForm({ ...form, horario_inicio: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Horario fin</label>
              <input type="time" value={form.horario_fin} onChange={(e) => setForm({ ...form, horario_fin: e.target.value })} />
            </div>
            <div className="form-field full">
              <label>Estado</label>
              <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
