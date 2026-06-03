import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAPI } from '../Context/AuthContext';
import { motion, useInView } from 'framer-motion';
import {
  FaExclamationTriangle,
  FaSearch,
  FaBell,
  FaChartLine,
  FaShieldAlt,
  FaUsers,
  FaBuilding,
  FaRobot,
  FaLock,
  FaClock,
  FaCheckCircle,
  FaPaperPlane,
  FaUniversity,
  FaUserFriends,
  FaChartBar,
  FaFilter,
  FaRoute,
  FaEye,
  FaStar,
  FaCertificate,
  FaChartPie,
  FaServer,
  FaCode,
  FaNetworkWired,
  FaLightbulb,
  FaCity,
  FaTachometerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaGraduationCap
} from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiTensorflow, SiExpress, SiTailwindcss } from 'react-icons/si';

// Animated counter component
const AnimatedCounter = ({ end, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const num = parseInt(end) || 0;
    if (num === 0) { setCount(0); return; }
    const duration = 2000;
    const steps = 60;
    const increment = num / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [end, isInView]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

// Fade-in section wrapper
const FadeInSection = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const HomePage = () => {
  const { getPublicStats, getPublicDepartments } = useAPI();
  const [stats, setStats] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, deptsData] = await Promise.all([
          getPublicStats(),
          getPublicDepartments()
        ]);
        setStats(statsData);
        setDepartments(deptsData || []);
      } catch (err) {
        console.error('Failed to fetch public data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const features = [
    { icon: <FaExclamationTriangle />, title: 'Complaint Submission', description: 'Submit municipal issues with detailed descriptions, evidence, and location data for quick resolution.' },
    { icon: <FaRobot />, title: 'AI Categorization', description: 'Intelligent NLP-powered routing and categorization to the most relevant municipal departments.' },
    { icon: <FaSearch />, title: 'Real-time Tracking', description: 'Monitor your complaint progress with detailed status updates at every stage of resolution.' },
    { icon: <FaBell />, title: 'Automated Alerts', description: 'Instant email notifications keep you informed of every status change and update.' },
    { icon: <FaFilter />, title: 'Duplicate Detection', description: 'AI-powered duplicate complaint identification to streamline processing and avoid redundancy.' },
    { icon: <FaRoute />, title: 'Smart Routing', description: 'Automatic routing to appropriate municipal departments based on AI analysis.' },
    { icon: <FaChartBar />, title: 'Analytics Dashboard', description: 'Comprehensive performance monitoring, hotspot detection, and analytics for authorities.' },
    { icon: <FaLock />, title: 'Enterprise Security', description: 'Secure platform with encrypted data, JWT authentication, and role-based access control.' }
  ];

  const howItWorks = [
    { step: '01', title: 'Register Account', description: 'Create your verified citizen account in seconds', icon: <FaUserFriends /> },
    { step: '02', title: 'Submit Complaint', description: 'Describe the issue with evidence and location', icon: <FaPaperPlane /> },
    { step: '03', title: 'AI Processing', description: 'System categorizes and routes automatically', icon: <FaRobot /> },
    { step: '04', title: 'Track Progress', description: 'Monitor real-time status updates', icon: <FaEye /> },
    { step: '05', title: 'Resolution', description: 'Department resolves the issue', icon: <FaCheckCircle /> },
    { step: '06', title: 'Feedback', description: 'Rate the service quality', icon: <FaStar /> }
  ];

  const technologies = [
    { name: 'React', icon: <SiReact />, gradient: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', icon: <SiNodedotjs />, gradient: 'from-green-400 to-emerald-600' },
    { name: 'MongoDB', icon: <SiMongodb />, gradient: 'from-green-500 to-green-700' },
    { name: 'TensorFlow', icon: <SiTensorflow />, gradient: 'from-orange-400 to-orange-600' },
    { name: 'Express', icon: <SiExpress />, gradient: 'from-gray-400 to-gray-600' },
    { name: 'Tailwind', icon: <SiTailwindcss />, gradient: 'from-sky-400 to-cyan-600' }
  ];

  const benefits = [
    {
      category: 'For Citizens',
      icon: <FaUsers />,
      gradient: 'from-blue-500 to-indigo-600',
      items: ['Simplified complaint submission', 'Transparent tracking system', 'Faster resolution times', '24/7 accessibility']
    },
    {
      category: 'Municipal Staff',
      icon: <FaBuilding />,
      gradient: 'from-emerald-500 to-teal-600',
      items: ['Automated complaint routing', 'Performance analytics', 'Reduced manual processing', 'Efficient resource allocation']
    },
    {
      category: 'Community Impact',
      icon: <FaCity />,
      gradient: 'from-purple-500 to-indigo-600',
      items: ['Improved infrastructure', 'Increased satisfaction', 'Data-driven planning', 'Transparent governance']
    }
  ];

  const teamMembers = [
    { name: 'Hamza Mehmood', role: 'Project Lead & Full Stack Developer', id: 'BSE-F22-M30', contribution: 'System Architecture & Backend' },
    { name: 'Syed Ali Muhammad', role: 'Backend & AI Specialist', id: 'BSE-F22-M06', contribution: 'AI Integration & APIs' },
    { name: 'Shoaib Iqbal', role: 'Frontend & UI/UX Designer', id: 'BSE-F22-M21', contribution: 'Interface Design & Development' }
  ];

  const deptIcons = {
    'Sanitation': FaBuilding,
    'Water': FaBuilding,
    'Electricity': FaLightbulb,
    'Roads': FaRoute,
    'Health': FaShieldAlt,
    'Parks': FaCity,
  };

  const getDeptIcon = (name) => {
    for (const [key, Icon] of Object.entries(deptIcons)) {
      if (name?.toLowerCase().includes(key.toLowerCase())) return <Icon />;
    }
    return <FaBuilding />;
  };

  // Skeleton loader
  const StatSkeleton = () => (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 animate-pulse">
      <div className="w-12 h-12 bg-white/10 rounded-xl mb-4"></div>
      <div className="h-8 bg-white/10 rounded-lg w-20 mb-2"></div>
      <div className="h-4 bg-white/10 rounded w-28"></div>
    </div>
  );

  const statsDisplay = [
    { icon: <FaExclamationTriangle />, value: stats?.totalComplaints || 0, label: 'Total Complaints', suffix: '', gradient: 'from-blue-400 to-blue-600' },
    { icon: <FaCheckCircle />, value: stats?.resolvedComplaints || 0, label: 'Complaints Resolved', suffix: '', gradient: 'from-emerald-400 to-emerald-600' },
    { icon: <FaUsers />, value: stats?.totalUsers || 0, label: 'Registered Citizens', suffix: '', gradient: 'from-violet-400 to-violet-600' },
    { icon: <FaBuilding />, value: stats?.totalDepartments || 0, label: 'Departments', suffix: '', gradient: 'from-amber-400 to-amber-600' },
    { icon: <FaClock />, value: stats?.avgResponseTime || 'N/A', label: 'Avg Response Time', isText: true, gradient: 'from-rose-400 to-rose-600' },
    { icon: <FaRobot />, value: stats?.aiAccuracy || 'N/A', label: 'AI Accuracy', isText: true, gradient: 'from-indigo-400 to-indigo-600' }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* ===================== HERO SECTION ===================== */}
      <section id="hero" className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-full blur-3xl"></div>
          {/* Grid pattern overlay */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 md:py-10 lg:py-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              AI-Powered Municipal Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight"
            >
              Smart Complaint{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Management System
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl text-blue-100/80 mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Bridging citizens and municipal authorities with AI-powered complaint resolution,
              real-time tracking, and data-driven governance for smarter cities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/submit-complaint"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/25 w-full sm:w-auto"
              >
                <FaExclamationTriangle className="mr-3" />
                Report an Issue
                <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/track-complaint"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
              >
                <FaSearch className="mr-3" />
                Track Complaint
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-12 flex items-center justify-center gap-2 text-sm text-blue-200/60"
            >
              <FaUniversity />
              <span>University of Mianwali • Final Year Project 2024</span>
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,60 1440,80 L1440,120 L0,120 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ===================== LIVE STATS SECTION ===================== */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-4">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                Live Platform Metrics
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Real-Time System Statistics
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                All data shown is pulled directly from our database — no dummy numbers
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {loading ? (
              Array(6).fill(0).map((_, i) => <StatSkeleton key={i} />)
            ) : (
              statsDisplay.map((stat, index) => (
                <FadeInSection key={index} delay={index * 0.1}>
                  <div className="group relative bg-white rounded-2xl p-5 md:p-6 border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-500 h-full">
                    <div className={`inline-flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.gradient} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-lg">{stat.icon}</span>
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                      {stat.isText ? stat.value : <AnimatedCounter end={stat.value} suffix={stat.suffix} />}
                    </div>
                    <div className="text-xs md:text-sm text-gray-500 font-medium">{stat.label}</div>
                  </div>
                </FadeInSection>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ===================== FEATURES SECTION ===================== */}
      <section id="features" className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold mb-4">
                <FaTachometerAlt />
                Platform Capabilities
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Comprehensive Feature Set
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Designed to streamline municipal operations and enhance citizen experience
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {features.map((feature, index) => (
              <FadeInSection key={index} delay={index * 0.07}>
                <div className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:border-transparent hover:shadow-2xl transition-all duration-500 h-full overflow-hidden">
                  {/* Hover gradient bg */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                  <div className="relative">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-xl mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 text-xl">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section id="how-it-works" className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-4">
                <FaRoute />
                Process Flow
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How The System Works
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Streamlined process from complaint submission to resolution
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {howItWorks.map((step, index) => (
              <FadeInSection key={index} delay={index * 0.1}>
                <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl p-6 md:p-8 border border-gray-100 hover:border-blue-200 transition-all duration-500 h-full">
                  {/* Step number badge */}
                  <div className="absolute -top-4 left-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-lg flex items-center justify-center text-sm font-bold shadow-lg shadow-blue-500/30">
                      {step.step}
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-xl mb-4 text-xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {step.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== DEPARTMENTS (REAL DATA) ===================== */}
      <section id="departments" className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold mb-4">
                <FaBuilding />
                Municipal Departments
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Departments We Serve
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Real departments registered in our system, dynamically loaded from the database
              </p>
            </div>
          </FadeInSection>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array(3).fill(0).map((_, i) => (
                <div key={i} className="bg-gray-50 rounded-2xl p-6 animate-pulse">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4"></div>
                  <div className="h-5 bg-gray-200 rounded-lg w-32 mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                </div>
              ))}
            </div>
          ) : departments.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {departments.map((dept, index) => (
                <FadeInSection key={dept._id || index} delay={index * 0.1}>
                  <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 p-6 hover:border-emerald-200 hover:shadow-xl transition-all duration-500 h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl flex items-center justify-center mr-4 text-emerald-600 text-xl group-hover:from-emerald-500 group-hover:to-teal-500 group-hover:text-white transition-all duration-300">
                        {getDeptIcon(dept.name)}
                      </div>
                      <div>
                        <h3 className="text-base md:text-lg font-bold text-gray-900">{dept.name}</h3>
                        {dept.category && (
                          <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full">
                            {dept.category}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{dept.description || 'Municipal department registered in the system.'}</p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          ) : (
            <FadeInSection>
              <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <FaBuilding className="text-4xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-400 font-medium">No departments registered yet</p>
                <p className="text-sm text-gray-400 mt-1">Departments will appear here once added by an admin</p>
              </div>
            </FadeInSection>
          )}
        </div>
      </section>

      {/* ===================== ABOUT SECTION ===================== */}
      <section id="about" className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <FadeInSection>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-6">
                  <FaUniversity />
                  University Project
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  About The Project
                </h2>
                <div className="space-y-5">
                  <p className="text-gray-600 leading-relaxed">
                    The <strong className="text-blue-600">Smart Complaint Management System</strong> is a comprehensive web platform developed as a final year project by Software Engineering students at the University of Mianwali.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    This system addresses critical challenges in municipal service delivery by providing an efficient, transparent, and user-friendly interface for citizens to report issues and track their resolution in real-time.
                  </p>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                    <div className="flex items-start">
                      <FaLightbulb className="text-amber-500 text-xl mt-1 mr-4 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Project Innovation</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Integration of AI-powered classification and routing systems using NLP to optimize municipal workflow efficiency and reduce response times.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5">
                  <h3 className="text-xl font-bold text-white">Development Team</h3>
                  <p className="text-blue-100 text-sm mt-1">BSE Final Year Project 2024</p>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {teamMembers.map((member, index) => (
                      <div key={index} className="group flex items-start p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-all duration-300 border border-transparent hover:border-blue-100">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">
                            {member.name.charAt(0)}
                          </div>
                        </div>
                        <div className="ml-4 flex-1 min-w-0">
                          <h4 className="font-bold text-gray-900 text-sm">{member.name}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">{member.role}</p>
                          <p className="text-xs text-gray-400 mt-1">{member.contribution}</p>
                          <div className="mt-1.5 text-xs text-blue-600 font-mono font-medium">{member.id}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ===================== CONTACT SECTION ===================== */}
      <section id="contact" className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-4">
                <FaPhoneAlt />
                Get in Touch
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Contact Us
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Have questions or need assistance? Reach out to our team.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <FadeInSection>
              <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 border border-blue-100 h-full">
                <h3 className="text-xl font-bold text-gray-900 mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <FaEnvelope className="text-blue-600 text-lg" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Email</p>
                      <a href="mailto:kamalasad57@gmail.com" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                        kamalasad57@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <FaMapMarkerAlt className="text-blue-600 text-lg" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Address</p>
                      <p className="text-sm text-gray-500">University of Mianwali, Mianwali, Punjab, Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <FaUniversity className="text-blue-600 text-lg" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Institution</p>
                      <p className="text-sm text-gray-500">Department of Software Engineering</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.15}>
              <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-lg h-full">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Send a Message</h3>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        id="contact-name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all bg-gray-50 focus:bg-white"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        id="contact-email"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all bg-gray-50 focus:bg-white"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                      <textarea
                        id="contact-message"
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all bg-gray-50 focus:bg-white resize-none"
                        placeholder="Your message..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transform hover:-translate-y-0.5"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <FaPaperPlane />
                        Send Message
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ===================== BENEFITS SECTION ===================== */}
      <section className="py-16 sm:py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-semibold mb-4">
                <FaChartPie />
                Key Benefits
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Value For Every Stakeholder
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Delivering measurable value to all stakeholders in municipal governance
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <FadeInSection key={index} delay={index * 0.15}>
                <div className="group bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-xl transition-all duration-500 h-full">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} text-white mb-5 text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.category}</h3>
                  <ul className="space-y-3">
                    {benefit.items.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <FaCheckCircle className="text-emerald-500 mt-0.5 mr-3 flex-shrink-0 text-sm" />
                        <span className="text-sm text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== TECHNOLOGY STACK ===================== */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-4">
                <FaCode />
                Technology Stack
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Built With Modern Technologies
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Leveraging cutting-edge tools for optimal performance and scalability
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6 mb-14">
            {technologies.map((tech, index) => (
              <FadeInSection key={index} delay={index * 0.08}>
                <div className="group">
                  <div className={`bg-gradient-to-br ${tech.gradient} rounded-2xl p-5 md:p-6 text-center transform transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl h-full flex flex-col items-center justify-center`}>
                    <div className="text-3xl md:text-4xl mb-3 text-white">{tech.icon}</div>
                    <div className="font-bold text-sm md:text-base">{tech.name}</div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {[
              { icon: <FaShieldAlt />, title: 'Security Features', color: 'emerald', items: ['End-to-end encryption', 'JWT authentication', 'Role-based access control', 'Audit logging'] },
              { icon: <FaServer />, title: 'System Architecture', color: 'blue', items: ['Microservices-based', 'RESTful APIs', 'Real-time updates', 'Cloud-native'] },
              { icon: <FaNetworkWired />, title: 'AI Capabilities', color: 'purple', items: ['NLP classification', 'Pattern recognition', 'Predictive analytics', 'Duplicate detection'] }
            ].map((card, index) => (
              <FadeInSection key={index} delay={index * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  <div className={`text-${card.color}-400 text-2xl md:text-3xl mb-4`}>{card.icon}</div>
                  <h3 className="text-lg md:text-xl font-bold mb-4">{card.title}</h3>
                  <ul className="space-y-2">
                    {card.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-300">
                        <div className={`w-2 h-2 bg-${card.color}-400 rounded-full mr-3 flex-shrink-0`}></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl backdrop-blur-sm mb-8">
              <FaCertificate className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
              Experience Efficient Municipal Services
            </h2>
            <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
              Join citizens and municipal staff using our platform for better governance and faster issue resolution
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-xl bg-white text-blue-600 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg"
              >
                <FaGraduationCap className="mr-3" />
                Get Started Free
                <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/track-complaint"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-xl bg-transparent border-2 border-white/40 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
              >
                <FaSearch className="mr-3" />
                Track a Complaint
              </Link>
            </div>

            <div className="pt-8 border-t border-white/20">
              <div className="flex flex-col md:flex-row items-center justify-between text-sm gap-3">
                <div className="flex items-center gap-2">
                  <FaUniversity />
                  <span>University of Mianwali — Department of Software Engineering</span>
                </div>
                <div className="text-white/60 text-xs">
                  Final Year Project 2024 • <span className="font-mono">BSE-F22-M30, BSE-F22-M06, BSE-F22-M21</span>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default HomePage;