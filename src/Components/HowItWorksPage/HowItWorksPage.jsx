import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUserPlus, FaPaperPlane, FaRobot, FaEye, 
  FaCheckCircle, FaStar, FaDesktop, 
  FaMapMarkerAlt, FaBell, FaChartLine,
  FaClipboardCheck, FaCog, FaUsers, FaCommentAlt,
  FaStepForward, FaBuilding, FaPhoneAlt, FaRoute
} from 'react-icons/fa';

const HowItWorksPage = () => {
  const primaryColor = 'text-blue-600';
  const primaryBg = 'bg-blue-600';
  const primaryHover = 'hover:bg-blue-700';
  const secondaryColor = 'text-emerald-600';
  const accentColor = 'text-amber-500';

  const steps = [
    {
      number: '01',
      title: 'Account Registration',
      description: 'Create your verified citizen account with secure authentication',
      icon: <FaUserPlus className="text-xl" />,
      details: ['Mobile number verification', 'Email confirmation', 'Profile setup'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '02',
      title: 'Complaint Submission',
      description: 'Report municipal issues with detailed information and evidence',
      icon: <FaPaperPlane className="text-xl" />,
      details: ['Upload photos as evidence', 'Pin location on interactive map', 'Add detailed description'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      number: '03',
      title: 'AI Processing',
      description: 'Our AI system analyzes and categorizes your complaint automatically',
      icon: <FaRobot className="text-xl" />,
      details: ['Smart categorization', 'Duplicate detection', 'Priority level assignment'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: '04',
      title: 'Track Progress',
      description: 'Monitor real-time updates and status changes on your complaint',
      icon: <FaEye className="text-xl" />,
      details: ['Live status updates', 'Department assignment details', 'Estimated resolution time'],
      color: 'from-amber-500 to-amber-600'
    },
    {
      number: '05',
      title: 'Issue Resolution',
      description: 'Municipal department processes and resolves the reported issue',
      icon: <FaCheckCircle className="text-xl" />,
      details: ['Field inspection by staff', 'Work completion', 'Quality verification'],
      color: 'from-green-500 to-green-600'
    },
    {
      number: '06',
      title: 'Feedback & Review',
      description: 'Rate the service quality and provide valuable feedback',
      icon: <FaStar className="text-xl" />,
      details: ['Satisfaction rating system', 'Detailed comments/suggestions', 'Issue closure confirmation'],
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  const platforms = [
    {
      title: 'Web Dashboard',
      description: 'Comprehensive dashboard with advanced analytics and reporting tools',
      icon: <FaDesktop className="text-3xl" />,
      color: 'bg-blue-50 text-blue-600',
      features: ['Advanced analytics', 'Export reports', 'Multi-user access']
    },
    {
      title: 'Mobile Responsive',
      description: 'Fully responsive interface optimized for all mobile devices',
      icon: <FaPhoneAlt className="text-3xl" />,
      color: 'bg-emerald-50 text-emerald-600',
      features: ['Touch-friendly design', 'Mobile notifications', 'GPS integration']
    },
    {
      title: 'Admin Portal',
      description: 'Municipal staff interface for efficient complaint management',
      icon: <FaChartLine className="text-3xl" />,
      color: 'bg-purple-50 text-purple-600',
      features: ['Staff management', 'Performance tracking', 'Bulk operations']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-8 mx-auto">
            <FaRoute className="text-2xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            How The System Works
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            A transparent, step-by-step process from complaint submission to resolution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/submit-complaint"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <FaPaperPlane className="mr-2" />
              Submit Complaint
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-lg hover:bg-white/30 transition-colors"
            >
              <FaUserPlus className="mr-2" />
              Register Now
            </Link>
          </div>
        </div>
      </div>

      {/* Process Steps */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-xl mb-6 mx-auto">
              <FaStepForward className="text-2xl text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Complaint Resolution Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these six simple steps from reporting to resolution
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 md:left-8 md:translate-x-0">
                  <div className={`bg-gradient-to-r ${step.color} w-10 h-10 text-white rounded-full flex items-center justify-center text-sm font-bold`}>
                    {step.number}
                  </div>
                </div>
                
                {/* Icon */}
                <div className="text-center mb-6 mt-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} text-white rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                    {step.icon}
                  </div>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-center mb-6">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <FaCheckCircle className="w-4 h-4 text-emerald-500 mr-3 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platforms Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 rounded-xl mb-6 mx-auto">
              <FaDesktop className="text-2xl text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Available Platforms
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access our system from any device with consistent experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {platforms.map((platform, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${platform.color} rounded-xl mb-6 mx-auto`}>
                  {platform.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {platform.title}
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  {platform.description}
                </p>
                <div className="space-y-2">
                  {platform.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-6 mx-auto">
              <FaClipboardCheck className="text-2xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Key Benefits
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Experience the advantages of our streamlined complaint management system
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaUsers className="text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-3">For Citizens</h3>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Easy complaint submission
                </li>
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Real-time tracking
                </li>
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Faster resolution times
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaBuilding className="text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-3">For Municipal Staff</h3>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Efficient complaint routing
                </li>
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Performance analytics
                </li>
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Resource optimization
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8 text-center hover:bg-white/20 transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaCommentAlt className="text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-3">For Municipalities</h3>
              <ul className="space-y-2 text-left">
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Improved citizen satisfaction
                </li>
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Data-driven decision making
                </li>
                <li className="flex items-center text-sm">
                  <FaCheckCircle className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  Transparent governance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-xl mb-6">
              <FaCog className="text-2xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Start Your Complaint Journey Today
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of citizens who have experienced faster, more transparent municipal services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/submit-complaint"
                className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                <FaPaperPlane className="mr-2" />
                Submit First Complaint
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FaUserPlus className="mr-2" />
                Create Account
              </Link>
            </div>
            <div className="mt-8 text-sm text-gray-500">
              <p>No registration required for submitting complaints</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;