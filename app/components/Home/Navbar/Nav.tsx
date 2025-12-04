"use client";
import { NavLinks } from "@/app/constant/constant";
import Link from "next/link";
import React from "react";
import { BiDownload, BiSortDown } from "react-icons/bi";
import { FaCode } from "react-icons/fa";
import { HiBars3BottomRight } from "react-icons/hi2";
import { useState, useEffect } from "react";

type Props = {
  openNav: () => void;
};

function Nav({ openNav }: Props) {
  const [navBg, setNabBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNabBg(true);
      if (window.scrollY < 90) setNabBg(false);
    };
    window.addEventListener("scroll", handler);
    return () => {
      window.removeEventListener("scroll", handler);
    };
  }, []);

  return (
    <div
      className={`transition-all ${
        navBg ? "bg-[#0f142ed9] shadow-md" : "fixed"
      } duration-300 h-[12vh] z-[10000] fixed w-full`}
    >
      <div className="flex items-center justify-between h-full w-[90%] mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-col">
            <FaCode className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl hidden sm:block md:text-2xl text-white font-bold">
            Sulieman
          </h1>
        </div>
        {/* NavLinks */}
        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link) => (
            <Link
              key={link.id}
              href={link.url}
              className="text-base hover:text-cyan-300 text-white font-medium
              transition-all duration-200 "
            >
              {link.label}
            </Link>
          ))}
        </div>
        {/* button */}
        <div className="flex items-center space-x-4">
          {/* button CV */}
          <button className="px-8 py-3.5 text-sm cursor-pointer rounded-lg bg-blue-800 hover:bg-blue-900 transition-all duration-300 text-white flex items-center space-x-2">
            <BiDownload className="w-5 h-5" />
            <span>Download CV</span>
          </button>
          {/* Burger Menu */}
          <HiBars3BottomRight
            className="w-8 h-8 cursor-pointer text-white lg:hidden"
            onClick={openNav}
          />
        </div>
      </div>
    </div>
  );
}

export default Nav;
