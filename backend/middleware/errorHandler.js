// Global error handling middleware
module.exports = (err, req, res, next) => {
  console.error('❗️ Error:', err);
  const statusCode = err.statusCode || 500;
  const message = err.message || err.code || 'Internal Server Error';
  const payload = { success: false, message };
  if (process.env.NODE_ENV === 'development') {
    payload.error = err.stack?.split('\n')[0];
  }
  res.status(statusCode).json(payload);
};