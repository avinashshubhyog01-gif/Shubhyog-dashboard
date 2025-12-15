import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Login() {
    const [role, setRole] = useState<'superadmin' | 'banquetadmin'>('superadmin');   
    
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
                <h1 className="text-2xl font-semibold text-gray-800 mb-4">
                    Please Login Here
                </h1>

                {/* roles */}
                <div className='flex gap-3'>
                    <div className="flex items-center ps-4 rounded w-full">
                        <input
                        id="superadmin-radio"
                        type="radio"
                        value="superadmin"
                        name="role"
                        checked={role === 'superadmin'}
                        onChange={() => setRole('superadmin')}
                        className="w-6 h-6 text-neutral-primary border-default-medium bg-neutral-secondary-medium 
                            rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
                        />
                        <label htmlFor="superadmin-radio" className="py-4 select-none ms-2 text-sm font-medium text-heading">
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
                        className="w-6 h-6 text-neutral-primary border-default-medium bg-neutral-secondary-medium 
                            rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
                        />
                        <label htmlFor="banquetadmin-radio" className="py-4 select-none ms-2 text-sm font-medium text-heading">
                        Banquet Admin
                        </label>
                    </div>
                    </div>

            
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">error</p>
                </div>
            

                {/* Email */}
                <div className="mb-4">
                <label className="text-sm font-medium text-gray-700">
                    Mobile number or Email
                </label>
                <input
                    type="number"            
                    className="w-full mt-1 rounded-lg px-4 py-2 outline-none border "
                    
                />
                
                    <p className="text-xs text-red-500 mt-1">mobileError</p>
            
                </div>

            
                <div className="flex items-center justify-between mb-6">
                <label className="flex items-center gap-2 text-gray-600">
                    <input type="checkbox"/>
                    <span className="text-sm">Remember Me</span>
                </label>

                <Link
                    to="/forgot"
                    className="text-sm text-red-500 font-medium"
                >
                    Forgot Password?
                </Link>
                </div>

                
                <button className='w-full py-2 rounded-full text-white font-medium bg-gradient-to-r from-red-500 to-orange-400 hover:opacity-90 transition cursor-pointer'></button>

                {/* Divider */}
                <div className="my-6 text-center text-gray-400 divider">
                <span>Or Login with</span>
                </div>

                {/* Google Login */}
                <button
                    className="w-full py-2 border rounded-full flex items-center justify-center 
                    hover:bg-gray-50 transition disabled:opacity-50">
                    <img src="/google-icon.svg" alt="google" className="h-5 mr-2" />
                    <span className="text-gray-600">Signin</span>
                </button>
            </div>
        </div>
    )
}

export default Login;
