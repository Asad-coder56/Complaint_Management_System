import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt,
  FaRobot,
  FaUniversity,
  FaSpinner
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../Context/AuthContext';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();
  const { resetPassword } = useAPI();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setIsLoading(true);
    try {
      await resetPassword(token, password);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      // error already handled
    } finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="text-center bg-white/80 backdrop-blur-xl border border-red-100 rounded-3xl p-10 shadow-xl max-w-sm w-full">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FaShieldAlt className="text-red-500 text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Invalid Reset Link</h2>
          <p className="text-slate-500 text-sm mb-6">This password reset link is invalid or has expired.</p>
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
          >
            Request New Link
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex flex-col relative overflow-hidden font-sans">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(15, 23, 42, 0.4) 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <main className="flex-1 relative z-10 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side: Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-blue-700 text-xs font-semibold">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                Secure Password Reset
              </div>
              <h1 className="text-5xl font-extrabold text-slate-900 leading-tight">
                Set a New <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent">
                  Secure Password
                </span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-md font-medium">
                Create a strong new password to protect your municipal services account and personal data.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {[
                { icon: <FaLock className="text-blue-600 text-xl" />, title: "Strong Password", desc: "Use at least 6 characters with mixed types" },
                { icon: <FaShieldAlt className="text-emerald-600 text-xl" />, title: "Encrypted Storage", desc: "Your password is securely hashed" },
                { icon: <FaRobot className="text-indigo-600 text-xl" />, title: "Instant Access", desc: "Login immediately after reset" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-2xl hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                  <div className="mt-0.5">{item.icon}</div>
                  <div>
                    <div className="text-slate-900 text-sm font-bold">{item.title}</div>
                    <div className="text-slate-500 text-xs font-medium">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-md mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-xl border border-blue-50 rounded-3xl p-8 shadow-2xl shadow-blue-500/10 relative">
              <div className="absolute -top-[5%] -right-[5%] w-24 h-24 bg-blue-100/50 rounded-full blur-2xl" />

              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                      className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mb-6 shadow-lg shadow-emerald-500/30 mx-auto"
                    >
                      <FaCheckCircle className="text-white text-2xl" />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">Password Reset!</h2>
                    <p className="text-slate-500 text-sm mb-6">
                      Your password has been changed successfully.<br />Redirecting to login...
                    </p>
                    <div className="flex items-center justify-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                          className="w-2 h-2 bg-blue-500 rounded-full"
                        />
                      ))}
                    </div>
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                    >
                      Go to Login
                      <FaArrowRight className="text-sm" />
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg shadow-blue-500/30">
                        <FaLock className="text-white text-xl" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">Reset Your Password</h2>
                      <p className="text-slate-500 text-sm font-medium">Enter and confirm your new password below</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* New Password */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 ml-1">New Password</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <FaLock />
                          </div>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-11 pr-12 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 font-medium"
                            placeholder="Enter new password"
                            required
                            minLength={6}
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

                      {/* Confirm Password */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 ml-1">Confirm Password</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <FaLock />
                          </div>
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-11 pr-12 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 font-medium"
                            placeholder="Confirm new password"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                          >
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        </div>
                      </div>

                      {/* Password strength hint */}
                      <p className="text-xs text-slate-400 ml-1">
                        Use at least 6 characters with a mix of letters and numbers
                      </p>

                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group mt-2"
                      >
                        {isLoading ? (
                          <>
                            <FaSpinner className="animate-spin" />
                            Resetting...
                          </>
                        ) : (
                          <>
                            Reset Password
                            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </motion.button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-50 text-center">
                      <Link
                        to="/login"
                        className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        Back to Login
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Trust strip */}
      <div className="relative z-10 py-8 px-6 border-t border-slate-100">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <FaUniversity className="text-blue-600" />, title: "UOM Verified", desc: "Official university project" },
            { icon: <FaShieldAlt className="text-emerald-600" />, title: "Encrypted", desc: "Your data is protected" },
            { icon: <FaRobot className="text-indigo-600" />, title: "AI Secured", desc: "Smart authentication" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-2 text-lg shadow-sm">
                {item.icon}
              </div>
              <div className="text-slate-900 font-bold text-xs mb-0.5">{item.title}</div>
              <div className="text-slate-400 text-xs">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <footer className="relative z-10 p-5 text-center border-t border-slate-100">
        <p className="text-xs text-slate-400 font-bold tracking-wide">
          POWERED BY ADVANCED AI • © 2024 UNIVERSITY OF MIANWALI
        </p>
      </footer>
    </div>
  );
};

export default ResetPasswordPage;