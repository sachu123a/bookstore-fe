import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";


import { toast } from "react-toastify";

import { baseURL } from "../services/baseURL";
import { getSingleBook, buyBook } from "../services/allAPI";
import {loadStripe} from '@stripe/stripe-js';
import Header from "../components/Header";
import Footer from "../components/Footer";



const SingleBook = () => {
  const [book, setBook] = useState({
      title: "",
    author: "",
    noOfPages: 0,
    imageUrl: "",
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    ISBN: "",
    category: "",
    uploadedImages: [],
    });
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(book.imageUrl);
  const hasDiscount =
    book.discountPrice > 0 && book.discountPrice < book.price;

  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    try {
      let apiResponse = await getSingleBook(id);

      if (apiResponse.status == 200) {
        setBook (apiResponse.data);
      } else {
        toast.error("something went wrong couldnot fetch data");
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong");
    }
  };

  const onBuyClick = async()=>{
    try {
      const stripe = await loadStripe('pk_test_51UkpqPDVQMADslKM4mX5EE1AsQCmKld68qLUngkb5yAQwKRUKDGO1AEwlN1zOPNSVhi5blOai4pO1jM6Psom02td001EUYvGmO');
      let apiResponse = await buyBook(id)
      console.log(apiResponse)
      if(apiResponse.status==200){
        window.location=apiResponse.data.session.url
        
      }else{
        toast.error(apiResponse.response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error("something went wrong");
    }
  }
  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-800">
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-stone-500">
          <Link className="transition hover:text-emerald-800" to="/">
            Home
          </Link>
          <span className="mx-2 text-stone-300">/</span>
          <Link className="transition hover:text-emerald-800" to="/books">
            Books
          </Link>
          <span className="mx-2 text-stone-300">/</span>
          <span className="text-stone-700">{book.title}</span>
        </nav>

        <section className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="min-w-0">
            <div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl bg-[#eeece5] p-8 sm:min-h-[560px]">
              <img
                src={selectedImage || null}
                alt={`Cover of ${book.title}`}
                className="max-h-[500px] w-auto max-w-full rounded-lg object-contain shadow-2xl shadow-stone-900/20"
              />
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {book.uploadedImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(`${baseURL}/uploads/${image}`)}
                  aria-label={`View book image ${index + 1}`}
                  aria-pressed={selectedImage === image}
                  className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-24 sm:w-20 ${
                    selectedImage === image
                      ? "border-emerald-800"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={(`${baseURL}/uploads/${image}`)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col pt-1">
            <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              {book.category}
            </span>
            <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-stone-900 sm:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-stone-500">
              by{" "}
              <span className="font-medium text-stone-800">{book.author}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-3xl font-semibold text-emerald-900">
                ₹
                {(hasDiscount
                  ? book.discountPrice
                  : book.price
                ).toLocaleString("en-IN")}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-stone-400 line-through">
                    ₹{book.price.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                    Save ₹
                    {(book.price - book.discountPrice).toLocaleString(
                      "en-IN",
                    )}
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
              {book.abstract}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["Pages", book.noOfPages],
                ["Language", book.language],
                ["Publisher", book.publisher],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-stone-200 bg-white/70 p-4"
                >
                  <p className="text-xs uppercase tracking-wider text-stone-400">
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button 
              onClick={onBuyClick}
                type="button"
                className="flex-1 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/10 transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-900/20"
              >
                Buy Now
              </button>
              <button
                type="button"
                className="rounded-xl border border-stone-300 px-6 py-3.5 text-sm font-semibold text-stone-700 transition hover:border-emerald-900 hover:text-emerald-900 focus:outline-none focus:ring-4 focus:ring-emerald-900/10"
              >
                Explore More Books
              </button>
            </div>

            <div className="mt-7 border-t border-stone-200 pt-5">
              <p className="text-sm text-stone-500">
                <span className="font-medium text-stone-700">ISBN:</span>{" "}
                {book.ISBN}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-stone-200 pt-10 sm:mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            About this book
          </p>
          <h2 className="mt-3 font-serif text-3xl text-stone-900">
            A story worth staying in for
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-stone-600">
            {book.abstract}
          </p>

          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <h3 className="font-serif text-xl text-stone-900">Book details</h3>
            <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Author", book.author],
                ["Publisher", book.publisher],
                ["Language", book.language],
                ["Pages", book.noOfPages],
                ["ISBN", book.ISBN],
                ["Category", book.category],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-stone-100 pb-3 text-sm"
                >
                  <dt className="text-stone-500">{label}</dt>
                  <dd className="text-right font-medium text-stone-800">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SingleBook;