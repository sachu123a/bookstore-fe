
import React from 'react'
import { Link } from 'react-router-dom'
import { FaTimesCircle, FaRedo, FaHome, FaShoppingBag, FaHeadset } from 'react-icons/fa'

const Failed = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 flex items-center justify-center px-4 py-10">

      <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl shadow-red-100 border border-red-100 p-8 md:p-12 text-center">

        {/* Failed Icon */}
        <div className="flex justify-center mb-7">
          <div className="w-28 h-28 bg-red-100 rounded-full flex items-center justify-center">
            <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-200">
              <FaTimesCircle className="text-white text-5xl" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <p className="text-red-500 font-bold tracking-widest text-sm uppercase mb-3">
          Payment Unsuccessful
        </p>

        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
          Oops! Payment Failed
        </h1>

        <p className="text-gray-500 leading-relaxed mb-8">
          We couldn't process your payment. Don't worry!
          Your book is not lost. Please try again to complete your purchase.
        </p>

        {/* Payment Status */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 mb-8 text-left">

          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-500 text-sm">Payment Status</span>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">
              FAILED
            </span>
          </div>

          <div className="border-t border-red-200 my-4"></div>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shrink-0">
              <FaTimesCircle className="text-red-500 text-xl" />
            </div>

            <div>
              <h3 className="font-bold text-gray-800 text-sm">
                Transaction Not Completed
              </h3>
              <p className="text-gray-500 text-xs mt-1">
                No successful purchase has been confirmed.
              </p>
            </div>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">

          <Link
            to="/books"
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-red-200 hover:-translate-y-1"
          >
            <FaRedo />
            Try Again
          </Link>

          <Link
            to="/"
            className="w-full border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300"
          >
            <FaHome />
            Back to Home
          </Link>

        </div>

        {/* Support */}
        <div className="flex items-center justify-center gap-2 mt-8 text-gray-400 text-xs">
          <FaHeadset className="text-red-400" />
          Need help? Contact our support team.
        </div>

        <p className="text-gray-400 text-xs mt-4">
          Thank you for choosing our Book Store ❤️
        </p>

      </div>
    </div>
  )
}

export default Failed
