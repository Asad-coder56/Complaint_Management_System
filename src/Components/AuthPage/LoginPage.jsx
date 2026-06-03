import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaShieldAlt,
  FaExclamationTriangle,
  FaCheckCircle,
  FaRobot,
  FaUniversity
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';
import LoadingScreen from '../Layouts/LoadingScreen';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAPI();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(formData.email, formData.password);
      toast.success('Login successful! Redirecting...');

      setTimeout(() => {
        const user = JSON.parse(localStorage.getItem('scms_user') || '{}');
        if (user.role === 'citizen') navigate('/citizen/dashboard');
        else if (user.role === 'staff') navigate('/staff/dashboard');
        else if (user.role === 'admin') navigate('/admin/dashboard');
        else navigate('/');
      }, 800);
    } catch (error) {
      // Error handled by context toast
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex flex-col relative overflow-hidden font-sans">
      <AnimatePresence>
        {isLoading && <LoadingScreen message="Authenticating..." />}
      </AnimatePresence>

      {/* Background Elements - Light Refined Version */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(15, 23, 42, 0.4) 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      

      <main className="flex-1 relative z-10 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side: Branding & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-blue-600 text-xs font-semibold">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                Secure Access Gateway
              </div>
              <h1 className="text-5xl font-extrabold text-slate-900 leading-tight">
                Connect with your <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent">
                  Smart Municipality
                </span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-md font-medium">
                Experience the next generation of municipal governance with AI-powered complaint resolution and transparent tracking.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: <FaRobot className="text-blue-600 text-xl" />, label: "AI Classification", desc: "Automated routing" },
                { icon: <FaCheckCircle className="text-emerald-500 text-xl" />, label: "Real-time Tracking", desc: "Status updates" },
                { icon: <FaExclamationTriangle className="text-amber-500 text-xl" />, label: "Easy Reporting", desc: "Fast submission" },
                { icon: <FaUniversity className="text-indigo-600 text-xl" />, label: "Gov Verified", desc: "Trusted platform" }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                  <div className="mb-2">{item.icon}</div>
                  <div className="text-slate-900 text-sm font-bold">{item.label}</div>
                  <div className="text-slate-500 text-xs font-medium">{item.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Login Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-md mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-xl border border-blue-50 rounded-3xl p-8 shadow-2xl shadow-blue-500/10 relative">
              {/* Form subtle glow */}
              <div className="absolute -top-[5%] -right-[5%] w-24 h-24 bg-blue-100/50 rounded-full blur-2xl"></div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
                <p className="text-slate-500 text-sm font-medium">Enter your credentials to access your portal</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 ml-1">Email Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <FaUser />
                    </div>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-11 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 font-medium"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-xs font-bold text-slate-700">Password</label>
                    <Link to="/forgot-password" size="sm" className="text-xs text-blue-600 hover:text-blue-700 font-bold transition-colors">
                      Forgot Password?
                    </Link>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <FaLock />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-11 pr-12 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 font-medium"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center px-1">
                  <label className="flex items-center cursor-pointer group">
                    <div className="relative">
                      <input
                        id="rememberMe"
                        name="rememberMe"
                        type="checkbox"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className={`w-10 h-5 rounded-full shadow-inner transition-colors ${formData.rememberMe ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                      <div className={`absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${formData.rememberMe ? 'translate-x-5' : 'translate-x-0'}`}></div>
                    </div>
                    <span className="ml-3 text-xs text-slate-600 font-bold group-hover:text-slate-900 transition-colors">Keep me signed in</span>
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group mt-2"
                >
                  Sign In
                  <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-50 text-center">
                <p className="text-sm text-slate-500 font-medium">
                  New to our platform?{' '}
                  <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 p-6 text-center">
        <p className="text-xs text-slate-400 font-bold tracking-wide">
          POWERED BY ADVANCED AI • © 2024 UNIVERSITY OF MIANWALI
        </p>
      </footer>
    </div>
  );
};

export default LoginPage;