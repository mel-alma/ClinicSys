const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { generarToken } = require('../utils/jwt');

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Email y contrasena son requeridos.' });
    }

    const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas.' });
    }

    const usuario = rows[0];

    if (!usuario.activo) {
      return res.status(403).json({ mensaje: 'Este usuario esta deshabilitado.' });
    }

    const passwordValido = await bcrypt.compare(password, usuario.password);

    if (!passwordValido) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas.' });
    }

    const token = generarToken({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    });

    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
    });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al iniciar sesion.', error: err.message });
  }
}

async function registrar(req, res) {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Nombre, email y contrasena son requeridos.' });
    }

    const [existe] = await pool.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (existe.length > 0) {
      return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email.' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const rolFinal = ['admin', 'doctor', 'recepcionista'].includes(rol) ? rol : 'recepcionista';

    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      [nombre, email, hashed, rolFinal]
    );

    res.status(201).json({
      mensaje: 'Usuario creado correctamente.',
      usuario: { id: result.insertId, nombre, email, rol: rolFinal },
    });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al registrar usuario.', error: err.message });
  }
}

async function perfil(req, res) {
  res.json({ usuario: req.usuario });
}

module.exports = { login, registrar, perfil };
