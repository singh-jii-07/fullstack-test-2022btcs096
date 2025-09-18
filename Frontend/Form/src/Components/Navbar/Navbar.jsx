import { ImMenu2 } from "react-icons/im";
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navbar = [
    { name: "Home", path: "#" },
    { name: "About", path: "#" },
    { name: "Services", path: "#" },
    { name: "Features", path: "#" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 text-black px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        
        <h1 className="text-2xl font-bold">Full-Stack-Test</h1>

        
        <ul className="hidden sm:flex space-x-6 font-medium">
          {navbar.map((item) => (
            <li key={item.name}>
              <a
                href={item.path}
                className="hover:text-yellow-300 transition-colors duration-200"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        
        <button className="hidden sm:block rounded-full px-4 py-2 bg-white text-black font-semibold hover:text-white hover:bg-yellow-300 transition-colors duration-200">
          Contact Us
        </button>

        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden"
        >
          <ImMenu2 size={26} />
        </button>
      </div>

      
      {isOpen && (
        <div className="sm:hidden mt-4 space-y-4 px-6">
          <ul className="flex flex-col space-y-3 font-medium">
            {navbar.map((item) => (
              <li key={item.name}>
                <a
                  href={item.path}
                  className="block hover:text-yellow-300 transition-colors duration-200"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <button className="w-full rounded-full px-4 py-2 bg-white text-black font-semibold hover:text-white hover:bg-yellow-300 transition-colors duration-200">
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
