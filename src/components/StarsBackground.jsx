import { useEffect, useRef, useState } from "react";

const StarsBackground = () => {
  const containerRef = useRef(null);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate stars with random properties
    const starsArray = [];
    for (let i = 0; i < 200; i++) {
      starsArray.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
        size: Math.random() * 2 + 0.5, // random size
        glow: Math.random() * 0.7 + 0.3, // glow intensity
      });
    }
    setStars(starsArray);
  }, []);

  useEffect(() => {
    // Parallax movement
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      stars.forEach((star, index) => {
        const starElement = document.getElementById(`star-${star.id}`);
        if (starElement) {
          const speed = (index % 3 + 1) * 0.3; // reduced for smoother motion
          starElement.style.transform = `translate(${x * speed * 20}px, ${y * speed * 20}px)`;
        }
      });
    };

    if (stars.length > 0) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [stars]);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden"
    >
      {stars.map((star) => (
        <div
          key={star.id}
          id={`star-${star.id}`}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: "white",
            opacity: star.glow,
            boxShadow: `0 0 ${star.size * 8}px rgba(255,255,255,0.8)`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${1.5 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

export default StarsBackground;
