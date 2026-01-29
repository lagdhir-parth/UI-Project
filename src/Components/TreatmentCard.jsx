const TreatmentCard = (props) => {
  return (
    // 1. Add 'group' class to the parent div
    <div className="relative h-[400px] overflow-hidden w-90 cursor-pointer rounded-2xl group">
      <img
        className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        src={props.src}
      />

      {/* 2. Update the overlay div with group-hover:translate-y-0 */}
      <div
        className="
          absolute bottom-0 left-0 right-0 h-1/2 w-full p-8 
          transition-all duration-300 
          translate-y-[250px]       /* Initial state: pushed up from the bottom */
          group-hover:translate-y-0 /* Target state on hover: back to normal position */
          bg-linear-to-t from-[#0a0a0ae6] to-transparent 
          flex flex-col justify-end items-start 
          text-white
        "
      >
        {/* I've added 'flex-col justify-end' and 'text-white' here 
          to make the text appear at the bottom and be visible.
        */}
        <p className="text-2xl font-bold">{props.title || "Treatement Name"}</p>
        <p className="text-lg text-[#d4af37]">
          {`From ${props.price}` || "Price"}
        </p>
      </div>
    </div>
  );
};

export default TreatmentCard;
