import { useEffect, useRef } from "react";

const Projects = () => {
  const projectCardsRef = useRef([]);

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

    const cards = projectCardsRef.current;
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

  const projects = [
    {
      image: "/lung.jpeg",
      title: "Lung Cancer Prediction System",
      description:
        "A web-based app that predicts lung cancer risk based on user symptoms (rated 1–9 for issues like coughing, chest pain, etc.) It classifies results as Low, Medium, or High risk and includes a “Search Nearby Doctor” feature for quick medical help.",
      link: "https://github.com/Jabez777/lung-cancer-project-",
    },
    {
      image: "/bird.jpeg",
      title: "Bird Game",
      description:
        "A Game built with Python (Pygame) where players control a bird to fly through pipes while avoiding collisions. Features gravity, scoring, and smooth restart — showcasing skills in game logic, animation, and event handling.",
      link: "https://github.com/Jabez777/bird-fly-game",
    },
    {
      image: "/furry.jpeg",
      title: "Furry Feast",
      description:
        "A full-stack web app for pet rescue and adoption, built using React.js, Node.js, HTML, CSS, and JavaScript. It includes Admin and User roles — admins manage pets, donations, rescues, and volunteers, while users can adopt or contribute",
      link: "https://github.com/Jabez777/furry-feast",
    },
    {
      image: "/PTM.png",
      title: "Personal Task Manager",
      description:
        "Full Stack Project using Spring Boot, React.js, MySQL, and Tailwind CSS. Built a CRUD-based task management system where users can add, edit, mark complete, and delete tasks. Integrated Spring Boot REST APIs with React frontend for real-time updates and persistent MySQL storage.",
      link: "https://github.com/Jabez777/furry-feast",
    },
    {
      image: "/epes.png",
      title: "Employee Performance Evaluation System",
      description:
        "A web-based system to evaluate employee performance based on task progress and quality.Includes Admin, Employee, and Evaluator modules for managing tasks, updating progress, and rating performance.",
      link: "https://github.com/Jabez777/Employee-Performance-Evaluation-System",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen pt-24 px-[5%] pb-8 relative "
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-center mb-12 text-gradient">
        My Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
        {projects.map((project, index) => (
          <div
            key={index}
            ref={(el) => (projectCardsRef.current[index] = el)}
            className="bg-gradient-to-br from-space-lightblue/10 to-space-purple/10 rounded-[20px] overflow-hidden border border-space-lightblue/30 transition-all duration-400 cursor-pointer relative group hover:-translate-y-4 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(79,172,254,0.5)] hover:border-space-blue/80"
          >
            {/* ✅ TOP IMAGE + FALLBACK GRADIENT */}
            <div
              className="w-full h-48 bg-cover bg-center bg-no-repeat relative"
              style={{
                backgroundImage: project.image
                  ? `url(${project.image})`
                  : "linear-gradient(135deg, #7b2ff7, #f107a3)",
              }}
            >
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            </div>

            <div className="p-8">
              <h3 className="text-2xl mb-4 text-space-blue">{project.title}</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>
              <a
                href={project.link}
                className="inline-block py-3 px-6 bg-gradient-to-r from-space-lightblue to-space-purple text-white rounded-full transition-all duration-300 text-sm hover:scale-105"
              >
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
