/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const APIContext = createContext({});

export const useAPI = () => useContext(APIContext);

export const APIProvider = ({ children }) => {
  const API_URL = import.meta.env.VITE_API_URL;

  // Auth state
  const [token, setToken] = useState(localStorage.getItem("scms_token") || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("scms_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);

  // Update localStorage when auth state changes
  useEffect(() => {
    if (token && user) {
      localStorage.setItem("scms_token", token);
      localStorage.setItem("scms_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("scms_token");
      localStorage.removeItem("scms_user");
    }
    setLoading(false);
  }, [token, user]);

  // Socket Connection Management
  useEffect(() => {
    if (token && user) {
      const socketUrl = API_URL.replace('/api', '');
      const newSocket = io(socketUrl);

      newSocket.on("connect", () => {
        console.log("Connected to notification server");
        newSocket.emit("join", user._id);
        if (user.role === 'staff' && user.department?._id) {
          newSocket.emit("join_department", user.department._id);
        } else if (user.role === 'staff' && typeof user.department === 'string') {
          newSocket.emit("join_department", user.department);
        }
      });

      newSocket.on("notification", (data) => {
        toast.success(data.message, {
          duration: 5000,
          icon: '🔔',
          style: {
            borderRadius: '1rem',
            background: '#fff',
            color: '#1e293b',
            border: '1px solid #e2e8f0',
            fontWeight: '600'
          }
        });
      });

      newSocket.on("dept_notification", (data) => {
        toast.success(data.message, {
          duration: 6000,
          style: {
            borderRadius: '1rem',
            background: '#eff6ff',
            color: '#1e40af',
            border: '2px solid #3b82f6',
            fontWeight: '800'
          },
          icon: '📢'
        });
        // You could also trigger a dashboard data refresh here if needed
      });

      setSocket(newSocket);

      return () => {
        newSocket.disconnect();
      };
    } else {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
    }
  }, [token, user]);

  // Helper to get axios config with auth header
  const getConfig = (contentType = "application/json") => {
    if (!token) throw new Error("No token found. Please login first.");
    return {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": contentType,
      },
    };
  };

  // ==================== AUTH ====================
  const register = async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, userData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
      throw new Error(message);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, { email, password });
      const { token, user } = response.data;
      setToken(token);
      setUser(user);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);
      throw new Error(message);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const forgotPassword = async (email) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/forgot-password`, { email });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to send reset email";
      toast.error(message);
      throw new Error(message);
    }
  };

  // ✅ Updated to match backend (expects token and newPassword)
  const resetPassword = async (token, newPassword) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/reset-password`, {
        token,
        newPassword,
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Password reset failed";
      toast.error(message);
      throw new Error(message);
    }
  };

  // ==================== CITIZEN ====================
  const getCitizenDashboard = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/citizen/dashboard-stats`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getMyComplaints = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/citizen/complaints`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getComplaintById = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/api/citizen/complaints/${id}`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const submitComplaint = async (formData) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/citizen/complaints`,
        formData,
        getConfig("multipart/form-data")
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const submitFeedback = async (complaintId, feedbackData) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/citizen/feedback/${complaintId}`,
        feedbackData,
        getConfig()
      );
      toast.success("Feedback submitted. Thank you!");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // Public tracking (no token needed)
  const trackComplaint = async (complaintId) => {
    try {
      const response = await axios.get(`${API_URL}/api/citizen/track/${complaintId}`);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Complaint not found";
      toast.error(message);
      throw new Error(message);
    }
  };

  // ✅ NEW: Citizen profile update
  const updateCitizenProfile = async (profileData) => {
    try {
      const response = await axios.put(`${API_URL}/api/citizen/profile`, profileData, getConfig());
      toast.success("Profile updated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ==================== STAFF ====================
  const getStaffDashboard = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/staff/dashboard`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getDepartmentComplaints = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/staff/complaints`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getStaffComplaintById = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/api/staff/complaints/${id}`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const updateStaffComplaint = async (id, updateData) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/staff/complaints/${id}`,
        updateData,
        getConfig()
      );
      toast.success("Complaint updated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const addComment = async (id, comment) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/complaints/${id}/comments`,
        { comment },
        getConfig()
      );
      toast.success("Comment added");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ✅ NEW: Accept complaint
  const acceptStaffComplaint = async (id, notes = "") => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/complaints/${id}/accept`,
        { notes },
        getConfig()
      );
      toast.success("Complaint accepted");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ✅ NEW: Reject complaint
  const rejectStaffComplaint = async (id, reason = "") => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/complaints/${id}/reject`,
        { reason },
        getConfig()
      );
      toast.success("Complaint rejected");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ✅ NEW: Resolve complaint with image support
  const resolveStaffComplaint = async (id, formData) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/complaints/${id}/resolve`,
        formData,
        getConfig("multipart/form-data")
      );
      toast.success("Complaint resolved successfully!");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ✅ NEW: Add internal note
  const addInternalNote = async (id, note) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/complaints/${id}/internal-notes`,
        { note },
        getConfig()
      );
      toast.success("Internal note added");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getAISuggestion = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/api/staff/complaints/${id}/suggest`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ✅ NEW: Escalate complaint
  const escalateStaffComplaint = async (id) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/complaints/${id}/escalate`,
        {},
        getConfig()
      );
      toast.success("Complaint escalated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getStaffProfile = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/staff/profile`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const updateStaffProfile = async (profileData) => {
    try {
      const response = await axios.put(`${API_URL}/api/staff/profile`, profileData, getConfig());
      toast.success("Profile updated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const changeStaffPassword = async (passwordData) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/staff/change-password`,
        passwordData,
        getConfig()
      );
      toast.success("Password changed");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const updateStaffPreferences = async (preferences) => {
    try {
      const response = await axios.put(`${API_URL}/api/staff/preferences`, preferences, getConfig());
      toast.success("Preferences saved");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ==================== ADMIN ====================
  const getAdminDashboard = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/dashboard`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getAllComplaints = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/complaints`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getAdminComplaintById = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/complaints/${id}`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const updateAdminComplaint = async (id, updateData) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/admin/complaints/${id}`,
        updateData,
        getConfig()
      );
      toast.success("Complaint updated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const deleteAdminComplaint = async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/api/admin/complaints/${id}`, getConfig());
      toast.success("Complaint deleted");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ✅ NEW: Admin add complaint
  const addAdminComplaint = async (complaintData) => {
    try {
      const response = await axios.post(`${API_URL}/api/admin/complaints`, complaintData, getConfig());
      toast.success("Complaint added");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // Users
  const getAllUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/users`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const createUser = async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/api/admin/users`, userData, getConfig());
      toast.success("User created");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const updateUser = async (id, userData) => {
    try {
      const response = await axios.patch(`${API_URL}/api/admin/users/${id}`, userData, getConfig());
      toast.success("User updated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/api/admin/users/${id}`, getConfig());
      toast.success("User deleted");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // Departments
  const getAllDepartments = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/departments`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const createDepartment = async (deptData) => {
    try {
      const response = await axios.post(`${API_URL}/api/admin/departments`, deptData, getConfig());
      toast.success("Department created");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const updateDepartment = async (id, deptData) => {
    try {
      const response = await axios.patch(`${API_URL}/api/admin/departments/${id}`, deptData, getConfig());
      toast.success("Department updated");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const deleteDepartment = async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/api/admin/departments/${id}`, getConfig());
      toast.success("Department deleted");
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // Reports
  const getReports = async (range = "month", type = "overview") => {
    try {
      const response = await axios.get(
        `${API_URL}/api/admin/reports?range=${range}&type=${type}`,
        getConfig()
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getHotspots = async (range = "month") => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/hotspots?range=${range}`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getDuplicates = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/duplicates`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // ==================== PUBLIC (no auth) ====================
  const getPublicStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/public/stats`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch public stats:", error);
      return null;
    }
  };

  const getPublicDepartments = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/public/departments`);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch public departments:", error);
      return [];
    }
  };

  // ==================== Error Handler ====================
  const handleApiError = (error) => {
    console.error("API Error:", error);
    let message = "An error occurred";
    if (error.response) {
      message = error.response.data?.message || error.response.data?.error || `Error ${error.response.status}`;
      if (error.response.status === 401) {
        logout();
        message = "Session expired. Please login again.";
      }
    } else if (error.request) {
      message = "Network error. Please check your connection.";
    } else {
      message = error.message;
    }
    toast.error(message);
    throw new Error(message);
  };


  // In your API context (AuthContext.js), add:

  const mergeDuplicates = async (ids) => {
    try {
      const response = await axios.post(`${API_URL}/api/admin/duplicates/merge`, { ids }, getConfig());
      toast.success('Duplicates merged');
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const ignoreDuplicates = async (ids) => {
    try {
      const response = await axios.post(`${API_URL}/api/admin/duplicates/ignore`, { ids }, getConfig());
      toast.success('Duplicates ignored');
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const getAllFeedback = async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(`${API_URL}/api/admin/feedback?${query}`, getConfig());
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  // Citizen password change
  const changeCitizenPassword = async (passwordData) => {
    try {
      const response = await axios.post(`${API_URL}/api/citizen/change-password`, passwordData, getConfig());
      toast.success('Password changed');
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  };

  const value = {
    // Auth state
    user,
    token,
    loading,
    isAuthenticated: !!user,
    // Auth methods
    register,
    login,
    logout,
    forgotPassword,
    resetPassword,
    // Citizen
    getCitizenDashboard,
    getMyComplaints,
    getComplaintById,
    submitComplaint,
    submitFeedback,
    trackComplaint,
    updateCitizenProfile, // ✅ new
    changeCitizenPassword, // ✅ new
    // Staff
    getStaffDashboard,
    getDepartmentComplaints,
    getStaffComplaintById,
    updateStaffComplaint,
    addComment,
    escalateStaffComplaint,
    acceptStaffComplaint, // ✅ new
    rejectStaffComplaint, // ✅ new
    resolveStaffComplaint, // ✅ new
    addInternalNote, // ✅ new
    getAISuggestion, // ✅ new
    getStaffProfile,
    updateStaffProfile,
    changeStaffPassword,
    updateStaffPreferences,
    // Admin
    getAdminDashboard,
    getAllComplaints,
    getAdminComplaintById,
    updateAdminComplaint,
    deleteAdminComplaint,
    addAdminComplaint, // ✅ new
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
    getAllDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment,
    getReports,
    getHotspots,
    getDuplicates,
    mergeDuplicates, // ✅ new
    ignoreDuplicates, // ✅ new
    getAllFeedback, // ✅ new
    // Public
    getPublicStats,
    getPublicDepartments,
    // Utility
    getConfig,
  };

  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
};