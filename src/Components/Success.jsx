
import React from 'react'
import { Link } from 'react-router-dom'
import { FaCheckCircle, FaBookOpen, FaShoppingBag, FaHome } from "react-icons/fa";

const Success = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4 py-10">

      <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl shadow-green-100 border border-green-100 p-8 md:p-12 text-center">

        {/* Success Icon */}
        <div className="flex justify-center mb-7">
          <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-200">
              <FaCheckCircle className="text-white text-5xl" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <p className="text-green-600 font-bold tracking-widest text-sm uppercase mb-3">
          Payment Successful
        </p>

        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
          Thank You!
        </h1>

        <p className="text-gray-500 leading-relaxed mb-8">
          Your payment has been completed successfully.
          Your new book is waiting for you. Happy Reading!
        </p>

        {/* Order Status */}
        <div className="bg-green-50 border border-green-100 rounded-2xl p-5 mb-8 text-left">

          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-500 text-sm">Payment Status</span>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
              PAID
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">Order Status</span>
            <span className="text-green-700 font-semibold text-sm">
              Confirmed
            </span>
          </div>

          <div className="border-t border-green-200 my-4"></div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center">
              <FaBookOpen className="text-green-600 text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">
                Book Purchase
              </h3>
              <p className="text-gray-500 text-xs">
                Thank you for shopping with us
              </p>
            </div>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">

          <Link
            to="/books"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-200 hover:-translate-y-1"
          >
            <FaShoppingBag />
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="w-full border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300"
          >
            <FaHome />
            Back to Home
          </Link>

        </div>

        <p className="text-gray-400 text-xs mt-8">
          Thank you for supporting our Book Store ❤️
        </p>

      </div>
    </div>
  )
}

export default Success
