import React from "react";
import FooterIcon from "../Components/FooterIcon";

const Footer = () => {
  const iconClasses =
    "flex justify-center items-center size-9 bg-[#ffffff28] rounded-full text-white hover:bg-[#ff2a6d] hover:translate-y-[-3px] transition duration-350 ease-in-out cursor-pointer";

  const headingClasses = "text-[1.2rem] mb-[1.5rem] font-bold";
  const listClasses =
    "hover:text-[#ff2a6d] transition duration-150 ease-in-out text-[#ffffffb3]";

  const treatments = [
    "Facial Aesthetics",
    "Body Contouring",
    "Skin Regeneration",
    "Hair Restoration",
    "Wellness Therapies",
  ];
  const company = [
    "About Us",
    "Our Technology",
    "Medical Team",
    "Research",
    "Careers",
  ];

  return (
    <div>
      <div className=" p-20 grid xl:grid-cols-4 grid-cols-1 sm:grid-cols-2 gap-10 border-t-2 border-[#ffffff1a] mt-10">
        <div>
          <span className="text-[1.8rem] font-bold gradient-bg">Project 1</span>
          <p className="text-[#ffffffb3] leading-[1.6] mt-2">
            Pioneering the future of aesthetic medicine through biotechnology
            and artificial intelligence.
          </p>
          <div className="w-8/10 flex justify-between items-center mt-5">
            <div className={iconClasses}>
              <FooterIcon icon={<i className="fa-brands fa-facebook"></i>} />
            </div>
            <div className={iconClasses}>
              <FooterIcon icon={<i className="fa-brands fa-instagram"></i>} />
            </div>
            <div className={iconClasses}>
              <FooterIcon icon={<i className="fa-brands fa-linkedin"></i>} />
            </div>
            <div className={iconClasses}>
              <FooterIcon icon={<i className="fa-brands fa-youtube"></i>} />
            </div>
          </div>
        </div>
        <div>
          <span className={headingClasses}>Treatments</span>
          <ul className="list-disc mt-2 flex flex-col gap-2 text-[0.95rem]">
            {treatments.map((treatment, idx) => (
              <li key={idx}>
                <a className={listClasses} href="#">
                  {treatment}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className={headingClasses}>Company</span>
          <ul className="list-disc mt-2 flex flex-col gap-2 text-[0.95rem]">
            {company.map((company, idx) => (
              <li key={idx}>
                <a className={listClasses} href="#">
                  {company}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className={headingClasses}>Contact</span>
          <div className="flex flex-col gap-2 mt-3 text-[0.95rem] text-[#ffffffb3]">
            <div>
              <i className="fa-solid fa-location-dot mr-2"></i>
              <span>100 Beauty Avenue, Neo District</span>
            </div>
            <div>
              <i className="fa-solid fa-phone mr-2" />
              <span>(123) 456-7890</span>
            </div>
            <div>
              <i className="fa-solid fa-envelope mr-2" />
              <span>project1@example.com</span>{" "}
            </div>
            <div>
              <i className="fa-solid fa-globe mr-2" />
              <span>www.project1.com</span>
            </div>
            <div>
              <i className="fa-solid fa-clock mr-2" />
              <span>Mon-Sat: 9am-8pm</span>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center p-8.5 border-t border-[#ffffff2b]">
        <p className="text-[#ffffffb3] font-light ">
          © 2023 NOVA Aesthetics. All rights reserved. | <a className="underline text-[#d0adf0]" href="#">Privacy Policy</a> | <a className="underline text-[#d0adf0]" href="#">Terms of Service</a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
