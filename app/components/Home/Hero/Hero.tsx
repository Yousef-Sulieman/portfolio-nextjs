"use client";
import Image from "next/image";
import React from "react";
import photo from "../../../../public/photo_2025-11-24_23-16-27.jpg";
import Typewriter from "typewriter-effect";
import { BsArrowRight } from "react-icons/bs";
import ParticlesHero from "./ParticleBackground";
import styles from "./Hero.module.css";
import { FaFacebookF, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center text-white overflow-hidden px-4 sm:px-6 md:px-10">
      <ParticlesHero />

      <div
        className="
          relative z-10 
          flex flex-col-reverse md:flex-row
          items-center md:items-center
          justify-between
          w-full
          gap-10 md:gap-20
          max-w-7xl
        "
      >
        {/* TEXT CONTENT */}
        <div className="text-center md:text-left max-w-xl md:max-w-2xl lg:max-w-4xl">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide leading-snug">
            Creating web products,
            <br />
            brands, <span className="text-cyan-200">and experiences.</span>
          </h1>

          <h2 className="mt-6 text-sm sm:text-lg md:text-xl lg:text-2xl font-medium flex flex-wrap justify-center md:justify-start">
            Hi! I'm Sulieman —
            <span className="text-cyan-200 font-bold pl-2">
              <Typewriter
                options={{
                  strings: ["Frontend Developer", "Web Developer"],
                  autoStart: true,
                  loop: true,
                  delay: 50,
                  deleteSpeed: 50,
                }}
              />
            </span>
          </h2>

          {/* BUTTONS + SOCIAL */}
          <div
            className={`
              ${styles.home_btns}
              mt-8 
              flex flex-col sm:flex-row lg:flex-row 
              items-center gap-10 
              `}
          >
            {/* BUTTON */}
            <a
              className="
                px-8 py-3 sm:px-10 sm:py-4 
                bg-blue-800 hover:bg-blue-900 
                transition-all duration-300 cursor-pointer 
                rounded-full 
                text-base sm:text-lg font-medium 
                flex items-center gap-2
              "
              href="#projects"
            >
              See my work
              <BsArrowRight className="w-5 h-5" />
            </a>

            {/* SOCIAL ICONS */}
            <div className="flex gap-5 text-[#ffff]">
              {/* Facebook */}
              {/* <a
                href="https://www.facebook.com/YOUR_USERNAME"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF
                  className="
                  w-7 h-7 sm:w-8 sm:h-8
                  text-cyan-200
                  transition 
                  hover:shadow-[0_0_12px_2px_rgba(34,211,238,0.6)]
                  hover:scale-110
                  p-1 rounded-md
                "
                />
              </a> */}

              {/* GitHub */}
              <a
                href="https://github.com/Yousef-Sulieman"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub
                  className="
                  w-7 h-7 sm:w-8 sm:h-8 
                  text-cyan-200
                  transition 
                  hover:shadow-[0_0_12px_2px_rgba(34,211,238,0.6)]
                  hover:scale-110
                  p-1 rounded-md
                   "
                />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/201003365852?text=Hello%20I%20am%20interested%20in%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp
                  className="
                  w-7 h-7 sm:w-8 sm:h-8 
                  text-cyan-200
                  transition 
                  hover:shadow-[0_0_12px_2px_rgba(34,211,238,0.6)]
                  hover:scale-110
                  p-1 rounded-md
                "
                />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/yousef-sulieman/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin
                  className="
        w-7 h-7 sm:w-8 sm:h-8 
        text-cyan-200
        transition 
        hover:shadow-[0_0_12px_2px_rgba(34,211,238,0.6)]
        hover:scale-110
        p-1 rounded-md
      "
                />
              </a>
            </div>
          </div>
        </div>

        {/* IMAGE */}
        <div className={`${styles.heroImage} flex justify-center`}>
          <Image
            src={photo}
            alt="hero"
            width={350}
            height={350}
            className="
              object-cover 
              rounded-2xl 
              w-[220px] h-[220px]
              sm:w-[260px] sm:h-[260px]
              md:w-[330px] md:h-[330px]
              lg:w-[400px] lg:h-[400px]
            "
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
