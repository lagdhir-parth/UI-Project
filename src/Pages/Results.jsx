import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import ResultsDetails from "../Components/ResultsDetails";

const Results = () => {
  // Refs for the two duplicated tracks
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);
  const crouselRef = useRef(null); // Ref for the viewport

  const feedbacks = [
    // Your data remains the same
    {
      quote:
        "I was skeptical about AI recommendations, but the treatment plan they created for me Addressed issues I didn't even know I had. The difference is remarkable.",
      name: "Emily W.",
      treatmentTaken: "Stem Cell Facial Series",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    },
    {
      quote:
        "I've tried countless treatments and products, but the AI-powered plan created for me by this platform is the only one that has given me the results I've been looking for.",
      name: "Michael T.",
      treatmentTaken: "Laser Resurfacing",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    },
    {
      quote:
        "I was blown away by the accuracy and effectiveness of the AI-powered treatment plan. It's like having a personal skincare expert at your fingertips.",
      name: "Sarah K.",
      treatmentTaken: "Nano Botox",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    },
    {
      quote:
        "The AI-powered treatment plan has been a game-changer for me. I've never felt more confident in my skin, and the results speak for themselves.",
      name: "David L.",
      treatmentTaken: "Bio-Filler",
      img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1148",
    },
  ];

  useEffect(() => {
    const track1 = track1Ref.current;
    const track2 = track2Ref.current;

    if (!track1 || !track2) return;

    // The animation distance is the full width of the first track.
    // We use scrollWidth for the actual content width (including the items and gaps).
    const distance = track1.scrollWidth;

    // The duration controls the speed. Higher duration = slower.
    const duration = 20; // 20 seconds for one full loop

    const animateTrack = (target) => {
      gsap.fromTo(
        target,
        // Start position: 0% (or 0px for the second track to butt up against the first)
        { x: 0 },
        // End position: Move left by the entire width of the track (100% translation)
        {
          x: -distance,
          duration: duration,
          ease: "none",
          repeat: -1, // Repeat indefinitely
          overwrite: true,
          // When the animation completes, restart it seamlessly
          onRepeat: () => {
            // This part isn't strictly necessary with the -1 repeat, but helps stability
            gsap.set(target, { x: 0 });
          },
        }
      );
    };

    // Animate both tracks to create the continuous effect
    animateTrack(track1);
    animateTrack(track2);

    // Cleanup function to kill the GSAP animation when the component unmounts
    return () => {
      gsap.killTweensOf(track1);
      gsap.killTweensOf(track2);
    };
  }, [feedbacks]);

  return (
    <div className="flex flex-col justify-center items-center pt-50 ">
      <p className="sm:text-[2.5rem] text-[2.1em] font-bold gradient-bg text-white">
        Client Transformations
      </p>
      <p className="text-[1.1rem] text-[#ffffffb3] mb-9 py-5">
        Real results from our satisfied clients
      </p>

      {/* Viewport: Must be overflow-hidden, and its width will determine how many items are visible */}
      <div
        ref={crouselRef}
        className="
                    crousel max-w-7xl w-full p-8 bg-[#ffffff0d] backdrop-blur-md 
                    border border-[#ffffff1a] rounded-2xl overflow-x-hidden flex 
                "
      >
        {/* The entire scrolling track container */}
        <div className="flex flex-nowrap w-max min-w-full">
          {/* Track 1: First set of testimonials */}
          <div ref={track1Ref} className="flex flex-nowrap gap-10 shrink-0">
            {feedbacks.map((feedback, idx) => (
              // Note: Use a more robust key than just index if possible
              <ResultsDetails key={`t1-${idx}`} {...feedback} />
            ))}
          </div>

          {/* Track 2: Duplicate set of testimonials, positioned immediately after Track 1 */}
          <div
            ref={track2Ref}
            aria-hidden="true"
            className="flex flex-nowrap gap-10 shrink-0"
          >
            {feedbacks.map((feedback, idx) => (
              <ResultsDetails key={`t2-${idx}`} {...feedback} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
