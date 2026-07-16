const pool = require('../config/db');

const SELECT_BASE = `
  SELECT c.*,
    p.nombre AS paciente_nombre, p.apellido AS paciente_apellido,
    d.nombre AS doctor_nombre, d.apellido AS doctor_apellido,
    e.nombre AS especialidad_nombre
  FROM consultas c
  JOIN pacientes p ON c.paciente_id = p.id
  JOIN doctores d ON c.doctor_id = d.id
  LEFT JOIN especialidades e ON d.especialidad_id = e.id
`;

async function listar(req, res) {
  try {
    const { estado, fecha, doctor_id, paciente_id } = req.query;
    const condiciones = [];
    const params = [];

    if (estado) {
      condiciones.push('c.estado = ?');
      params.push(estado);
    }
    if (fecha) {
      condiciones.push('c.fecha = ?');
      params.push(fecha);
    }
    if (doctor_id) {
      condiciones.push('c.doctor_id = ?');
      params.push(doctor_id);
    }
    if (paciente_id) {
      condiciones.push('c.paciente_id = ?');
      params.push(paciente_id);
    }

    let query = SELECT_BASE;
    if (condiciones.length > 0) {
      query += ' WHERE ' + condiciones.join(' AND ');
    }
    query += ' ORDER BY c.fecha DESC, c.hora DESC';

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar consultas.', error: err.message });
  }
}

async function obtener(req, res) {
  try {
    const [rows] = await pool.query(`${SELECT_BASE} WHERE c.id = ?`, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Consulta no encontrada.' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener consulta.', error: err.message });
  }
}

async function crear(req, res) {
  try {
    const { paciente_id, doctor_id, fecha, hora, motivo, notas } = req.body;

    if (!paciente_id || !doctor_id || !fecha || !hora) {
      return res.status(400).json({ mensaje: 'Paciente, doctor, fecha y hora son requeridos.' });
    }

    const [result] = await pool.query(
      `INSERT INTO consultas (paciente_id, doctor_id, fecha, hora, motivo, notas)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [paciente_id, doctor_id, fecha, hora, motivo || null, notas || null]
    );

    const [nueva] = await pool.query(`${SELECT_BASE} WHERE c.id = ?`, [result.insertId]);
    res.status(201).json(nueva[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al crear consulta.', error: err.message });
  }
}

async function actualizar(req, res) {
  try {
    const {
      paciente_id, doctor_id, fecha, hora, motivo,
      diagnostico, tratamiento, estado, notas,
    } = req.body;

    const [existente] = await pool.query('SELECT id FROM consultas WHERE id = ?', [req.params.id]);
    if (existente.length === 0) {
      return res.status(404).json({ mensaje: 'Consulta no encontrada.' });
    }

    await pool.query(
      `UPDATE consultas SET
        paciente_id = ?, doctor_id = ?, fecha = ?, hora = ?, motivo = ?,
        diagnostico = ?, tratamiento = ?, estado = ?, notas = ?
       WHERE id = ?`,
      [paciente_id, doctor_id, fecha, hora, motivo || null,
        diagnostico || null, tratamiento || null, estado || 'pendiente',
        notas || null, req.params.id]
    );

    const [actualizada] = await pool.query(`${SELECT_BASE} WHERE c.id = ?`, [req.params.id]);
    res.json(actualizada[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar consulta.', error: err.message });
  }
}

async function eliminar(req, res) {
  try {
    const [result] = await pool.query('DELETE FROM consultas WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Consulta no encontrada.' });
    }
    res.json({ mensaje: 'Consulta eliminada correctamente.' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar consulta.', error: err.message });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
