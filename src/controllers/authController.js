// ================== IMPORTS ==================
import otpUtil from "../utils/otp.js";
const { generateOtp } = otpUtil;

import jwtUtil from "../utils/jwt.js";
const { generateToken } = jwtUtil;

import Otp from "../models/Otp.js";
import User from "../models/User.js";

// ================== CONSTANTS ==================
const SUPERADMIN_MOBILE = String(
  process.env.SUPERADMIN_MOBILE || "9999999999"
);

// ================== HELPERS ==================
async function issueOtp(mobile, role, otpLength = 6) {
  const otp = String(generateOtp(otpLength));
  await Otp.deleteMany({ mobile, role });
  await Otp.create({ mobile, otp, role });
  return otp;
}

async function verifyOtpRecord(mobile, otp, role) {
  const record = await Otp.findOne({ mobile, otp, role });
  if (!record) return false;
  await Otp.deleteMany({ mobile, role });
  return true;
}

async function findOrCreateUserWithRole(mobile, role) {
  let user = await User.findOne({ mobile });

  if (!user) {
    user = await User.create({
      mobile,
      roles: [role],
    });
    return user;
  }

  // ❗ Prevent role hijacking for SuperAdmin number
  if (
    mobile === SUPERADMIN_MOBILE &&
    role !== "superadmin"
  ) {
    throw new Error("SUPERADMIN_ROLE_LOCKED");
  }

  if (!user.roles.includes(role)) {
    user.roles.push(role);
    await user.save();
  }

  return user;
}

// =====================================================
// USER OTP LOGIN
// =====================================================
export async function requestUserOtp(req, res) {
  try {
    const { mobile, otpLength } = req.body;
    if (!mobile) {
      return res.status(400).json({ message: "Mobile required" });
    }

    const otp = await issueOtp(String(mobile), "user", otpLength === 4 ? 4 : 6);
    console.log(`OTP for USER ${mobile}: ${otp}`);

    res.json({ message: "OTP sent to user" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
}

export async function verifyUserOtp(req, res) {
  try {
    const { mobile, otp } = req.body;

    const valid = await verifyOtpRecord(
      String(mobile),
      String(otp),
      "user"
    );
    if (!valid) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    const user = await findOrCreateUserWithRole(String(mobile), "user");
    const token = generateToken(user);

    res.json({ message: "User verified", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
}

// =====================================================
// SUPER ADMIN OTP LOGIN (LOCKED & SAFE)
// =====================================================
export async function requestSuperAdminOtp(req, res) {
  try {
    const { mobile } = req.body;

    if (String(mobile) !== SUPERADMIN_MOBILE) {
      return res.status(403).json({
        message: "Only SuperAdmin number is allowed",
      });
    }

    const otp = await issueOtp(String(mobile), "superadmin");
    console.log(`OTP for SUPERADMIN ${mobile}: ${otp}`);

    res.json({ message: "OTP sent to SuperAdmin" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
}

export async function verifySuperAdminOtp(req, res) {
  try {
    // IMPORTANT: Convert mobile to String for exact match
    const record = await Otp.findOne({ 
      mobile: String(mobile), 
      otp: String(otp), 
      role: "superadmin" 
    });
    
    // console.log("OTP Lookup - Mobile:", String(mobile), "OTP:", String(otp), "Found:", !!record);
    
    if (!record) {
      return res.status(401).json({ error: "Invalid OTP" });
    }

    // OTP is valid → delete it
    await Otp.deleteMany({ mobile: String(mobile), role: "superadmin" });

    // Use findOneAndUpdate with upsert to atomically find-or-create
    // const user = await User.findOneAndUpdate(
    //   { mobile: String(mobile), role: "superadmin" },
    //   { upsert: true, new: true } // upsert: create if not exists, new: return updated doc
    // );

    // console.log("Super admin user ensured - Mobile:", user.mobile, "ID:", user._id);

    const valid = await verifyOtpRecord(
      String(mobile),
      String(otp),
      "superadmin"
    );
    if (!valid) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    const user = await findOrCreateUserWithRole(
      String(mobile),
      "superadmin"
    );

    const token = generateToken(user);

    res.json({
      message: "SuperAdmin login successful",
      token,
    });
  } catch (err) {
    if (err.message === "SUPERADMIN_ROLE_LOCKED") {
      return res.status(403).json({
        message: "SuperAdmin role cannot be changed",
      });
    }

    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
}

// =====================================================
// BANQUET ADMIN OTP LOGIN
// =====================================================
export async function requestBanquetAdminOtp(req, res) {
  try {
    const { mobile } = req.body;
    if (!mobile) {
      return res.status(400).json({ message: "Mobile required" });
    }

    // ❌ Prevent SuperAdmin number misuse
    if (String(mobile) === SUPERADMIN_MOBILE) {
      return res.status(403).json({
        message: "SuperAdmin number cannot login as BanquetAdmin",
      });
    }

    const otp = await issueOtp(String(mobile), "banquetadmin");
    console.log(`OTP for BANQUET ADMIN ${mobile}: ${otp}`);

    res.json({ message: "OTP sent to BanquetAdmin" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
}

export async function verifyBanquetAdminOtp(req, res) {
  try {
    const { mobile, otp } = req.body;

    if (String(mobile) === SUPERADMIN_MOBILE) {
      return res.status(403).json({
        message: "SuperAdmin number cannot login as BanquetAdmin",
      });
    }

    const valid = await verifyOtpRecord(
      String(mobile),
      String(otp),
      "banquetadmin"
    );
    if (!valid) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    const user = await findOrCreateUserWithRole(
      String(mobile),
      "banquetadmin"
    );

    const token = generateToken(user);

    res.json({ message: "BanquetAdmin login successful", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
}
