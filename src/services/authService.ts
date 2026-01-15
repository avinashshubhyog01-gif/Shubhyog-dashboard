// shubhyog_web/src/services/authService.ts
import { environment } from "./../environments/environment";

const API = environment.apiUrl;

/* ================= OTP ================= */

export const sendOtp = async (
  role: "superadmin" | "banquetadmin",
  mobile: string
) => {
  const body: any = { mobile };
  if (role === "banquetadmin") body.otpLength = 6;

  const response = await fetch(`${API}/auth/${role}/request-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to send OTP");
  }

  return response.json();
};

export const verifyOtp = async (
  role: "superadmin" | "banquetadmin",
  mobile: string,
  otp: string
) => {
  const response = await fetch(`${API}/auth/${role}/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mobile, otp }),
  });

  if (!response.ok) {
    throw new Error("OTP verification failed");
  }

  const data = await response.json();

  // 🔥🔥 THIS LINE FIXES UNAUTHORIZED ISSUE
  localStorage.setItem("authToken", data.token);

  return data;
};

/* ================= GOOGLE LOGIN ================= */

export const googleSignIn = async (
  tokenId: string,
  role: "superadmin" | "banquetadmin"
) => {
  const response = await fetch(`${API}/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tokenId, role }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Google sign-in failed");
  }

  return response.json();
};
