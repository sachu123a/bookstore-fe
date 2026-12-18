import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaBook,
  FaShoppingBag,
  FaTrophy,
  FaCrown,
  FaMedal,
  FaArrowUp,
} from "react-icons/fa";
import { getAllBooks, getAllUsers, getPurchasedBooks } from "../../services/allAPI";


const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [soldBooks, setSoldBooks] = useState([]);

  const getDashboardData = async () => {
    try {
      const userResponse = await getAllUsers();
      const bookResponse = await getAllBooks("");
      const soldResponse = await getPurchasedBooks();

      if (userResponse.status === 200) {
        setUsers(userResponse.data);
      }

      if (bookResponse.status === 200) {
        setBooks(bookResponse.data);
      }

      if (soldResponse.status === 200) {
        setSoldBooks(soldResponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  const totalUsers = users.filter(
    (user) => user.userType !== "admin"
  ).length;

  const sellerData = Object.values(
    soldBooks.reduce((acc, book) => {
      const seller = book.sellerMail;

      if (seller) {
        if (!acc[seller]) {
          acc[seller] = {
            email: seller,
            totalSales: 0,
          };
        }

        acc[seller].totalSales += 1;
      }

      return acc;
    }, {})
  )
    .sort((a, b) => b.totalSales - a.totalSales)
    .slice(0, 3);

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      subtitle: "Registered customers",
      icon: FaUsers,
      color: "text-blue-600",
      bg: "bg-blue-50",
      number: "01",
    },
    {
      title: "Total Books",
      value: books.length,
      subtitle: "Books in bookstore",
      icon: FaBook,
      color: "text-violet-600",
      bg: "bg-violet-50",
      number: "02",
    },
    {
      title: "Total Sold Books",
      value: soldBooks.length,
      subtitle: "Recorded purchases",
      icon: FaShoppingBag,
      color: "text-teal-600",
      bg: "bg-teal-50",
      number: "03",
    },
  ];

  const rankStyles = [
    {
      icon: FaCrown,
      color: "bg-amber-100 text-amber-600",
      border: "border-amber-200",
      label: "FIRST PLACE",
    },
    {
      icon: FaMedal,
      color: "bg-slate-200 text-slate-600",
      border: "border-slate-200",
      label: "SECOND PLACE",
    },
    {
      icon: FaMedal,
      color: "bg-orange-100 text-orange-600",
      border: "border-orange-200",
      label: "THIRD PLACE",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f8fc]">

      {/* Header */}
      <div className="bg-[#172554] px-6 md:px-12 py-10 md:py-14">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal-300 text-xs font-bold tracking-[4px] uppercase mb-4">
            BOOKNEST / ADMINISTRATION
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-white">
            Dashboard Overview
          </h1>

          <p className="text-blue-200 mt-3 text-sm md:text-base">
            Welcome to your bookstore management dashboard.
          </p>

          <div className="w-16 h-1 bg-teal-400 mt-7 rounded-full"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-12 py-10">

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-20">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 shadow-lg shadow-slate-200/60 border border-gray-100 hover:-translate-y-1 transition duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className={`${item.bg} ${item.color} p-4 rounded-2xl`}>
                    <Icon size={24} />
                  </div>

                  <span className="text-4xl font-bold text-gray-100">
                    {item.number}
                  </span>
                </div>

                <p className="text-gray-500 text-sm font-medium mt-7">
                  {item.title}
                </p>

                <h2 className="text-4xl font-bold text-slate-800 mt-2">
                  {item.value.toLocaleString("en-IN")}
                </h2>

                <div className="flex items-center gap-2 mt-4">
                  <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                  <p className="text-xs text-gray-400">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}

        </div>

        {/* Top Sellers */}
        <div className="mt-12">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-3">
            <div>
              <p className="text-teal-600 text-xs font-bold tracking-[3px] uppercase mb-2">
                SELLER PERFORMANCE
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                Top 3 Sellers
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Our best performing sellers based on books sold.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-teal-700 bg-teal-50 px-4 py-2 rounded-full w-fit">
              <FaArrowUp />
              Top performers
            </div>
          </div>

          {sellerData.length > 0 ? (

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {sellerData.map((seller, index) => {
                const RankIcon = rankStyles[index].icon;

                return (
                  <div
                    key={seller.email}
                    className={`bg-white rounded-2xl p-7 border ${rankStyles[index].border} shadow-sm hover:shadow-xl transition duration-300`}
                  >
                    <div className="flex justify-between items-center">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${rankStyles[index].color}`}>
                        <RankIcon size={26} />
                      </div>

                      <span className="text-xs font-bold tracking-wider text-gray-400">
                        {rankStyles[index].label}
                      </span>
                    </div>

                    <div className="mt-7">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                        Seller
                      </p>

                      <h3 className="text-base font-bold text-slate-800 break-all">
                        {seller.email}
                      </h3>
                    </div>

                    <div className="mt-7 pt-5 border-t border-gray-100 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-gray-400">
                          Total books sold
                        </p>

                        <h4 className="text-3xl font-bold text-teal-600 mt-1">
                          {seller.totalSales}
                        </h4>
                      </div>

                      <div className="bg-teal-50 text-teal-600 p-3 rounded-xl">
                        <FaShoppingBag size={20} />
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>

          ) : (

            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <FaTrophy className="text-4xl text-gray-300 mx-auto mb-4" />

              <h3 className="text-lg font-bold text-slate-700">
                No Seller Data Available
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                Seller rankings will appear when books are purchased.
              </p>
            </div>

          )}

        </div>

        {/* Footer */}
        <div className="text-center mt-14 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            © 2026 BookNest. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;