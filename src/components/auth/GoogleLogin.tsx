;
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
// import { googleSignIn } from '../../services/authService'; // Commented for demo - backend disabled
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface GoogleLoginButtonProps {
  role: 'superadmin' | 'banquetadmin';
  onError?: (error: string) => void;
}

const GoogleLoginButton: React.FC<GoogleLoginButtonProps> = ({ role, onError }) => {
  const navigate = useNavigate();
  const { setRole } = useAuth();

  const handleSuccess = async (credentialResponse: CredentialResponse) => {
    // DEMO MODE: Backend API call commented out for UI demo
    // try {
    //   if (!credentialResponse.credential) {
    //     throw new Error('No credential received');
    //   }

    //   const res = await googleSignIn(credentialResponse.credential, role);
      
    //   if (res.token) {
    //     // Store token and user info
    //     localStorage.setItem('authToken', res.token);
    //     // Set role in context and legacy key
    //     setRole(role);
    //     localStorage.setItem('userRole', role);
    //     if (res.user) {
    //       localStorage.setItem('userEmail', res.user.email);
    //       localStorage.setItem('userName', res.user.name);
    //     }
        
    //     // Redirect to dashboard
    //     navigate('/dashboard');
    //   } else {
    //     const errorMsg = res.error || 'Google sign-in failed';
    //     console.error(errorMsg);
    //     onError?.(errorMsg);
    //   }
    // } catch (err) {
    //   const errorMsg = err instanceof Error ? err.message : 'Error during Google sign-in';
    //   console.error('Error during Google sign-in:', err);
    //   onError?.(errorMsg);
    // }
    
    // Demo: Simulate successful Google sign-in for UI demo
    try {
      if (!credentialResponse.credential) {
        throw new Error('No credential received');
      }
      
      // Demo: Simulate token and user info
      localStorage.setItem('authToken', 'demo-google-token-' + Date.now());
      setRole(role);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userEmail', 'demo@google.com');
      localStorage.setItem('userName', 'Demo User');
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error during Google sign-in';
      console.error('Error during Google sign-in:', err);
      onError?.(errorMsg);
    }
  };

  const handleError = () => {
    const errorMsg = 'Google Login Failed';
    console.error(errorMsg);
    onError?.(errorMsg);
  };

  return (
    <div className="w-full">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        text="signin_with"
        shape="rectangular"
        theme="outline"
        size="large"
        width={400}
      />
    </div>
  );
};

export default GoogleLoginButton;