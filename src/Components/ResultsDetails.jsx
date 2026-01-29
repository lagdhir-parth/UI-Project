import React from "react";

const ResultsDetails = (props) => {
  return (
    <div className="w-[962px] pr-6">
      <p className="text-[1.2rem] italic font-medium leading-[1.6] mb-6 text-center">
        {props.quote}
      </p>
      <div className="flex justify-center gap-4">
        <img
          className="size-[50px] object-cover rounded-full"
          src={props.img}
          alt="Profile Pic"
        />
        <div className="flex flex-col justify-center items-center">
          <p className="text-[1.1rem] font-bold">{props.name}</p>
          <p className="text-[0.9rem] text-[#ffffffb3]">
            {props.treatmentTaken}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultsDetails;
