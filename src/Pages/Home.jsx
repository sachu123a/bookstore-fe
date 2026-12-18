
import React, { useEffect, useState } from "react";


import { baseURL } from "../services/baseURL";

import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { getAllBooks } from "../services/allAPI";

const Home = () => {

  const [allBooks, setAllBooks] = useState([]);

  const getData = async () => {
    try {
      const response = await getAllBooks("");

      if (response.status === 200) {
        setAllBooks(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <div
        className="w-full h-screen bg-cover bg-center bg-fixed flex flex-col justify-center items-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1699215395141-553a415ea893?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <h1 className="text-5xl font-bold mb-4 mt-15">
          Wonderful Gifts
        </h1>

        <h4 className="text-xl">
          Give your family and friends a book
        </h4>

        <input
          className="bg-white px-4 py-2 mt-3 rounded-3xl border border-gray-300 w-80 outline-none text-black"
          type="text"
          placeholder="Search books"
        />
      </div>

      <div className="text-center py-8">
        <h1 className="text-lg">NEW ARRIVALS</h1>

        <h1 className="text-2xl">
          Explore Our Latest Collection
        </h1>
      </div>
        
      
      <div className="px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        
        {  allBooks.map((book) => (
            <div
              key={book.id}
              className="bg-white w-full rounded-lg shadow-lg overflow-hidden"
            >
              <img
                className="w-full h-48 object-cover"
                src={`${baseURL}/uploads/${book.imageUrl}`}
                alt={book.title}
              />

              <div className="p-4">

                <h2 className="text-xl font-bold">
                  {book.title}
                </h2>

                <p className="text-gray-500 mt-2">
                 {book.abstract}
                </p>

                <h3 className="text-lg font-semibold text-green-600 mt-3">
              {book.price}
                </h3>

                <button className="bg-blue-600 text-white w-full py-2 rounded-md mt-3 hover:bg-blue-700">
                  Buy Now
                </button>

              </div>
            </div>
          ))
}

      </div>

     
      <div className="text-center mt-10">
        <button className="bg-blue-900 text-white px-4 py-3">
          Explore More
        </button>
      </div>

     
      <div className="flex flex-col md:flex-row items-center justify-between px-10 mt-28 gap-10">

        <div className="w-full md:w-1/2">

          <h4 className="text-center">
            FEATURED AUTHORS
          </h4>

          <h1 className="text-3xl text-center mb-7">
            Captivates with every word
          </h1>

          <p className="text-lg leading-7 mb-6">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Nesciunt fuga nostrum illum distinctio eum quidem recusandae
            soluta aliquam laboriosam odit quas, nam molestias fugiat
            culpa rem nulla iste? Modi, molestias.
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Sunt earum possimus accusantium necessitatibus id neque
            soluta quibusdam explicabo laborum?
          </p>

          <p className="text-lg leading-7">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Nesciunt fuga nostrum illum distinctio eum quidem recusandae
            soluta aliquam laboriosam odit quas, nam molestias fugiat
            culpa rem nulla iste? Modi, molestias.
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Sunt earum possimus accusantium necessitatibus id neque
            soluta quibusdam explicabo laborum?
          </p>

        </div>

        <div className="w-full md:w-1/2">
          <img
            className="w-full h-96 object-cover"
            src="https://media.istockphoto.com/id/1162698015/photo/reading-at-a-book-group-meeting.jpg?s=612x612&w=0&k=20&c=-zc2YSOiMmLGLcNBGFd-lZdIbNz-nxhQARbyo924M54="
            alt="Featured Author"
          />
        </div>

      </div>

      {/* TESTIMONIALS */}
      <div className="text-center mt-28 mb-14 px-10">

        <h4 className="text-lg">
          TESTIMONIALS
        </h4>

        <h1 className="text-3xl mb-6">
          See What Others Are Saying
        </h1>

        <img
          className="w-48 h-48 rounded-full object-cover mx-auto mb-4"
          src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500"
          alt="Customer"
        />

        <h2 className="text-xl mb-5">
          Treesa Joseph
        </h2>

        <p className="text-lg text-left leading-8">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit.
          Labore perspiciatis porro eveniet. Optio necessitatibus
          provident autem, quam qui, dicta molestiae quis quia
          deleniti aliquam magnam temporibus mollitia ex repellendus!
          Dicta. Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Consequuntur, deserunt optio eum dolorum iure
          consectetur quia facilis porro modi placeat ea quis
          explicabo maxime voluptatum unde animi nemo aperiam quos!
        </p>

      </div>

      <Footer />

    </>
  );
};

export default Home;
