import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
// import { sendOtp } from '../services/authService'; // Commented for demo - backend disabled
import GoogleLoginButton from '../components/auth/GoogleLogin';

export function Login() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [role, setRole] = useState<'superadmin' | 'banquetadmin'>(
        (searchParams.get('role') as 'superadmin' | 'banquetadmin') || 'superadmin'
    );
    const [inputValue, setInputValue] = useState('');
    const [rememberMe, setRememberMe] = useState(false); // Track remember me
    const [errorMessage, setErrorMessage] = useState('');
    
    // Update URL when role changes
    useEffect(() => {
        navigate(`/login?role=${role}`, { replace: true });
    }, [role, navigate]);

    // Handle form submission for OTP
    const handleSubmit = async () => {
        setErrorMessage('');
        
        if (!inputValue) {
            setErrorMessage('Please enter mobile number.');
            return;
        }
        
        if (inputValue.length !== 10) {
            setErrorMessage('Mobile number must be exactly 10 digits.');
            return;
        }
        
        // DEMO MODE: Backend API call commented out for UI demo
        // try {
        //     const response = await sendOtp(role, inputValue); // API call to send OTP
        //     if (response.message) {
        //         // Store OTP sent time and mobile/role in sessionStorage
        //         sessionStorage.setItem(`otp_sent_${inputValue}_${role}`, Date.now().toString());
        //         sessionStorage.setItem('login_mobile', inputValue);
        //         sessionStorage.setItem('login_role', role);
        //         // Navigate to OTP entry page (no mobile in URL)
        //         window.location.href = `/otp?role=${role}`;
        //     } else {
        //         setErrorMessage(response.error || 'Failed to send OTP.');
        //     }
        // } catch (error) {
        //     setErrorMessage('Unexpected error occurred. Please try again.');
        // }
        
        // Demo: Simulate successful OTP sending for UI demo
        sessionStorage.setItem(`otp_sent_${inputValue}_${role}`, Date.now().toString());
        sessionStorage.setItem('login_mobile', inputValue);
        sessionStorage.setItem('login_role', role);
        window.location.href = `/otp?role=${role}`;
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
                <h1 className="text-2xl font-semibold text-gray-800 mb-4">Please Login Here</h1>

                {/* Role Selection */}
                <div className="flex gap-3">
                    <div className="flex items-center ps-4 rounded w-full">
                        <input
                            id="superadmin-radio"
                            type="radio"
                            value="superadmin"
                            name="role"
                            checked={role === 'superadmin'}
                            onChange={() => setRole('superadmin')}
                            className="w-6 h-6 text-neutral-primary border-default-medium rounded-full focus:border-red-500"
                        />
                        <label htmlFor="superadmin-radio" className="py-4 ms-2 text-sm font-medium text-heading">
                            Super Admin
                        </label>
                    </div>
                    <div className="flex items-center ps-4 rounded w-full">
                        <input
                            id="banquetadmin-radio"
                            type="radio"
                            value="banquetadmin"
                            name="role"
                            checked={role === 'banquetadmin'}
                            onChange={() => setRole('banquetadmin')}
                            className="w-6 h-6 text-neutral-primary border-default-medium rounded-full focus:border-red-500"
                        />
                        <label htmlFor="banquetadmin-radio" className="py-4 ms-2 text-sm font-medium text-heading">
                            Banquet Admin
                        </label>
                    </div>
                </div>

                {/* Error Message */}
                {errorMessage && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{errorMessage}</p>
                    </div>
                )}

                {/* Mobile Input */}
                <div className="mb-4 text-start">
                    <label className="text-sm font-medium text-gray-700">Mobile Number</label>
                    <input
                        type="tel"
                        value={inputValue}
                        onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, ''); // Only digits
                            if (value.length <= 10) {
                                setInputValue(value);
                            }
                        }}
                        maxLength={10}
                        className="w-full mt-1 rounded-lg px-4 py-2 outline-none border border-gray-300 focus:border-red-500"
                        placeholder="Enter 10-digit mobile number"
                    />
                </div>

                {/* Remember Me and Forgot Password */}
                <div className="flex items-center justify-between mb-6">
                    <label className="flex items-center gap-2 text-gray-600">
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        <span className="text-sm">Remember Me</span>
                    </label>
                    {/* <Link to="/forgot" className="text-sm text-red-500 font-medium">
                        Forgot Password?
                    </Link> */}
                </div>

                {/* Submit Button */}
                <button
                    className="w-full py-2 rounded-full text-white font-medium bg-gradient-to-r from-red-500 to-orange-400 hover:opacity-90"
                    onClick={handleSubmit}
                >
                    Submit
                </button>

                {/* Divider */}
                <div className="my-6 text-center text-gray-400 divider">
                    <span>Or Login with</span>
                </div>

                {/* Google Login */}
                <div className="flex justify-center">
                    <GoogleLoginButton 
                        role={role} 
                        onError={(error) => setErrorMessage(error)}
                    />
                </div>
            </div>
        </div>
    );
}

export default Login;
