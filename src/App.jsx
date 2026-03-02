import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const headlineRef = useRef(null);
  const statsRef = useRef([]);
  const visualRef = useRef(null);
  const heroRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    
    if (headlineRef.current) {
      const letters = headlineRef.current.querySelectorAll("span");
      gsap.set(letters, { opacity: 0, y: 50 });
      
      gsap.to(letters, {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      });
    }

    
    gsap.set(statsRef.current.filter(Boolean), { 
      opacity: 0, 
      y: 30,
      color: '#ffffff'
    });
    
    gsap.to(statsRef.current.filter(Boolean), {
      opacity: 1,
      y: 0,
      color: '#ffffff',
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.8,
      onComplete: () => {
        
        statsRef.current.filter(Boolean).forEach(el => {
          if (el) el.style.color = '#ffffff';
        });
      }
    });

    
    if (heroRef.current && visualRef.current) {
      timelineRef.current = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });

      
      timelineRef.current.to(visualRef.current, {
        y: -300,
        scale: 1.5,
        ease: "none",
      });
    }

    
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    
    return () => {
      window.removeEventListener("resize", handleResize);
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []); 

  const headline = "WELCOMEITZFIZZ".split("");
  return (
    <div className="w-full min-h-screen bg-black text-white overflow-x-hidden">
      <section 
        ref={heroRef}
        className="hero h-screen w-full relative overflow-hidden bg-black"
        style={{ backgroundColor: '#000000' }}
      >
        {}
        <img
          ref={visualRef}
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
          alt="Visual"
          className="absolute inset-0 w-full h-full object-cover opacity-60 z-0 will-change-transform"
        />
        
        {}
        <div className="relative z-20 h-full flex flex-col justify-center items-center">
          <h1
            ref={headlineRef}
            className="text-4xl md:text-6xl font-bold flex mb-12"
            style={{ 
              color: '#ffffff', 
              textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
              letterSpacing: '0.35em',
              gap: '0.25em'
            }}
          >
            {headline.map((letter, index) => (
              <span 
                key={index} 
                className="inline-block align-baseline" 
                style={{ 
                  color: '#ffffff',
                  minWidth: '0.6em',
                  textAlign: 'center',
                  verticalAlign: 'baseline',
                  display: 'inline-block'
                }}
              >
                {letter}
              </span>
            ))}
          </h1>
          
          <div className="flex gap-16 text-center">
            {[
              { value: "95%", label: "Customer Satisfaction" },
              { value: "120%", label: "Annual Growth" },
              { value: "250+", label: "Project Delivered" },
            ].map((stat, i) => (
              <div
                key={i}
                ref={(el) => (statsRef.current[i] = el)}
                className="transform-gpu"
              >
                <h2 className="text-3xl font-semibold text-white mb-2">{stat.value}</h2>
                <p className="text-sm text-white">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="h-screen bg-white text-black flex items-center justify-center">
        <h2 className="text-3xl font-bold">Scroll Down</h2>
      </section>
    </div>
  );
}
export default App;
