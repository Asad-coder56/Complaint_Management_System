import React from 'react';
import { 
  FaUsers, FaShieldAlt, FaChartLine, FaMobileAlt, FaClock, FaHeadset,
  FaGraduationCap, FaUniversity, FaCode, FaDatabase, FaBrain, FaServer,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaUserTie,
  FaCheckCircle, FaExclamationTriangle, FaQuestionCircle, FaInfoCircle
} from 'react-icons/fa';

const AboutPage = () => {
  const team = [
    { name: 'Hamza Mehmood', role: 'Project Lead', id: 'BSE-F22-M30' },
    { name: 'Syed Ali Muhammad', role: 'Backend Developer', id: 'BSE-F22-M06' },
    { name: 'Shoaib Iqbal', role: 'Frontend Developer', id: 'BSE-F22-M21' }
  ];

  const features = [
    { icon: <FaShieldAlt />, title: 'AI-Powered', desc: 'Smart categorization and fraud detection' },
    { icon: <FaChartLine />, title: 'Real-time Tracking', desc: 'Live updates on complaint status' },
    { icon: <FaMobileAlt />, title: 'Mobile Friendly', desc: 'Accessible on all devices' },
    { icon: <FaClock />, title: '24/7 Service', desc: 'Always available for citizens' },
    { icon: <FaHeadset />, title: 'Multi-channel Support', desc: 'Email and notification alerts' },
    { icon: <FaUsers />, title: 'Community Driven', desc: 'Built for citizens, by citizens' }
  ];

  const techStack = [
    { name: 'React.js', icon: <FaCode />, color: 'bg-blue-50 text-blue-600' },
    { name: 'Node.js', icon: <FaServer />, color: 'bg-green-50 text-green-600' },
    { name: 'MongoDB', icon: <FaDatabase />, color: 'bg-emerald-50 text-emerald-600' },
    { name: 'TensorFlow.js', icon: <FaBrain />, color: 'bg-orange-50 text-orange-600' },
    { name: 'Express.js', icon: <FaServer />, color: 'bg-gray-50 text-gray-600' },
    { name: 'REST APIs', icon: <FaCode />, color: 'bg-purple-50 text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Matching Contact Page */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-8 mx-auto">
            <FaUniversity className="text-2xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Smart Complaint Management System
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            A revolutionary platform connecting citizens with municipal services through 
            AI-powered technology and seamless digital experience.
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { number: '10,000+', label: 'Complaints Resolved', color: 'bg-blue-50 text-blue-600 hover:bg-blue-100' },
              { number: '24/7', label: 'Support Available', color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' },
              { number: 'AI-Powered', label: 'Smart Detection', color: 'bg-amber-50 text-amber-600 hover:bg-amber-100' },
              { number: '100%', label: 'Citizen Satisfaction', color: 'bg-purple-50 text-purple-600 hover:bg-purple-100' }
            ].map((stat, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors ${stat.color}`}
              >
                <div className="text-2xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm text-center">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision - Using Contact Page Card Style */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:border-blue-300 hover:shadow-md transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center text-2xl mr-4">
                <FaShieldAlt />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To empower citizens by providing a transparent, efficient, and accessible platform 
              for reporting municipal issues, while enabling government authorities to deliver 
              better public services through data-driven insights and automated workflows.
            </p>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:border-blue-300 hover:shadow-md transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-100 text-emerald-600 w-14 h-14 rounded-xl flex items-center justify-center text-2xl mr-4">
                <FaChartLine />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To become the leading digital platform for citizen-government engagement, 
              transforming municipal service delivery through innovation, transparency, 
              and community participation across Pakistan.
            </p>
          </div>
        </div>
      </div>

      {/* Features - Using Contact Page Style */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-xl mb-6">
              <FaCheckCircle className="text-2xl text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advanced features designed to enhance citizen experience and streamline municipal services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-md transition-all duration-300">
                <div className={`bg-gradient-to-r from-blue-500 to-blue-600 w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Development Team - Enhanced with Contact Page Style */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-xl mb-6">
            <FaUsers className="text-2xl text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Development Team</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Meet the talented team behind the Smart Complaint Management System
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 text-center hover:border-blue-300 hover:shadow-md transition-all duration-300">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-3">{member.role}</p>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-600 text-sm">Student ID: {member.id}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack - Enhanced */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6">
              <FaCode className="text-2xl text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Technology Stack</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Modern technologies powering our innovative platform
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((tech, index) => (
              <div key={index} className={`rounded-xl p-4 flex flex-col items-center justify-center ${tech.color}`}>
                <div className="text-2xl mb-2">{tech.icon}</div>
                <div className="font-medium text-center">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section - Like Contact Page */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-xl mb-6">
              <FaQuestionCircle className="text-2xl text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Common questions about our platform and services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">How does the AI categorization work?</h4>
                <p className="text-gray-600 text-sm">Our AI analyzes complaint descriptions and automatically categorizes them into relevant municipal departments for faster processing.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">Is my personal information secure?</h4>
                <p className="text-gray-600 text-sm">Yes, we use end-to-end encryption and comply with data protection regulations to ensure your information remains confidential.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">Can I track multiple complaints?</h4>
                <p className="text-gray-600 text-sm">Yes, registered users can track multiple complaints simultaneously through their dashboard with real-time updates.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">Is the platform available nationwide?</h4>
                <p className="text-gray-600 text-sm">Currently launched in major cities, with plans for nationwide expansion in the coming months.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* University Info - Enhanced */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 text-white">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/5 mb-8 md:mb-0">
              <div className="flex items-center">
                <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mr-5">
                  <FaGraduationCap />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">University of Mianwali</h2>
                  <p className="text-blue-100 mt-2">Bachelor of Software Engineering</p>
                </div>
              </div>
            </div>
            
            <div className="md:w-3/5">
              <p className="text-lg">
                This project is developed as part of the academic requirements for the 
                Bachelor of Software Engineering program, under the guidance of our 
                esteemed faculty members.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info - Enhanced */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-xl backdrop-blur-sm mb-6 mx-auto">
              <FaPaperPlane className="text-2xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Get in touch with us for more information about the project
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center mb-4">
                <FaUniversity className="text-xl mr-3 text-blue-300" />
                <h3 className="text-xl font-semibold">University</h3>
              </div>
              <p className="text-gray-300">University of Mianwali</p>
              <p className="text-gray-300">Mianwali, Punjab, Pakistan</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center mb-4">
                <FaUserTie className="text-xl mr-3 text-emerald-300" />
                <h3 className="text-xl font-semibold">Supervisor</h3>
              </div>
              <p className="text-gray-300">To be assigned</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center mb-4">
                <FaEnvelope className="text-xl mr-3 text-amber-300" />
                <h3 className="text-xl font-semibold">Email</h3>
              </div>
              <p className="text-gray-300">scms@uom.edu.pk</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;