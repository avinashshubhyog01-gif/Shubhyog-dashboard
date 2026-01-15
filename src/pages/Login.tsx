import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { sendOtp } from "../services/authService";
import GoogleLoginButton from "../components/auth/GoogleLogin";

export function Login() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [role, setRole] = useState<"superadmin" | "banquetadmin">(
    (searchParams.get("role") as "superadmin" | "banquetadmin") || "superadmin"
  );

  const [mobile, setMobile] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // keep role synced with URL (no back-button abuse)
  useEffect(() => {
    navigate(`/login?role=${role}`, { replace: true });
  }, [role, navigate]);
  useEffect(() => {
  const token = localStorage.getItem("authToken");
  if (token) {
    navigate("/dashboard", { replace: true });
  }
}, [navigate]);


  const handleSubmit = async () => {
    setErrorMessage("");

    if (!mobile) {
      setErrorMessage("Please enter mobile number.");
      return;
    }

    if (mobile.length !== 10) {
      setErrorMessage("Mobile number must be exactly 10 digits.");
      return;
    }

    try {
      setLoading(true);

      const response = await sendOtp(role, mobile);

      // backend-driven validation
      if (!response?.message) {
        setErrorMessage(response?.error || "Failed to send OTP.");
        return;
      }

      // store OTP metadata securely (NOT in URL)
      sessionStorage.setItem(
        `otp_sent_${mobile}_${role}`,
        Date.now().toString()
      );
      sessionStorage.setItem("login_mobile", mobile);
      sessionStorage.setItem("login_role", role);

     navigate(`/otp?role=${role}`, { replace: true });
    } catch (err: any) {
      console.error("OTP send error:", err);
      setErrorMessage(
        err?.message || "Server error. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-10 text-center">
          <img
            src="/shubhyog-logo-black.svg"
            alt="Shubhyog"
            className="mx-auto w-40 object-contain"
          />
        </div>

        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Please Login Here
        </h1>

        {/* Role Selection */}
        <div className="flex gap-3">
          {(["superadmin", "banquetadmin"] as const).map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 w-full cursor-pointer"
            >
              <input
                type="radio"
                checked={role === r}
                onChange={() => setRole(r)}
                className="w-5 h-5"
              />
              <span className="text-sm font-medium">
                {r === "superadmin" ? "Super Admin" : "Banquet Admin"}
              </span>
            </label>
          ))}
        </div>

        {/* Error */}
        {errorMessage && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200/100 rounded-lg text-sm text-red-600">
            {errorMessage}
          </div>
        )}

        {/* Mobile Input */}
        <div className="mt-4">
          <label className="text-sm font-medium text-gray-700">
            Mobile Number
          </label>
          <input
            type="tel"
            value={mobile}
            maxLength={10}
            onChange={(e) =>
              setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
            }
            className="w-full mt-1 rounded-lg px-4 py-2 border border-red-200/100 focus:border-red-500 outline-none"
            placeholder="Enter 10-digit mobile number"
          />
        </div>

        {/* Remember Me */}
        <div className="flex items-center gap-2 mt-4">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <span className="text-sm text-gray-600">Remember Me</span>
        </div>

        {/* Submit */}
        <button
          disabled={loading}
          onClick={handleSubmit}
          className="mt-6 w-full py-2 rounded-full text-white font-medium bg-gradient-to-r from-red-500 to-orange-400 disabled:opacity-60"
        >
          {loading ? "Sending OTP..." : "Submit"}
        </button>

        {/* Divider */}
        <div className="my-6 text-center text-gray-400">Or Login with</div>

        {/* Google Login */}
        <GoogleLoginButton role={role} onError={setErrorMessage} />
      </div>
    </div>
  );
}

export default Login;
