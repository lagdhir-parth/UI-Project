import React from "react";
import TreatmentCard from "../Components/TreatmentCard";
import  girlImg from '../assets/girl.jpeg'

const Treatment = () => {

  const treatementItems =[
    {
      img:'https://images.pexels.com/photos/4586711/pexels-photo-4586711.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1260&amp;h=750&amp;dpr=2',
      title:'Nano Botox',
      price:'$499'
    },
    {
      img:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1470&amp;q=80',
      title:'Plasma Lift',
      price:'$799'
    },
    {
      img:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1470&amp;q=80',
      title:'Laser Resurfacing',
      price:'$1299'
    },
    {
      img:'https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1480&amp;q=80',
      title:'Stem Cell Facial',
      price:'$899'
    },
    {
      img:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1470&amp;q=80',
      title:'Lip Enhancement',
      price:'$599'
    },
    {
      img:'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=1632&amp;q=80',
      title:'Bio-Filler',
      price:'$699'
    },

  ]

  return (
    <div className=" flex flex-col justify-start items-center pt-35">
      <div className="place-content-start w-full sm:pl-45 pl-12">
        <p className="sm:text-[2.5rem] text-[2.1em] font-bold gradient-bg ">
          Signature Treatments
        </p>
        <p className="text-[1.1rem] text-[#ffffffb3] pt-5">Our most sought-after aesthetic enhancements</p>
      </div>
      <div className="treatment-card-container flex justify-center items-center gap-8 flex-wrap w-[80%] py-10 px-[10%];">
        {treatementItems.map((item, index) => (
          <TreatmentCard
            key={index}
            src={item.img}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default Treatment;
