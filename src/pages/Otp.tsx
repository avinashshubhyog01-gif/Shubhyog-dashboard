import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { sendOtp, verifyOtp } from "../services/authService";
import { useAuth } from "../context/AuthContext";

type Role = "superadmin" | "banquetadmin";

const OTP_LENGTH = 6;
const OTP_EXPIRY_SECONDS = 30;

export function Otp() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setRole } = useAuth();

  const role = searchParams.get("role") as Role | null;
  const mobile = sessionStorage.getItem("login_mobile") || "";

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [timeLeft, setTimeLeft] = useState<number>(OTP_EXPIRY_SECONDS);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  /* =====================================================
     REDIRECT IF ALREADY LOGGED IN
  ===================================================== */
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  /* =====================================================
     VALIDATE ENTRY POINT
  ===================================================== */
  useEffect(() => {
    const sentAt = sessionStorage.getItem(`otp_sent_${mobile}_${role}`);
    if (!role || !mobile || !sentAt) {
      navigate("/login", { replace: true });
    }
  }, [role, mobile, navigate]);

  /* =====================================================
     INIT OTP TIMER
  ===================================================== */
  useEffect(() => {
    const sentAt = sessionStorage.getItem(`otp_sent_${mobile}_${role}`);
    if (!sentAt) return;

    const elapsed = Math.floor((Date.now() - Number(sentAt)) / 1000);
    const remaining = OTP_EXPIRY_SECONDS - elapsed;
    setTimeLeft(remaining > 0 ? remaining : 0);
  }, [mobile, role]);

  /* =====================================================
     COUNTDOWN TIMER
  ===================================================== */
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  /* =====================================================
     OTP INPUT HANDLING
  ===================================================== */
  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    setErrorMessage("");

    if (value && index < OTP_LENGTH - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  /* =====================================================
     VERIFY OTP
  ===================================================== */
  const handleVerify = async () => {
    setErrorMessage("");

    if (timeLeft === 0) {
      setErrorMessage("OTP expired. Please resend OTP.");
      return;
    }

    const otpString = otp.join("");
    if (otpString.length !== OTP_LENGTH) {
      setErrorMessage("Please enter complete 6-digit OTP.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await verifyOtp(role as Role, mobile, otpString);

      if (!response?.token) {
        setErrorMessage("Invalid OTP. Please try again.");
        return;
      }

      // ✅ token already saved inside authService
      localStorage.setItem("userRole", role as Role);
      setRole(role as Role);

      navigate("/dashboard", { replace: true });
    } catch {
      setErrorMessage("Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  /* =====================================================
     RESEND OTP
  ===================================================== */
  const handleResendOtp = async () => {
    if (timeLeft > 0) return;

    setIsResending(true);
    setErrorMessage("");

    try {
      const response = await sendOtp(role as Role, mobile);

      if (!response?.message) {
        setErrorMessage("Failed to resend OTP.");
        return;
      }

      setOtp(Array(OTP_LENGTH).fill(""));
      sessionStorage.setItem(
        `otp_sent_${mobile}_${role}`,
        Date.now().toString()
      );
      setTimeLeft(OTP_EXPIRY_SECONDS);
      document.getElementById("otp-0")?.focus();
    } catch {
      setErrorMessage("Failed to resend OTP.");
    } finally {
      setIsResending(false);
    }
  };

  /* =====================================================
     UI
  ===================================================== */
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-2">
          Enter OTP – {role === "superadmin" ? "Super Admin" : "Banquet Admin"}
        </h1>

        <p className="text-sm text-gray-600 mb-2">OTP sent to {mobile}</p>

        <p
          className={`mb-4 font-semibold ${
            timeLeft <= 10 ? "text-red-500" : "text-green-600"
          }`}
        >
          {timeLeft > 0 ? `Time remaining: ${timeLeft}s` : "OTP Expired"}
        </p>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded">
            <p className="text-sm text-red-600">{errorMessage}</p>
          </div>
        )}

        <div className="flex gap-2 justify-center mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              value={digit}
              maxLength={1}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl border rounded-full focus:border-red-500 outline-none"
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          disabled={isLoading || timeLeft === 0}
          className="w-full py-2 rounded-full bg-gradient-to-r from-red-500 to-orange-400 text-white disabled:opacity-50"
        >
          {isLoading ? "Verifying..." : "Verify OTP"}
        </button>

        <div className="mt-4 text-center">
          <button
            onClick={handleResendOtp}
            disabled={timeLeft > 0 || isResending}
            className="text-sm text-blue-500 hover:underline disabled:opacity-50"
          >
            {isResending ? "Resending..." : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Otp;
