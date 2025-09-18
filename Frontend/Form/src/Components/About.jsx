import React, { useEffect } from "react";
import { FaBullseye, FaEye } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-12">
       
        <div
          className="text-center lg:text-left space-y-6"
          data-aos="fade-right"
        >
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            About{" "}
            <span className="text-orange-500">Super60</span>
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The Super60 is not just a batch, it’s a Family. As the
            fastest-growing and most trusted batch in Sviet, we have
            10+ years of experience in education, including some of
            the toughest events. Our presence spans across 5 batches,
            backed by an efficient research team and a dedicated
            50-member nukkad team.
          </p>
        </div>

       
        <div className="grid sm:grid-cols-2 gap-8">
          
          <div
            className="p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 relative group border border-gray-100"
            data-aos="fade-up"
          >
            <div className="absolute inset-0 rounded-2xl border-2 border-[#5364FF]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#5364FF]/10">
                <FaBullseye className="text-3xl text-[#5364FF]" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#5364FF]">
                Our Mission
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To empower leadership, brands, and organizations with
              creative strategies that influence opinions, build trust,
              and create meaningful change.
            </p>
          </div>

        
          <div
            className="p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 relative group border border-gray-100"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="absolute inset-0 rounded-2xl border-2 border-[#FFAB3C]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#FFAB3C]/10">
                <FaEye className="text-3xl text-[#FFAB3C]" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#FFAB3C]">
                Our Vision
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To become Sviet’s most trusted batch. We aim to improve
              students’ skills and make them more confident and
              industry-ready.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
