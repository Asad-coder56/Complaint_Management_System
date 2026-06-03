import React, { useState, useEffect } from 'react';
import {
  FaBuilding, FaUsers, FaEdit, FaTrash, FaPlus,
  FaPhone, FaEnvelope, FaSearch, FaSpinner, FaTimes,
  FaExclamationTriangle, FaTag
} from 'react-icons/fa';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const inputClass = "w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 placeholder-slate-400 transition-all";
const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";
const CATEGORIES = ['Sanitation', 'Water', 'Electricity', 'Infrastructure', 'Recreation', 'Health'];

const ModalWrapper = ({ children }) => (
  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-slate-900/20">
      {children}
    </div>
  </div>
);

const DeptForm = ({ data, setData, onSubmit, submitLabel, actionLoading, onCancel }) => (
  <form onSubmit={onSubmit} className="space-y-4">
    <div>
      <label className={labelClass}>Department Name *</label>
      <input type="text" required value={data.name} onChange={e => setData({ ...data, name: e.target.value })} className={inputClass} disabled={actionLoading} />
    </div>
    <div>
      <label className={labelClass}>Category *</label>
      <select required value={data.category} onChange={e => setData({ ...data, category: e.target.value })} className={inputClass} disabled={actionLoading}>
        <option value="">Select category</option>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
    <div>
      <label className={labelClass}>Description</label>
      <textarea value={data.description} onChange={e => setData({ ...data, description: e.target.value })} rows="3" className={inputClass} disabled={actionLoading} />
    </div>
    <div>
      <label className={labelClass}>Department Head</label>
      <input type="text" value={data.head} onChange={e => setData({ ...data, head: e.target.value })} className={inputClass} disabled={actionLoading} />
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className={labelClass}>Email</label>
        <input type="email" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} className={inputClass} disabled={actionLoading} />
      </div>
      <div>
        <label className={labelClass}>Phone</label>
        <input type="tel" value={data.phone} onChange={e => setData({ ...data, phone: e.target.value })} className={inputClass} disabled={actionLoading} />
      </div>
    </div>
    <div className="flex gap-3 pt-2">
      <button type="button" onClick={onCancel}
        className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm" disabled={actionLoading}>
        Cancel
      </button>
      <button type="submit"
        className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25" disabled={actionLoading}>
        {actionLoading && <FaSpinner className="animate-spin" size={13} />}
        {actionLoading ? 'Saving...' : submitLabel}
      </button>
    </div>
  </form>
);

const DepartmentManagement = () => {
  const { getAllDepartments, createDepartment, updateDepartment, deleteDepartment } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [departmentToDelete, setDepartmentToDelete] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const emptyForm = { name: '', description: '', head: '', email: '', phone: '', category: '' };
  const [newDepartment, setNewDepartment] = useState(emptyForm);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getAllDepartments();
        setDepartments(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [getAllDepartments]);

  const filtered = departments.filter(d =>
    d.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const created = await createDepartment(newDepartment);
      setDepartments(prev => [...prev, created.department || created]);
      setShowAddModal(false);
      setNewDepartment(emptyForm);
    } catch (err) {
      toast.error(err.message || 'Failed to add department');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const updated = await updateDepartment(selectedDepartment._id, selectedDepartment);
      if (updated) setDepartments(prev => prev.map(d => d._id === updated._id ? updated : d));
      setShowEditModal(false);
      setSelectedDepartment(null);
    } catch (err) {
      toast.error(err.message || 'Failed to update department');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!departmentToDelete) return;
    setActionLoading(true);
    try {
      await deleteDepartment(departmentToDelete._id);
      setDepartments(prev => prev.filter(d => d._id !== departmentToDelete._id));
      setShowDeleteModal(false);
      setDepartmentToDelete(null);
    } catch (err) {
      toast.error(err.message || 'Failed to delete department');
    } finally {
      setActionLoading(false);
    }
  };


  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-slate-500 font-medium text-sm">Loading departments...</p>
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
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Department Management</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Manage municipal departments</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold"
        >
          <FaPlus size={13} /> Add Department
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Total Departments</p>
              <p className="text-2xl font-bold text-blue-600">{departments.length}</p>
            </div>
            <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600"><FaBuilding /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Categories</p>
              <p className="text-2xl font-bold text-indigo-600">{new Set(departments.map(d => d.category).filter(Boolean)).size}</p>
            </div>
            <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600"><FaTag /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">With Head Assigned</p>
              <p className="text-2xl font-bold text-emerald-600">{departments.filter(d => d.head).length}</p>
            </div>
            <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600"><FaUsers /></div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6 shadow-sm">
        <label className={labelClass}>Search Departments</label>
        <div className="relative max-w-sm">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="text" value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className={inputClass + ' pl-9'} placeholder="Name or description..."
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
          <FaBuilding className="text-slate-200 mx-auto mb-3" size={48} />
          <p className="text-slate-400 font-medium text-sm">No departments found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(dept => (
            <div key={dept._id} className="bg-white rounded-2xl border border-slate-100 hover:shadow-lg hover:shadow-blue-500/5 hover:border-blue-100 transition-all group">
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/25 shrink-0">
                      <FaBuilding className="text-white text-sm" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-tight">{dept.name}</h3>
                      {dept.category && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-100">
                          {dept.category}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => { setSelectedDepartment(dept); setShowEditModal(true); }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition" title="Edit"
                    ><FaEdit size={14} /></button>
                    <button
                      onClick={() => { setDepartmentToDelete(dept); setShowDeleteModal(true); }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition" title="Delete"
                    ><FaTrash size={14} /></button>
                  </div>
                </div>

                <p className="text-slate-500 text-sm font-medium mb-4 line-clamp-2">{dept.description || 'No description provided'}</p>

                <div className="space-y-2.5 border-t border-slate-50 pt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <FaUsers className="text-slate-300 shrink-0" size={13} />
                    <span className="text-slate-500 font-medium">Head:</span>
                    <span className="font-semibold text-slate-800 truncate">{dept.head || 'Not assigned'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FaEnvelope className="text-slate-300 shrink-0" size={13} />
                    <span className="text-slate-600 truncate font-medium">{dept.email || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FaPhone className="text-slate-300 shrink-0" size={13} />
                    <span className="text-slate-600 font-medium">{dept.phone || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <ModalWrapper>
          <div className="p-6">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Add Department</h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">A welcome email will be sent</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition" disabled={actionLoading}>
                <FaTimes size={18} />
              </button>
            </div>
            <DeptForm data={newDepartment} setData={setNewDepartment} onSubmit={handleAdd} submitLabel="Add Department" actionLoading={actionLoading} onCancel={() => setShowAddModal(false)} />
          </div>
        </ModalWrapper>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedDepartment && (
        <ModalWrapper>
          <div className="p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Edit Department</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition" disabled={actionLoading}>
                <FaTimes size={18} />
              </button>
            </div>
            <DeptForm data={selectedDepartment} setData={setSelectedDepartment} onSubmit={handleEdit} submitLabel="Update Department" actionLoading={actionLoading} onCancel={() => setShowEditModal(false)} />
          </div>
        </ModalWrapper>
      )}

      {/* Delete Modal */}
      {showDeleteModal && departmentToDelete && (
        <ModalWrapper>
          <div className="p-6 text-center">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaExclamationTriangle className="text-red-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Department?</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">
              Delete "<strong>{departmentToDelete.name}</strong>"? This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm" disabled={actionLoading}>
                Cancel
              </button>
              <button onClick={handleDelete}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition font-bold text-sm flex items-center justify-center gap-2" disabled={actionLoading}>
                {actionLoading && <FaSpinner className="animate-spin" size={13} />}
                {actionLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
};

export default DepartmentManagement;