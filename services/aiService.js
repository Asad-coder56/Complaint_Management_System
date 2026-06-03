const axios = require('axios');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

/**
 * Categorize a complaint text
 * @param {string} text - The complaint description
 * @returns {Promise<{category: string, confidence: number, predictions?: Array<{category: string, confidence: number}>}>}
 */
exports.categorize = async (text) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/category/predict`, { text });
    // Handle the new predictions array response
    if (response.data && response.data.predictions && response.data.predictions.length > 0) {
      const bestMatch = response.data.predictions[0];
      return {
        category: bestMatch.category,
        confidence: bestMatch.confidence,
        predictions: response.data.predictions
      };
    }
    return { category: 'other', confidence: 0 };
  } catch (error) {
    console.error('ML categorization error:', error.response?.status, error.response?.data || error.message || error);
    return { category: 'other', confidence: 0 };
  }
};

/**
 * Find duplicate complaints
 * @param {string} text - The complaint description
 * @param {number} topK - Number of similar complaints to return (default 5)
 * @returns {Promise<Array<{text: string, similarity: number}>>}
 */
exports.findDuplicates = async (text, topK = 5) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/duplicate/find`, { text, top_k: topK });
    return response.data.similar;
  } catch (error) {
    console.error('ML duplicate detection error:', error.response?.status, error.response?.data || error.message || error);
    return [];
  }
};

/**
 * Add a new complaint to the duplicate detection index
 * @param {string} text - The complaint description
 * @returns {Promise<any>}
 */
exports.addDuplicate = async (text) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/duplicate/add`, { text });
    return response.data;
  } catch (error) {
    console.error('ML add duplicate error:', error.response?.status, error.response?.data || error.message || error);
    return null;
  }
};

/**
 * Detect fake complaint
 * @param {string} text - The complaint description
 * @returns {Promise<{risk: string, score: number}>}
 */
exports.detectFake = async (text) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/fake/detect`, { text });
    return response.data;
  } catch (error) {
    console.error('ML fake detection error:', error.response?.status, error.response?.data || error.message || error);
    return { risk: 'low', score: 0 };
  }
};

/**
 * Get resolution suggestion
 * @param {string} category 
 * @param {string} description 
 * @returns {Promise<{suggestion: string}>}
 */
exports.getSuggestion = async (category, description) => {
  try {
    const response = await axios.post(`${ML_SERVICE_URL}/suggest/suggest`, { category, description });
    return response.data;
  } catch (error) {
    console.error('ML suggestion error:', error.response?.status, error.response?.data || error.message || error);
    return { suggestion: "" };
  }
};