import React, { useState } from 'react';
import {
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock,
  FaEye, FaEyeSlash, FaSave, FaEdit,
  FaSpinner
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const ProfilePage = () => {
  const { user, updateCitizenProfile, changeCitizenPassword } = useAPI();
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '',
    address: '', city: '', cnic: '',
  });

  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const handleProfileChange = (e) => { const { name, value } = e.target; setProfileData(prev => ({ ...prev, [name]: value })); };
  const handlePasswordChange = (e) => { const { name, value } = e.target; setPasswordData(prev => ({ ...prev, [name]: value })); };

  const handleProfileSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await updateCitizenProfile(profileData); toast.success('Profile updated successfully!'); setIsEditing(false); }
    catch (err) { toast.error(err.message); } finally { setLoading(false); }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) { toast.error('New passwords do not match!'); return; }
    if (passwordData.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try { await changeCitizenPassword(passwordData); toast.success('Password updated successfully!'); setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' }); }
    catch (err) { toast.error(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
            <p className="text-slate-500 mt-1 text-sm font-medium">Manage your account settings</p>
          </div>
          <button onClick={() => setIsEditing(!isEditing)} disabled={loading}
            className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50">
            <FaEdit className="mr-2" /> {isEditing ? 'Cancel Editing' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div><h3 className="text-sm font-bold text-slate-900">Personal Information</h3><p className="text-xs text-slate-400 mt-0.5">Update your personal details</p></div>
              <FaUser className="text-slate-300" />
            </div>
            <form onSubmit={handleProfileSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: 'Full Name', name: 'name', type: 'text', value: profileData.name },
                  { label: 'Email Address', name: 'email', type: 'email', value: profileData.email },
                  { label: 'Phone Number', name: 'phone', type: 'tel', value: profileData.phone },
                  { label: 'CNIC Number', name: 'cnic', type: 'text', value: profileData.cnic },
                ].map(field => (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{field.label}</label>
                    <input type={field.type} name={field.name} value={field.value} onChange={handleProfileChange} disabled={!isEditing}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 disabled:text-slate-400 text-sm font-medium transition-all" />
                  </div>
                ))}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Address</label>
                  <textarea name="address" value={profileData.address} onChange={handleProfileChange} disabled={!isEditing} rows="3"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 disabled:text-slate-400 text-sm font-medium transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">City</label>
                  <input type="text" name="city" value={profileData.city} onChange={handleProfileChange} disabled={!isEditing}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 disabled:text-slate-400 text-sm font-medium transition-all" />
                </div>
              </div>
              {isEditing && (
                <button type="submit" disabled={loading}
                  className="mt-6 inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-50">
                  {loading ? <FaSpinner className="animate-spin mr-2" /> : <FaSave className="mr-2" />} Save Changes
                </button>
              )}
            </form>
          </div>

          {/* Password Change */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div><h3 className="text-sm font-bold text-slate-900">Change Password</h3><p className="text-xs text-slate-400 mt-0.5">Update your account password</p></div>
              <FaLock className="text-slate-300" />
            </div>
            <form onSubmit={handlePasswordSubmit}>
              <div className="space-y-4">
                {[
                  { label: 'Current Password', name: 'currentPassword', value: passwordData.currentPassword, show: showCurrentPassword, toggle: () => setShowCurrentPassword(!showCurrentPassword) },
                  { label: 'New Password', name: 'newPassword', value: passwordData.newPassword, show: showNewPassword, toggle: () => setShowNewPassword(!showNewPassword) },
                  { label: 'Confirm New Password', name: 'confirmPassword', value: passwordData.confirmPassword, show: showConfirmPassword, toggle: () => setShowConfirmPassword(!showConfirmPassword) },
                ].map(field => (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{field.label}</label>
                    <div className="relative">
                      <input type={field.show ? "text" : "password"} name={field.name} value={field.value} onChange={handlePasswordChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 pr-10 text-sm font-medium transition-all"
                        placeholder={`Enter ${field.label.toLowerCase()}`} />
                      <button type="button" onClick={field.toggle} className="absolute inset-y-0 right-0 pr-3 flex items-center">
                        {field.show ? <FaEyeSlash className="h-4 w-4 text-slate-400" /> : <FaEye className="h-4 w-4 text-slate-400" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button type="submit" disabled={loading}
                className="mt-6 inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-50">
                {loading ? <FaSpinner className="animate-spin mr-2" /> : <FaLock className="mr-2" />} Update Password
              </button>
            </form>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Profile Summary */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div><h3 className="text-sm font-bold text-slate-900">Profile Summary</h3><p className="text-xs text-slate-400">Your account information</p></div>
            </div>
            <div className="flex items-center mb-5">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-md shadow-blue-500/20">
                {profileData.name.charAt(0) || 'C'}
              </div>
              <div className="ml-4">
                <h4 className="font-bold text-slate-900 text-sm">{profileData.name}</h4>
                <p className="text-xs text-slate-400 capitalize">{user?.role || 'Citizen'}</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Email', value: profileData.email },
                { label: 'Phone', value: profileData.phone || 'Not set' },
                { label: 'Account Status', value: 'Active', valueClass: 'text-emerald-600' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">{item.label}</span>
                  <span className={`text-sm font-semibold ${item.valueClass || 'text-slate-900'}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;