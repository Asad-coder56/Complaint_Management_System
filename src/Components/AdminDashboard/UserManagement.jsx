import React, { useState, useEffect } from 'react';
import {
  FaUser, FaEdit, FaTrash, FaPlus, FaSearch,
  FaCheckCircle, FaTimesCircle, FaUserCheck, FaUserTimes,
  FaSpinner, FaTimes, FaExclamationTriangle, FaUsers, FaShieldAlt
} from 'react-icons/fa';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const inputClass = "w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 placeholder-slate-400 transition-all";
const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

const ModalWrapper = ({ children, onClose }) => (
  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-slate-900/20">
      {children}
    </div>
  </div>
);

const UserManagement = () => {
  const { getAllUsers, createUser, updateUser, deleteUser, getAllDepartments } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '', email: '', phone: '', role: 'citizen', department: '', status: 'active'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, deptsData] = await Promise.all([getAllUsers(), getAllDepartments()]);
        setUsers(usersData?.users || []);
        setDepartments(deptsData || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [getAllUsers, getAllDepartments]);

  const filteredUsers = users.filter(u => {
    if (!u) return false;
    if (filterRole !== 'all' && u.role !== filterRole) return false;
    if (filterStatus !== 'all' && u.status !== filterStatus) return false;
    if (searchTerm) {
      const t = searchTerm.toLowerCase();
      return (u.name?.toLowerCase().includes(t) || u.email?.toLowerCase().includes(t));
    }
    return true;
  });

  const userStats = {
    total: users.length,
    citizens: users.filter(u => u?.role === 'citizen').length,
    staff: users.filter(u => u?.role === 'staff').length,
    admins: users.filter(u => u?.role === 'admin').length,
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const created = await createUser(newUser);
      if (created?.user) setUsers(prev => [...prev, created.user]);
      setShowAddModal(false);
      setNewUser({ name: '', email: '', phone: '', role: 'citizen', department: '', status: 'active' });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditUser = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    if (!selectedUser?._id) {
      toast.error("Invalid User ID");
      setActionLoading(false);
      return;
    }
    try {
      const updated = await updateUser(selectedUser._id, selectedUser);
      if (updated) setUsers(prev => prev.map(u => u._id === updated._id ? updated : u));
      setShowEditModal(false);
      setSelectedUser(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!userToDelete) return;
    setActionLoading(true);
    try {
      await deleteUser(userToDelete._id);
      setUsers(prev => prev.filter(u => u._id !== userToDelete._id));
      setShowDeleteModal(false);
      setUserToDelete(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async () => {
    if (!selectedUser?._id) {
      toast.error("Invalid User ID");
      setActionLoading(false);
      return;
    }
    const newStatus = selectedUser.status === 'active' ? 'inactive' : 'active';
    try {
      const updated = await updateUser(selectedUser._id, { status: newStatus });
      if (updated) setUsers(prev => prev.map(u => u._id === updated._id ? updated : u));
      setShowStatusModal(false);
      setSelectedUser(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const getRoleBadge = (role) => {
    const cfg = {
      admin: 'bg-purple-50 text-purple-700 border-purple-200',
      staff: 'bg-blue-50 text-blue-700 border-blue-200',
      citizen: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    };
    return (
      <span className={`px-2.5 py-1 rounded-lg border text-xs font-bold capitalize ${cfg[role] || cfg.citizen}`}>
        {role}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const cfg = {
      active: { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: <FaCheckCircle size={10} /> },
      inactive: { cls: 'bg-amber-50 text-amber-700 border-amber-200', icon: <FaTimesCircle size={10} /> },
      suspended: { cls: 'bg-red-50 text-red-700 border-red-200', icon: <FaUserTimes size={10} /> },
    };
    const { cls, icon } = cfg[status] || cfg.inactive;
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold capitalize ${cls}`}>
        {icon} {status}
      </span>
    );
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-slate-500 font-medium text-sm">Loading users...</p>
    </div>
  );

  if (error) return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
      <h3 className="text-lg font-bold mb-2">Error Loading Data</h3>
      <p className="text-sm">{error}</p>
      <button onClick={() => window.location.reload()} className="mt-4 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition text-sm font-bold">Retry</button>
    </div>
  );



  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Manage and monitor system users</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold"
        >
          <FaPlus size={13} /> Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Users', value: userStats.total, color: 'blue', icon: <FaUsers /> },
          { label: 'Citizens', value: userStats.citizens, color: 'emerald', icon: <FaUser /> },
          { label: 'Staff', value: userStats.staff, color: 'indigo', icon: <FaUserCheck /> },
          { label: 'Admins', value: userStats.admins, color: 'purple', icon: <FaShieldAlt /> },
        ].map(({ label, value, color, icon }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">{label}</p>
                <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
              </div>
              <div className={`p-2.5 bg-${color}-50 rounded-xl text-${color}-600`}>{icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Search Users</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input
                type="text" value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className={inputClass + ' pl-9'} placeholder="Name or email..."
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Role</label>
            <select value={filterRole} onChange={e => setFilterRole(e.target.value)} className={inputClass}>
              <option value="all">All Roles</option>
              <option value="citizen">Citizens</option>
              <option value="staff">Staff</option>
              <option value="admin">Admins</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Status</label>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className={inputClass}>
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['User', 'Contact', 'Role', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredUsers.length === 0 ? (
                <tr><td colSpan="5" className="px-5 py-12 text-center text-slate-400 font-medium">No users found.</td></tr>
              ) : filteredUsers.map(user => (
                <tr key={user._id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                        <span className="text-white font-bold text-xs">
                          {user.name?.charAt(0).toUpperCase() || 'U'}
                        </span>
                      </div>
                      <span className="font-semibold text-slate-900 text-sm">{user.name || 'N/A'}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm text-slate-700 font-medium truncate max-w-[160px]">{user.email || 'N/A'}</p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{user.phone || 'N/A'}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    {getRoleBadge(user.role)}
                    {user.role !== 'citizen' && user.department && (
                      <p className="text-xs text-slate-500 mt-1 font-medium">
                        {typeof user.department === 'object' ? user.department.name : user.department}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3.5">{getStatusBadge(user.status)}</td>
                  <td className="px-5 py-3.5">
                    {user.role === 'admin' ? (
                      <span className="text-xs text-slate-400 font-medium">Protected</span>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => { setSelectedUser(user); setShowEditModal(true); }}
                          className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition"
                          title="Edit" disabled={actionLoading}
                        ><FaEdit size={13} /></button>
                        <button
                          onClick={() => { setSelectedUser(user); setShowStatusModal(true); }}
                          className="p-2 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition"
                          title="Toggle Status" disabled={actionLoading}
                        ><FaUserCheck size={13} /></button>
                        <button
                          onClick={() => { setUserToDelete(user); setShowDeleteModal(true); }}
                          className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition"
                          title="Delete" disabled={actionLoading}
                        ><FaTrash size={13} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <ModalWrapper onClose={() => setShowAddModal(false)}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Add New User</h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">User will receive login credentials via email</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition" disabled={actionLoading}>
                <FaTimes size={18} />
              </button>
            </div>
            <form onSubmit={handleAddUser} className="space-y-4">
              {[
                { label: 'Full Name *', key: 'name', type: 'text' },
                { label: 'Email *', key: 'email', type: 'email' },
                { label: 'Phone *', key: 'phone', type: 'tel' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className={labelClass}>{label}</label>
                  <input type={type} required value={newUser[key]}
                    onChange={e => setNewUser({ ...newUser, [key]: e.target.value })}
                    className={inputClass} disabled={actionLoading} />
                </div>
              ))}
              <div>
                <label className={labelClass}>Role</label>
                <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} className={inputClass} disabled={actionLoading}>
                  <option value="citizen">Citizen</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {newUser.role !== 'citizen' && (
                <div>
                  <label className={labelClass}>Department</label>
                  <select value={newUser.department} onChange={e => setNewUser({ ...newUser, department: e.target.value })} className={inputClass} disabled={actionLoading}>
                    <option value="">Select department</option>
                    {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className={labelClass}>Status</label>
                <select value={newUser.status} onChange={e => setNewUser({ ...newUser, status: e.target.value })} className={inputClass} disabled={actionLoading}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm" disabled={actionLoading}>
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25" disabled={actionLoading}>
                  {actionLoading && <FaSpinner className="animate-spin" size={13} />}
                  {actionLoading ? 'Adding...' : 'Add User'}
                </button>
              </div>
            </form>
          </div>
        </ModalWrapper>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedUser && (
        <ModalWrapper onClose={() => setShowEditModal(false)}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Edit User</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition" disabled={actionLoading}>
                <FaTimes size={18} />
              </button>
            </div>
            <form onSubmit={handleEditUser} className="space-y-4">
              {[
                { label: 'Full Name', key: 'name', type: 'text' },
                { label: 'Email', key: 'email', type: 'email' },
                { label: 'Phone', key: 'phone', type: 'tel' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className={labelClass}>{label}</label>
                  <input type={type} required value={selectedUser[key] || ''}
                    onChange={e => setSelectedUser({ ...selectedUser, [key]: e.target.value })}
                    className={inputClass} disabled={actionLoading} />
                </div>
              ))}
              <div>
                <label className={labelClass}>Role</label>
                <select value={selectedUser.role} onChange={e => setSelectedUser({ ...selectedUser, role: e.target.value })} className={inputClass} disabled={actionLoading}>
                  <option value="citizen">Citizen</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {selectedUser.role !== 'citizen' && (
                <div>
                  <label className={labelClass}>Department</label>
                  <select
                    value={typeof selectedUser.department === 'object' ? selectedUser.department?._id : selectedUser.department || ''}
                    onChange={e => setSelectedUser({ ...selectedUser, department: e.target.value })}
                    className={inputClass} disabled={actionLoading}>
                    <option value="">Select department</option>
                    {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className={labelClass}>Status</label>
                <select value={selectedUser.status} onChange={e => setSelectedUser({ ...selectedUser, status: e.target.value })} className={inputClass} disabled={actionLoading}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm" disabled={actionLoading}>
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25" disabled={actionLoading}>
                  {actionLoading && <FaSpinner className="animate-spin" size={13} />}
                  {actionLoading ? 'Updating...' : 'Update User'}
                </button>
              </div>
            </form>
          </div>
        </ModalWrapper>
      )}

      {/* Delete Modal */}
      {showDeleteModal && userToDelete && (
        <ModalWrapper onClose={() => setShowDeleteModal(false)}>
          <div className="p-6 text-center">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaExclamationTriangle className="text-red-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Delete User?</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">
              Are you sure you want to delete "<strong>{userToDelete.name}</strong>"? This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm" disabled={actionLoading}>
                Cancel
              </button>
              <button onClick={handleDeleteUser}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition font-bold text-sm flex items-center justify-center gap-2" disabled={actionLoading}>
                {actionLoading && <FaSpinner className="animate-spin" size={13} />}
                {actionLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}

      {/* Status Modal */}
      {showStatusModal && selectedUser && (
        <ModalWrapper onClose={() => setShowStatusModal(false)}>
          <div className="p-6 text-center">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaUserCheck className="text-amber-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Change Status?</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">
              Change "<strong>{selectedUser.name}</strong>" from{' '}
              <span className="font-bold text-slate-700">{selectedUser.status}</span> →{' '}
              <span className="font-bold text-slate-700">{selectedUser.status === 'active' ? 'inactive' : 'active'}</span>?
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowStatusModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm" disabled={actionLoading}>
                Cancel
              </button>
              <button onClick={handleStatusChange}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25" disabled={actionLoading}>
                {actionLoading && <FaSpinner className="animate-spin" size={13} />}
                {actionLoading ? 'Updating...' : 'Confirm'}
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
};

export default UserManagement;