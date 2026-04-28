const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err.message);

  // Sequelize validation error
  if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
    const messages = err.errors.map(e => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // Sequelize Database Error (e.g. invalid column name)
  if (err.name === "SequelizeDatabaseError") {
    return res.status(400).json({ message: "Database operation failed. Please check your data." });
  }

  // Sequelize Connection Error
  if (err.name === "SequelizeConnectionError" || err.name === "SequelizeConnectionRefusedError") {
    return res.status(503).json({ message: "Database connection failed. Please try again later." });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ message: "Invalid token" });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Token expired" });
  }

  // Default server error
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error"
  });
};

module.exports = errorHandler;

