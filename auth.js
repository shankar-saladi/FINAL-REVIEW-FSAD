const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } });

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Protect routes - verify JWT token if present
const protectMinimal = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } });
    }
    next();
  } catch (error) {
    next(); // Just continue even if token is bad
  }
};

// Artisan-only access
const artisanOnly = (req, res, next) => {
  if (req.user && req.user.role === "artisan") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Artisan only." });
  }
};

// Marketing-only access
const marketingOnly = (req, res, next) => {
  if (req.user && req.user.role === "marketing_specialist") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Marketing Specialist only." });
  }
};

// Admin-only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }
};

// Verifier access (Admin or Marketing Specialist)
const verifierOnly = (req, res, next) => {
  if (req.user && (req.user.role === "admin" || req.user.role === "marketing_specialist")) {
    next();
  } else {
    return res.status(403).json({ message: "Access denied. Verification role required." });
  }
};

module.exports = { protect, protectMinimal, artisanOnly, marketingOnly, adminOnly, verifierOnly };

