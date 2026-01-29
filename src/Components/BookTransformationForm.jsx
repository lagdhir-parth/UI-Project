import React, { useState } from "react";

// --- FormField Component (MOVED OUTSIDE) ---
// This prevents it from being recreated on every parent re-render.
const FormField = ({
  label,
  name,
  type = "text",
  children,
  isTextArea = false,
  formData,
  handleChange,
  inputClasses,
  labelClasses,
}) => {
  // The wrapperClasses logic is used here
  const wrapperClasses = "w-full sm:w-[calc(50%-14px)]";

  return (
    <div className={isTextArea ? "w-full" : wrapperClasses}>
      <label htmlFor={name} className={labelClasses}>
        {label}
      </label>
      {/* Conditional rendering for TextArea, Select, or standard Input */}
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          rows="4"
          value={formData[name]}
          onChange={handleChange}
          className={`${inputClasses} resize-none inputs`}
        />
      ) : type === "select" ? (
        <select
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className={`${inputClasses} appearance-none cursor-pointer inputs`}
        >
          {children}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={formData[name]}
          onChange={handleChange}
          className={`${inputClasses} ${
            type === "date" ? "custom-date-icon" : ""
          } inputs`}
          placeholder={type === "date" ? "dd-mm-yyyy" : `Enter Your ${label}`}
        />
      )}
    </div>
  );
};
// ----------------------------------------------------

const BookTransformationForm = () => {
  // --- 1. State Management ---
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    treatment: "",
    date: "",
    time: "",
    specialRequests: "",
  });

  const treatmentOptions = [
    "Select a treatment",
    "Plasma Lift",
    "Nano Botox",
    "Laser Resurfacing",
    "Stem Cell Facial",
    "Bio-Filler",
  ];
  const timeOptions = [
    "Select a time",
    "09:00 AM",
    "11:00 AM",
    "01:00 PM",
    "03:00 PM",
    "05:00 PM",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    // The value property for the date input can be empty if the user deletes the value
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    alert("Booking Attempted. Check console for data.");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      treatment: "",
      date: "",
      time: "",
      specialRequests: "",
    });
  };

  // --- 2. Shared Styles ---
  const inputClasses =
    "w-full p-4 text-white placeholder-gray-500 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 bg-gray-800 transition duration-200";

  const labelClasses = "text-[#ffffffcc] text-sm mb-2 block";

  // --- 4. Main Component Render ---
  return (
    <div className="flex justify-center p-8">
      <form
        onSubmit={handleSubmit}
        className="
                    flex flex-wrap justify-between gap-7 w-full max-w-xl 
                    p-8 bg-[#ffffff0d] backdrop-blur-md border border-[#ffffff1a] 
                    rounded-2xl shadow-2xl
                "
      >
        {/* Row 1 */}
        <FormField
          label="Full Name"
          name="fullName"
          type="text"
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        />

        {/* Row 2 */}
        <FormField
          label="Phone"
          name="phone"
          type="tel"
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        />
        <FormField
          label="Treatment Interest"
          name="treatment"
          type="select"
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        >
          {treatmentOptions.map((option) => (
            <option
              key={option}
              value={option === "Select a treatment" ? "" : option}
              disabled={option === "Select a treatment"}
              hidden={option === "Select a treatment"}
              className="bg-gray-800 text-white"
            >
              {option}
            </option>
          ))}
        </FormField>

        {/* Row 3 */}
        <FormField
          label="Preferred Date"
          name="date"
          type="date"
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        />
        <FormField
          label="Preferred Time"
          name="time"
          type="select"
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        >
          {timeOptions.map((option) => (
            <option
              key={option}
              value={option === "Select a time" ? "" : option}
              disabled={option === "Select a time"}
              hidden={option === "Select a time"}
              className="bg-gray-800 text-white"
            >
              {option}
            </option>
          ))}
        </FormField>

        {/* Full Width Row (Textarea) */}
        <FormField
          label="Special Requests"
          name="specialRequests"
          isTextArea={true}
          formData={formData}
          handleChange={handleChange}
          inputClasses={inputClasses}
          labelClasses={labelClasses}
        />

        {/* Submit Button (Full Width) */}
        <button
          type="submit"
          className="shining-btn w-full rounded-full group relative overflow-hidden"
        >
          <span
            className="
                absolute top-0 left-0 w-full h-full 
                bg-linear-to-r from-transparent via-white/40 to-transparent 
                transform -skew-x-12 -translate-x-full 
                group-hover:translate-x-full 
                transition-transform duration-900 ease-in-out
              "
          ></span>
          <span className="relative z-10 text-sm">Reserver Your Session</span>
        </button>
      </form>
    </div>
  );
};

export default BookTransformationForm;
