// JSON 404 handler (registered after routes, before errorHandler)
const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
};

// Global error-handling middleware (hides 500 internal details in production)
const errorHandler = (err, req, res, next) => {
  const isProd = (process.env.ENV || "development").toLowerCase() === "production";

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "Field";
    return res.status(409).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  console.error(err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: isProd ? "Internal Server Error" : err.message || "Internal Server Error",
  });
};

module.exports = { notFound, errorHandler };
