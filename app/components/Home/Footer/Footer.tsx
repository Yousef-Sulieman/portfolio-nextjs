import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-900/20 p-5">
      <h1 className="text-lg text-white/70 text-center ">
        Sulieman - Personal Portfolio Website
      </h1>
      <p className="text-sm text-white/40 text-center ">
        &copy; {new Date().getFullYear()} All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
