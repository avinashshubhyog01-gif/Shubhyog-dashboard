import jwt from "jsonwebtoken";

/**
 * Generate JWT token
 * ENFORCES required fields
 */
function generateToken(user) {
  if (!user || !user.role) {
    throw new Error("JWT generation failed: role is required");
  }

  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }

  return jwt.sign(
    {
      id: user.id || user._id || user.mobile, // always present
      mobile: user.mobile,
      role: user.role.toLowerCase(), // 🔥 normalize role
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

/**
 * Verify JWT token
 */
function verifyToken(token) {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }
  return jwt.verify(token, JWT_SECRET);
}

export default { generateToken, verifyToken };
