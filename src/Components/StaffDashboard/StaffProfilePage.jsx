import React, { useState, useEffect } from 'react';
import { FaEdit, FaEye, FaEyeSlash, FaSave, FaLock, FaSpinner, FaUser, FaBuilding, FaIdBadge, FaChartBar } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const StaffProfilePage = () => {
  const { getStaffProfile, updateStaffProfile, changeStaffPassword, updateStaffPreferences } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    name: '', email: '', phone: '', address: '',
    department: '', designation: '', employeeId: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '', newPassword: '', confirmPassword: ''
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true, smsNotifications: true,
    taskReminders: true, reportNotifications: true,
    autoAssignTasks: false, escalationAlerts: true
  });

  const [performanceStats, setPerformanceStats] = useState({
    totalAssigned: 0, completed: 0, inProgress: 0, pending: 0,
    averageResolutionTime: '0 days', satisfactionRating: '0/5', escalationRate: '0%'
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getStaffProfile();
        setProfileData({
          name: data?.profile?.name || data?.name || '',
          email: data?.profile?.email || data?.email || '',
          phone: data?.profile?.phone || data?.phone || '',
          address: data?.profile?.address || data?.address || '',
          department: data?.profile?.department?.name || data?.profile?.department || data?.department?.name || data?.department || '',
          designation: data?.profile?.designation || data?.designation || '',
          employeeId: data?.profile?.employeeId || data?.employeeId || ''
        });
        setPerformanceStats(data?.stats || {
          totalAssigned: 0, completed: 0, inProgress: 0, pending: 0,
          averageResolutionTime: '0 days', satisfactionRating: '0/5', escalationRate: '0%'
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [getStaffProfile]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target;
    setPreferences(prev => ({ ...prev, [name]: checked }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateStaffProfile(profileData);
      toast.success('Profile updated');
      setIsEditing(false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (passwordData.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    try {
      await changeStaffPassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      toast.success('Password updated');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handlePreferenceSubmit = async () => {
    try {
      await updateStaffPreferences(preferences);
      toast.success('Preferences saved');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const inputClasses = "w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 transition-all disabled:bg-slate-100 disabled:text-slate-500";

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
        <h3 className="text-lg font-bold mb-2">Error Loading Profile</h3>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Staff Profile</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Manage your account and preferences</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl transition text-sm font-bold shadow-md ${
            isEditing
              ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-none'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/25'
          }`}
        >
          <FaEdit size={13} /> {isEditing ? 'Cancel Editing' : 'Edit Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Personal Info Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-slate-900 mb-5">Personal Information</h3>
            <form onSubmit={handleProfileSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name</label>
                  <input type="text" name="name" value={profileData.name} onChange={handleProfileChange} disabled={!isEditing} className={inputClasses} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
                  <input type="email" name="email" value={profileData.email} onChange={handleProfileChange} disabled={!isEditing} className={inputClasses} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone</label>
                  <input type="tel" name="phone" value={profileData.phone} onChange={handleProfileChange} disabled={!isEditing} className={inputClasses} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Employee ID</label>
                  <input type="text" value={profileData.employeeId} disabled className={inputClasses} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Department</label>
                  <input type="text" name="department" value={profileData.department} onChange={handleProfileChange} disabled={!isEditing} className={inputClasses} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Designation</label>
                  <input type="text" name="designation" value={profileData.designation} onChange={handleProfileChange} disabled={!isEditing} className={inputClasses} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Address</label>
                  <textarea name="address" value={profileData.address} onChange={handleProfileChange} disabled={!isEditing} rows="3" className={inputClasses} />
                </div>
              </div>
              {isEditing && (
                <button type="submit"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition shadow-md shadow-emerald-500/25 text-sm font-bold">
                  <FaSave size={13} /> Save Changes
                </button>
              )}
            </form>
          </div>

          {/* Password Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-slate-900 mb-5">Change Password</h3>
            <form onSubmit={handlePasswordSubmit}>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Current Password</label>
                  <div className="relative">
                    <input type={showCurrentPassword ? 'text' : 'password'} name="currentPassword"
                      value={passwordData.currentPassword} onChange={handlePasswordChange}
                      className={`${inputClasses} pr-10`} />
                    <button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
                      {showCurrentPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">New Password</label>
                  <div className="relative">
                    <input type={showNewPassword ? 'text' : 'password'} name="newPassword"
                      value={passwordData.newPassword} onChange={handlePasswordChange}
                      className={`${inputClasses} pr-10`} />
                    <button type="button" onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
                      {showNewPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword"
                      value={passwordData.confirmPassword} onChange={handlePasswordChange}
                      className={`${inputClasses} pr-10`} />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
                      {showConfirmPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                  </div>
                </div>
              </div>
              <button type="submit"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold">
                <FaLock size={13} /> Update Password
              </button>
            </form>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Profile Card */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
            <div className="text-center mb-5">
              <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl mx-auto flex items-center justify-center text-white text-2xl font-bold border border-white/10">
                {profileData.name.charAt(0)}
              </div>
              <h3 className="text-xl font-bold mt-3">{profileData.name}</h3>
              <p className="text-white/70 text-sm font-medium">{profileData.designation}</p>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between items-center py-1.5 border-b border-white/10 last:border-0">
                <span className="text-white/60 font-semibold">Employee ID</span>
                <span className="font-bold">{profileData.employeeId}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/10 last:border-0">
                <span className="text-white/60 font-semibold">Department</span>
                <span className="font-bold">{profileData.department}</span>
              </div>
            </div>
          </div>

          {/* Performance Stats */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Performance Stats</h3>
            <div className="space-y-3">
              {[
                { label: 'Total Assigned', value: performanceStats.totalAssigned, color: 'text-slate-900' },
                { label: 'Completed', value: performanceStats.completed, color: 'text-emerald-600' },
                { label: 'In Progress', value: performanceStats.inProgress, color: 'text-blue-600' },
                { label: 'Pending', value: performanceStats.pending, color: 'text-amber-600' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                  <span className="text-xs text-slate-500 font-semibold">{label}</span>
                  <span className={`text-sm font-bold ${color}`}>{value}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-semibold">Avg Resolution</span>
                  <span className="text-xs font-bold text-slate-800">{performanceStats.averageResolutionTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-semibold">Satisfaction</span>
                  <span className="text-xs font-bold text-slate-800">{performanceStats.satisfactionRating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Preferences</h3>
            <div className="space-y-3">
              {[
                { name: 'emailNotifications', label: 'Email Notifications' },
                { name: 'smsNotifications', label: 'SMS Notifications' },
                { name: 'taskReminders', label: 'Task Reminders' },
                { name: 'escalationAlerts', label: 'Escalation Alerts' },
              ].map(({ name, label }) => (
                <label key={name} className="flex items-center justify-between py-1.5 cursor-pointer group">
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition">{label}</span>
                  <div className="relative">
                    <input type="checkbox" name={name} checked={preferences[name]} onChange={handlePreferenceChange}
                      className="sr-only peer" />
                    <div className="w-9 h-5 bg-slate-200 peer-checked:bg-blue-600 rounded-full transition-colors" />
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm peer-checked:translate-x-4 transition-transform" />
                  </div>
                </label>
              ))}
            </div>
            <button onClick={handlePreferenceSubmit}
              className="mt-4 w-full py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition text-sm font-semibold">
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffProfilePage;