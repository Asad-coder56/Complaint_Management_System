import React, { useState, useEffect } from 'react';
import { 
  FaRobot, 
  FaBrain, 
  FaChartLine, 
  FaLightbulb, 
  FaSyncAlt, 
  FaShieldAlt,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaRegLightbulb,
  FaMagic
} from 'react-icons/fa';
import { motion } from 'framer-motion';

// AI Status Badge Component
export const AIStatusBadge = ({ status, confidence, category, type = "categorization" }) => {
  const statusConfig = {
    processing: {
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: <FaSyncAlt className="animate-spin" />,
      text: 'AI Processing'
    },
    categorized: {
      color: 'bg-green-100 text-green-800 border-green-200',
      icon: <FaCheckCircle />,
      text: 'AI Categorized'
    },
    verified: {
      color: 'bg-purple-100 text-purple-800 border-purple-200',
      icon: <FaShieldAlt />,
      text: 'AI Verified'
    },
    flagged: {
      color: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: <FaExclamationTriangle />,
      text: 'AI Flagged'
    },
    duplicate: {
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      icon: <FaTimesCircle />,
      text: 'Similar Found'
    }
  };

  const config = statusConfig[status] || statusConfig.processing;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`inline-flex items-center px-3 py-1.5 rounded-full border ${config.color} text-sm font-medium`}
    >
      <span className="mr-2">{config.icon}</span>
      <span>{config.text}</span>
      {confidence && (
        <span className="ml-2 text-xs opacity-75">
          {type === "categorization" ? `${confidence}% match` : `${confidence}% confidence`}
        </span>
      )}
      {category && (
        <span className="ml-2 px-1.5 py-0.5 bg-white/30 rounded text-xs">
          {category}
        </span>
      )}
    </motion.div>
  );
};

// AI Suggestions Component
export const AISuggestions = ({ suggestions, type = "category" }) => {
  const suggestionTypes = {
    category: {
      icon: <FaBrain className="text-purple-500" />,
      title: "AI Category Suggestions",
      color: 'border-purple-200 bg-purple-50'
    },
    similar: {
      icon: <FaChartLine className="text-blue-500" />,
      title: "Similar Complaints Found",
      color: 'border-blue-200 bg-blue-50'
    },
    priority: {
      icon: <FaExclamationTriangle className="text-amber-500" />,
      title: "AI Priority Assessment",
      color: 'border-amber-200 bg-amber-50'
    }
  };

  const config = suggestionTypes[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`border rounded-lg p-4 ${config.color}`}
    >
      <div className="flex items-center mb-3">
        {config.icon}
        <h4 className="font-semibold text-gray-800 ml-2">{config.title}</h4>
        <span className="ml-auto text-xs text-gray-500">
          <FaRobot className="inline mr-1" />
          AI-Powered
        </span>
      </div>
      <div className="space-y-2">
        {suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-center justify-between p-2 bg-white/50 rounded">
            <div className="flex-1">
              <span className="text-sm font-medium text-gray-700">{suggestion.text}</span>
              {suggestion.description && (
                <p className="text-xs text-gray-500 mt-1">{suggestion.description}</p>
              )}
            </div>
            <div className="flex items-center ml-4">
              {suggestion.confidence && (
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded">
                  {suggestion.confidence}% match
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// AI Insights Component
export const AIInsights = ({ insights }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center text-gray-700">
        <FaRegLightbulb className="text-yellow-500 mr-2" />
        <h4 className="font-semibold">AI Insights</h4>
      </div>
      
      {insights.map((insight, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-3 rounded-r"
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              {insight.type === 'trend' && <FaChartLine className="text-blue-600 mt-1" />}
              {insight.type === 'pattern' && <FaBrain className="text-purple-600 mt-1" />}
              {insight.type === 'alert' && <FaExclamationTriangle className="text-amber-600 mt-1" />}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-800">{insight.title}</p>
              <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
              {insight.action && (
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium mt-2">
                  {insight.action} →
                </button>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// AI Processing Overlay
export const AIProcessingOverlay = ({ message, progress }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <FaRobot className="text-white text-2xl" />
          </motion.div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">AI Processing</h3>
          <p className="text-gray-600 mb-6">{message}</p>
          
          {progress && (
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
              />
            </div>
          )}
          
          <div className="flex items-center justify-center text-sm text-gray-500">
            <FaMagic className="mr-2" />
            <span>Analyzing with AI models...</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// AI Confidence Meter
export const AIConfidenceMeter = ({ confidence, label }) => {
  const getColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600 bg-green-100';
    if (confidence >= 60) return 'text-blue-600 bg-blue-100';
    if (confidence >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="flex items-center">
      <div className="w-full bg-gray-200 rounded-full h-2 mr-3">
        <div 
          className={`h-2 rounded-full ${getColor(confidence).replace('text-', 'bg-').replace('600', '500')}`}
          style={{ width: `${confidence}%` }}
        />
      </div>
      <div className={`px-2 py-1 rounded text-xs font-medium ${getColor(confidence)}`}>
        {confidence}% {label}
      </div>
    </div>
  );
};