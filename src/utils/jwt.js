import jwt from "jsonwebtoken";

// Generate JWT token supporting both `role` (string) and `roles` (array)
function generateToken(user) {
  if (!user) {
    throw new Error("JWT generation failed: user missing");
  }

  const roles = Array.isArray(user.roles)
    ? user.roles
    : user.role
    ? [String(user.role)]
    : [];

  if (!roles.length) {
    throw new Error("JWT generation failed: roles missing");
  }

  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }

  return jwt.sign(
    {
      id: user._id || user.id || user.mobile,
      mobile: user.mobile,
      roles,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function verifyToken(token) {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }
  return jwt.verify(token, JWT_SECRET);
}

export default { generateToken, verifyToken };
