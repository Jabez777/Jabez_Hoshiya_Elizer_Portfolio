import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";

const About = () => {
  const skillCardsRef = useRef([]);
  const [showQR, setShowQR] = useState(false); // ✅ Added missing state

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    const cards = skillCardsRef.current;
    cards.forEach((card) => {
      if (card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
      }
    });

    return () => {
      cards.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen pt-24 px-[5%] pb-8 flex flex-col md:flex-row items-center justify-center gap-12 overflow-hidden bg-space-dark/30"
    >
      {/* === Left Side Background Spline === */}
     {/* === ROBOT (Desktop Only) === */}
<div className="absolute left-0 top-0 w-1/2 h-full hidden md:block pointer-events-none z-0">

  <spline-viewer
    url="https://prod.spline.design/DcBlsAs7A6mdxrhF/scene.splinecode"
    style={{
      width: "100%",
      height: "100%",
      border: "none",
      background: "transparent",
    }}
  ></spline-viewer>
</div>


{/* === ROBOT (Mobile Only – BELOW About) === */}
<div className="w-full h-[320px] md:hidden relative mt-0">
  <spline-viewer
    url="https://prod.spline.design/DcBlsAs7A6mdxrhF/scene.splinecode"
    style={{
      width: "100%",
      height: "100%",
      border: "none",
      background: "transparent",
    }}
  ></spline-viewer>

  {/* Joshi signature at bottom-right on mobile with height and width */}
  <img
    src="/about.png"
    alt="Joshi signature"
    className="absolute bottom-4 right-4 h-[50px] w-[160px] z-20"
    draggable="false"
  />
</div>


      {/* === Right Side Text Content === */}
     <div className="flex-1 md:ml-[50%] z-[50] relative">

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gradient">
          About Me
        </h2>

        <p className="text-gray-300 leading-relaxed mb-8 text-base md:text-lg">
          I’m Jabez Hoshiya Elizer, a passionate Java Full Stack Developer
          dedicated to building clean, efficient, and user-friendly web
          applications.
          I specialize in Java, Spring Boot, React.js, and SQL —
          crafting dynamic solutions that blend functionality with modern
          design. I love solving real-world problems through code, learning new
          technologies, and continuously improving my skills to deliver
          high-quality software.
        </p>

        {/* Social Media Icons */}
        <div className="flex gap-6 mt-6 text-2xl text-space-lightblue">
          <a
            href="https://github.com/Jabez777"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-all duration-300"
          >
            <FaGithub />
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
            href="https://www.instagram.com/joshii__777?igsh=MTcxd2V0NWt1ZXh0eQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-all duration-300"
          >
            <FaInstagram />
          </a>

          {/* ✅ WhatsApp icon opens modal */}
          <button
            onClick={() => setShowQR(true)}
            className="hover:text-green-500 transition-all duration-300"
          >
            <FaWhatsapp />
          </button>
        </div>
      </div>

      {/* ✅ WhatsApp QR Modal */}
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
              onClick={() => setShowQR(false)}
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

      {/* 👇 Bottom Image */}
      <img
        src="/about.png"
        alt="Joshi signature"
        className="absolute bottom-4 left-[43%] transform -translate-x-1/2 w-[120px] md:w-[190px] z-20"
        draggable="false"
      />
      
    </section>
  );
};

export default About;
