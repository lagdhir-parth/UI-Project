import React from "react";
import { NavLink } from "react-router-dom";
import ShiningBtn from "./ShiningBtn";

const Navbar = () => {
  return (
    <div className="bg-[rgba(10,10,10,0.8)] backdrop-blur-md z-1000 w-full py-6 px-[47px] flex justify-between fixed top-0">
      <div className="nav-left text-4xl font-medium gradient-bg ml-5">
        <NavLink to="/">Project 1</NavLink>
      </div>
      <div className="nav-middle text-white">
        <ul className="flex justify-between items-center gap-10 h-full font-medium">
          <li>
            <NavLink to="#treatments">Treatments</NavLink>
          </li>
          <li>
            <NavLink to="#pricing">Pricing</NavLink>
          </li>
          <li>
            <NavLink to="#results">Results</NavLink>
          </li>
          <li>
            <NavLink to="#consultation">Consultation</NavLink>
          </li>
        </ul>
      </div>
      <div className="nav-right">
        <ShiningBtn text='Book Now'/>
      </div>
    </div>
  );
};

export default Navbar;
