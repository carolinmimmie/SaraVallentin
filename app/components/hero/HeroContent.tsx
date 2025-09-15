import React from "react";
import Image from "next/image";

const HeroContent = () => {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-4">
      <div className="flex-shrink-0">
        <Image
          className="rounded-full"
          src="/images/sara.jpeg"
          alt="Sara Vallentin"
          width={105}
          height={105}
          priority
        />
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <h4 className="font-medium text-2xl">Sara Vallentin</h4>
        <p>
          Sara är en nyexaminerad grundskolelärare som brinner för att skapa en
          inspirerande och engagerande lärandemiljö för sina elever. Hon har en
          stark bakgrund inom pedagogik och ämnesdidaktik, och har praktisk
          erfarenhet av att anpassa undervisningsmetoder för att möta varje
          elevs unika behov. Sara är skicklig på att utveckla kreativa
          lektionsplaner som gör lärandet både roligt och effektivt, och hon
          använder sig av modern teknik för att förbättra
          klassrumsundervisningen.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <h4 className="font-medium text-2xl">Tjänster</h4>
        <ul className="list-disc pl-5">
          <li>Utveckling av lektionsplaner och undervisningsmaterial</li>
          <li>Skapande av pedagogiska projekt och temaarbeten</li>
          <li>Utformning av klassrumsaktiviteter och interaktiva lektioner</li>
          <li>
            Individuell handledning och stöd för elever med särskilda behov
          </li>
          <li>Föräldrakommunikation och utvecklingssamtal</li>
          <li>Planering och genomförande av skolaktiviteter och evenemang</li>
          <li>Utveckling av bedömningsmetoder och utvärderingar</li>
          <li>Stöd vid övergångar mellan olika skolstadier och klasser</li>
        </ul>
      </div>
    </div>
  );
};

export default HeroContent;
