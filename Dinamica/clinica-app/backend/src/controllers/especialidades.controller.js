const pool = require('../config/db');

async function listar(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM especialidades ORDER BY nombre ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar especialidades.', error: err.message });
  }
}

async function crear(req, res) {
  try {
    const { nombre } = req.body;
    if (!nombre) {
      return res.status(400).json({ mensaje: 'El nombre es requerido.' });
    }
    const [result] = await pool.query('INSERT INTO especialidades (nombre) VALUES (?)', [nombre]);
    res.status(201).json({ id: result.insertId, nombre });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al crear especialidad.', error: err.message });
  }
}

module.exports = { listar, crear };
