import React, { useState } from 'react';
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaPaperPlane, FaHeadset, FaBuilding, FaUser,
  FaCheckCircle, FaExclamationTriangle, FaQuestionCircle,
  FaInfoCircle, FaComments, FaGlobe, FaShieldAlt,
  FaUserTie, FaClipboard, FaRegCalendarAlt
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    error: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, submitted: false, error: false });

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setFormStatus({ submitting: false, submitted: true, error: false });
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormStatus({ submitting: false, submitted: false, error: false });
      }, 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const primaryColor = 'text-blue-600';
  const primaryBg = 'bg-blue-600';
  const primaryHover = 'hover:bg-blue-700';
  const secondaryColor = 'text-emerald-600';
  const accentColor = 'text-amber-500';

  const contactInfo = [
    {
      icon: <FaPhone className="text-xl" />,
      title: 'Contact Numbers',
      details: ['General: 051-123-4567', 'Complaints: 051-123-4568', 'Emergency: 051-123-4000'],
      color: 'from-blue-500 to-blue-600',
      description: 'Call us during business hours'
    },
    {
      icon: <FaEnvelope className="text-xl" />,
      title: 'Email Addresses',
      details: ['General: info@scms.gov.pk', 'Support: support@scms.gov.pk', 'Complaints: complaints@scms.gov.pk'],
      color: 'from-emerald-500 to-emerald-600',
      description: 'Response within 24 hours'
    },
    {
      icon: <FaMapMarkerAlt className="text-xl" />,
      title: 'Office Address',
      details: ['Municipal Corporation Building', 'Sector G-8/4, Islamabad', 'Capital Territory, Pakistan'],
      color: 'from-purple-500 to-purple-600',
      description: 'Visit our main office'
    },
    {
      icon: <FaClock className="text-xl" />,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 5:00 PM', 'Saturday: 9:00 AM - 1:00 PM', 'Sunday: Closed'],
      color: 'from-amber-500 to-amber-600',
      description: 'Except public holidays'
    }
  ];

  const quickLinks = [
    {
      title: 'Submit Complaint',
      description: 'Report a municipal issue',
      icon: <FaClipboard className="text-lg" />,
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100'
    },
    {
      title: 'Track Complaint',
      description: 'Check status of your complaint',
      icon: <FaQuestionCircle className="text-lg" />,
      color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
    },
    {
      title: 'FAQs',
      description: 'Frequently asked questions',
      icon: <FaInfoCircle className="text-lg" />,
      color: 'bg-amber-50 text-amber-600 hover:bg-amber-100'
    },
    {
      title: 'Schedule Meeting',
      description: 'Book appointment with staff',
      icon: <FaRegCalendarAlt className="text-lg" />,
      color: 'bg-purple-50 text-purple-600 hover:bg-purple-100'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm mb-8 mx-auto">
            <FaComments className="text-2xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Get in touch with our municipal support team. We're here to help with your queries and concerns.
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickLinks.map((link, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors ${link.color}`}
              >
                <div className="mb-2">
                  {link.icon}
                </div>
                <div className="text-sm font-semibold text-center mb-1">
                  {link.title}
                </div>
                <div className="text-xs text-gray-600 text-center">
                  {link.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-600">
                Reach out to us through any of these channels. Our team is ready to assist you.
              </p>
            </div>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start">
                    <div className={`bg-gradient-to-r ${info.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mr-4 flex-shrink-0`}>
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                      <p className="text-sm text-gray-500 mb-4">{info.description}</p>
                      <ul className="space-y-2">
                        {info.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-700">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 flex-shrink-0"></div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Information */}
            <div className="mt-8 bg-blue-50 rounded-xl border border-blue-200 p-6">
              <div className="flex items-center mb-4">
                <FaShieldAlt className="text-blue-600 text-xl mr-3" />
                <h3 className="text-lg font-bold text-gray-900">Security & Privacy</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                All communications are encrypted and protected. Your information is secure with us.
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <FaGlobe className="w-4 h-4 mr-2" />
                <span>ISO 27001 Certified • GDPR Compliant</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 text-blue-600 w-14 h-14 rounded-xl flex items-center justify-center text-2xl mr-4">
                  <FaPaperPlane />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Send Us a Message</h2>
                  <p className="text-gray-600">We typically respond within 24 hours</p>
                </div>
              </div>

              {formStatus.submitted && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg"
                >
                  <div className="flex items-center">
                    <FaCheckCircle className="text-emerald-600 text-xl mr-3" />
                    <div>
                      <p className="font-medium text-emerald-900">Message sent successfully!</p>
                      <p className="text-emerald-700 text-sm mt-1">We'll get back to you soon.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaUser className="inline mr-2 text-gray-400" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaEnvelope className="inline mr-2 text-gray-400" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaBuilding className="inline mr-2 text-gray-400" />
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="What is your query about?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Please provide detailed information about your query..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus.submitting}
                className={`w-full bg-blue-600 text-white font-semibold py-3.5 px-6 rounded-lg hover:bg-blue-700 transition-colors ${formStatus.submitting ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                {formStatus.submitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <FaPaperPlane className="mr-2" />
                    Send Message
                  </span>
                )}
              </button>
            </form>

            {/* Department Contacts */}
            <div className="mt-8 border-t border-gray-200 pt-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Department Contacts</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-700">
                    <FaUserTie className="w-4 h-4 text-blue-500 mr-2" />
                    Sanitation Department
                  </span>
                  <span className="text-blue-600 font-medium">051-123-4501</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-700">
                    <FaUserTie className="w-4 h-4 text-emerald-500 mr-2" />
                    Water Works
                  </span>
                  <span className="text-blue-600 font-medium">051-123-4502</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-700">
                    <FaUserTie className="w-4 h-4 text-amber-500 mr-2" />
                    Electricity Department
                  </span>
                  <span className="text-blue-600 font-medium">051-123-4503</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border-t border-red-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/5 mb-6 md:mb-0">
              <div className="flex items-center">
                <div className="bg-red-100 text-red-600 w-12 h-12 rounded-lg flex items-center justify-center text-xl mr-4">
                  <FaExclamationTriangle />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Emergency Contact</h3>
                  <p className="text-gray-600">Available 24/7 for urgent municipal emergencies</p>
                </div>
              </div>
            </div>
            
            <div className="md:w-3/5">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center mb-4">
                    <FaHeadset className="text-red-500 text-xl mr-3" />
                    <h4 className="font-bold text-gray-900">Emergency Hotline</h4>
                  </div>
                  <a href="tel:0511234000" className="text-2xl font-bold text-red-600 hover:text-red-700 block mb-2">
                    051-123-4000
                  </a>
                  <p className="text-gray-500 text-sm">Immediate assistance for urgent matters</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center mb-4">
                    <FaPhone className="text-blue-500 text-xl mr-3" />
                    <h4 className="font-bold text-gray-900">Control Center</h4>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-2">051-123-4001</div>
                  <p className="text-gray-500 text-sm">Municipal emergency coordination</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-xl mb-6">
              <FaQuestionCircle className="text-2xl text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find quick answers to common questions about our services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">What is the response time for complaints?</h4>
                <p className="text-gray-600 text-sm">Most complaints receive an initial response within 24 hours and are resolved within 3-5 working days, depending on complexity.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">How can I track my complaint?</h4>
                <p className="text-gray-600 text-sm">Use the Track Complaint feature on our website with your complaint reference number to monitor real-time updates.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">What information do I need to provide?</h4>
                <p className="text-gray-600 text-sm">For efficient processing, provide clear photos, exact location, and detailed description of the issue.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2">Are there any service charges?</h4>
                <p className="text-gray-600 text-sm">No, all municipal complaint services are free of charge for citizens.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;