import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "shubhyog_secret";

function generateToken(user) {
  if (!user || !user.roles || !user.roles.length) {
    throw new Error("JWT generation failed: roles missing");
  }

  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in environment variables");
  }

  return jwt.sign(
    {
      id: user._id,
      mobile: user.mobile,
      roles: user.roles, // ✅ ARRAY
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
