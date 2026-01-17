// shubhyog_backend/src/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";

/* =====================================================
   PROTECT – VERIFY JWT
===================================================== */
export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1].trim();
  const JWT_SECRET = process.env.JWT_SECRET;
  
  if (!JWT_SECRET) {
    return res.status(500).json({ message: "Server error: JWT_SECRET not configured" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // Normalize to roles array, keep single role for backward compat
    const roles = decoded.roles || (decoded.role ? [decoded.role] : []);
    req.user = {
      id: decoded.id,
      mobile: decoded.mobile,
      roles,
      role: decoded.role || (roles.length ? roles[0] : null),
    };

    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

/* =====================================================
   ROLE BASED ACCESS CONTROL
===================================================== */
export const restrictTo = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const userRoles = req.user.roles || [];
    const hasAccess = userRoles.some((r) => allowedRoles.includes(r));

    if (!hasAccess) {
      return res.status(403).json({ message: "You do not have permission" });
    }

    next();
  };
};
