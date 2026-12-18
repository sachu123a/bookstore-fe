import React from "react";
import Header from "../Components/Header";

import {
  faEnvelope,
  faLocationDot,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Footer from "../Components/Footer";


const Contact = () => {
  return (
    <>
      <>
        <Header />

        <div className="px-5 md:px-20">
          <h1 className="text-3xl font-semibold text-center py-6">Contacts</h1>

          <p className="text-center text-lg leading-7 max-w-6xl mx-auto mb-12">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
            inventore placeat nemo voluptatem iure, iste asperiores quia amet
            sint, similique corrupti praesentium delectus nesciunt odit
            laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit
            amet, consectetur adipisicing elit. Soluta, doloremque ullam itaque
            atque totam quasi molestias cumque ducimus fuga voluptate suscipit
            vel distinctio omnis voluptates obcaecati quidem quas iure? Facere?
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex items-center justify-center gap-4">
            <div className="bg-gray-200 rounded-full w-12 h-12 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-xl text-slate-900"
              />
            </div>
            <p className="text-lg">
              123 Main Street, Apt 4B,
              <br />
              Anytown, CA 91234
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="bg-gray-200 rounded-full w-12 h-12 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faPhone}
                className="text-xl text-slate-900"
              />
            </div>
            <p className="text-lg">+91 9874561230</p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="bg-gray-200 rounded-full w-12 h-12 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="text-xl text-slate-900"
              />
            </div>
            <p className="text-lg">Bookstore@gmail.com</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          <div className="bg-gray-200 p-5 shadow-sm">
            <h2 className="text-xl text-center mb-5">Send me Message</h2>

            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-white px-3 py-3 rounded-md outline-none"
              />

              <input
                type="email"
                placeholder="Email Id"
                className="w-full bg-white px-3 py-3 rounded-md outline-none"
              />

              <textarea
                placeholder="Message"
                rows="6"
                className="w-full bg-white px-3 py-3 rounded-md outline-none resize-y"
              ></textarea>

              <button
                type="submit"
                className="bg-slate-900 text-white py-4 mt-2 hover:bg-slate-800 transition flex items-center justify-center gap-3"
              >
                Send <FontAwesomeIcon icon={faPaperPlane} />
              </button>
            </form>
          </div>

          <div className="w-full">
            <iframe
              src="https://maps.google.com/maps?q=Kottamom%2C%20Kerala&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              title="Trivandru Map"
            ></iframe>
          </div>
        </div>

        <Footer/>
      </>
    </>
  );
};

export default Contact;
