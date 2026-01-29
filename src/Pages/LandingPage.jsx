import heroImg from "../assets/hero.png";
import ShiningBtn from "../Components/ShiningBtn";
const LandingPage = () => {
  return (
    <div className="h-screen w-full bg-black flex justify-center items-center gap-30">
      <div className="hero-content w-146 shrink max-sm:text-center">
        <p className="text-6xl font-bold text-[#f7cac9] leading-20 mb-8 ">
          Redefine Your
          <br /> Beauty With
          <br /> Precision Aesthetics
        </p>
        <p className=" text-gray-200/90 text-[1.2rem] leading-[1.6]">
          Experience the future of cosmetic enhancement with our AI-powered
          treatments and genetic-based approach to beauty optimization.
        </p>
        <div className="flex justify-start items-center gap-5 mt-10 max-sm:justify-evenly">
          <ShiningBtn text='Virtual Consultation'/>
          <button className="bg-none border py-[0.8rem] px-6 rounded-full text-white text-sm cursor-pointer hover:border-[#ff2a6d] hover:bg-[#f7cac91a] transition-all duration-400">
            Explore Treatments
          </button>
        </div>
      </div>

      <img src={heroImg} className="size-115 ml-18 moving-img opacity-80 md:block hidden" />
    </div>
  );
};

export default LandingPage;
