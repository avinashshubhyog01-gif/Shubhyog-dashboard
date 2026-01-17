import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "shubhyog_secret";

/* ================= PROTECT ================= */
export const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    // ✅ Normalize role access
    req.user = {
      id: decoded.id,
      mobile: decoded.mobile,
      role: decoded.role || null,
      roles: decoded.roles || (decoded.role ? [decoded.role] : []),
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

/* ================= ROLE CHECK ================= */
export const restrictTo = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const userRoles = req.user.roles || [];

    const hasAccess = userRoles.some((r) =>
      allowedRoles.includes(r)
    );

    if (!hasAccess) {
      return res.status(403).json({
        message: "You do not have permission",
      });
    }

    next();
  };
};
