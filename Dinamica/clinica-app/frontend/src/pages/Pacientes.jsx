import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import Topbar from '../components/Topbar';
import Modal from '../components/Modal';
import { pacientesService } from '../services/pacientes.service';

const VACIO = {
  nombre: '', apellido: '', fecha_nacimiento: '', genero: '', telefono: '',
  email: '', direccion: '', tipo_sangre: '', alergias: '', estado: 'activo',
};

export default function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState('');

  const cargar = useCallback((q = '') => {
    setCargando(true);
    pacientesService.listar(q)
      .then(setPacientes)
      .catch(() => setError('No se pudieron cargar los pacientes.'))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  useEffect(() => {
    const t = setTimeout(() => cargar(busqueda), 350);
    return () => clearTimeout(t);
  }, [busqueda, cargar]);

  function abrirNuevo() {
    setEditando(null);
    setForm(VACIO);
    setModalAbierto(true);
  }

  function abrirEditar(p) {
    setEditando(p);
    setForm({
      ...VACIO,
      ...p,
      fecha_nacimiento: p.fecha_nacimiento ? p.fecha_nacimiento.substring(0, 10) : '',
    });
    setModalAbierto(true);
  }

  async function guardar(e) {
    e.preventDefault();
    try {
      if (editando) {
        await pacientesService.actualizar(editando.id, form);
      } else {
        await pacientesService.crear(form);
      }
      setModalAbierto(false);
      cargar(busqueda);
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al guardar el paciente.');
    }
  }

  async function eliminar(p) {
    if (!confirm(`¿Eliminar al paciente ${p.nombre} ${p.apellido}?`)) return;
    try {
      await pacientesService.eliminar(p.id);
      cargar(busqueda);
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al eliminar el paciente.');
    }
  }

  function iniciales(p) {
    return `${p.nombre?.[0] || ''}${p.apellido?.[0] || ''}`.toUpperCase();
  }

  return (
    <>
      <Topbar title="Pacientes" subtitle="Administra el registro de pacientes de la clinica" />
      <div className="page-content">
        {error && <div className="login-error" style={{ marginBottom: 18 }}>{error}</div>}

        <div className="form-toolbar">
          <div className="search-bar">
            <Search size={16} />
            <input
              placeholder="Buscar por nombre, apellido o email..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={abrirNuevo}>
            <Plus size={16} /> Nuevo paciente
          </button>
        </div>

        <div className="card">
          {cargando ? (
            <div className="loading-state">Cargando pacientes...</div>
          ) : pacientes.length === 0 ? (
            <div className="empty-state">No hay pacientes registrados todavia.</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Paciente</th>
                    <th>Telefono</th>
                    <th>Email</th>
                    <th>Tipo de sangre</th>
                    <th>Estado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {pacientes.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="avatar-cell">
                          <div className="avatar-circle">{iniciales(p)}</div>
                          <div>
                            <div style={{ fontWeight: 600 }}>{p.nombre} {p.apellido}</div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              {p.genero || 'Sin especificar'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{p.telefono || '—'}</td>
                      <td>{p.email || '—'}</td>
                      <td>{p.tipo_sangre || '—'}</td>
                      <td>
                        <span className={`badge ${p.estado === 'activo' ? 'badge-success' : 'badge-muted'}`}>
                          {p.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon" onClick={() => abrirEditar(p)} title="Editar">
                            <Pencil size={16} />
                          </button>
                          <button className="btn-icon" onClick={() => eliminar(p)} title="Eliminar">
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
          titulo={editando ? 'Editar paciente' : 'Nuevo paciente'}
          onClose={() => setModalAbierto(false)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModalAbierto(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={guardar}>Guardar</button>
            </>
          }
        >
          <form className="form-grid" onSubmit={guardar} id="form-paciente">
            <div className="form-field">
              <label>Nombre *</label>
              <input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Apellido *</label>
              <input required value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Fecha de nacimiento</label>
              <input type="date" value={form.fecha_nacimiento} onChange={(e) => setForm({ ...form, fecha_nacimiento: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Genero</label>
              <select value={form.genero} onChange={(e) => setForm({ ...form, genero: e.target.value })}>
                <option value="">Selecciona...</option>
                <option value="masculino">Masculino</option>
                <option value="femenino">Femenino</option>
                <option value="otro">Otro</option>
              </select>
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
              <label>Tipo de sangre</label>
              <input placeholder="O+, A-, ..." value={form.tipo_sangre} onChange={(e) => setForm({ ...form, tipo_sangre: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Estado</label>
              <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </div>
            <div className="form-field full">
              <label>Direccion</label>
              <input value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} />
            </div>
            <div className="form-field full">
              <label>Alergias</label>
              <textarea value={form.alergias} onChange={(e) => setForm({ ...form, alergias: e.target.value })} />
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
