const pool = require('../config/db');

async function estadisticas(req, res) {
  try {
    const [[{ total_pacientes }]] = await pool.query(
      'SELECT COUNT(*) AS total_pacientes FROM pacientes'
    );
    const [[{ total_doctores }]] = await pool.query(
      "SELECT COUNT(*) AS total_doctores FROM doctores WHERE estado = 'activo'"
    );
    const [[{ consultas_hoy }]] = await pool.query(
      'SELECT COUNT(*) AS consultas_hoy FROM consultas WHERE fecha = CURDATE()'
    );
    const [[{ consultas_pendientes }]] = await pool.query(
      "SELECT COUNT(*) AS consultas_pendientes FROM consultas WHERE estado = 'pendiente'"
    );

    const [consultasPorMes] = await pool.query(`
      SELECT DATE_FORMAT(fecha, '%Y-%m') AS mes, COUNT(*) AS total
      FROM consultas
      WHERE fecha >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY mes
      ORDER BY mes ASC
    `);

    const [consultasPorEstado] = await pool.query(`
      SELECT estado, COUNT(*) AS total
      FROM consultas
      GROUP BY estado
    `);

    const [proximasConsultas] = await pool.query(`
      SELECT c.id, c.fecha, c.hora, c.estado,
        p.nombre AS paciente_nombre, p.apellido AS paciente_apellido,
        d.nombre AS doctor_nombre, d.apellido AS doctor_apellido
      FROM consultas c
      JOIN pacientes p ON c.paciente_id = p.id
      JOIN doctores d ON c.doctor_id = d.id
      WHERE c.fecha >= CURDATE() AND c.estado IN ('pendiente', 'en_curso')
      ORDER BY c.fecha ASC, c.hora ASC
      LIMIT 6
    `);

    res.json({
      totales: {
        pacientes: total_pacientes,
        doctores: total_doctores,
        consultasHoy: consultas_hoy,
        consultasPendientes: consultas_pendientes,
      },
      consultasPorMes,
      consultasPorEstado,
      proximasConsultas,
    });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener estadisticas.', error: err.message });
  }
}

module.exports = { estadisticas };
