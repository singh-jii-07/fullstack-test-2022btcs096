import  React, { useEffect } from "react";;
import { IoLogoDesignernews } from "react-icons/io";
import { DiAndroid } from "react-icons/di";
import { DiCode } from "react-icons/di";
import { DiChrome } from "react-icons/di";
import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  
  const services = [
    {
      title: "Graphic Design",
      desc: "Our First Stage is Graphic Design to improve the student's creative view.",
      icon: <IoLogoDesignernews size={40} className="text-[#5364FF]" />,
    },
    {
      title: "Web Development",
      desc: "Our Second Step is Web Development to make students skilled web developers.",
      icon: <DiChrome size={40} className="text-[#5364FF]" />,
    },
    {
      title: "App Development",
      desc: "Our Third Step is App Development to prepare students as app developers.",
      icon: <DiAndroid size={40} className="text-[#5364FF]" />
    },
    {
      title: "DSA",
      desc: "Our Fourth Step is DSA to strengthen students’ fundamentals.",
      icon: <DiCode size={40} className="text-[#5364FF]" />,
    },
  ];
     useEffect(() => {
        AOS.init({ duration: 1000, once: true });
      }, []);

  return (
    <section className="py-20 bg-[#F4F7FE] text-center" data-aos="fade-right">
      
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Our <span className="text-[#5364FF]">Services</span>
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-12">
        We are the fastest-growing Batch in Sviet with 10+ years of expertise in
        Web Development, Design, and App Development.
      </p>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
        {services.map((service, i) => (
          <div
            key={i}
            className="p-8 rounded-2xl shadow-lg border border-gray-200 bg-white 
                       transition-all duration-300 transform hover:scale-105 hover:shadow-xl cursor-pointer"
          >
            <div className="mb-4 flex justify-center">{service.icon}</div>
            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              {service.title}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
            <button
              className="px-6 py-2 rounded-full font-medium border-2 border-[#5364FF] 
                         text-[#5364FF] hover:bg-[#5364FF] hover:text-white transition"
            >
              View
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
