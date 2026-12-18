
import { Route, Routes } from "react-router-dom";
import "./App.css";

import Contact from "./Pages/Contact";
import Books from "./Pages/Books";
import Auth from "./Pages/Auth";
import Pnf from "./Pages/Pnf";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";

import { useEffect, useState } from "react";

import Loader from "./Components/Loader";
import { Bounce, ToastContainer } from "react-toastify";

import SingleBooks from "./Pages/singleBooks";
import Success from "./Components/Success";
import Failed from "./Components/Failed";

// Admin imports
import AdminDashboard from "./admin/Pages/AdminDashboard";
import AdminBooks from "./admin/Pages/AdminBooks";
import AdminUsers from "./admin/Pages/AdminUsers";
import AdminLayout from "./admin/Components/AdminLayout";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={loading ? <Loader /> : <Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/books" element={<Books />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth isFromRegister={true} />} />

        <Route path="/:id/book" element={<SingleBooks />} />

        {/* Payment Routes */}
        <Route path="/success" element={<Success />} />
        <Route path="/failed" element={<Failed />} />
        <Route path="/payment-success" element={<Success />} />
        <Route path="/payment-cancel" element={<Failed />} />

        {/* Admin Routes - Sidebar Layout */}
        <Route path="/admin" element={<AdminLayout />}>

          <Route index element={<AdminDashboard />} />

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="books"
            element={<AdminBooks />}
          />

          <Route
            path="users"
            element={<AdminUsers />}
          />

        </Route>

        {/* 404 */}
        <Route path="*" element={<Pnf />} />

      </Routes>

      <ToastContainer
        position="top-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}

export default App;
