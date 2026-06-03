import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaEnvelope,
  FaCheckCircle,
  FaSpinner,
  FaArrowLeft,
  FaShieldAlt,
  FaClock,
  FaLock,
  FaArrowRight,
  FaRobot,
  FaUniversity
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { forgotPassword } = useAPI();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await forgotPassword(email);
      toast.success(
        <div className="flex items-center">
          <FaCheckCircle className="text-green-500 mr-2" />
          Password reset link sent successfully!
        </div>
      );
      setIsSubmitted(true);
    } catch (error) {
      // Error already toasted in context
    } finally {
      setIsLoading(false);
    }
  };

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
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 border border-amber-200 rounded-full text-amber-700 text-xs font-semibold">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                Secure Password Recovery
              </div>
              <h1 className="text-5xl font-extrabold text-slate-900 leading-tight">
                Recover Your <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent">
                  Account Access
                </span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-md font-medium">
                We'll send a secure password reset link so you can quickly regain access to your municipal services account.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {[
                { icon: <FaEnvelope className="text-blue-600 text-xl" />, title: "Email Verification", desc: "Enter your registered email address" },
                { icon: <FaClock className="text-amber-600 text-xl" />, title: "24-Hour Link", desc: "Reset link expires in 24 hours" },
                { icon: <FaShieldAlt className="text-emerald-600 text-xl" />, title: "Secure Process", desc: "Government-verified security protocol" }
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
                {!isSubmitted ? (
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
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">Forgot Password?</h2>
                      <p className="text-slate-500 text-sm font-medium">Enter your email to receive a reset link</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 ml-1">Email Address</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <FaEnvelope />
                          </div>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-11 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 font-medium"
                            placeholder="Enter your registered email"
                          />
                        </div>
                        <p className="text-xs text-slate-400 ml-1">Enter the email address associated with your account</p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
                      >
                        {isLoading ? (
                          <>
                            <FaSpinner className="animate-spin" />
                            Sending Reset Link...
                          </>
                        ) : (
                          <>
                            Send Reset Link
                            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </motion.button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-50 text-center">
                      <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        <FaArrowLeft className="text-xs" />
                        Back to Login
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                      className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mb-6 shadow-lg shadow-emerald-500/30"
                    >
                      <FaCheckCircle className="text-white text-2xl" />
                    </motion.div>

                    <h2 className="text-2xl font-bold text-slate-900 mb-3">Check Your Email</h2>
                    <p className="text-slate-500 text-sm mb-5">
                      Password reset instructions have been sent to:
                    </p>
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-8">
                      <div className="font-bold text-blue-700 text-base">{email}</div>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="w-full py-3.5 px-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all"
                      >
                        Try Another Email
                      </button>
                      <Link
                        to="/login"
                        className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                      >
                        Return to Login
                        <FaArrowRight className="text-sm" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bottom trust strip */}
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

export default ForgotPasswordPage;