import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  FaStar, FaArrowLeft, FaThumbsUp, FaThumbsDown,
  FaPaperPlane, FaSpinner, FaSmile, FaMeh, FaFrown
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const StarRating = ({ rating, hoverRating, setRating, setHoverRating }) => (
  <div className="flex space-x-1.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <button key={star} type="button" onClick={() => setRating(star)} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} className="text-3xl focus:outline-none">
        <FaStar className={`${(hoverRating || rating) >= star ? 'text-amber-400' : 'text-slate-200'} transition-colors`} />
      </button>
    ))}
  </div>
);

const FeedbackPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { submitFeedback } = useAPI();

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    satisfaction: '', comments: '', timelyResolution: '',
    communication: '', wouldRecommend: '', additionalComments: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRatingChange = (value) => setRating(value);
  const handleChange = (e) => { const { name, value } = e.target; setFormData(prev => ({ ...prev, [name]: value })); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setIsSubmitting(true);
    try {
      await submitFeedback(id, { rating, satisfaction: formData.satisfaction, comments: formData.comments, timelyResolution: formData.timelyResolution, communication: formData.communication, wouldRecommend: formData.wouldRecommend === 'yes', additionalComments: formData.additionalComments });
      toast.success('Thank you for your feedback!');
      setTimeout(() => navigate('/citizen/complaints'), 2000);
    } catch (error) { toast.error('Failed to submit feedback.'); }
    finally { setIsSubmitting(false); }
  };



  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <button onClick={() => navigate(-1)} className="flex items-center text-blue-600 hover:text-blue-800 mb-4 text-sm font-medium">
          <FaArrowLeft className="mr-2" /> Back to Complaints
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Provide Feedback</h1>
          <p className="text-slate-500 text-sm">Help us improve our services by sharing your experience</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Overall Rating */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="text-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">How would you rate your overall experience?</h3>
            <div className="flex justify-center">
                <StarRating rating={rating} hoverRating={hoverRating} setRating={handleRatingChange} setHoverRating={setHoverRating} />
            </div>
            <div className="mt-3">
              {rating === 0 ? <span className="text-slate-400 text-sm">Please select a rating</span>
                : <span className="text-amber-600 font-semibold text-sm">{rating} {rating === 1 ? 'star' : 'stars'} selected</span>}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Were you satisfied with the resolution?</label>
              <select name="satisfaction" value={formData.satisfaction} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium transition-all">
                <option value="">Select option</option><option value="very-satisfied">Very Satisfied</option><option value="satisfied">Satisfied</option><option value="neutral">Neutral</option><option value="dissatisfied">Dissatisfied</option><option value="very-dissatisfied">Very Dissatisfied</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Was the issue resolved in a timely manner?</label>
              <select name="timelyResolution" value={formData.timelyResolution} onChange={handleChange} required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium transition-all">
                <option value="">Select option</option><option value="yes">Yes, very timely</option><option value="somewhat">Somewhat timely</option><option value="no">No, took too long</option>
              </select>
            </div>
          </div>
        </div>

        {/* Communication Rating */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Communication & Updates</h3>
          <div className="mb-6">
            <label className="block text-xs font-semibold text-slate-500 mb-3">How would you rate the communication during the process?</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { value: 'excellent', icon: <FaSmile className="text-blue-500" />, label: 'Excellent', desc: 'Regular updates' },
                { value: 'average', icon: <FaMeh className="text-slate-500" />, label: 'Average', desc: 'Some updates' },
                { value: 'poor', icon: <FaFrown className="text-red-500" />, label: 'Poor', desc: 'No updates' },
              ].map(option => (
                <label key={option.value} className={`cursor-pointer border-2 rounded-2xl p-4 text-center transition-all ${formData.communication === option.value ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-blue-200'}`}>
                  <input type="radio" name="communication" value={option.value} checked={formData.communication === option.value} onChange={handleChange} className="hidden" required />
                  <div className="text-2xl mb-2 flex justify-center">{option.icon}</div>
                  <div className="font-semibold text-slate-800 text-sm">{option.label}</div>
                  <div className="text-xs text-slate-400 mt-1">{option.desc}</div>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-3">Would you recommend our service to others?</label>
            <div className="flex space-x-4">
              {[
                { value: 'yes', icon: <FaThumbsUp className="w-4 h-4" />, activeClass: 'bg-emerald-50 text-emerald-800 border-emerald-500' },
                { value: 'no', icon: <FaThumbsDown className="w-4 h-4" />, activeClass: 'bg-red-50 text-red-800 border-red-500' },
              ].map(option => (
                <label key={option.value} className={`cursor-pointer flex items-center space-x-2 px-5 py-2.5 rounded-xl transition-all border-2 ${formData.wouldRecommend === option.value ? option.activeClass : 'bg-slate-50 hover:bg-slate-100 border-transparent text-slate-600'}`}>
                  <input type="radio" name="wouldRecommend" value={option.value} checked={formData.wouldRecommend === option.value} onChange={handleChange} className="hidden" required />
                  {option.icon}<span className="font-semibold text-sm capitalize">{option.value}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Comments */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Additional Comments</h3>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">General comments about your experience</label>
            <textarea name="comments" value={formData.comments} onChange={handleChange} rows="4"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium transition-all"
              placeholder="What did you like or dislike?" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Any specific suggestions for improvement?</label>
            <textarea name="additionalComments" value={formData.additionalComments} onChange={handleChange} rows="3"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium transition-all"
              placeholder="Your suggestions help us serve you better..." />
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
          <h4 className="font-bold text-blue-900 mb-1 text-sm">Privacy Notice</h4>
          <p className="text-xs text-blue-800 leading-relaxed">
            Your feedback is anonymous and will be used to improve municipal services. Individual responses will not be shared with the department officer.
          </p>
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 font-medium text-sm">Cancel</button>
          <button type="submit" disabled={isSubmitting || rating === 0}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all shadow-lg shadow-blue-200">
            {isSubmitting ? <span className="flex items-center"><FaSpinner className="animate-spin mr-2" /> Submitting...</span>
              : <span className="flex items-center"><FaPaperPlane className="mr-2" /> Submit Feedback</span>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackPage;