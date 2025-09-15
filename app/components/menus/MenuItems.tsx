import Image from "next/image";
import React from "react";

interface IMenuItems {
  className?: string;
}

const MenuItems = ({ className }: IMenuItems) => {
  return (
    <div
      className={`flex items-center text-right font-normal gap-14 text-sm ${className}`}
    >
      <div className="flex gap-8 items-center">
        <p>
          Lärare
          <br />
          <u>Stockholm Universitet</u>
        </p>
        <Image
          width={60}
          height={70}
          src="/images/teacher.png"
          alt="icon-teacher"
          style={{
            width: 50,
            height: 60,
          }}
        />
      </div>
      <div>
        <p>Sara Vallentin</p>
        <p>Kontakt</p>
        <p>
          Mail:
          <a className="underline" href="mailto:ana@anaferreira.com">
            {" "}
            sara-vallentin@gmail.com
          </a>
        </p>
        <p>
          Tel:
          <a href="http://+351-917203987"> +46 70 27 40 466</a>
        </p>
      </div>
    </div>
  );
};

export default MenuItems;
