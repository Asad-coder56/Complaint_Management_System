import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaTasks, FaExclamationTriangle, FaCheckCircle, FaClock,
  FaArrowUp, FaArrowDown, FaChartPie, FaBuilding,
  FaChevronRight, FaSpinner, FaListAlt, FaChartBar
} from 'react-icons/fa';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

const StatCard = ({ label, value, icon, iconBg, iconColor, footer }) => (
  <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200 group">
    <div className="flex items-start justify-between mb-4">
      <div>
        <p className="text-sm font-semibold text-slate-500">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
      </div>
      <div className={`p-3 ${iconBg} rounded-xl group-hover:scale-110 transition-transform`}>
        <span className={`${iconColor} text-xl`}>{icon}</span>
      </div>
    </div>
    {footer}
  </div>
);

const StaffDashboard = () => {
  const { getStaffDashboard, acceptStaffComplaint, user } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalAssigned: 0, pending: 0, inProgress: 0, completed: 0, pendingReview: 0, satisfactionRate: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [priorityTasks, setPriorityTasks] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchDashboard = async () => {
    try {
      const data = await getStaffDashboard();
      setStats(data.stats || {});
      setMonthlyData(data.monthlyData || []);
      setPriorityTasks(data.priorityTasks || []);
      setRecentActivity(data.recentActivity || []);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [getStaffDashboard]);

  const handleAccept = async (id) => {
    setActionLoading(id);
    try {
      await acceptStaffComplaint(id, "Case accepted from dashboard.");
      toast.success("Case accepted");
      fetchDashboard();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const calculatePercentage = (value, total) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
        <h3 className="text-lg font-bold mb-2">Error Loading Dashboard</h3>
        <p className="text-sm">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition text-sm font-semibold"
        >
          Retry
        </button>
      </div>
    );
  }

  const resolutionPct = calculatePercentage(stats.completed, stats.totalAssigned);

  const complaintStatusData = [
    { name: 'Completed', value: stats.completed },
    { name: 'In Progress', value: stats.inProgress },
    { name: 'Pending', value: stats.pending },
    { name: 'Pending Review', value: stats.pendingReview }
  ].filter(item => item.value > 0);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Monitor your department workload and efficiency</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/staff/department-complaints"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition text-sm font-semibold shadow-sm"
          >
            <FaListAlt className="text-blue-500" /> View All Cases
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-8">
        <StatCard
          label="Total Assigned"
          value={stats.totalAssigned.toLocaleString()}
          icon={<FaTasks />}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          footer={
            <div className="flex items-center gap-1 text-sm text-emerald-600 font-semibold">
              <FaArrowUp size={11} /> <span>Assigned to department</span>
            </div>
          }
        />
        <StatCard
          label="Pending Action"
          value={stats.pending.toLocaleString()}
          icon={<FaClock />}
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
          footer={
            <div className="flex items-center gap-1 text-sm text-slate-500 font-medium">
              <span>Must review and accept/reject</span>
            </div>
          }
        />
        <StatCard
          label="Completed Cases"
          value={stats.completed.toLocaleString()}
          icon={<FaCheckCircle />}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
          footer={
            <div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mb-1">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-1.5 rounded-full transition-all"
                  style={{ width: `${resolutionPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 font-medium">{resolutionPct}% completion rate</p>
            </div>
          }
        />
        <StatCard
          label="Public Satisfaction"
          value={`${stats.satisfactionRate}%`}
          icon={<FaChartBar />}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
          footer={
             <div className="flex items-center gap-1 text-sm text-emerald-600 font-semibold">
               <FaArrowUp size={11} /> <span>Based on feedback</span>
             </div>
          }
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
              <FaChartBar className="text-blue-600 text-sm" />
            </span>
            Workload Trends (Last 6 Months)
          </h3>
          {monthlyData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-400 font-medium text-sm">
              No data available yet
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }}
                  />
                  <Bar dataKey="assigned" fill="#3B82F6" name="Assigned" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolved" fill="#10B981" name="Completed" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-purple-50 rounded-lg flex items-center justify-center">
              <FaChartPie className="text-purple-600 text-sm" />
            </span>
            Case Status Distribution
          </h3>
          {complaintStatusData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-slate-400 font-medium text-sm">
              No data yet
            </div>
          ) : (
            <>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={complaintStatusData}
                      cx="50%" cy="50%"
                      innerRadius={55} outerRadius={75}
                      dataKey="value" labelLine={false}
                    >
                      {complaintStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {complaintStatusData.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      {item.name}
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.value} <span className="text-slate-400 font-medium text-xs">({calculatePercentage(item.value, stats.totalAssigned)}%)</span>
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Priority Tasks List */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 bg-rose-50 rounded-lg flex items-center justify-center">
              <FaExclamationTriangle className="text-rose-600 text-sm" />
            </span>
            Priority Case Load
          </h3>
          <Link
            to="/staff/department-complaints"
            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-bold"
          >
            View all <FaChevronRight size={10} />
          </Link>
        </div>
        {priorityTasks.length === 0 ? (
          <p className="text-slate-400 text-sm font-medium text-center py-8">No urgent cases pending action.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {priorityTasks.map((task, index) => (
              <div key={index} className="border border-slate-100 rounded-xl p-4 hover:shadow-md hover:border-blue-100 transition-all flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-400">{task.complaintId}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${task.priority === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                      {task.priority}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{task.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  {task.status === 'pending' && (
                    <button
                      onClick={() => handleAccept(task._id)}
                      disabled={actionLoading === task._id}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg text-xs font-bold transition-colors"
                    >
                      {actionLoading === task._id ? <FaSpinner className="animate-spin" /> : 'Accept'}
                    </button>
                  )}
                  <Link
                   to={`/staff/complaints/${task._id}`}
                   className="px-3 py-1.5 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-bold transition-colors"
                  >
                   Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;