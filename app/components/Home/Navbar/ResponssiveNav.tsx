"use client";
import MobileNav from "./MobileNav";
import Nav from "./Nav";
import { useState } from "react";

function ResponssiveNav() {
  const [showNav, setShowNav] = useState(false);

  const openNavHandler = () => setShowNav(true);
  const closeNavHandler = () => setShowNav(false);

  return (
    <div>
      <Nav openNav={openNavHandler} />
      <MobileNav showNav={showNav} closeNav={closeNavHandler} />
    </div>
  );
}

export default ResponssiveNav;
