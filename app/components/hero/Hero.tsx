import React from "react";
import Image from "next/image";
import HeroContent from "./HeroContent";

const Hero = () => {
  return (
    <div className="bg-orange-100 px-4 py-14 pb-20 md:py-8 md:pb-14 flex flex-col gap-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-shrink-0">
          <Image
            className="w-20 h-20 md:w-24 md:h-24"
            width={85}
            height={85}
            src="/icons/quote.svg"
            alt="quote"
            priority
          />
        </div>
        <h1 className="font-thin text-2xl md:text-4xl  md:text-left w-full md:w-2/3">
          En bra lärare vet att varje elev är unik och arbetar för att hitta
          varje elevs styrkor.
        </h1>
      </div>
      <HeroContent />
    </div>
  );
};

export default Hero;
