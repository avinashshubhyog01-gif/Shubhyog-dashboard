// shubhyog_backend/src/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";

/* =====================================================
   PROTECT – VERIFY JWT
===================================================== */
export const protect = (req, res, next) => {
  let token;

  // Expect: Authorization: Bearer <token>
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    try {
      // Extract and trim token (remove whitespace)
      token = req.headers.authorization.split(" ")[1].trim();

      // READ JWT_SECRET at request time (not module load time)
      const JWT_SECRET = process.env.JWT_SECRET;

      // Debug: log token details
      // console.log("Token received:", token.substring(0, 20) + "...");
      // console.log("JWT_SECRET exists:", !!JWT_SECRET);

      if (!JWT_SECRET) {
        return res.status(500).json({
          message: "Server error: JWT_SECRET not configured",
        });
      }

      const decoded = jwt.verify(token, JWT_SECRET);

      // decoded MUST contain: { id, role, mobile/email }
      req.user = decoded;

      return next();
    } catch (error) {
      console.error("Auth error:", error);
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }
  }

  return res.status(401).json({
    message: "Not authorized, no token",
  });
};

/* =====================================================
   ROLE BASED ACCESS CONTROL
===================================================== */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "You do not have permission to perform this action",
      });
    }

    next();
  };
};
