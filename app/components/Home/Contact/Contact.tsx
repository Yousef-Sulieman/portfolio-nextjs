import React from "react";
import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
const Contact = () => {
  return (
    <div className="py-16" id="contact">
      <div className="w-[90%] md:w-[80%] lg:w-[70%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* texr content */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200 ">
            Schedule a call with me to see if I can help
          </h1>
          <p className="text-gray-400 mt-6 text-base sm:text-lg">
            Reach out to me today and let’s discuss how I can help you achieve
            your goals.
          </p>
          {/* Info */}
          <div className="mt-7">
            <div className="flex items-center space-x-3 mb-4">
              <BiPhone className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">+201003365852</p>
            </div>
            <div className="flex items-center space-x-3 mb-4">
              <BiEnvelope className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">
                yousefsulieman27@gmail.com
              </p>
            </div>
            <div className="flex items-center space-x-3 mb-4">
              <BiMap className="w-9 h-9 text-cyan-300" />
              <p className="text-xl font-bold text-gray-400">Egypt, Cairo</p>
            </div>
          </div>
          {/* Social */}
          <div className="flex items-center mt-8 space-x-3">
            {/* <a href="https://www.facebook.com/yousef.sulieman.7" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 transition-all duration-300">
              <FaFacebookF className="w-6 h-6 text-cyan-200" />
            </a> */}
            <a
              href="https://github.com/Yousef-Sulieman"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-white/25 transition-all duration-300"
            >
              <FaGithub className="w-6 h-6 text-cyan-200" />
            </a>
            <a
              href="https://wa.me/201003365852?text=Hello%20I%20am%20interested%20in%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-green-800 transition-all duration-300"
            >
              <FaWhatsapp className="w-6 h-6 text-cyan-200" />
            </a>
            <a
              href="https://www.linkedin.com/in/yousef-sulieman/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 transition-all duration-300"
            >
              <FaLinkedin className="w-6 h-6 text-cyan-200" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=yousefsulieman27@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-blue-950/60 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 transition-all duration-300"
            >
              <SiGmail className="w-6 h-6 text-cyan-200" />
            </a>
          </div>
        </div>
        {/* form content */}
        <div className="md:p-10 p-5 bg-[#131332] rounded-lg">
          <input
            type="text"
            placeholder="Name"
            className="px-4 py-3.5 bg-[#363659] mt-6 text-white outline-none rounded-md w-full placeholder:text-white/70 "
          />
          <input
            type="email"
            placeholder="Email Address"
            className="px-4 py-3.5 bg-[#363659] mt-6 text-white outline-none rounded-md w-full placeholder:text-white/70 "
          />
          <input
            type="number"
            placeholder="Phone Number"
            className="px-4 py-3.5 bg-[#363659] mt-6 text-white outline-none rounded-md w-full placeholder:text-white/70 "
          />
          <textarea
            placeholder="Your Message"
            className="px-4 py-3.5 bg-[#363659]  mt-6 text-white outline-none rounded-md w-full h-[10rem] placeholder:text-white/70 "
          />
          <button className="mt-8 px-12 py-4 bg-blue-950 hover:bg-blue-900 transition-all duration-300 cursor-pointer text-white rounded-full">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
