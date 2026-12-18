
import React, { useEffect, useState } from "react";
import { FaBook, FaSearch, FaTrash, FaSyncAlt } from "react-icons/fa";
import { getAllBooks, deleteBook } from "../../services/allAPI";

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await getAllBooks("");

      if (response.status === 200) {
        setBooks(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }

    try {
      const response = await deleteBook(id);

      if (response.status === 200) {
        alert("Book deleted successfully");
        fetchBooks();
      }
    } catch (error) {
      console.log(error);
      alert("Unable to delete book");
    }
  };

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f6f8fc]">

      {/* Header */}
      <div className="bg-[#172554] px-6 md:px-10 py-10">
        <p className="text-teal-300 text-xs font-bold tracking-[4px] mb-3">
          BOOKNEST / ADMINISTRATION
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Manage Books
        </h1>

        <p className="text-blue-200 mt-3">
          Manage and monitor all books available in your bookstore.
        </p>
      </div>

      <div className="p-5 md:p-10 max-w-7xl mx-auto">

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 -mt-16 mb-10">

          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Books</p>
              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {books.length}
              </h2>
            </div>

            <div className="bg-violet-100 text-violet-600 p-4 rounded-xl">
              <FaBook size={25} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Filtered Results</p>
              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {filteredBooks.length}
              </h2>
            </div>

            <div className="bg-teal-100 text-teal-600 p-4 rounded-xl">
              <FaSearch size={25} />
            </div>
          </div>

        </div>

        {/* Search */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-7">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">

            <div className="relative flex-1">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search by book title, author or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-xl outline-none border border-gray-200 focus:border-teal-500"
              />
            </div>

            <button
              onClick={fetchBooks}
              className="flex items-center justify-center gap-2 bg-[#172554] text-white px-5 py-3 rounded-xl hover:bg-teal-600 transition"
            >
              <FaSyncAlt />
              Refresh
            </button>

          </div>
        </div>

        {/* Books Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-slate-800">
              All Books
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Complete bookstore inventory
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16 text-gray-500">
              Loading books...
            </div>
          ) : filteredBooks.length > 0 ? (

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[850px]">

                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="p-5">Book</th>
                    <th className="p-5">Author</th>
                    <th className="p-5">Category</th>
                    <th className="p-5">Price</th>
                    <th className="p-5">Seller</th>
                    <th className="p-5 text-center">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBooks.map((book) => (
                    <tr
                      key={book._id}
                      className="border-t border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={book.imageUrl}
                            alt={book.title}
                            className="w-12 h-16 object-cover rounded-lg bg-gray-100"
                          />

                          <div>
                            <p className="font-semibold text-slate-800">
                              {book.title}
                            </p>
                            <p className="text-xs text-gray-400">
                              {book.publisher || "BookNest"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="p-5 text-sm text-gray-600">
                        {book.author}
                      </td>

                      <td className="p-5">
                        <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {book.category || "General"}
                        </span>
                      </td>

                      <td className="p-5">
                        <div>
                          <p className="font-bold text-slate-800">
                            ₹{book.discountedPrice ?? book.price}
                          </p>

                          {book.discountedPrice != null && (
                            <p className="text-xs text-gray-400 line-through">
                              ₹{book.price}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="p-5 text-sm text-gray-500">
                        {book.sellerMail || "N/A"}
                      </td>

                      <td className="p-5 text-center">
                        <button
                          onClick={() => handleDelete(book._id)}
                          className="bg-red-50 text-red-500 p-3 rounded-xl hover:bg-red-500 hover:text-white transition"
                          title="Delete Book"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          ) : (
            <div className="text-center py-16">
              <FaBook className="text-5xl text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-700">
                No Books Found
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                No books match your search.
              </p>
            </div>
          )}

        </div>

        <div className="text-center mt-10 text-xs text-gray-400">
          © 2026 BookNest. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default AdminBooks;
