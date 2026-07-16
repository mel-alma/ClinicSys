const pool = require('../config/db');

async function listar(req, res) {
  try {
    const { busqueda } = req.query;

    let query = 'SELECT * FROM pacientes';
    const params = [];

    if (busqueda) {
      query += ' WHERE nombre LIKE ? OR apellido LIKE ? OR email LIKE ?';
      const like = `%${busqueda}%`;
      params.push(like, like, like);
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar pacientes.', error: err.message });
  }
}

async function obtener(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM pacientes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Paciente no encontrado.' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener paciente.', error: err.message });
  }
}

async function crear(req, res) {
  try {
    const {
      nombre, apellido, fecha_nacimiento, genero, telefono,
      email, direccion, tipo_sangre, alergias,
    } = req.body;

    if (!nombre || !apellido) {
      return res.status(400).json({ mensaje: 'Nombre y apellido son requeridos.' });
    }

    const [result] = await pool.query(
      `INSERT INTO pacientes
        (nombre, apellido, fecha_nacimiento, genero, telefono, email, direccion, tipo_sangre, alergias)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, fecha_nacimiento || null, genero || null, telefono || null,
        email || null, direccion || null, tipo_sangre || null, alergias || null]
    );

    const [nuevo] = await pool.query('SELECT * FROM pacientes WHERE id = ?', [result.insertId]);
    res.status(201).json(nuevo[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al crear paciente.', error: err.message });
  }
}

async function actualizar(req, res) {
  try {
    const {
      nombre, apellido, fecha_nacimiento, genero, telefono,
      email, direccion, tipo_sangre, alergias, estado,
    } = req.body;

    const [existente] = await pool.query('SELECT id FROM pacientes WHERE id = ?', [req.params.id]);
    if (existente.length === 0) {
      return res.status(404).json({ mensaje: 'Paciente no encontrado.' });
    }

    await pool.query(
      `UPDATE pacientes SET
        nombre = ?, apellido = ?, fecha_nacimiento = ?, genero = ?, telefono = ?,
        email = ?, direccion = ?, tipo_sangre = ?, alergias = ?, estado = ?
       WHERE id = ?`,
      [nombre, apellido, fecha_nacimiento || null, genero || null, telefono || null,
        email || null, direccion || null, tipo_sangre || null, alergias || null,
        estado || 'activo', req.params.id]
    );

    const [actualizado] = await pool.query('SELECT * FROM pacientes WHERE id = ?', [req.params.id]);
    res.json(actualizado[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar paciente.', error: err.message });
  }
}

async function eliminar(req, res) {
  try {
    const [result] = await pool.query('DELETE FROM pacientes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Paciente no encontrado.' });
    }
    res.json({ mensaje: 'Paciente eliminado correctamente.' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar paciente.', error: err.message });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
