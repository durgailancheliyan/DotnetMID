import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { AlertCircle, Lock, Mail, Eye, EyeOff, Building2, ArrowRight } from 'lucide-react';
import { LoginDto, RegisterDto } from '../../services/auth.service';
import { authService } from '../../services/auth.service';
import { Dialog } from '@headlessui/react'; // If you use Headless UI for modals, or use your own modal

type AuthMode = 'login' | 'register';

const Auth: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [formData, setFormData] = useState<LoginDto | RegisterDto>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'Admin',
    phone: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [resetStatus, setResetStatus] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [activeResetTab, setActiveResetTab] = useState<'forgot' | 'reset'>('forgot');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  
  const { login, user, register, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
// Add this function inside AuthContext.tsx (outside the component)
const getDashboardPath = (role: string) => {
  switch (role) {
    case 'Admin':
      return '/admin/dashboard';
    case 'Developer':
      return '/developer/dashboard';
    // Add other roles as needed
    case 'Doctor':
      return '/doctor/dashboard';
    case 'Staff':
      return '/staff/dashboard';
    case 'Patient':
      return '/patient-dashboard';
    default:
      return '/';
  }
};
  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      // Redirect to the correct dashboard
      navigate(getDashboardPath(user.role), { replace: true });
    }
  }, [isAuthenticated, user, loading, navigate]);

  // Only redirect if user is already logged in and token is valid
  // React.useEffect(() => {
  //   const checkAuth = async () => {
  //     const storedToken = localStorage.getItem('token');
  //     // Only redirect if user exists, is onboarded, and token is valid
  //     if (user && user.isOnboarded && storedToken) {
  //       const isValid = await authService.validateToken(storedToken);
  //       if (isValid) {
  //         navigate(`/${user.role}/dashboard`);
  //       }
  //       else{
  //         navigate('/auth');
  //       }
  //     }
  //   };
  //   checkAuth();
  // }, [user, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: LoginDto | RegisterDto) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      if (mode === 'login') {
        await login({ email, password });

        // Validate token after login
        const storedToken = localStorage.getItem('token');
        const isValid = storedToken ? await authService.validateToken(storedToken) : false;
        if (!isValid) {
          throw new Error('Invalid or expired token. Please login again.');
        }

        // Check if we need to redirect back to onboarding
        const from = location.state?.from;
        if (from === '/onboarding' || !user?.isOnboarded) {
          navigate('/onboarding');
        } else {
          // Redirect based on user role
          switch (user?.role) {
            case 'Admin':
              navigate('/admin/dashboard');
              break;
            case 'Doctor':
              navigate('/doctor');
              break;
            case 'Staff':
              navigate('/staff');
              break;
            case 'Developer':
              navigate('/developer');
              break;
            case 'Patient':
              navigate('/patient-dashboard');
              break;
            default:
              navigate('/dashboard');
          }
        }
      } else {
        const firstName = formData.get('firstName') as string;
        const lastName = formData.get('lastName') as string;
        const phone = formData.get('phone') as string;

        if (!email || !password || !firstName || !lastName) {
          throw new Error('Please fill in all required fields');
        }

        const response = await authService.register({
          email,
          password,
          firstName,
          lastName,
          role: 'Admin',
          Phone: phone,
          confirmPassword: password
        });
        if (response && response.token) {
          // After successful registration, redirect to onboarding
          setMode('login');
        } else {
          throw new Error('Registration completed but no token received');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setError('');
    setFormData({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      role: 'Admin',
      phone: ''
    });
  };

  function getPasswordStrength(password: string): number {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }

  // Helper for OTP input
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits
    const newOtp = [...otpDigits];
    newOtp[index] = value.slice(-1);
    setOtpDigits(newOtp);
    // Focus next input
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) (next as HTMLInputElement).focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="flex min-h-screen">
        {/* Left Side - Logo and Branding */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-cyan-600 to-blue-600 items-center justify-center p-12">
          <div className="max-w-md">
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-white p-3 rounded-2xl shadow-lg">
                <Building2 className="h-10 w-10 text-cyan-600" />
              </div>
              <h1 className="text-3xl font-bold text-white">MedBook India</h1>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Transform Your Healthcare Practice
            </h2>
            <p className="text-xl text-cyan-100">
              Join the digital healthcare revolution with India's leading practice management system.
            </p>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl shadow-lg mb-4">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">MedBook India</h1>
            </div>

            {/* Auth Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  {mode === 'login' ? 'Welcome back' : 'Create account'}
                </h2>
                <p className="mt-2 text-gray-600">
                  {mode === 'login' ? 'Sign in to your account' : 'Join us to get started'}
                </p>
              </div>

              {error && (
                <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Hide login/register form when forgot/reset is active */}
              {!showForgot && !showReset && (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {mode === 'register' && (
                    <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                        First Name
                      </label>
                      <div className="relative">
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          className="block w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                          placeholder="John"
                          value={(formData as RegisterDto).firstName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name
                      </label>
                      <div className="relative">
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          className="block w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                          placeholder="Doe"
                          value={(formData as RegisterDto).lastName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                  )}

                  {mode === 'register' && (
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          className="block w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                          placeholder="+91 1234567890"
                          value={(formData as RegisterDto).phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="block w-full pl-10 pr-3 py-3 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        className="block w-full pl-10 pr-10 py-3 text-gray-900 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-gray-400 hover:text-gray-500 focus:outline-none"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    {mode === 'login' && (
                      <button
                        type="button"
                        className="text-sm text-cyan-600 hover:underline"
                        onClick={() => {
                          setShowForgot(true);
                          setShowReset(false);
                          setActiveResetTab('forgot');
                        }}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-base font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </div>
                      ) : (
                        mode === 'login' ? 'Sign in' : 'Create account'
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Forgot/Reset Password Tabs */}
              {(showForgot || showReset) && (
                <div className="mt-6 bg-white rounded-xl shadow-xl p-6">
                  <div className="flex mb-4 border-b">
                    <button
                      className={`flex-1 py-2 font-semibold ${activeResetTab === 'forgot' ? 'border-b-2 border-cyan-600 text-cyan-700' : 'text-gray-500'}`}
                      onClick={() => setActiveResetTab('forgot')}
                    >
                      Forgot Password
                    </button>
                    <button
                      className={`flex-1 py-2 font-semibold ${activeResetTab === 'reset' ? 'border-b-2 border-cyan-600 text-cyan-700' : 'text-gray-500'}`}
                      onClick={() => setActiveResetTab('reset')}
                    >
                      Reset Password
                    </button>
                  </div>

                  {/* Forgot Password Tab */}
                  {activeResetTab === 'forgot' && (
                    <form
                      onSubmit={async e => {
                        e.preventDefault();
                        setResetStatus(null);
                        try {
                          await authService.requestPasswordReset(resetEmail);
                          setShowReset(true);
                          setShowForgot(true);
                          setActiveResetTab('reset');
                          setResetStatus('Check your email for the OTP.');
                        } catch (err: any) {
                          setResetStatus(err.message || 'Failed to send OTP.');
                        }
                      }}
                      className="space-y-4"
                    >
                      <input
                        type="email"
                        required
                        className="block w-full px-4 py-2 border rounded"
                        placeholder="Enter your email"
                        value={resetEmail}
                        onChange={e => setResetEmail(e.target.value)}
                      />
                      <button className="w-full py-2 bg-cyan-600 text-white rounded" type="submit">
                        Send OTP
                      </button>
                      {resetStatus && <div className="text-sm text-cyan-700">{resetStatus}</div>}
                    </form>
                  )}

                  {/* Reset Password Tab */}
                  {activeResetTab === 'reset' && (
                    <form
                      onSubmit={async e => {
                        e.preventDefault();
                        setResetStatus(null);
                        if (resetPassword !== resetConfirm) {
                          setResetStatus('Passwords do not match.');
                          return;
                        }
                        const otp = otpDigits.join('');
                        if (otp.length !== 6) {
                          setResetStatus('Please enter the 6-digit OTP.');
                          return;
                        }
                        if (!resetEmail) {
                          setResetStatus('Please enter your email.');
                          return;
                        }
                        try {
                          await authService.resetPassword(resetEmail, otp, resetPassword);
                          setResetStatus('Password reset successful! You can now log in.');
                          setShowForgot(false);
                          setShowReset(false);
                        } catch (err: any) {
                          setResetStatus(err.message || 'Failed to reset password.');
                        }
                      }}
                      className="space-y-4"
                    >
                      <input
                        type="email"
                        required
                        className="block w-full px-4 py-2 border rounded"
                        placeholder="Enter your email"
                        value={resetEmail}
                        onChange={e => setResetEmail(e.target.value)}
                      />
                      <div className="flex justify-between gap-2">
                        {otpDigits.map((digit, idx) => (
                          <input
                            key={idx}
                            id={`otp-${idx}`}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            className="w-10 h-12 text-center text-xl border rounded"
                            value={digit}
                            onChange={e => handleOtpChange(idx, e.target.value)}
                          />
                        ))}
                      </div>
                      <input
                        type="password"
                        required
                        className="block w-full px-4 py-2 border rounded"
                        placeholder="New password"
                        value={resetPassword}
                        onChange={e => {
                          setResetPassword(e.target.value);
                          setPasswordStrength(getPasswordStrength(e.target.value));
                        }}
                      />
                      {/* Password Strength Bar */}
                      <div className="w-full h-2 bg-gray-200 rounded">
                        <div
                          className={`h-2 rounded transition-all duration-300 ${
                            passwordStrength === 1
                              ? 'bg-red-500 w-1/4'
                              : passwordStrength === 2
                              ? 'bg-yellow-500 w-2/4'
                              : passwordStrength === 3
                              ? 'bg-blue-500 w-3/4'
                              : passwordStrength === 4
                              ? 'bg-green-500 w-full'
                              : 'w-0'
                          }`}
                        ></div>
                      </div>
                      <input
                        type="password"
                        required
                        className="block w-full px-4 py-2 border rounded"
                        placeholder="Confirm new password"
                        value={resetConfirm}
                        onChange={e => setResetConfirm(e.target.value)}
                      />
                      {resetPassword && resetConfirm && resetPassword !== resetConfirm && (
                        <div className="text-red-600 text-xs">Passwords do not match.</div>
                      )}
                      <button className="w-full py-2 bg-cyan-600 text-white rounded" type="submit">
                        Reset Password
                      </button>
                      {resetStatus && <div className="text-sm text-cyan-700">{resetStatus}</div>}
                    </form>
                  )}

                  <button
                    className="mt-2 text-gray-500 text-sm"
                    onClick={() => {
                      setShowForgot(false);
                      setShowReset(false);
                      setActiveResetTab('forgot');
                      setOtpDigits(['', '', '', '', '', '']);
                      setResetEmail('');
                      setResetPassword('');
                      setResetConfirm('');
                      setResetStatus(null);
                    }}
                  >
                    Back to Login
                  </button>
                </div>
              )}

              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">
                      {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-base font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200"
                  >
                    {mode === 'login' ? 'Create an account' : 'Sign in'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;