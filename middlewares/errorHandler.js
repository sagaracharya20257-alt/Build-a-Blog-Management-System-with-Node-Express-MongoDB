const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({ success: false, errors: messages });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }

  res.status(500).json({
    success: false,
    message: err.message || "Server Error"
  });
};

module.exports = errorHandler;
