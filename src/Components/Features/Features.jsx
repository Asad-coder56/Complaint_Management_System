import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaRobot, FaChartLine, FaShieldAlt, FaMobileAlt, 
  FaGlobe, FaMapMarkerAlt, FaBell, FaClock,
  FaChartBar, FaDatabase, FaLock, FaCheckCircle,
  FaBolt, FaCloud, FaServer, FaCogs,
  FaBuilding, FaMap, FaSms, FaCreditCard,
  FaTachometerAlt, FaUsers, FaClipboardCheck
} from 'react-icons/fa';

const FeaturesPage = () => {
  const primaryColor = 'text-blue-600';
  const primaryBg = 'bg-blue-600';
  const primaryHover = 'hover:bg-blue-700';
  const secondaryColor = 'text-emerald-600';
  const accentColor = 'text-amber-500';

  const features = [
    {
      title: 'AI-Powered Classification',
      description: 'Automatically categorize complaints using advanced natural language processing algorithms',
      icon: <FaRobot className="text-2xl" />,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      details: [
        'Smart complaint categorization',
        'Automatic department routing',
        'Duplicate detection system'
      ]
    },
    {
      title: 'Real-Time Tracking',
      description: 'Monitor complaint status with live updates and instant notifications',
      icon: <FaMapMarkerAlt className="text-2xl" />,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      details: [
        'Live status updates',
        'Push notifications',
        'Progress timeline visualization'
      ]
    },
    {
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards with actionable insights and performance metrics',
      icon: <FaChartBar className="text-2xl" />,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
      details: [
        'Performance metrics dashboard',
        'Trend analysis reports',
        'Department performance tracking'
      ]
    },
    {
      title: 'Enterprise Security',
      description: 'Military-grade security protocols with end-to-end encryption',
      icon: <FaShieldAlt className="text-2xl" />,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      details: [
        '256-bit data encryption',
        'Role-based access control',
        'Complete audit logging'
      ]
    },
    {
      title: 'Mobile Accessibility',
      description: 'Full functionality on any device with responsive, mobile-first design',
      icon: <FaMobileAlt className="text-2xl" />,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      details: [
        'Fully responsive design',
        'Mobile-first approach',
        'Offline capabilities'
      ]
    },
    {
      title: 'Multi-language Support',
      description: 'Support for regional languages and comprehensive accessibility features',
      icon: <FaGlobe className="text-2xl" />,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
      details: [
        'Regional language support',
        'Voice input capabilities',
        'Screen reader compatibility'
      ]
    }
  ];

  const keyHighlights = [
    {
      stat: '95%',
      label: 'Classification Accuracy',
      desc: 'AI-powered categorization precision',
      icon: <FaCheckCircle className="text-blue-500" />
    },
    {
      stat: '24h',
      label: 'Avg Response Time',
      desc: 'Faster municipal response',
      icon: <FaClock className="text-emerald-500" />
    },
    {
      stat: '10k+',
      label: 'Complaints Processed',
      desc: 'Proven system reliability',
      icon: <FaClipboardCheck className="text-amber-500" />
    },
    {
      stat: '99.9%',
      label: 'Uptime Guarantee',
      desc: 'Reliable service availability',
      icon: <FaServer className="text-purple-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-8">
              <FaCogs className="text-2xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Enterprise-Grade Features
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Designed for efficiency, built for scale. Our platform combines cutting-edge technology 
              with user-centric design to transform municipal service delivery.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {keyHighlights.map((highlight, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-6 text-center">
                <div className="flex justify-center mb-3">
                  {highlight.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {highlight.stat}
                </div>
                <div className="text-sm font-semibold mb-1">
                  {highlight.label}
                </div>
                <div className="text-xs text-blue-200">
                  {highlight.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Core Platform Features
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every feature is designed to streamline municipal operations and enhance citizen experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <FaCheckCircle className="w-4 h-4 text-emerald-500 mr-3 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Architecture */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Technical Architecture
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built with modern, scalable technologies for enterprise deployment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-xl mb-6 mx-auto">
                <FaBolt className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                High Performance
              </h3>
              <p className="text-gray-600">
                Optimized for handling thousands of concurrent requests with sub-second response times
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 text-emerald-600 rounded-xl mb-6 mx-auto">
                <FaShieldAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Enterprise Security
              </h3>
              <p className="text-gray-600">
                SOC 2 compliant with end-to-end encryption and regular security audits
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-50 text-purple-600 rounded-xl mb-6 mx-auto">
                <FaCloud className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Scalable Infrastructure
              </h3>
              <p className="text-gray-600">
                Cloud-native architecture that scales automatically based on demand
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Integration Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-6 mx-auto">
              <FaCogs className="text-2xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Seamless Integration
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Integrates with existing municipal systems and third-party services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaBuilding className="text-xl" />
              </div>
              <div className="font-semibold">
                Municipal ERP Systems
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaMap className="text-xl" />
              </div>
              <div className="font-semibold">
                GIS Mapping Services
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaSms className="text-xl" />
              </div>
              <div className="font-semibold">
                SMS Gateways
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaCreditCard className="text-xl" />
              </div>
              <div className="font-semibold">
                Payment Processors
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-xl mb-6">
              <FaTachometerAlt className="text-2xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Municipal Services?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join leading municipalities in adopting smart complaint management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
              >
                Start Free Trial
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Request Demo
              </Link>
            </div>
            <div className="mt-8 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <span className="flex items-center">
                <FaCheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                No credit card required
              </span>
              <span className="hidden sm:block">•</span>
              <span className="flex items-center">
                <FaCheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                30-day free trial
              </span>
              <span className="hidden sm:block">•</span>
              <span className="flex items-center">
                <FaCheckCircle className="w-4 h-4 text-emerald-500 mr-2" />
                Full support included
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;