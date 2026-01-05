import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
// import { verifyOtp, sendOtp } from '../services/authService'; // Commented for demo - backend disabled
import { useAuth } from '../context/AuthContext';

export function Otp() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setRole } = useAuth();
    const role = searchParams.get('role') as 'superadmin' | 'banquetadmin';
    // Get mobile from sessionStorage (not from URL)
    const mobile = sessionStorage.getItem('login_mobile') || '';
    
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    
    // Calculate initial time left based on when OTP was sent
    const getInitialTimeLeft = () => {
        const otpSentTime = sessionStorage.getItem(`otp_sent_${mobile}_${role}`);
        if (otpSentTime) {
            const elapsed = Math.floor((Date.now() - parseInt(otpSentTime)) / 1000);
            const remaining = 30 - elapsed;
            return remaining > 0 ? remaining : 0;
        }
        return 30;
    };
    
    const [timeLeft, setTimeLeft] = useState(getInitialTimeLeft());

    useEffect(() => {
        if (!role || !mobile) {
            navigate('/login');
        }
    }, [role, mobile, navigate]);

    // Countdown timer
    useEffect(() => {
        if (timeLeft <= 0) return;
        
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        
        return () => clearInterval(timer);
    }, [timeLeft]);

    // Handle OTP input change
    const handleChange = (index: number, value: string) => {
        if (value.length > 1) return; // Only allow single digit
        
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            nextInput?.focus();
        }
    };

    // Handle backspace
    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            prevInput?.focus();
        }
    };

    // Handle OTP verification
    const handleVerify = async () => {
        setErrorMessage('');
        
        const otpString = otp.join('');
        if (!otpString || otpString.length === 0) {
            setErrorMessage('Please enter OTP.');
            return;
        }
        
        if (otpString.length !== 6) {
            setErrorMessage('Please enter complete 6-digit OTP.');
            return;
        }

        if (timeLeft === 0) {
            setErrorMessage('OTP has expired. Please resend.');
            return;
        }

        setIsLoading(true);
        setErrorMessage('');

        // DEMO MODE: Backend API call commented out for UI demo
        // try {
        //     const response = await verifyOtp(role, mobile, otpString);
        //     if (response.token) {
        //         // Store token and set app role
        //         localStorage.setItem('authToken', response.token);
        //         // use AuthContext to set role reactively
        //         setRole(role);
        //         // Also keep legacy key for compatibility
        //         localStorage.setItem('userRole', role);
        //         
        //         // Redirect to dashboard
        //         navigate('/dashboard');
        //     } else {
        //         setErrorMessage(response.error || 'Invalid OTP. Please try again.');
        //     }
        // } catch (error) {
        //     setErrorMessage('Unexpected error occurred. Please try again.');
        // } finally {
        //     setIsLoading(false);
        // }
        
        // Demo: Simulate successful verification for UI demo
        setTimeout(() => {
            localStorage.setItem('authToken', 'demo-token-' + Date.now());
            setRole(role);
            localStorage.setItem('userRole', role);
            navigate('/dashboard');
            setIsLoading(false);
        }, 1500);
    };

    // Handle Resend OTP
    const handleResendOtp = async () => {
        setIsResending(true);
        setErrorMessage('');
        
        // DEMO MODE: Backend API call commented out for UI demo
        // try {
        //     const response = await sendOtp(role, mobile);
        //     if (response.message) {
        //         setOtp(['', '', '', '', '', '']); // Clear OTP fields
        //         setTimeLeft(30); // Reset timer
        //         // Store new OTP sent time
        //         sessionStorage.setItem(`otp_sent_${mobile}_${role}`, Date.now().toString());
        //         // Focus first input
        //         const firstInput = document.getElementById('otp-0');
        //         firstInput?.focus();
        //     } else {
        //         setErrorMessage(response.error || 'Failed to resend OTP.');
        //     }
        // } catch (error) {
        //     setErrorMessage('Failed to resend OTP. Please try again.');
        // } finally {
        //     setIsResending(false);
        // }
        
        // Demo: Simulate successful resend for UI demo
        setOtp(['', '', '', '', '', '']); // Clear OTP fields
        setTimeLeft(30); // Reset timer
        sessionStorage.setItem(`otp_sent_${mobile}_${role}`, Date.now().toString());
        const firstInput = document.getElementById('otp-0');
        firstInput?.focus();
        setIsResending(false);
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

                {/* Title */}
                <h1 className="text-2xl font-semibold text-gray-800 mb-2">
                    Enter OTP - {role === 'superadmin' ? 'Super Admin' : 'Banquet Admin'}
                </h1>
                <p className="text-sm text-gray-600 mb-2">
                    OTP sent to {mobile}
                </p>
                <p className={`text-lg font-semibold mb-4 ${timeLeft <= 10 ? 'text-red-500' : 'text-green-600'}`}>
                    {timeLeft > 0 ? `Time remaining: ${timeLeft}s` : 'OTP Expired'}
                </p>

                {/* Error Message */}
                {errorMessage && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{errorMessage}</p>
                    </div>
                )}

                {/* OTP Input */}
                <div className="flex gap-2 justify-center mb-6">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            id={`otp-${index}`}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-full focus:border-red-500 focus:outline-none"
                        />
                    ))}
                </div>

                {/* Verify Button */}
                <button
                    className="w-full py-2 rounded-full text-white font-medium bg-gradient-to-r from-red-500 to-orange-400 hover:opacity-90 disabled:opacity-50"
                    onClick={handleVerify}
                    disabled={isLoading || timeLeft === 0}
                >
                    {isLoading ? 'Verifying...' : 'Verify OTP'}
                </button>

                {/* Resend OTP */}
                <div className="mt-4 text-center flex gap-4 justify-center">
                    <button
                        className="text-sm text-blue-500 font-medium hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleResendOtp}
                        disabled={isResending || timeLeft > 0}
                    >
                        {isResending ? 'Resending...' : 'Resend OTP'}
                    </button>
                    <span className="text-gray-400">|</span>
                    <button
                        className="text-sm text-red-500 font-medium hover:underline"
                        onClick={() => navigate(`/login`)}
                    >
                        Back to Login
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Otp;
