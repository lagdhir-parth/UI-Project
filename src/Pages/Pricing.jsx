import React from "react";
import PricingCards from "../Components/PricingCards";

const Pricing = () => {
  const premiumFeatures = [
    "Advanced treatments",
    "3D face mapping",
    "Personalized aftercare",
    "3 follow-ups",
    "Priority booking",
  ];

  const essentialFeatures = [
    "Basic facial treatments",
    "Skin analysis",
    "Standard aftercare",
    "1 follow-up",
    "Select Plan",
  ];
  const eliteFeatures = [
    "All premium treatments",
    "Genetic analysis",
    "VIP aftercare suite",
    "Unlimited follow-ups",
    "24/7 specialist access",
    "NFT treatment certificate",
  ];

  return (
    <div className="flex flex-col justify-center items-center gap-4 mt-25 w-full">
      <p className="sm:text-[2.5rem] text-[2.1em] font-bold gradient-bg ">
        Transparent Pricing
      </p>
      <p className="text-[1.1rem] text-[#ffffffb3] ">
        Invest in yourself with our tiered treatment packages
      </p>
      <div className="flex lg:flex-row flex-col justify-between items-center flex-wrap w-[75%] h-max gap-10">
        <PricingCards title="Essential" price="$1,200" features={essentialFeatures} />
        <PricingCards title="Premium" price="$2,500" features={premiumFeatures} />
        <PricingCards title="Elite" price="$4,800" features={eliteFeatures} />
      </div>
    </div>
  );
};

export default Pricing;
