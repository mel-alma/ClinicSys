import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Topbar from '../components/Topbar';
import Modal from '../components/Modal';
import { consultasService } from '../services/consultas.service';
import { pacientesService } from '../services/pacientes.service';
import { doctoresService } from '../services/doctores.service';

const VACIO = {
  paciente_id: '', doctor_id: '', fecha: '', hora: '', motivo: '',
  diagnostico: '', tratamiento: '', estado: 'pendiente', notas: '',
};

const ESTADO_LABELS = {
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  completada: 'Completada',
  cancelada: 'Cancelada',
};

const ESTADO_BADGE = {
  pendiente: 'badge-warning',
  en_curso: 'badge-info',
  completada: 'badge-success',
  cancelada: 'badge-danger',
};

export default function Consultas() {
  const [consultas, setConsultas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [doctores, setDoctores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState('');

  const cargar = useCallback((estado = '') => {
    setCargando(true);
    consultasService.listar(estado ? { estado } : {})
      .then(setConsultas)
      .catch(() => setError('No se pudieron cargar las consultas.'))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    cargar();
    pacientesService.listar().then(setPacientes).catch(() => {});
    doctoresService.listar().then(setDoctores).catch(() => {});
  }, [cargar]);

  useEffect(() => { cargar(filtroEstado); }, [filtroEstado, cargar]);

  function abrirNuevo() {
    setEditando(null);
    setForm(VACIO);
    setModalAbierto(true);
  }

  function abrirEditar(c) {
    setEditando(c);
    setForm({
      ...VACIO,
      ...c,
      hora: c.hora?.substring(0, 5) || '',
    });
    setModalAbierto(true);
  }

  async function guardar(e) {
    e.preventDefault();
    try {
      if (editando) {
        await consultasService.actualizar(editando.id, form);
      } else {
        await consultasService.crear(form);
      }
      setModalAbierto(false);
      cargar(filtroEstado);
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al guardar la consulta.');
    }
  }

  async function eliminar(c) {
    if (!confirm('¿Eliminar esta consulta?')) return;
    try {
      await consultasService.eliminar(c.id);
      cargar(filtroEstado);
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al eliminar la consulta.');
    }
  }

  return (
    <>
      <Topbar title="Consultas" subtitle="Agenda y da seguimiento a las consultas medicas" />
      <div className="page-content">
        {error && <div className="login-error" style={{ marginBottom: 18 }}>{error}</div>}

        <div className="form-toolbar">
          <div className="form-field" style={{ minWidth: 220 }}>
            <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
              <option value="">Todos los estados</option>
              <option value="pendiente">Pendiente</option>
              <option value="en_curso">En curso</option>
              <option value="completada">Completada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={abrirNuevo}>
            <Plus size={16} /> Nueva consulta
          </button>
        </div>

        <div className="card">
          {cargando ? (
            <div className="loading-state">Cargando consultas...</div>
          ) : consultas.length === 0 ? (
            <div className="empty-state">No hay consultas registradas todavia.</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Paciente</th>
                    <th>Doctor</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Motivo</th>
                    <th>Estado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {consultas.map((c) => (
                    <tr key={c.id}>
                      <td>{c.paciente_nombre} {c.paciente_apellido}</td>
                      <td>Dr(a). {c.doctor_nombre} {c.doctor_apellido}</td>
                      <td>{c.fecha}</td>
                      <td>{c.hora?.substring(0, 5)}</td>
                      <td>{c.motivo || '—'}</td>
                      <td>
                        <span className={`badge ${ESTADO_BADGE[c.estado]}`}>
                          {ESTADO_LABELS[c.estado]}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon" onClick={() => abrirEditar(c)} title="Editar">
                            <Pencil size={16} />
                          </button>
                          <button className="btn-icon" onClick={() => eliminar(c)} title="Eliminar">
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
          titulo={editando ? 'Editar consulta' : 'Nueva consulta'}
          onClose={() => setModalAbierto(false)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModalAbierto(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={guardar}>Guardar</button>
            </>
          }
        >
          <form className="form-grid" onSubmit={guardar} id="form-consulta">
            <div className="form-field">
              <label>Paciente *</label>
              <select required value={form.paciente_id} onChange={(e) => setForm({ ...form, paciente_id: e.target.value })}>
                <option value="">Selecciona...</option>
                {pacientes.map((p) => (
                  <option key={p.id} value={p.id}>{p.nombre} {p.apellido}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Doctor *</label>
              <select required value={form.doctor_id} onChange={(e) => setForm({ ...form, doctor_id: e.target.value })}>
                <option value="">Selecciona...</option>
                {doctores.map((d) => (
                  <option key={d.id} value={d.id}>Dr(a). {d.nombre} {d.apellido}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Fecha *</label>
              <input type="date" required value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Hora *</label>
              <input type="time" required value={form.hora} onChange={(e) => setForm({ ...form, hora: e.target.value })} />
            </div>
            <div className="form-field full">
              <label>Motivo de consulta</label>
              <input value={form.motivo} onChange={(e) => setForm({ ...form, motivo: e.target.value })} />
            </div>
            <div className="form-field">
              <label>Estado</label>
              <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
                <option value="pendiente">Pendiente</option>
                <option value="en_curso">En curso</option>
                <option value="completada">Completada</option>
                <option value="cancelada">Cancelada</option>
              </select>
            </div>
            {editando && (
              <>
                <div className="form-field full">
                  <label>Diagnostico</label>
                  <textarea value={form.diagnostico} onChange={(e) => setForm({ ...form, diagnostico: e.target.value })} />
                </div>
                <div className="form-field full">
                  <label>Tratamiento</label>
                  <textarea value={form.tratamiento} onChange={(e) => setForm({ ...form, tratamiento: e.target.value })} />
                </div>
              </>
            )}
            <div className="form-field full">
              <label>Notas</label>
              <textarea value={form.notas} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
