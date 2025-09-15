import { MutableRefObject, useRef } from "react";
import MenuItems from "../MenuItems";
import Image from "next/image";
import useOnClickOutside from "@/utils/useClickOutside";

interface IHamburgerModal {
  closeMenu: () => void;
}

const HamburgerModal = ({ closeMenu }: IHamburgerModal) => {
  const ref = useRef(null);
  useOnClickOutside(ref, closeMenu);

  return (
    <div className="fixed inset-0 z-50  bg-black bg-opacity-75 flex justify-end ">
      <div
        ref={ref}
        className=" relative w-full md:w-2/3 h-full p-4  shadow-lg bg-orange-100 "
      >
        <button className="absolute top-10 right-10" onClick={closeMenu}>
          <Image
            width={15}
            height={15}
            src="/icons/close-icon.svg"
            alt="close-icon"
          />
        </button>
        <MenuItems className={"flex flex-col items-end gap-14 pt-28"} />
      </div>
    </div>
  );
};

export default HamburgerModal;
