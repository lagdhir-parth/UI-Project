import React from "react";
import ShiningBtn from "./ShiningBtn";

const PricingCards = (props) => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 text-[#ffffffb3] max-w-[350px] h-[503px] p-8 border-[#ffffff1a] border rounded-3xl bg-[#ffffff0d] backdrop-blur-md flex-1 hover:border-[#ff2a6d] mt-12">
      <p className="text-white text-[1.5rem]  font-bold">{props.title}</p>
      <p className="mb-2">
        <span className="text-[2.5rem] text-[#d4af37] pr-3">{props.price}</span>/ session
      </p>
      <ul className="flex flex-col justify-center items-center gap-3">
        {props.features.map((feature,idx) => (
          <li key={idx} className="tick-li">{feature}</li>
        ))}
      </ul>
      <div className="pt-8">
        <ShiningBtn text="Select plan" />
      </div>
    </div>
  );
};

export default PricingCards;
