import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FaExclamationTriangle, FaMapMarkerAlt, FaPaperclip, FaUser,
  FaRobot, FaCheckCircle, FaSpinner, FaArrowLeft, FaCloudUploadAlt,
  FaTrash, FaInfoCircle, FaArrowRight
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const SubmitComplaintPage = () => {
  const navigate = useNavigate();
  const { submitComplaint, user } = useAPI();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.name || '', email: user?.email || '', phone: user?.phone || '',
    category: '', title: '', description: '',
    location: { area: '', street: '', city: '', landmark: '' },
    priority: 'medium', issueImage: null, urgencyLevel: 'standard'
  });
  const [imagePreview, setImagePreview] = useState(null);

  const categories = [
    { value: 'health', label: 'Health & Medical' }, { value: 'environment', label: 'Environment & Sanitation' },
    { value: 'garbage', label: 'Garbage Collection' }, { value: 'water', label: 'Water Supply Issues' },
    { value: 'road', label: 'Road Damage' }, { value: 'streetlight', label: 'Street Light Fault' },
    { value: 'drainage', label: 'Drainage Problems' }, { value: 'electricity', label: 'Electricity Issues' },
    { value: 'park', label: 'Park Maintenance' }, { value: 'other', label: 'Other Issues' }
  ];

  const steps = [
    { number: 1, label: 'Personal Details', icon: <FaUser /> },
    { number: 2, label: 'Complaint Info', icon: <FaExclamationTriangle /> },
    { number: 3, label: 'Location', icon: <FaMapMarkerAlt /> },
    { number: 4, label: 'Evidence', icon: <FaPaperclip /> },
    { number: 5, label: 'Review & Submit', icon: <FaCheckCircle /> }
  ];

  const urgencyLevels = [
    { value: 'emergency', label: 'Emergency', desc: 'Immediate danger to public safety' },
    { value: 'high', label: 'High Priority', desc: 'Serious inconvenience' },
    { value: 'standard', label: 'Standard', desc: 'Regular municipal service' },
    { value: 'low', label: 'Low Priority', desc: 'Minor maintenance' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({ ...prev, [parent]: { ...prev[parent], [child]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { toast.error('File size exceeds 5MB'); return; }
      setFormData(prev => ({ ...prev, issueImage: file }));
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeAttachment = () => { setFormData(prev => ({ ...prev, issueImage: null })); setImagePreview(null); };
  const nextStep = () => { if (currentStep < steps.length) setCurrentStep(currentStep + 1); };
  const prevStep = () => { if (currentStep > 1) setCurrentStep(currentStep - 1); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setIsSubmitting(true);
    try {
      const submitData = new FormData();
      submitData.append('title', formData.title); submitData.append('description', formData.description);
      submitData.append('category', formData.category); submitData.append('location', JSON.stringify(formData.location));
      submitData.append('priority', formData.priority); submitData.append('urgencyLevel', formData.urgencyLevel);
      if (formData.issueImage) submitData.append('issueImage', formData.issueImage);
      const result = await submitComplaint(submitData);
      if (result) {
        toast.success('Complaint submitted successfully!');
        setFormData({ fullName: user?.name || '', email: user?.email || '', phone: user?.phone || '', category: '', title: '', description: '', location: { area: '', street: '', city: '', landmark: '' }, priority: 'medium', issueImage: null, urgencyLevel: 'standard' });
        setImagePreview(null); setCurrentStep(1);
        setTimeout(() => navigate('/citizen/complaints'), 2000);
      }
    } catch (error) {
      // AuthContext handleApiError already shows a toast with the exact backend message
    }
    finally { setIsSubmitting(false); }
  };

  const inputClass = "w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium transition-all";

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-5">
            <h3 className="text-sm font-bold text-slate-900">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Full Name</label><input type="text" name="fullName" value={formData.fullName} disabled className={`${inputClass} bg-slate-100 text-slate-400`} /><p className="text-[10px] text-slate-400 mt-1">Auto-filled from your profile</p></div>
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Email Address</label><input type="email" name="email" value={formData.email} disabled className={`${inputClass} bg-slate-100 text-slate-400`} /></div>
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Phone Number</label><input type="tel" name="phone" value={formData.phone} disabled className={`${inputClass} bg-slate-100 text-slate-400`} /></div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-5">
            <h3 className="text-sm font-bold text-slate-900">Complaint Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Category *</label><select name="category" required value={formData.category} onChange={handleChange} className={inputClass}><option value="">Select a category</option>{categories.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}</select></div>
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Urgency Level</label><select name="urgencyLevel" value={formData.urgencyLevel} onChange={handleChange} className={inputClass}>{urgencyLevels.map(level => <option key={level.value} value={level.value}>{level.label}</option>)}</select></div>
            </div>
            <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Complaint Title *</label><input type="text" name="title" required value={formData.title} onChange={handleChange} className={inputClass} placeholder="Brief description of the issue" /></div>
            <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Detailed Description *</label><textarea name="description" required value={formData.description} onChange={handleChange} rows="4" className={inputClass} placeholder="Please provide detailed information..." /></div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-5">
            <h3 className="text-sm font-bold text-slate-900">Location Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Area/Sector *</label><input type="text" name="location.area" required value={formData.location.area} onChange={handleChange} className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Street/House #</label><input type="text" name="location.street" value={formData.location.street} onChange={handleChange} className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">City *</label><input type="text" name="location.city" required value={formData.location.city} onChange={handleChange} className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-slate-500 mb-1.5">Landmark (Optional)</label><input type="text" name="location.landmark" value={formData.location.landmark} onChange={handleChange} className={inputClass} /></div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-5">
            <h3 className="text-sm font-bold text-slate-900">Visual Evidence</h3>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50/50">
              {imagePreview ? (
                <div className="relative inline-block">
                  <img src={imagePreview} alt="Preview" className="max-h-64 rounded-xl shadow-md border border-slate-100" />
                  <button type="button" onClick={removeAttachment} className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 shadow-lg"><FaTrash size={12} /></button>
                </div>
              ) : (
                <>
                  <FaCloudUploadAlt className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 mb-4 text-sm">Upload a photo of the incident (max 5MB)</p>
                  <input type="file" onChange={handleFileChange} accept="image/*" className="hidden" id="file-upload" />
                  <label htmlFor="file-upload" className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 cursor-pointer transition-all">
                    <FaCloudUploadAlt className="mr-2" /> Choose Photo
                  </label>
                </>
              )}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-5">
            <h3 className="text-sm font-bold text-slate-900">Review & Submit</h3>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <h4 className="font-semibold text-slate-700 text-sm mb-3">Complaint Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div><span className="text-xs text-slate-400">Category:</span><p className="font-semibold text-slate-900">{categories.find(c => c.value === formData.category)?.label}</p></div>
                <div><span className="text-xs text-slate-400">Urgency:</span><p className="font-semibold text-slate-900">{urgencyLevels.find(u => u.value === formData.urgencyLevel)?.label}</p></div>
                <div className="md:col-span-2"><span className="text-xs text-slate-400">Title:</span><p className="font-semibold text-slate-900">{formData.title}</p></div>
                <div className="md:col-span-2"><span className="text-xs text-slate-400">Description:</span><p className="text-slate-700">{formData.description}</p></div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <h4 className="font-semibold text-slate-700 text-sm mb-3">Location</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div><span className="text-xs text-slate-400">Area:</span><p className="font-semibold text-slate-900">{formData.location.area}</p></div>
                <div><span className="text-xs text-slate-400">Street:</span><p className="font-semibold text-slate-900">{formData.location.street}</p></div>
                <div><span className="text-xs text-slate-400">City:</span><p className="font-semibold text-slate-900">{formData.location.city}</p></div>
                <div><span className="text-xs text-slate-400">Landmark:</span><p className="font-semibold text-slate-900">{formData.location.landmark || 'N/A'}</p></div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <h4 className="font-semibold text-slate-700 text-sm mb-3">Photo Evidence</h4>
              {imagePreview ? <img src={imagePreview} alt="Evidence" className="h-20 w-32 object-cover rounded-xl border border-slate-100 bg-white" /> : <p className="text-slate-400 text-sm">No photo attached</p>}
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Submit Complaint</h1>
            <p className="text-slate-500 mt-1 text-sm font-medium">Report municipal issues</p>
          </div>
          <Link to="/citizen/complaints" className="inline-flex items-center text-slate-500 hover:text-slate-900 text-sm font-medium">
            <FaArrowLeft className="mr-2" /> Back to Complaints
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Progress Steps */}
        <div className="border-b border-slate-100 px-6 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-xl ${currentStep >= step.number ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25' : 'bg-slate-100 text-slate-400'}`}>
                  {currentStep > step.number ? <FaCheckCircle /> : step.icon}
                </div>
                <div className="ml-2 hidden sm:block">
                  <div className="text-xs font-semibold text-slate-700">Step {step.number}</div>
                  <div className="text-[10px] text-slate-400">{step.label}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`mx-4 w-12 h-0.5 rounded-full ${currentStep > step.number ? 'bg-blue-600' : 'bg-slate-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            {renderStepContent()}
            <div className="flex justify-between pt-6 mt-6 border-t border-slate-100">
              {currentStep > 1 ? (
                <button type="button" onClick={prevStep} className="flex items-center px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 text-sm font-medium">
                  <FaArrowLeft className="mr-2" /> Previous
                </button>
              ) : <div></div>}
              {currentStep < steps.length ? (
                <button type="button" onClick={nextStep} className="flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-sm transition-all">
                  Continue <FaArrowRight className="ml-2" />
                </button>
              ) : (
                <button type="submit" disabled={isSubmitting} className="flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-sm disabled:opacity-50 transition-all">
                  {isSubmitting ? (<><FaSpinner className="animate-spin mr-2" /> Submitting...</>) : 'Submit Complaint'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaintPage;