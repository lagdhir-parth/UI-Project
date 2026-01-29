import React from "react";
import Navbar from "./Components/Navbar";
import "./App.css";
import LandingPage from "./Pages/LandingPage";
import Treatment from "./Pages/Treatment";
import Pricing from "./Pages/Pricing";
import Results from "./Pages/Results";
import Consultation from "./Pages/Consultation";
import Footer from "./Pages/Footer";
import BookTransformation from "./Pages/BookTransformation";
import AI_Logo from "./Components/AI_Logo";

const App = () => {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <AI_Logo />
      <LandingPage />
      <Consultation />
      <Treatment />
      <Pricing />
      <Results />
      <BookTransformation />
      <Footer />
    </div>
  );
};

/* website reference link - https://beautiful-kitsune-330c60.netlify.app/# */

export default App;
