import React, { useState } from "react";
import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

const Home = () => {
  const [showQR, setShowQR] = useState(false);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-24 px-[5%] pb-8 relative flex items-center justify-between gap-12 flex-wrap md:flex-row flex-col text-center md:text-left"
    >
      {/* Left Section */}
      <div className="flex-1 min-w-[300px] z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4 text-gradient-extended animate-glow">
          Jabez Hoshiya Elizer
        </h1>
        <h2 className="text-2xl md:text-3xl lg:text-4xl text-space-lightblue mb-6">
          Java Full Stack Developer
        </h2>
        <p className="text-base md:text-lg lg:text-xl leading-relaxed text-gray-300 mb-8">
          Building modern, responsive, and intelligent web solutions with Java, Spring Boot, React.js, and SQL.
          I’m passionate about developing user-focused software that blends functionality and design.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
          <a
            href="#Contact"
            onClick={(e) => handleScroll(e, "contact")}
            className="py-4 px-8 bg-gradient-to-r from-space-blue to-space-lightblue text-space-dark rounded-full font-bold transition-all duration-300 glow-effect hover:-translate-y-1 hover:glow-effect-strong"
          >
            Contact Me
          </a>

          <a
            href="/Jabez.pdf"
            download
            className="py-4 px-8 border-2 border-space-lightblue text-space-lightblue rounded-full font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-space-blue hover:to-space-lightblue hover:text-space-dark hover:glow-effect"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-start gap-6 text-2xl text-space-lightblue">
          <a
            href="https://www.instagram.com/joshii__777?igsh=MTcxd2V0NWt1ZXh0eQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-all duration-300"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.linkedin.com/in/jabez-hoshiya/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-all duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/Jabez777"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-all duration-300"
          >
            <FaGithub />
          </a>

          {/* WhatsApp Icon */}
          <button
            type="button"
            onClick={() => setShowQR(true)}
            className="hover:text-green-500 transition-all duration-300"
          >
            <FaWhatsapp />
          </button>
        </div>
      </div>

      {/* Right Section - Image */}
    <div className="flex-1 min-w-[250px] w-full md:w-auto h-auto md:h-[500px] flex items-center justify-center z-10 animate-float">
  <img
    src="/joshi.png"
    alt="Jabez"
    className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] object-cover rounded-full glow-effect object-center"
  />
</div>


      {/* WhatsApp QR Modal */}
      {showQR && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setShowQR(false)} // close when clicking outside
        >
          <div
            className="relative bg-white p-4 rounded-2xl shadow-lg"
            onClick={(e) => e.stopPropagation()} // prevent accidental close
          >
            <button
              type="button"
              onClick={() => {
                console.log("Closing modal...");
                setShowQR(false);
              }}
              className="absolute top-2 right-3 text-black text-2xl font-bold hover:text-blue-600 z-50"
            >
              ×
            </button>

            <img
              src="/whatsapp.png"
              alt="WhatsApp QR"
              className="w-[300px] h-[300px] md:w-[320px] md:h-[320px] rounded-xl object-contain transform scale-110 transition-transform duration-500"
            />
            <p className="text-center text-gray-700 mt-2 text-sm">
              Scan this QR to contact me on WhatsApp
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Home;
