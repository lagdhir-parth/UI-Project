import React from "react";

const ConsultationCard = (props) => {
  return (
    <div className="flex flex-col justify-center items-start gap-4 w-62 mt-10">
      <div className="text-[2.5rem]">{props.icon}</div>
      <p className="text-[1.5rem] mb-4 font-bold block">{props.title}</p>
      <p className="leading-[1.6] text-[#ffffffb3]">{props.details}</p>
    </div>
  );
};

export default ConsultationCard;
