import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './App.css';

function App() {
  const { scrollYProgress } = useScroll();
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="App">
      {/* Hero Section */}
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 2 }}
      >
        <motion.div style={{ y: y1, opacity }}>
          <motion.h1 
            className="hero-title"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            Our Love Story
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
          >
            A journey of two hearts becoming one
          </motion.p>
          <motion.div 
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: "reverse" }}
          >
            <span>↓</span>
            <p>Scroll to begin our story</p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* How We Met Section */}
      <StorySection 
        title="How We Met"
        content="It was a beautiful day when our paths first crossed. The universe conspired to bring us together, and in that magical moment, everything changed. Your smile lit up the room, and I knew my life would never be the same."
        icon="💕"
        delay={0}
      />

      {/* First Date Section */}
      <StorySection 
        title="Our First Date"
        content="Nervous butterflies filled my stomach as we spent those precious hours together. Every word we shared, every laugh we exchanged, felt like discovering a treasure. Time seemed to stand still, and yet it flew by too quickly."
        icon="🌹"
        delay={0.2}
        reverse
      />

      {/* Growing Together Section */}
      <StorySection 
        title="Growing Together"
        content="Through seasons of joy and moments of challenge, we've built something beautiful. Each day with you is a gift, teaching me what it means to truly love and be loved. We've created memories that paint the canvas of our hearts."
        icon="🌸"
        delay={0.4}
      />

      {/* Timeline Section */}
      <TimelineSection />

      {/* Our Future Section */}
      <StorySection 
        title="Our Future Together"
        content="As we look ahead, I see endless possibilities painted in the colors of our dreams. Every sunrise brings new adventures, and every sunset reminds me of the warmth of your love. Together, we'll write the chapters yet to come."
        icon="✨"
        delay={0.6}
        reverse
      />

      {/* Hearts Animation Background */}
      <FloatingHearts />

      {/* Final Message */}
      <motion.section 
        className="final-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
      >
        <motion.h2
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          Forever & Always
        </motion.h2>
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          You are my sunshine on cloudy days, my anchor in stormy seas,
          and my reason to believe in magic.
        </motion.p>
      </motion.section>
    </div>
  );
}

// Story Section Component
function StorySection({ title, content, icon, delay, reverse }) {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <motion.section 
      ref={ref}
      className={`story-section ${reverse ? 'reverse' : ''}`}
      initial={{ opacity: 0, y: 100 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay }}
    >
      <div className="story-content">
        <motion.div 
          className="story-icon"
          initial={{ scale: 0, rotate: -180 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 1, delay: delay + 0.3, type: "spring" }}
        >
          {icon}
        </motion.div>
        <motion.h2
          initial={{ x: reverse ? 50 : -50, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: delay + 0.2 }}
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ x: reverse ? -50 : 50, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: delay + 0.4 }}
        >
          {content}
        </motion.p>
      </div>
    </motion.section>
  );
}

// Timeline Section Component
function TimelineSection() {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const milestones = [
    { date: "The Beginning", event: "Our eyes met for the first time" },
    { date: "First Date", event: "Coffee turned into hours of conversation" },
    { date: "First Kiss", event: "Under the stars, time stood still" },
    { date: "Adventures", event: "Every journey more magical with you" },
    { date: "Today", event: "Still falling more in love each day" }
  ];

  return (
    <section ref={ref} className="timeline-section">
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
      >
        Our Journey
      </motion.h2>
      <div className="timeline">
        {milestones.map((milestone, index) => (
          <motion.div 
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <div className="timeline-content">
              <h3>{milestone.date}</h3>
              <p>{milestone.event}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Floating Hearts Component
function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: i * 0.5,
    duration: 10 + Math.random() * 10,
    x: Math.random() * 100
  }));

  return (
    <div className="floating-hearts">
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          className="heart"
          initial={{ 
            y: '100vh', 
            x: `${heart.x}vw`,
            opacity: 0.3,
            scale: 0.3 + Math.random() * 0.7
          }}
          animate={{ 
            y: '-20vh',
            rotate: [0, 15, -15, 0]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}

export default App;
