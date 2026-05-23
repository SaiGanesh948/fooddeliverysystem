import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBag, 
  Mail, 
  Lock, 
  ArrowRight, 
  AlertCircle, 
  Eye, 
  EyeOff,
  UserCheck
} from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  // If redirecting from registration, pre-populate email
  useEffect(() => {
    if (location.state?.registeredEmail) {
      setEmail(location.state.registeredEmail);
    }
  }, [location.state]);

  // Form validation
  const validateForm = () => {
    const tempErrors = {};
    if (!email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        tempErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!password) {
      tempErrors.password = 'Password is required.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const loggedUser = await login(email, password);
      setLoginSuccess(true);
      
      // Determine redirection based on role
      setTimeout(() => {
        const from = location.state?.from?.pathname;
        if (from) {
          // If redirected to login from a protected route, send them back
          navigate(from, { replace: true });
        } else {
          // Normal login routing
          if (loggedUser.role === 'restaurant') {
            navigate('/restaurant-dashboard', { replace: true });
          } else {
            navigate('/customer-dashboard', { replace: true });
          }
        }
      }, 1000);
    } catch (err) {
      setErrors({ apiError: err.message || 'Login failed. Please verify credentials.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick fill helper for testing
  const handleQuickFill = (roleType) => {
    if (roleType === 'customer') {
      setEmail('customer@biteswift.com');
      setPassword('password123');
    } else if (roleType === 'restaurant') {
      setEmail('restaurant@biteswift.com');
      setPassword('password123');
    }
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-100/50 rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-100/50 rounded-full blur-3xl -z-10 pointer-events-none transform -translate-x-1/4 translate-y-1/4"></div>

      <div className="max-w-4xl w-full bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden grid md:grid-cols-12">
        
        {/* Left Column: Side Info Banner */}
        <div className="hidden md:flex md:col-span-5 bg-slate-900 p-10 flex-col justify-between text-left text-white relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-slate-900/10 pointer-events-none"></div>
          
          <div className="z-10 cursor-pointer flex items-center gap-2" onClick={() => navigate('/')}>
            <div className="bg-orange-500 text-white p-2 rounded-xl flex items-center justify-center">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Bite<span className="text-orange-500 font-extrabold">Swift</span>
            </span>
          </div>

          <div className="z-10 space-y-6 my-auto">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight">
              Welcome Back.
            </h2>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">
              Your favorite meals are just a few taps away. Log in to access your profile, order history, and saved addresses.
            </p>
          </div>

          <div className="z-10 text-xs font-semibold text-slate-500">
            &copy; {new Date().getFullYear()} BiteSwift Inc.
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="col-span-12 md:col-span-7 p-8 sm:p-12 text-left flex flex-col justify-center">
          
          {/* Header */}
          <div className="mb-8">
            <div className="md:hidden mb-6 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="bg-orange-500 text-white p-2 rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Bite<span className="text-orange-500 font-extrabold">Swift</span>
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">Welcome Back</h3>
            <p className="text-slate-500 text-sm font-medium mt-1">
              New to BiteSwift?{' '}
              <Link to="/register" className="text-orange-500 hover:text-orange-600 font-bold transition-all duration-200">
                Create an account
              </Link>
            </p>
          </div>

          {loginSuccess ? (
            /* Success Feedback card */
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-8 text-center space-y-3 animate-scale-up">
              <div className="mx-auto bg-orange-500 text-white p-3 rounded-full w-fit flex items-center justify-center shadow-lg shadow-orange-500/20">
                <UserCheck className="h-8 w-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">Login Successful!</h4>
              <p className="text-slate-500 text-sm font-semibold">
                Routing you to your dashboard...
              </p>
            </div>
          ) : (
            /* Login Form */
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                {errors.apiError && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700 text-sm font-semibold animate-shake">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>{errors.apiError}</span>
                  </div>
                )}

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                      }}
                      className={`w-full bg-slate-50 border ${errors.email ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-orange-500'} rounded-xl pl-11 pr-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all duration-200`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-bold text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="password" className="block text-xs font-bold uppercase text-slate-500 tracking-wider">
                      Password
                    </label>
                    <a href="#" className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors duration-200">
                      Forgot Password?
                    </a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-5 w-5" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                      }}
                      className={`w-full bg-slate-50 border ${errors.password ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-orange-500'} rounded-xl pl-11 pr-11 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all duration-200`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs font-bold text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <>
                      Log In
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Demo Credentials Quick Box */}
              <div className="pt-4 border-t border-slate-100 text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                  💡 Quick-Test Demo Logins:
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
                  <button
                    onClick={() => handleQuickFill('customer')}
                    className="p-2.5 bg-orange-50/50 hover:bg-orange-50 border border-orange-100 hover:border-orange-200 text-orange-600 rounded-xl transition-all duration-200 text-left flex flex-col gap-0.5"
                  >
                    <span className="font-extrabold">Customer Account</span>
                    <span className="text-[10px] text-slate-400">customer@biteswift.com / password123</span>
                  </button>
                  <button
                    onClick={() => handleQuickFill('restaurant')}
                    className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-xl transition-all duration-200 text-left flex flex-col gap-0.5"
                  >
                    <span className="font-extrabold">Restaurant Partner</span>
                    <span className="text-[10px] text-slate-400">restaurant@biteswift.com / password123</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
