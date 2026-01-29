import React from "react";

const ShiningBtn = (props) => {
  return (
    <button className="relative overflow-hidden group shining-btn font-medium rounded-full text-sm">
      <span
        className="
                absolute top-0 left-0 w-full h-full 
                bg-linear-to-r from-transparent via-white/40 to-transparent 
                transform -skew-x-12 -translate-x-full 
                group-hover:translate-x-full 
                transition-transform duration-700 ease-in-out
              "
      ></span>
      <span className="relative z-10 text-sm">{props.text}</span>
    </button>
  );
};

export default ShiningBtn;
