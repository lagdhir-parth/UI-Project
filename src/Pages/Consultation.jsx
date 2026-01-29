import ConsultationCard from "../Components/ConsultationCard";

const Consultation = () => {
  return (
    <div className="bg-black text-white flex flex-col justify-center items-center mt-10">
      <p className="text-[2.5rem] font-bold gradient-bg">
        AI-Powered Virtual Consultation
      </p>
      <p className="text-[1.2rem] text-gray-200/90 mt-5">
        Experience our cutting-edge diagnostic tools from the comfort of your
        home
      </p>
      <div className="bg-[#ffffff0d] flex justify-between items-center flex-wrap gap-8 p-16 w-[80%] mt-10 border border-[#ffffff1a] rounded-3xl">
        <ConsultationCard
          icon={<i className="fa-solid fa-camera" style={{color: '#ff2a6d'}}></i>}
          title="3D Face Mapping"
          details="Our AI analyzes 142 facial data points to create a personalized treatment plan tailored to your unique features."
        />
        <ConsultationCard
          icon={<i className="fa-solid fa-robot" style={{color: '#ff2a6d'}}></i>}
          title="AI Treatment Advisor"
          details="Get recommendations based on millions of data points from similar profiles and desired outcomes."
        />
        <ConsultationCard
          icon={<i className="fa-solid fa-vr-cardboard" style={{color: '#ff2a6d'}}></i>}
          title="AR Preview"
          details="Visualize potential results in real-time with our augmented reality simulation technology."
        />
      </div>
    </div>
  );
};

export default Consultation;
