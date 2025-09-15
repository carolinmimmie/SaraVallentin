"use client";
import React, { useState } from "react";
import Image from "next/image";
import HamburgerModal from "./HamburgerModal";

const Hamburger = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    document.body.classList.remove("scroll-disabled");
  };

  const openMenu = () => {
    setOpen(true);
    document.body.classList.add("scroll-disabled");
  };

  return (
    <div>
      {open && <HamburgerModal closeMenu={closeMenu}></HamburgerModal>}
      <Image
        className={`${open ? "hidden" : "block"} cursor-pointer`}
        onClick={openMenu}
        width={24}
        height={16}
        src="/icons/hamburger.svg"
        alt="burger Icon"
      />
    </div>
  );
};

export default Hamburger;
