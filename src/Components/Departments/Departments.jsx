import React from 'react';
import { 
  FaTrashAlt, FaWater, FaLightbulb, FaRoad, 
  FaTree, FaBuilding as FaBuildingIcon, FaPhone, 
  FaChartLine, FaUsers, FaClock, FaCheckCircle,
  FaEnvelope, FaMapMarkerAlt, FaCog, FaChartBar,
  FaExclamationTriangle, FaHeadset, FaWrench,
  FaTools, FaCity, FaClipboardList, FaCertificate
} from 'react-icons/fa';

const DepartmentsPage = () => {
  const primaryColor = 'text-blue-600';
  const primaryBg = 'bg-blue-600';
  const primaryHover = 'hover:bg-blue-700';
  const secondaryColor = 'text-emerald-600';
  const accentColor = 'text-amber-500';

  const departments = [
    {
      name: 'Sanitation Department',
      icon: <FaTrashAlt className="text-xl" />,
      description: 'Responsible for waste management, street cleaning, and public hygiene',
      responsibilities: ['Garbage Collection', 'Street Cleaning', 'Waste Management', 'Drainage Maintenance'],
      contact: 'sanitation@municipal.gov.pk',
      phone: '051-123-4567',
      responseTime: '24-48 hours',
      successRate: '92%',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Water Works',
      icon: <FaWater className="text-xl" />,
      description: 'Manages water supply, pipeline systems, and water quality control',
      responsibilities: ['Water Supply', 'Pipeline Maintenance', 'Water Quality Testing', 'Billing Services'],
      contact: 'water@municipal.gov.pk',
      phone: '051-123-4568',
      responseTime: '12-24 hours',
      successRate: '88%',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      name: 'Electricity Department',
      icon: <FaLightbulb className="text-xl" />,
      description: 'Handles street lighting, power distribution, and electrical infrastructure',
      responsibilities: ['Street Lights', 'Power Lines', 'Electrical Maintenance', 'Safety Inspections'],
      contact: 'electricity@municipal.gov.pk',
      phone: '051-123-4569',
      responseTime: '6-12 hours',
      successRate: '95%',
      color: 'from-amber-500 to-amber-600'
    },
    {
      name: 'Infrastructure Department',
      icon: <FaRoad className="text-xl" />,
      description: 'Manages road networks, bridges, and public infrastructure projects',
      responsibilities: ['Road Repair', 'Bridge Maintenance', 'Public Infrastructure', 'Construction Permits'],
      contact: 'infra@municipal.gov.pk',
      phone: '051-123-4570',
      responseTime: '48-72 hours',
      successRate: '85%',
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Parks & Recreation',
      icon: <FaTree className="text-xl" />,
      description: 'Maintains public parks, green spaces, and recreational facilities',
      responsibilities: ['Park Maintenance', 'Public Spaces', 'Greenery Management', 'Playgrounds'],
      contact: 'parks@municipal.gov.pk',
      phone: '051-123-4571',
      responseTime: '72-96 hours',
      successRate: '90%',
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Building Control',
      icon: <FaBuildingIcon className="text-xl" />,
      description: 'Oversees building permits, construction regulations, and safety standards',
      responsibilities: ['Building Permits', 'Construction Monitoring', 'Safety Inspections', 'Zoning Regulations'],
      contact: 'building@municipal.gov.pk',
      phone: '051-123-4572',
      responseTime: '24-48 hours',
      successRate: '87%',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  const stats = [
    { icon: <FaBuildingIcon />, value: '15+', label: 'Active Departments', color: 'text-blue-600' },
    { icon: <FaClock />, value: '18h', label: 'Avg Response Time', color: 'text-emerald-600' },
    { icon: <FaCheckCircle />, value: '94%', label: 'Success Rate', color: 'text-green-600' },
    { icon: <FaChartLine />, value: '10k+', label: 'Complaints Resolved', color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-8 mx-auto">
            <FaCity className="text-2xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Municipal Departments
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Connect directly with specialized municipal departments for efficient issue resolution
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 rounded-xl border border-gray-200 p-4 md:p-6 text-center">
                <div className={`inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 ${stat.color.replace('text-', 'bg-').replace('600', '100')} rounded-lg mb-3`}>
                  <div className={`${stat.color} text-lg md:text-xl`}>{stat.icon}</div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-xl mb-6 mx-auto">
              <FaClipboardList className="text-2xl text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Municipal Departments
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized departments handling specific areas of municipal services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group">
                {/* Header */}
                <div className={`bg-gradient-to-r ${dept.color} p-6 rounded-t-xl`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-white">
                      {dept.icon}
                    </div>
                    <div className="text-white bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                      {dept.successRate} Success
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white">{dept.name}</h3>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 text-sm">
                    {dept.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <FaWrench className="text-blue-500 mr-2" />
                      Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {dept.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <FaCheckCircle className="w-3 h-3 text-emerald-500 mr-3 flex-shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact Info */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <FaPhone className="text-emerald-500 mr-2" />
                      Contact Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <FaEnvelope className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                        <span className="truncate">{dept.contact}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <FaPhone className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                        <span>{dept.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-sm text-gray-700">
                        <FaClock className="w-4 h-4 text-amber-500 mr-2" />
                        <span>Avg. Response</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{dept.responseTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-700">
                        <FaCheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        <span>Resolution Rate</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{dept.successRate}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-6 mx-auto">
              <FaChartBar className="text-2xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Department Performance
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Track and compare performance metrics across all municipal departments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaCertificate className="text-xl" />
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Quality Standards</h3>
              <p className="text-center text-blue-100 text-sm">
                All departments follow ISO-certified quality standards for service delivery
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaCog className="text-xl" />
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Process Optimization</h3>
              <p className="text-center text-blue-100 text-sm">
                Continuous process improvement for faster response and resolution times
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-8">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg mb-4 mx-auto">
                <FaTools className="text-xl" />
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Technical Expertise</h3>
              <p className="text-center text-blue-100 text-sm">
                Trained professionals with specialized skills for each municipal service area
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-200 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/3 mb-6 md:mb-0">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-xl mb-4">
                  <FaExclamationTriangle className="text-2xl text-red-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Emergency Services</h3>
                <p className="text-gray-600 text-sm">
                  For urgent municipal emergencies requiring immediate attention
                </p>
              </div>
              
              <div className="md:w-2/3 md:pl-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <div className="flex items-center mb-4">
                      <FaHeadset className="text-red-500 text-xl mr-3" />
                      <h4 className="font-bold text-gray-900">Emergency Hotline</h4>
                    </div>
                    <a href="tel:0511234000" className="text-2xl font-bold text-red-600 hover:text-red-700 block mb-2">
                      051-123-4000
                    </a>
                    <p className="text-gray-500 text-sm">Available 24/7 for emergency situations</p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <div className="flex items-center mb-4">
                      <FaMapMarkerAlt className="text-blue-500 text-xl mr-3" />
                      <h4 className="font-bold text-gray-900">Control Center</h4>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">051-123-4001</div>
                    <p className="text-gray-500 text-sm">Municipal Emergency Control Center</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentsPage;