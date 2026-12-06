const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode >= 400 ? res.statusCode : 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message ?? "Interanl Server Error",
  });
};

module.exports = errorHandler;
