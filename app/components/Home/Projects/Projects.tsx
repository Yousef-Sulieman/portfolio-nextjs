import Image from "next/image";
import React from "react";
import ProjectCss from "../Projects/Projects.module.css";
import p1 from "../../../../public/Projects/p-1.png";
import p2 from "../../../../public/Projects/p-2.png";
import p3 from "../../../../public/Projects/p-3.png";
import p4 from "../../../../public/Projects/p-4.png";
import p5 from "../../../../public/Projects/p-5.png";
import p6 from "../../../../public/Projects/p-6.png";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
const Projects = () => {
  return (
    <div className="py-16" id="projects">
      <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white ">
        My Recent Work for <br />
        <span className="text-cyan-300">projects</span>
      </h1>
      <div
        className={`${ProjectCss.workImages} w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-15 mt-16 relative`}
      >
        {/* PROJECT CARD 1 */}
        <div className="">
          <div
            className={`${ProjectCss.workImage} relative group rounded-xl overflow-hidden`}
          >
            <Image
              src={p1}
              alt="project"
              width={800}
              height={650}
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

            {/* Hover Layer */}
            <div
              className="
              absolute inset-0 bg-black/40
              opacity-0 group-hover:opacity-100
              transition-all duration-300
              flex items-center justify-center gap-6
              rounded-xl
              pointer-events-none     
            "
            ></div>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-3 px-1 flex justify-between items-center">
            <div>
              <h1 className="text-lg font-semibold text-cyan-200 max-sm:text-base">
                Modern Gaming Landing Page!
              </h1>
              <p className="text-sm text-gray-300 max-sm:text-xs">
                Apps, React.js, CSS Modules, Swiper.js, CSS3
              </p>
            </div>
            <div className="flex gap-2">
              {/* GitHub */}
              <a
                href="https://github.com/Yousef-Sulieman/Gaming-Landing-page?tab=readme-ov-file"
                target="_blank"
                className="
                  w-12 h-12 max-sm:w-9 max-sm:h-9
                  flex items-center justify-center 
                  bg-white/20 rounded-full 
                  hover:bg-white/40 
                  transition backdrop-blur-sm
                  pointer-events-auto
                "
              >
                <FaGithub className="text-white w-7 h-7 max-sm:w-5 max-sm:h-5" />
              </a>

              {/* Live Demo */}
              <a
                href="https://gaming-page-iota.vercel.app/"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
                pointer-events-auto
              "
              >
                <FaExternalLinkAlt className="text-white w-5 h-5 max-sm:w-4 max-sm:h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Project Card 2*/}
        <div className="">
          <div
            className={`${ProjectCss.workImage} relative group rounded-xl overflow-hidden`}
          >
            <Image
              src={p4}
              alt="project"
              width={800}
              height={650}
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

            {/* Hover Layer */}
            <div
              className="
              absolute inset-0 bg-black/40
              opacity-0 group-hover:opacity-100
              transition-all duration-300
              flex items-center justify-center gap-6
              rounded-xl
            "
            ></div>
          </div>

          {/* DESCRIPTION (OUTSIDE – UNDER IMAGE) */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="">
              <h1 className="text-lg font-semibold text-cyan-200 max-sm:text-base">
                Full Stack E-commerce!
              </h1>

              <p className="text-sm text-gray-300 max-sm:text-xs">
                React.js, Tailwind CSS, Node.js, Apis, MongoDB, JWT
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* GitHub */}
              <a
                href="https://github.com/Yousef-Sulieman/E-commerce"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaGithub className="text-white w-7 h-7 max-sm:w-5 max-sm:h-5" />
              </a>

              {/* Live Demo */}
              <a
                href="https://e-commerce-dusky-mu-65.vercel.app/"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaExternalLinkAlt className="text-white w-5 h-5 max-sm:w-4 max-sm:h-4" />
              </a>
            </div>
          </div>
        </div>
        {/* Project Card 3*/}
        <div className="">
          <div
            className={`${ProjectCss.workImage} relative group rounded-xl overflow-hidden`}
          >
            <Image
              src={p6}
              alt="project"
              width={800}
              height={650}
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

            {/* Hover Layer */}
            <div
              className="
              absolute inset-0 bg-black/40
              opacity-0 group-hover:opacity-100
              transition-all duration-300
              flex items-center justify-center gap-6
              rounded-xl
            "
            ></div>
          </div>

          {/* DESCRIPTION (OUTSIDE – UNDER IMAGE) */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="">
              <h1 className="text-lg font-semibold text-cyan-200 max-sm:text-base">
                SaaS-Landing Page !
              </h1>

              <p className="text-sm text-gray-300 max-sm:text-xs">
                React.js, Tailwind CSS, Node.js, Apis, MongoDB, JWT
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* GitHub */}
              <a
                href="https://github.com/Yousef-Sulieman/saas-landing-page"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaGithub className="text-white w-7 h-7 max-sm:w-5 max-sm:h-5" />
              </a>

              {/* Live Demo */}
              <a
                href="https://saas-landing-page-lime-nine.vercel.app/"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaExternalLinkAlt className="text-white w-5 h-5 max-sm:w-4 max-sm:h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Project Card 5*/}
        <div className="">
          <div
            className={`${ProjectCss.workImage} relative group rounded-xl overflow-hidden`}
          >
            <Image
              src={p5}
              alt="project"
              width={800}
              height={650}
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

            {/* Hover Layer */}
            <div
              className="
              absolute inset-0 bg-black/40
              opacity-0 group-hover:opacity-100
              transition-all duration-300
              flex items-center justify-center gap-6
              rounded-xl
            "
            ></div>
          </div>

          {/* DESCRIPTION (OUTSIDE – UNDER IMAGE) */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="">
              <h1 className="text-lg font-semibold text-cyan-200 max-sm:text-base">
                Full Stack E-commerce!{" "}
              </h1>

              <p className="text-sm text-gray-300 max-sm:text-xs">
                Next.js, React.js, Tailwind CSS, Node.js, Apis, MongoDB, JWT
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* GitHub */}
              <a
                href="#"
                className="
              text-white
              "
              >
                Soon...
                {/* <FaGithub className="text-white w-7 h-7 max-sm:w-5 max-sm:h-5" /> */}
              </a>

              {/* Live Demo */}
              <a
                href="https://fashique-ecommerce-nextjs.vercel.app/"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaExternalLinkAlt className="text-white w-5 h-5 max-sm:w-4 max-sm:h-4" />
              </a>
            </div>
          </div>
        </div>
        {/* Project Card 5*/}
        <div className="">
          <div
            className={`${ProjectCss.workImage} relative group rounded-xl overflow-hidden`}
          >
            <Image
              src={p2}
              alt="project"
              width={800}
              height={650}
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

            {/* Hover Layer */}
            <div
              className="
              absolute inset-0 bg-black/40
              opacity-0 group-hover:opacity-100
              transition-all duration-300
              flex items-center justify-center gap-6
              rounded-xl
            "
            ></div>
          </div>

          {/* DESCRIPTION (OUTSIDE – UNDER IMAGE) */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="">
              <h1 className="text-lg font-semibold text-cyan-200 max-sm:text-base">
                Real Estate Landing Page!
              </h1>

              <p className="text-sm text-gray-300 max-sm:text-xs">
                Apps, React.js, Tailwind CSS, Framer Motion
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* GitHub */}
              <a
                href="https://github.com/Yousef-Sulieman/Real-estate-landing-"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaGithub className="text-white w-7 h-7 max-sm:w-5 max-sm:h-5" />
              </a>

              {/* Live Demo */}
              <a
                href="https://real-estate-landing-eight-indol.vercel.app/"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaExternalLinkAlt className="text-white w-5 h-5 max-sm:w-4 max-sm:h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Project Card 6*/}
        <div className="">
          <div
            className={`${ProjectCss.workImage} relative group rounded-xl overflow-hidden`}
          >
            <Image
              src={p3}
              alt="project"
              width={800}
              height={650}
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />

            {/* Hover Layer */}
            <div
              className="
              absolute inset-0 bg-black/40
              opacity-0 group-hover:opacity-100
              transition-all duration-300
              flex items-center justify-center gap-6
              rounded-xl
            "
            ></div>
          </div>

          {/* DESCRIPTION (OUTSIDE – UNDER IMAGE) */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="">
              <h1 className="text-lg font-semibold text-cyan-200 max-sm:text-base">
                VirtualR Landing Page!
              </h1>

              <p className="text-sm text-gray-300 max-sm:text-xs">
                Apps, React.js, Tailwind CSS, Framer Motion
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* GitHub */}
              <a
                href="https://github.com/Yousef-Sulieman/VirtualR"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaGithub className="text-white w-7 h-7 max-sm:w-5 max-sm:h-5" />
              </a>

              {/* Live Demo */}
              <a
                href="https://virtual-r-eight-lake.vercel.app/"
                target="_blank"
                className="
                w-12 h-12 max-sm:w-9 max-sm:h-9
                flex items-center justify-center 
                bg-white/20 rounded-full 
                hover:bg-white/40 
                transition backdrop-blur-sm
              "
              >
                <FaExternalLinkAlt className="text-white w-5 h-5 max-sm:w-4 max-sm:h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
