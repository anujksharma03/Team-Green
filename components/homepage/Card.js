import React, { useState, useRef, useEffect } from "react";

function Card(props) {
  const [expanded, setExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    // Check if content overflows 7 lines
    if (contentRef.current) {
      const lineHeight = parseFloat(getComputedStyle(contentRef.current).lineHeight);
      const maxHeight = lineHeight * 7;
      setShowReadMore(contentRef.current.scrollHeight > maxHeight + 2); // +2 for rounding
    }
  }, [props.content]);

  return (
    <div className="flex bg-white shadow-lg rounded-lg h-full my-1 px-1 lg:my-4 lg:px-4 w-full md:w-[48%]">
      <article className="overflow-hidden rounded-lg flex justify-between flex-col h-full">
        <div>
          <header className="flex items-center p-2 md:p-4">
            <h1 className="text-[#2B4257] font-semibold text-3xl 1.875 rem 2.25 rem">
              {props.title}
            </h1>
          </header>
          <p
            ref={contentRef}
            className={`text-primary_grey font-normal text-xl 1.25rem 1.75rem p-2 md:p-4 transition-all duration-300 ${expanded ? "" : "line-clamp-7"}`}
            style={!expanded ? { display: "-webkit-box", WebkitLineClamp: 7, WebkitBoxOrient: "vertical", overflow: "hidden" } : {}}
          >
            {props.content}
          </p>
        </div>
        <footer className="flex flex-col items-start justify-between leading-none p-2 md:p-4">
          {showReadMore && !expanded && (
            <button
              className="text-blue-600 hover:text-blue-800 font-medium focus:outline-none mt-2"
              style={{ textDecoration: "none" }}
              onClick={() => setExpanded(true)}
            >
              Read more
            </button>
          )}
          {expanded && (
            <button
              className="text-blue-600 hover:text-blue-800 font-medium focus:outline-none mt-2"
              style={{ textDecoration: "none" }}
              onClick={() => setExpanded(false)}
            >
              Show less
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}

export default Card;
