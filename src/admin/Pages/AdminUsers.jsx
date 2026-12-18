
import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaSearch,
  FaUserCircle,
  FaSyncAlt,
  FaTrash,
} from "react-icons/fa";

import {
  getAllUsers,
  deleteUser,
} from "../../services/allAPI";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await getAllUsers();

      if (response.status === 200) {
        setUsers(response.data);
      }
    } catch (error) {
      console.log("Fetch users error:", error);
      alert("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteUser(id);

      if (response.status === 200) {
        alert("User deleted successfully!");
        fetchUsers();
      }
    } catch (error) {
      console.log("Delete user error:", error);
      alert(
        error.response?.data?.message || "Failed to delete user"
      );
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search users
  const filteredUsers = users.filter((user) => {
    const searchValue = search.toLowerCase();

    return (
      user.userName?.toLowerCase().includes(searchValue) ||
      user.email?.toLowerCase().includes(searchValue) ||
      user.userType?.toLowerCase().includes(searchValue)
    );
  });

  // Dashboard statistics
  const totalUsers = users.length;

  const totalAdmins = users.filter(
    (user) => user.userType === "admin"
  ).length;

  const totalCustomers = users.filter(
    (user) => user.userType !== "admin"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            User Management
          </h1>
          <p className="text-gray-500 mt-1">
            Manage and monitor all registered users.
          </p>
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition disabled:opacity-50"
        >
          <FaSyncAlt className={loading ? "animate-spin" : ""} />
          Refresh Users
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Users</p>
              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {totalUsers}
              </h2>
            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-xl">
              <FaUsers size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Customers</p>
              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {totalCustomers}
              </h2>
            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-xl">
              <FaUserCircle size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Admins</p>
              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {totalAdmins}
              </h2>
            </div>

            <div className="bg-purple-100 text-purple-600 p-4 rounded-xl">
              <FaUserCircle size={24} />
            </div>
          </div>
        </div>

      </div>

      {/* User Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

        {/* Search */}
        <div className="p-5 border-b border-gray-100">
          <div className="relative max-w-md">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search by name, email or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                <th className="p-5">Member</th>
                <th className="p-5">Email</th>
                <th className="p-5">Bio</th>
                <th className="p-5">Account Type</th>
                <th className="p-5">Status</th>
                <th className="p-5">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center p-10 text-gray-500"
                  >
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (

                  <tr
                    key={user._id}
                    className="hover:bg-gray-50 transition"
                  >

                    {/* Member */}
                    <td className="p-5">
                      <div className="flex items-center gap-3">

                        {user.profilePic ? (
                          <img
                            src={user.profilePic}
                            alt={user.userName}
                            className="w-11 h-11 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                            <FaUserCircle size={25} />
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-800">
                            {user.userName}
                          </p>
                          <p className="text-xs text-gray-400">
                            ID: {user._id}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* Email */}
                    <td className="p-5 text-gray-600">
                      {user.email}
                    </td>

                    {/* Bio */}
                    <td className="p-5 text-gray-500">
                      {user.bio || "No bio available"}
                    </td>

                    {/* Account Type */}
                    <td className="p-5">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                        {user.userType || "user"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="p-5">
                      <span className="flex items-center gap-2 text-green-600 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Active
                      </span>
                    </td>

                    {/* Delete Action */}
                    <td className="p-5">
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition"
                      >
                        <FaTrash />
                        Delete
                      </button>
                    </td>

                  </tr>

                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center p-10 text-gray-500"
                  >
                    No users found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 text-sm text-gray-500">
          Showing {filteredUsers.length} of {totalUsers} users
        </div>

      </div>

    </div>
  );
};

export default AdminUsers;
