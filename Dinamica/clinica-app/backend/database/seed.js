/**
 * Script de datos iniciales (seed).
 * Uso: npm run seed
 * Crea un usuario administrador y catalogo base de especialidades.
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../src/config/db');

async function seed() {
  try {
    const especialidades = [
      'Medicina General',
      'Pediatria',
      'Cardiologia',
      'Dermatologia',
      'Ginecologia',
      'Traumatologia',
    ];

    for (const nombre of especialidades) {
      await pool.query(
        'INSERT IGNORE INTO especialidades (nombre) VALUES (?)',
        [nombre]
      );
    }
    console.log('Especialidades insertadas.');

    const adminEmail = 'admin@clinica.com';
    const adminPassword = 'Admin123!';
    const hashed = await bcrypt.hash(adminPassword, 10);

    const [existing] = await pool.query(
      'SELECT id FROM usuarios WHERE email = ?',
      [adminEmail]
    );

    if (existing.length === 0) {
      await pool.query(
        'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
        ['Administrador', adminEmail, hashed, 'admin']
      );
      console.log(`Usuario admin creado -> email: ${adminEmail} | password: ${adminPassword}`);
    } else {
      console.log('El usuario admin ya existia, no se duplico.');
    }

    console.log('Seed completado correctamente.');
    process.exit(0);
  } catch (err) {
    console.error('Error ejecutando el seed:', err.message);
    process.exit(1);
  }
}

seed();
