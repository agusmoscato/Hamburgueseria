const logger = require('../utils/logger');

const notFoundHandler = (req, res) => {
  res.status(404).json({ message: `No existe ${req.method} ${req.originalUrl}` });
};

const errorHandler = (err, req, res, next) => {
  logger.error({ err, path: req.originalUrl }, 'Unhandled error');
  const status = err.statusCode || 500;
  res.status(status).json({
    message: status === 500 ? 'Error interno del servidor' : err.message,
  });
  next();
};

module.exports = { notFoundHandler, errorHandler };
