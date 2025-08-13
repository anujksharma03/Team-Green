import Head from "next/head";
import React, { useState } from "react";
import DiabloAccordion from "../components/diabloAccordion";
import { accordionData } from "./api/FAQdata";

function Faq() {
  const [activeId, setActiveId] = useState(null);

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <Head>
        <title>FAQs | Team Green Campus Chapters | Team Green Organization</title>
        <meta name="description" content="FAQs of Team Green Campus Chapters" />
        <link rel="icon" href="./TG_Logo_White.png" />
      </Head>

      <section className="flex flex-col items-center md:mb-10">
        <h1 className="text-primary_green-0 font-[Montserrat Alternates] text-4xl ml-5 mr-5 md:text-5xl text-center font-bold mb-8">
          Frequently Asked Questions (FAQs)
        </h1>

        {/* ✅ One-column layout, centered and padded */}
        <div className="w-full md:w-10/12 lg:w-8/12 px-4 mb-10">
          {accordionData.map((curElem) => (
            <DiabloAccordion
              key={curElem.id}
              id={curElem.id}
              question={curElem.question}
              answer={curElem.answer}
              isOpen={activeId === curElem.id}
              onToggle={() => handleToggle(curElem.id)}
              className="text-lg md:text-xl" // Optional: pass class for styling question size
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Faq;
