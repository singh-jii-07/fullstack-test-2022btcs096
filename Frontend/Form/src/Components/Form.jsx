import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaUser, FaEnvelope, FaPen } from "react-icons/fa";
import Heroimage from "../assets/Heroimage.jpg";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    dis: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!form.name || !form.email || !form.dis) {
      toast.error("All fields are required");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:4080/api/form/add", form);
      toast.success("Form successfully submitted!");
      setForm({ name: "", email: "", dis: "" });
      setLoading(false);
    } catch (error) {
      console.error("Submission Error:", error);
      if (error.response && error.response.data) {
        toast.error(`Error: ${error.response.data.message}`);
      } else {
        toast.error("Something went wrong, please try again.");
      }
      setLoading(false);
    }
  };

  return (
    <section className="py-0 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
        
        <div className="hidden md:block">
          <img
            src={Heroimage}
            alt="Contact Illustration"
            className="w-full h-full object-cover"
          />
        </div>

        
        <div className="flex items-center justify-center p-8 bg-white shadow-lg">
          <div className="w-full max-w-lg">
            <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
              Contact Us
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
             
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-semibold mb-2"
                >
                  <FaUser className="inline mr-2" /> Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

             
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-semibold mb-2"
                >
                  <FaEnvelope className="inline mr-2" /> Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              
              <div>
                <label
                  htmlFor="dis"
                  className="block text-gray-700 font-semibold mb-2"
                >
                  <FaPen className="inline mr-2" /> Description
                </label>
                <textarea
                  id="dis"
                  name="dis"
                  value={form.dis}
                  onChange={(e) => setForm({ ...form, dis: e.target.value })}
                  placeholder="Your Message"
                  rows="4"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg text-white font-semibold transition-colors duration-200 ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                }`}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
            <ToastContainer position="top-right" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
