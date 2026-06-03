import React, { useState, useEffect, useCallback } from 'react';
import {
  FaStar, FaRegStar, FaThumbsUp, FaThumbsDown, FaFilter,
  FaSpinner, FaCommentAlt, FaChartBar, FaSmile, FaMeh, FaFrown
} from 'react-icons/fa';
import { useAPI } from '../Context/AuthContext';
import toast from 'react-hot-toast';

// ─── Star display helper ──────────────────────────────────────────────────────
const StarRow = ({ rating = 0 }) => (
  <span className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(s =>
      s <= rating
        ? <FaStar key={s} className="text-amber-400" size={13} />
        : <FaRegStar key={s} className="text-slate-300" size={13} />
    )}
  </span>
);

// ─── Rating badge ─────────────────────────────────────────────────────────────
const RatingBadge = ({ rating }) => {
  if (!rating) return <span className="text-slate-400 text-xs">—</span>;
  const map = {
    5: 'bg-emerald-100 text-emerald-700',
    4: 'bg-green-100 text-green-700',
    3: 'bg-amber-100 text-amber-700',
    2: 'bg-orange-100 text-orange-700',
    1: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${map[rating] || ''}`}>
      <FaStar size={10} /> {rating}/5
    </span>
  );
};

// ─── Satisfaction icon ────────────────────────────────────────────────────────
const SatisfactionIcon = ({ satisfaction }) => {
  const lower = (satisfaction || '').toLowerCase();
  if (lower.includes('very satisfied') || lower.includes('excellent'))
    return <FaSmile className="text-emerald-500" />;
  if (lower.includes('satisfied') || lower.includes('good'))
    return <FaSmile className="text-green-400" />;
  if (lower.includes('neutral') || lower.includes('average'))
    return <FaMeh className="text-amber-400" />;
  return <FaFrown className="text-red-400" />;
};

// ─── Main Component ───────────────────────────────────────────────────────────
const FeedbackManagement = () => {
  const { getAllFeedback } = useAPI();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ feedback: [], pagination: {}, stats: {} });
  const [ratingFilter, setRatingFilter] = useState('');
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);

  const fetchFeedback = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 15 };
      if (ratingFilter) params.rating = ratingFilter;
      const res = await getAllFeedback(params);
      if (res) setData(res);
    } catch (err) {
      toast.error('Failed to load feedback');
    } finally {
      setLoading(false);
    }
  }, [getAllFeedback, page, ratingFilter]);

  useEffect(() => { fetchFeedback(); }, [fetchFeedback]);

  const { feedback, pagination, stats } = data;
  const maxDist = Math.max(...(stats.distribution || []).map(d => d.count), 1);

  const statCards = [
    {
      label: 'Total Feedback',
      value: stats.total ?? 0,
      icon: <FaCommentAlt className="text-blue-500" size={18} />,
      bg: 'bg-blue-50', border: 'border-blue-100'
    },
    {
      label: 'Avg Rating',
      value: stats.avgRating ? `${stats.avgRating}/5` : '—',
      icon: <FaStar className="text-amber-400" size={18} />,
      bg: 'bg-amber-50', border: 'border-amber-100'
    },
    {
      label: 'Satisfaction Rate',
      value: stats.satisfactionRate != null ? `${stats.satisfactionRate}%` : '—',
      icon: <FaSmile className="text-emerald-500" size={18} />,
      bg: 'bg-emerald-50', border: 'border-emerald-100'
    },
    {
      label: 'Would Recommend',
      value: stats.wouldRecommend != null ? `${stats.wouldRecommend}%` : '—',
      icon: <FaThumbsUp className="text-indigo-500" size={18} />,
      bg: 'bg-indigo-50', border: 'border-indigo-100'
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="mb-7">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Citizen Feedback</h1>
        <p className="text-slate-500 mt-1 text-sm font-medium">
          All feedback submitted by citizens after complaint resolution
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        {statCards.map(({ label, value, icon, bg, border }) => (
          <div key={label} className={`${bg} border ${border} rounded-2xl p-5 shadow-sm`}>
            <div className="flex items-center gap-2 mb-2">{icon}<span className="text-xs font-semibold text-slate-500">{label}</span></div>
            <p className="text-2xl font-extrabold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      {/* Rating Distribution + Filters row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-7">

        {/* Distribution bar chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <FaChartBar className="text-blue-500" />
            <h3 className="font-bold text-slate-900 text-sm">Rating Distribution</h3>
          </div>
          {(stats.distribution || []).slice().reverse().map(({ star, count }) => (
            <div key={star} className="flex items-center gap-3 mb-2">
              <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 w-8 shrink-0">
                {star}<FaStar className="text-amber-400" size={10} />
              </span>
              <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300 transition-all duration-500"
                  style={{ width: `${(count / maxDist) * 100}%` }}
                />
              </div>
              <span className="text-xs font-bold text-slate-600 w-6 text-right">{count}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <FaFilter className="text-slate-400" size={13} />
            <h3 className="font-bold text-slate-900 text-sm">Filter Feedback</h3>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Filter by Rating</label>
            <div className="flex flex-wrap gap-2">
              {['', 1, 2, 3, 4, 5].map(r => (
                <button
                  key={r}
                  onClick={() => { setRatingFilter(String(r)); setPage(1); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    String(ratingFilter) === String(r)
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {r === '' ? 'All' : (
                    <span className="flex items-center gap-1">
                      {r}<FaStar size={10} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-auto text-xs text-slate-400 font-medium">
            Showing <strong className="text-slate-700">{feedback?.length ?? 0}</strong> of{' '}
            <strong className="text-slate-700">{pagination?.total ?? 0}</strong> records
          </div>
        </div>
      </div>

      {/* Feedback Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm">All Feedback Records</h3>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-slate-500 text-sm">Loading feedback...</p>
          </div>
        ) : !feedback || feedback.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-slate-400">
            <FaCommentAlt size={32} className="text-slate-200" />
            <p className="font-medium text-sm">No feedback found</p>
            <p className="text-xs text-slate-300">Citizens submit feedback after complaints are resolved</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 text-left">
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Citizen</th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Complaint</th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rating</th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Satisfaction</th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Recommend</th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Comments</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {feedback.map(fb => (
                    <React.Fragment key={fb._id}>
                      <tr
                        className="hover:bg-slate-50/60 transition-colors cursor-pointer"
                        onClick={() => setExpandedId(expandedId === fb._id ? null : fb._id)}
                      >
                        {/* Citizen */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{fb.citizen?.name || '—'}</p>
                            <p className="text-xs text-slate-400">{fb.citizen?.email || ''}</p>
                          </div>
                        </td>
                        {/* Complaint */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-xs font-bold text-blue-600">{fb.complaint?.complaintId || '—'}</p>
                            <p className="text-xs text-slate-500 max-w-[180px] truncate">{fb.complaint?.title || ''}</p>
                          </div>
                        </td>
                        {/* Rating */}
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            <StarRow rating={fb.rating} />
                            <RatingBadge rating={fb.rating} />
                          </div>
                        </td>
                        {/* Satisfaction */}
                        <td className="px-6 py-4">
                          {fb.satisfaction ? (
                            <span className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                              <SatisfactionIcon satisfaction={fb.satisfaction} />
                              {fb.satisfaction}
                            </span>
                          ) : <span className="text-slate-300 text-xs">—</span>}
                        </td>
                        {/* Recommend */}
                        <td className="px-6 py-4">
                          {fb.wouldRecommend === true
                            ? <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold"><FaThumbsUp size={11} /> Yes</span>
                            : fb.wouldRecommend === false
                              ? <span className="flex items-center gap-1 text-red-500 text-xs font-bold"><FaThumbsDown size={11} /> No</span>
                              : <span className="text-slate-300 text-xs">—</span>
                          }
                        </td>
                        {/* Date */}
                        <td className="px-6 py-4">
                          <span className="text-xs text-slate-500 font-medium">
                            {fb.createdAt ? new Date(fb.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                          </span>
                        </td>
                        {/* Comments snippet */}
                        <td className="px-6 py-4">
                          {fb.comments
                            ? <span className="text-xs text-slate-600 max-w-[140px] truncate block">{fb.comments}</span>
                            : <span className="text-slate-300 text-xs">—</span>
                          }
                        </td>
                      </tr>
                      {/* Expanded comment row */}
                      {expandedId === fb._id && fb.comments && (
                        <tr className="bg-blue-50/40">
                          <td colSpan={7} className="px-8 py-4">
                            <div className="flex items-start gap-3">
                              <FaCommentAlt className="text-blue-400 mt-0.5 shrink-0" size={13} />
                              <p className="text-sm text-slate-700 leading-relaxed">{fb.comments}</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/50">
                <p className="text-xs text-slate-500 font-medium">
                  Page {pagination.page} of {pagination.pages}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={pagination.page <= 1}
                    className="px-4 py-1.5 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                    disabled={pagination.page >= pagination.pages}
                    className="px-4 py-1.5 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default FeedbackManagement;
