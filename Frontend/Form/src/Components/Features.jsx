import  React, { useEffect } from "react";
import {
  FaChalkboardTeacher,
  FaUsers,
  FaLaptopCode,
  FaAward,
} from "react-icons/fa";
import BatchImage from "../assets/Heroimage.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
const WhyChooseUs = () => {
  const features = [
    {
      id: "01",
      title: "Expert Faculty",
      desc: "Learn from experienced mentors who guide you step by step.",
      icon: <FaChalkboardTeacher className="text-blue-600 text-2xl" />,
    },
    {
      id: "02",
      title: "Peer Learning",
      desc: "Collaborate with 60 brilliant minds to grow together.",
      icon: <FaUsers className="text-green-600 text-2xl" />,
    },
    {
      id: "03",
      title: "Practical Approach",
      desc: "Hands-on coding, projects, and real-world case studies.",
      icon: <FaLaptopCode className="text-purple-600 text-2xl" />,
    },
    {
      id: "04",
      title: "Proven Results",
      desc: "High success rate with students excelling in careers & academics.",
      icon: <FaAward className="text-yellow-500 text-2xl" />,
    },
  ];
  useEffect(() => {
      AOS.init({ duration: 1000, once: true });
    }, []);

  return (
    <section className="py-20 bg-gray-50"  data-aos="fade-up">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
        
        
        <div className="space-y-6">
          <h4 className="text-blue-600 font-semibold uppercase ">
            You Will Love It
          </h4>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Super 60 Batch?
          </h2>
          <p className="text-gray-600 max-w-lg">
            At Super 60 Batch, we focus on providing quality mentorship,
            structured learning, and peer collaboration to ensure every student
            becomes industry-ready.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
            {features.map((feature) => (
              <div key={feature.id} className="flex items-start space-x-4">
                <div className="flex-shrink-0 text-xl font-bold text-gray-300">
                  {feature.id}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    {feature.icon}
                    <h3 className="text-lg font-semibold text-gray-800">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm mt-2">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={BatchImage}
            alt="Super 60 Batch"
            className="rounded-xl shadow-2xl w-full max-w-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
