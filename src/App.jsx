import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { APIProvider } from './Components/Context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShieldAlt, FaRobot, FaCity } from 'react-icons/fa';

// =================== SITE INTRO SCREEN ===================
const SiteIntroScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar from 0 to 100 over 2.4s
    const start = performance.now();
    const duration = 2400;
    const raf = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct < 100) requestAnimationFrame(raf);
      else setTimeout(onComplete, 300);
    };
    requestAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.div
      key="site-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #1e1b4b 100%)'
      }}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-15%] left-[-10%] w-[55%] h-[55%] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[-15%] right-[-10%] w-[55%] h-[55%] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">

        {/* Animated icon cluster */}
        <div className="relative mb-10">
          {/* Outer pulsing ring */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 w-28 h-28 border-2 border-blue-400/40 rounded-full mx-auto"
            style={{ left: '50%', transform: 'translateX(-50%)' }}
          />
          {/* Rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="w-28 h-28 border-2 border-transparent border-t-blue-400 border-r-cyan-400 rounded-full mx-auto"
          />
          {/* Center shield icon */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5, type: 'spring', stiffness: 200 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40">
              <FaShieldAlt className="text-white text-2xl" />
            </div>
          </motion.div>
          {/* Small AI badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4, type: 'spring' }}
            className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30"
          >
            <FaRobot className="text-white text-xs" />
          </motion.div>
          {/* Small city badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4, type: 'spring' }}
            className="absolute -top-1 -left-1 w-7 h-7 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30"
          >
            <FaCity className="text-white text-xs" />
          </motion.div>
        </div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-blue-200 mb-5"
        >
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          AI-Powered Municipal Platform
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-4xl sm:text-5xl font-extrabold text-white mb-3 leading-tight tracking-tight"
        >
          Smart Complaint{' '}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Management
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-blue-200/70 text-base sm:text-lg mb-10 leading-relaxed"
        >
          Bridging citizens &amp; municipal authorities with AI-powered resolution
        </motion.p>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.8 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1, duration: 0.4 }}
          className="w-full max-w-xs"
        >
          <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-3">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #3b82f6, #06b6d4, #10b981)'
              }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <p className="text-blue-300/50 text-xs font-medium tracking-widest uppercase">
            Initializing System...
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 text-blue-300/30 text-xs font-medium tracking-wide"
      >
        University of Mianwali • Final Year Project 2024
      </motion.div>
    </motion.div>
  );
};


// Layout Components
import MainLayout from './Components/Layouts/MainLayout';
import DashboardLayout from './Components/Layouts/DashboardLayout';
import AdminLayout from './Components/Layouts/AdminLayout';
import StaffLayout from './Components/Layouts/StaffLayout';
import CitizenLayout from './Components/Layouts/CitizenLayout';

// Public Pages
import HomePage from './Components/Homepage/Home';
import LoginPage from './Components/AuthPage/LoginPage';
import RegisterPage from './Components/AuthPage/RegisterPage';
import SubmitComplaintPage from './Components/CitizenDashboard/SubmitComplaintPage';
import TrackComplaintPage from './Components/CitizenDashboard/TrackComplaintPage';
import ForgotPasswordPage from './Components/AuthPage/ForgotPasswordPage';
import ResetPasswordPage from './Components/AuthPage/ResetPasswordPage';
// Citizen Dashboard Pages
import CitizenDashboard from './Components/CitizenDashboard/Dashboard';
import MyComplaintsPage from './Components/CitizenDashboard/MyComplaintsPage';
import ComplaintDetailsPage from './Components/CitizenDashboard/ComplaintDetailsPage';
import FeedbackPage from './Components/CitizenDashboard/FeedbackPage';
import ProfilePage from './Components/CitizenDashboard/ProfilePage';

// Staff Dashboard Pages
import StaffDashboard from './Components/StaffDashboard/StaffDashboard';
import DepartmentComplaintsPage from './Components/StaffDashboard/DepartmentComplaintsPage';
import StaffComplaintManagement from './Components/StaffDashboard/StaffComplaintManagement';
import StaffProfilePage from './Components/StaffDashboard/StaffProfilePage';

// Admin Dashboard Pages
import AdminDashboard from './Components/AdminDashboard/AdminDashboard';
import AllComplaintsPage from './Components/AdminDashboard/AllComplaints';
import AdminComplaintDetailsPage from './Components/AdminDashboard/AdminComplaintDetailsPage'; // ✅ new page
import DepartmentManagement from './Components/AdminDashboard/DepartmentManagement';
import UserManagement from './Components/AdminDashboard/UserManagement';
import ReportsAnalytics from './Components/AdminDashboard/ReportsAnalytics';
import HotspotDetection from './Components/AdminDashboard/HotspotDetection';
import DuplicateComplaints from './Components/AdminDashboard/DuplicateComplaints';
import FeedbackManagement from './Components/AdminDashboard/FeedbackManagement';

function App() {
  // Show intro only once per browser session
  const [showIntro, setShowIntro] = useState(() => {
    return !sessionStorage.getItem('scsm_intro_shown');
  });

  const handleIntroComplete = () => {
    sessionStorage.setItem('scsm_intro_shown', 'true');
    setShowIntro(false);
  };

  return (
    <APIProvider>
      <AnimatePresence mode="wait">
        {showIntro ? (
          <SiteIntroScreen key="intro" onComplete={handleIntroComplete} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ minHeight: '100vh' }}
          >
            <Router>
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: { background: '#363636', color: '#fff' },
                  success: { duration: 3000 },
                  error: { duration: 5000, style: { background: '#ef4444' } },
                }}
              />

              <Routes>
                {/* ================= PUBLIC ROUTES ================= */}
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="login" element={<LoginPage />} />
                  <Route path="register" element={<RegisterPage />} />
                  <Route path="submit-complaint" element={<SubmitComplaintPage />} />
                  <Route path="track-complaint" element={<TrackComplaintPage />} />
                  <Route path="forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="reset-password" element={<ResetPasswordPage />} />
                  <Route path="home" element={<Navigate to="/" />} />
                </Route>

                {/* ================= CITIZEN DASHBOARD ================= */}
                <Route path="/citizen" element={<CitizenLayout />}>
                  <Route index element={<Navigate to="dashboard" />} />
                  <Route path="dashboard" element={<CitizenDashboard />} />
                  <Route path="complaints" element={<MyComplaintsPage />} />
                  <Route path="complaints/:id" element={<ComplaintDetailsPage />} />
                  <Route path="feedback/:id" element={<FeedbackPage />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="submit-complaint" element={<SubmitComplaintPage />} />
                  <Route path="track-complaint" element={<TrackComplaintPage />} />
                </Route>

                {/* ================= STAFF DASHBOARD ================= */}
                <Route path="/staff" element={<StaffLayout />}>
                  <Route index element={<Navigate to="dashboard" />} />
                  <Route path="dashboard" element={<StaffDashboard />} />
                  <Route path="department-complaints" element={<DepartmentComplaintsPage />} />
                  <Route path="complaints/:id" element={<StaffComplaintManagement />} />
                  <Route path="profile" element={<StaffProfilePage />} />
                </Route>

                {/* ================= ADMIN DASHBOARD ================= */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="dashboard" />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="complaints" element={<AllComplaintsPage />} />
                  <Route path="complaints/:id" element={<AdminComplaintDetailsPage />} />
                  <Route path="departments" element={<DepartmentManagement />} />
                  <Route path="users" element={<UserManagement />} />
                  <Route path="reports" element={<ReportsAnalytics />} />
                  <Route path="hotspots" element={<HotspotDetection />} />
                  <Route path="duplicate-complaints" element={<DuplicateComplaints />} />
                  <Route path="feedback" element={<FeedbackManagement />} />
                </Route>

                {/* ================= 404 ================= */}
                <Route
                  path="*"
                  element={
                    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                        <p className="text-xl text-gray-600 mb-8">Page not found</p>
                        <a
                          href="/"
                          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all"
                        >
                          Return to Home
                        </a>
                      </div>
                    </div>
                  }
                />
              </Routes>
            </Router>
          </motion.div>
        )}
      </AnimatePresence>
    </APIProvider>
  );
}

export default App;