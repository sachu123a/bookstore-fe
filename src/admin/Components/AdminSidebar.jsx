
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaTachometerAlt,
  FaBook,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: FaTachometerAlt },
    { name: "Manage Books", path: "/admin/books", icon: FaBook },
    { name: "Manage Users", path: "/admin/users", icon: FaUsers },
  ];

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#172554] text-white flex flex-col shrink-0">

      <div className="px-6 py-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="bg-teal-400 p-3 rounded-xl">
            <FaBookOpen className="text-xl text-[#172554]" />
          </div>

          <div>
            <h1 className="text-2xl font-bold">BookNest</h1>
            <p className="text-xs text-teal-300 tracking-[3px]">
              ADMIN PANEL
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 py-8 flex-1">
        <p className="text-xs text-blue-300 font-bold tracking-[3px] mb-6 px-3">
          MAIN MENU
        </p>

        <nav className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-teal-400 text-[#172554] font-bold shadow-lg"
                      : "text-blue-100 hover:bg-white/10"
                  }`
                }
              >
                <Icon size={19} />
                <span className="text-sm">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-5 border-t border-white/10">
        <div className="flex items-center gap-3 mb-5 px-2">
          <div className="w-11 h-11 rounded-full bg-teal-400 flex items-center justify-center text-[#172554] font-bold text-lg">
            A
          </div>

          <div>
            <h3 className="text-sm font-semibold">Administrator</h3>
            <p className="text-xs text-blue-300">BookNest Admin</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition"
        >
          <FaSignOutAlt />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

    </aside>
  );
};

export default AdminSidebar;
