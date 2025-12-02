import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const [showQR, setShowQR] = useState(false);

  // Send Email Function
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_y7bk5xi",     
        "template_20kgenn",    
        form.current,
        "rWBMGpj-rfW3WCSal"    
      )
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "Thanks for reaching out. I will get back to you soon.",
          confirmButtonColor: "#00f2fe",
        });

        form.current.reset();
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Failed!",
          text: "Something went wrong. Please try again.",
          confirmButtonColor: "#ff4d4d",
        });
      });
  };

  const socialLinks = [
    { icon: <FaGithub />, title: "GitHub", href: "https://github.com/Jabez777" },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      href: "https://www.linkedin.com/in/jabez-hoshiya/",
    },
    {
      icon: <FaInstagram />,
      title: "Instagram",
      href: "https://www.instagram.com/joshii__777",
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      href: "#",
      onClick: () => setShowQR(true),
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen pt-24 px-[5%] pb-8 relative bg-space-darker/20"
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-center mb-12 text-gradient">
        Contact Me
      </h2>

      <div className="max-w-4xl mx-auto grid gap-8">
        {/* Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-space-lightblue/5 p-8 md:p-12 rounded-[20px] border border-space-lightblue/30"
        >
          <div className="mb-6">
            <label
              htmlFor="from_name"
              className="block mb-2 text-space-lightblue font-medium"
            >
              Name
            </label>
            <input
              type="text"
              id="from_name"
              name="from_name"
              required
              className="w-full py-4 px-4 bg-space-dark/80 border border-space-lightblue/30 rounded-[10px] text-white text-base transition-all duration-300"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="reply_to"
              className="block mb-2 text-space-lightblue font-medium"
            >
              Email
            </label>
            <input
              type="email"
              id="reply_to"
              name="reply_to"
              required
              className="w-full py-4 px-4 bg-space-dark/80 border border-space-lightblue/30 rounded-[10px] text-white text-base transition-all duration-300"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="message"
              className="block mb-2 text-space-lightblue font-medium"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="5"
              className="w-full py-4 px-4 bg-space-dark/80 border border-space-lightblue/30 rounded-[10px] text-white text-base transition-all duration-300 resize-y min-h-[120px]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-space-blue to-space-lightblue rounded-full text-space-dark text-lg font-bold cursor-pointer transition-all duration-300 glow-effect hover:-translate-y-1 hover:glow-effect-strong"
          >
            Send Message
          </button>
        </form>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 mt-12">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              onClick={social.onClick || undefined}
              target={social.href !== "#" ? "_blank" : "_self"}
              rel="noopener noreferrer"
              title={social.title}
              className="w-16 h-16 bg-space-lightblue/10 border-2 border-space-lightblue/30 rounded-full flex items-center justify-center text-3xl text-space-lightblue transition-all duration-300 hover:bg-gradient-to-r hover:from-space-blue hover:to-space-lightblue hover:text-space-dark hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_30px_rgba(0,242,254,0.8)]"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* WhatsApp QR Popup */}
        {showQR && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
            onClick={() => setShowQR(false)}
          >
            <div
              className="relative bg-white p-4 rounded-2xl shadow-lg"
              onClick={(e) => e.stopPropagation()}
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
                className="w-[300px] h-[300px] md:w-[320px] md:h-[320px] rounded-xl object-contain"
              />
              <p className="text-center text-gray-700 mt-2 text-sm">
                Scan this QR to contact me on WhatsApp
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
