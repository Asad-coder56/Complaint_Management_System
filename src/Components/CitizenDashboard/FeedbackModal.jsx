import React, { useState } from 'react';
import { FaStar, FaTimes, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';

const FeedbackModal = ({ isOpen, onClose, complaint, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comments, setComments] = useState('');
    const [satisfaction, setSatisfaction] = useState('Satisfied');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen || !complaint) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            toast.error("Please provide a rating");
            return;
        }

        setIsSubmitting(true);
        try {
            await onSubmit(complaint.complaintId, {
                rating,
                comments,
                satisfaction,
                wouldRecommend: rating >= 4
            });
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                <div className="relative p-8">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
                    >
                        <FaTimes />
                    </button>

                    <div className="mb-8 text-center">
                        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6 shadow-sm shadow-emerald-100">
                            <FaCheckCircle />
                        </div>
                        <h2 className="text-2xl font-black text-slate-900">Case Resolved!</h2>
                        <p className="text-slate-500 mt-2 font-medium">How was your experience with the {complaint.department?.name || 'Department'}?</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Star Rating */}
                        <div className="flex flex-col items-center gap-4">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Rate the service</label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        className={`transition-all duration-300 transform hover:scale-125 ${star <= (hover || rating) ? 'text-amber-400' : 'text-slate-200'
                                            }`}
                                        onClick={() => setRating(star)}
                                        onMouseEnter={() => setHover(star)}
                                        onMouseLeave={() => setHover(0)}
                                    >
                                        <FaStar className="text-4xl" />
                                    </button>
                                ))}
                            </div>
                            <span className="text-sm font-bold text-slate-800">
                                {rating === 1 && "Disappointing"}
                                {rating === 2 && "Could be better"}
                                {rating === 3 && "Satisfactory"}
                                {rating === 4 && "Great Service"}
                                {rating === 5 && "Excellent Performance!"}
                            </span>
                        </div>

                        {/* Satisfaction Toggle */}
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setSatisfaction('Satisfied')}
                                className={`p-3 rounded-2xl text-xs font-black uppercase tracking-wider border-2 transition-all ${satisfaction === 'Satisfied'
                                        ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-lg shadow-blue-50'
                                        : 'border-slate-100 text-slate-400 hover:border-slate-200'
                                    }`}
                            >
                                Satisfied
                            </button>
                            <button
                                type="button"
                                onClick={() => setSatisfaction('Unsatisfied')}
                                className={`p-3 rounded-2xl text-xs font-black uppercase tracking-wider border-2 transition-all ${satisfaction === 'Unsatisfied'
                                        ? 'border-rose-600 bg-rose-50 text-rose-600 shadow-lg shadow-rose-50'
                                        : 'border-slate-100 text-slate-400 hover:border-slate-200'
                                    }`}
                            >
                                Unsatisfied
                            </button>
                        </div>

                        {/* Comments Area */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Your Comments</label>
                            <textarea
                                value={comments}
                                onChange={(e) => setComments(e.target.value)}
                                placeholder="Tell us what we did well or how we can improve..."
                                className="w-full h-32 p-4 bg-slate-50 border-transparent focus:border-blue-600 focus:bg-white rounded-3xl text-sm font-medium transition-all resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting || rating === 0}
                            className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-xs shadow-xl shadow-slate-200 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
                        >
                            {isSubmitting ? (
                                <>
                                    <FaSpinner className="animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Submit Feedback'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default FeedbackModal;
