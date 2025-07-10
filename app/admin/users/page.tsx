"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence, easeOut } from "framer-motion";
import { getUsers, User, updateUserStatus, deleteUser, createUser, CreateUserData } from "@/lib/user";

const UserManagement = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [actionType, setActionType] = useState<"block" | "unblock" | "delete">(
    "block",
  );
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserData, setNewUserData] = useState<CreateUserData>({
    email: "",
    password: "",
  });
  const [isCreatingUser, setIsCreatingUser] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const usersData = await getUsers();
        setUsers(usersData);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.email
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleActionClick = (
    user: User,
    action: "block" | "unblock" | "delete",
  ) => {
    setSelectedUser(user);
    setActionType(action);
    setShowModal(true);
  };

  const handleConfirmAction = async () => {
    if (!selectedUser) return;

    try {
      let success = false;

      if (actionType === "delete") {
        success = await deleteUser(selectedUser.id);
      } else if (actionType === "block") {
        success = await updateUserStatus(selectedUser.id, "blocked");
      } else if (actionType === "unblock") {
        success = await updateUserStatus(selectedUser.id, "active");
      }

      if (success) {
        // Update the local state to reflect the changes
        if (actionType === "delete") {
          setUsers(users.filter((user) => user.id !== selectedUser.id));
        } else {
          setUsers(
            users.map((user) =>
              user.id === selectedUser.id
                ? {
                    ...user,
                    status: actionType === "block" ? "blocked" : "active",
                  }
                : user,
            ),
          );
        }
      }

      // Close the modal
      setShowModal(false);
      setSelectedUser(null);
    } catch (error) {
      console.error(`Error ${actionType}ing user:`, error);
    }
  };

  const handleCancelAction = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  const handleAddUser = () => {
    setShowAddUserModal(true);
  };

  const handleCreateUser = async () => {
    if (!newUserData.email || !newUserData.password) {
      alert("Please fill in all fields");
      return;
    }

    setIsCreatingUser(true);
    try {
      const result = await createUser(newUserData);
      
      if (result.success) {
        // Refresh the users list
        const usersData = await getUsers();
        setUsers(usersData);
        
        // Reset form and close modal
        setNewUserData({ email: "", password: "" });
        setShowAddUserModal(false);
        
        // Show success message (you could use a toast here)
        alert("User created successfully!");
      } else {
        alert(`Error creating user: ${result.error}`);
      }
    } catch (error) {
      console.error("Error creating user:", error);
      alert("An unexpected error occurred");
    } finally {
      setIsCreatingUser(false);
    }
  };

  const handleCancelAddUser = () => {
    setShowAddUserModal(false);
    setNewUserData({ email: "", password: "" });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Active
          </span>
        );
      case "blocked":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
            Blocked
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            {status}
          </span>
        );
    }
  };

  const getKYCStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Verified
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
            Pending
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
            Rejected
          </span>
        );
      case "unverified":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            Unverified
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            {status}
          </span>
        );
    }
  };

  const statCardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.2 + i * 0.15, ease: easeOut },
    }),
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.8 + i * 0.15, ease: easeOut },
    }),
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-lg md:text-xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 text-lg md:text-xl">
      {/* Header */}
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeOut }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2"
        >
          User Management
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-gray-600 dark:text-gray-300"
        >
          Manage user accounts, view profiles, and control access
        </motion.p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          {
            title: "Total Users",
            value: users.length,
            icon: (
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            ),
            color: "bg-blue-100 dark:bg-blue-900/30",
          },
          {
            title: "Active Users",
            value: users.filter((u) => u.status === "active").length,
            icon: (
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            ),
            color: "bg-green-100 dark:bg-green-900/30",
          },
          {
            title: "Pending KYC",
            value: users.filter((u) => u.kyc_status === "pending").length,
            icon: (
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            ),
            color: "bg-yellow-100 dark:bg-yellow-900/30",
          },
          {
            title: "Blocked Users",
            value: users.filter((u) => u.status === "blocked").length,
            icon: (
              <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            ),
            color: "bg-red-100 dark:bg-red-900/30",
          },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform duration-200"
            custom={i}
            initial="hidden"
            animate="visible"
            variants={statCardVariants}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-medium text-gray-600 dark:text-gray-400">
                  {card.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${card.color}`}>{card.icon}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters and Search */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-6"
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={0}
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users by email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="blocked">Blocked</option>
            </select>
            <button
              onClick={handleAddUser}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add User
            </button>
          </div>
        </div>
      </motion.div>

      {/* Users Table */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={1}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  KYC Status
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Join Date
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-center text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                  >
                    {searchTerm || statusFilter !== "all"
                      ? "No users found matching your criteria"
                      : "No users found"}
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div>
                        <div className="text-lg font-medium text-gray-900 dark:text-white">
                          {user.email.split("@")[0]}
                        </div>
                        <div className="text-lg text-gray-500 dark:text-gray-400">
                          {user.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {getStatusBadge(user.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {getKYCStatusBadge(user.kyc_status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-lg text-gray-500 dark:text-gray-400">
                      {formatDate(user.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-lg text-gray-500 dark:text-gray-400">
                      {formatDate(new Date().toISOString())}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-lg font-medium">
                      <div className="flex items-center justify-center space-x-2">
                        {user.status === "active" ? (
                          <button
                            className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                            onClick={() => handleActionClick(user, "block")}
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            className="p-1 text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                            onClick={() => handleActionClick(user, "unblock")}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                          onClick={() => handleActionClick(user, "delete")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleCancelAction}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-2xl max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
                  {actionType === "delete" ? (
                    <Trash2 className="h-6 w-6 text-red-600 dark:text-red-400" />
                  ) : actionType === "block" ? (
                    <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                  ) : (
                    <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Confirm{" "}
                  {actionType === "delete"
                    ? "Deletion"
                    : actionType === "block"
                      ? "Block"
                      : "Unblock"}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to {actionType} user{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {selectedUser?.email.split("@")[0]}
                  </span>
                  ? This action cannot be undone.
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelAction}
                    className="flex-1 px-4 py-2 text-lg font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmAction}
                    className={`flex-1 px-4 py-2 text-lg font-medium text-white rounded-lg transition-colors duration-200 ${
                      actionType === "delete" || actionType === "block"
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {actionType === "delete"
                      ? "Delete"
                      : actionType === "block"
                        ? "Block"
                        : "Unblock"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add User Modal */}
      <AnimatePresence>
        {showAddUserModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleCancelAddUser}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-2xl max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 mb-4">
                  <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Add New User
                </h3>
                
                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newUserData.email}
                      onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="user@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={newUserData.password}
                      onChange={(e) => setNewUserData({ ...newUserData, password: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Enter password"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button
                    onClick={handleCancelAddUser}
                    disabled={isCreatingUser}
                    className="flex-1 px-4 py-2 text-lg font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateUser}
                    disabled={isCreatingUser || !newUserData.email || !newUserData.password}
                    className="flex-1 px-4 py-2 text-lg font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCreatingUser ? "Creating..." : "Create User"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserManagement;
