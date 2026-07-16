function errorHandler(err, req, res, next) {
  console.error(err.stack || err.message);

  const status = err.status || 500;
  const mensaje = err.mensaje || 'Ocurrio un error inesperado en el servidor.';

  res.status(status).json({ mensaje });
}

module.exports = errorHandler;
