// DEMO MODE: Backend API implementations commented out for UI demo
// Uncomment these after the demo when backend is ready

// export const sendOtp = async (role: 'superadmin' | 'banquetadmin', mobile: string) => {
//   const body: any = { mobile };
//   if (role === 'banquetadmin') body.otpLength = 6;
//   const response = await fetch(`/auth/${role}/request-otp`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(body),
//   });
//   return response.json();
// };

// export const verifyOtp = async (role: 'superadmin' | 'banquetadmin', mobile: string, otp: string) => {
//   const response = await fetch(`/auth/${role}/verify-otp`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ mobile, otp }),
//   });
//   return response.json();
// };

// export const googleSignIn = async (tokenId: string, role: string) => {
//   try {
//     const response = await fetch('/auth/google', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ tokenId, role }),
//     });
//     
//     if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.error || 'Google sign-in failed');
//     }
//     
//     return response.json();
//   } catch (error) {
//     console.error('googleSignIn error:', error);
//     throw error;
//   }
// };