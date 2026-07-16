const pool = require('../config/db');

const SELECT_BASE = `
  SELECT d.*, e.nombre AS especialidad_nombre
  FROM doctores d
  LEFT JOIN especialidades e ON d.especialidad_id = e.id
`;

async function listar(req, res) {
  try {
    const { busqueda } = req.query;
    let query = SELECT_BASE;
    const params = [];

    if (busqueda) {
      query += ' WHERE d.nombre LIKE ? OR d.apellido LIKE ? OR e.nombre LIKE ?';
      const like = `%${busqueda}%`;
      params.push(like, like, like);
    }

    query += ' ORDER BY d.created_at DESC';

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar doctores.', error: err.message });
  }
}

async function obtener(req, res) {
  try {
    const [rows] = await pool.query(`${SELECT_BASE} WHERE d.id = ?`, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Doctor no encontrado.' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener doctor.', error: err.message });
  }
}

async function crear(req, res) {
  try {
    const {
      nombre, apellido, especialidad_id, telefono, email,
      cedula_profesional, horario_inicio, horario_fin,
    } = req.body;

    if (!nombre || !apellido) {
      return res.status(400).json({ mensaje: 'Nombre y apellido son requeridos.' });
    }

    const [result] = await pool.query(
      `INSERT INTO doctores
        (nombre, apellido, especialidad_id, telefono, email, cedula_profesional, horario_inicio, horario_fin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, especialidad_id || null, telefono || null, email || null,
        cedula_profesional || null, horario_inicio || '09:00:00', horario_fin || '18:00:00']
    );

    const [nuevo] = await pool.query(`${SELECT_BASE} WHERE d.id = ?`, [result.insertId]);
    res.status(201).json(nuevo[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al crear doctor.', error: err.message });
  }
}

async function actualizar(req, res) {
  try {
    const {
      nombre, apellido, especialidad_id, telefono, email,
      cedula_profesional, horario_inicio, horario_fin, estado,
    } = req.body;

    const [existente] = await pool.query('SELECT id FROM doctores WHERE id = ?', [req.params.id]);
    if (existente.length === 0) {
      return res.status(404).json({ mensaje: 'Doctor no encontrado.' });
    }

    await pool.query(
      `UPDATE doctores SET
        nombre = ?, apellido = ?, especialidad_id = ?, telefono = ?, email = ?,
        cedula_profesional = ?, horario_inicio = ?, horario_fin = ?, estado = ?
       WHERE id = ?`,
      [nombre, apellido, especialidad_id || null, telefono || null, email || null,
        cedula_profesional || null, horario_inicio || '09:00:00', horario_fin || '18:00:00',
        estado || 'activo', req.params.id]
    );

    const [actualizado] = await pool.query(`${SELECT_BASE} WHERE d.id = ?`, [req.params.id]);
    res.json(actualizado[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar doctor.', error: err.message });
  }
}

async function eliminar(req, res) {
  try {
    const [result] = await pool.query('DELETE FROM doctores WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Doctor no encontrado.' });
    }
    res.json({ mensaje: 'Doctor eliminado correctamente.' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar doctor.', error: err.message });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
