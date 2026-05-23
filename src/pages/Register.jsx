import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBag, 
  User, 
  Mail, 
  Lock, 
  Briefcase, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle,
  Eye,
  EyeOff
} from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'customer' // default to customer
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  // Field validation
  const validateForm = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) {
      tempErrors.fullName = 'Full Name is required.';
    }
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.password) {
      tempErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters.';
    }

    if (!formData.role) {
      tempErrors.role = 'Please select a role.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await register(
        formData.fullName,
        formData.email,
        formData.password,
        formData.role
      );
      setRegistrationSuccess(true);
      setTimeout(() => {
        navigate('/login', { state: { registeredEmail: formData.email } });
      }, 1500);
    } catch (err) {
      setErrors({ apiError: err.message || 'Registration failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-100/50 rounded-full blur-3xl -z-10 pointer-events-none transform -translate-x-1/4 -translate-y-1/4"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-100/50 rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/4 translate-y-1/4"></div>

      <div className="max-w-4xl w-full bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden grid md:grid-cols-12">
        
        {/* Left Column: Brand Benefits (Hidden on mobile) */}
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
              Unlock Your <br />
              Food Experience.
            </h2>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">
              Join our growing network of food lovers and premier kitchen owners. Enjoy exclusive discounts, priority order routing, and zero order minimums.
            </p>
            
            <ul className="space-y-4 text-xs font-semibold text-slate-300">
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                Order from 500+ local favorites
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                Real-time preparation tracking
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                24/7 dedicated customer assistance
              </li>
            </ul>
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
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">Create Account</h3>
            <p className="text-slate-500 text-sm font-medium mt-1">
              Already have an account?{' '}
              <Link to="/login" className="text-orange-500 hover:text-orange-600 font-bold transition-all duration-200">
                Login here
              </Link>
            </p>
          </div>

          {registrationSuccess ? (
            /* Success Feedback card */
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center space-y-3 animate-scale-up">
              <div className="mx-auto bg-emerald-500 text-white p-3 rounded-full w-fit flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h4 className="text-lg font-bold text-emerald-950">Registration Successful!</h4>
              <p className="text-emerald-700 text-sm font-medium">
                Your account is ready. Redirecting you to login...
              </p>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              {errors.apiError && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700 text-sm font-semibold animate-shake">
                  <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span>{errors.apiError}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border ${errors.fullName ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-orange-500'} rounded-xl pl-11 pr-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all duration-200`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1.5 text-xs font-bold text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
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
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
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
                <label htmlFor="password" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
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

              {/* Role Selector */}
              <div>
                <label htmlFor="role" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  I want to
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border ${errors.role ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-orange-500'} rounded-xl pl-11 pr-4 py-3.5 text-sm font-semibold text-slate-700 focus:bg-white focus:outline-none appearance-none cursor-pointer transition-all duration-200`}
                  >
                    <option value="customer">Order Delicious Food (Customer)</option>
                    <option value="restaurant">Register Partner Kitchen (Restaurant)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
                {errors.role && (
                  <p className="mt-1.5 text-xs font-bold text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.role}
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
                    Sign Up
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
