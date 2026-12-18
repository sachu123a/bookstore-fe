
import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#f6f8fc]">

      <AdminSidebar />

      <main className="flex-1 min-w-0 overflow-x-hidden">
        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;
