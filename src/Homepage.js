import React, { useEffect, useState } from 'react';
import './Homepage.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

const Homepage = () => {
  const [exploreVisible, setExploreVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  const roomList = [
    { label: 'Achievement Hall', img: '/assets/achieve.jpg', route: '/achievement', style: {} },
    { label: 'Reflection Room', img: '/assets/Reflect_wall.jpg', route: '/reflection', style: {} },
    { label: 'Emotive Immersive', img: '/assets/room.jpg', route: '/emotive', style: {} },
    { label: 'Pathways of Being', img: '/assets/life_stage.jpg', route: '/pathways', style: { mixBlendMode: 'hard-light' } },
  ];

  useEffect(() => {
    let smoother;

    if (!ScrollTrigger.isTouch && document.getElementById('wrapper')) {
      smoother = ScrollSmoother.create({
        wrapper: "#wrapper",
        content: "#content",
        smooth: 1,
        effects: true,
      });
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY) {
        setExploreVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setExploreVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      if (smoother) smoother.kill();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('next-section');
    if (nextSection) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: nextSection.offsetTop },
        ease: "power2.inOut"
      });
    }
  };

  const handleExploreHover = () => {
    setExploreVisible(false);
    scrollToNextSection();
  };

  const handleCardClick = (idx, route) => {
    setOpenIndex(idx);
    setTimeout(() => {
      window.location.href = route;
    }, 800);
  };

  return (
    <div id="wrapper">
      <div id="content">

        {/* HERO SECTION */}
        <div className="Hero">
          <div className="Hero-header">
            <h1>Welcome to the <br /> Museum of Human Emotions </h1>
            <p>
              <em>
                Discover, reflect, and connect through the uplifting <br />
                stories, sounds, and symbols of our shared <br />
                emotional journey
              </em>
            </p>

            {exploreVisible && (
              <div
                className="explore"
                onClick={scrollToNextSection}
                onMouseEnter={handleExploreHover}
              >
                Explore <br /><span className="arrow">&#8595;</span>
              </div>
            )}
          </div>

          <img src="/assets/Entry.jpg" alt="Museum Entry" className="entry-image" />
          <img src="/assets/Entry2.jpg" alt="Museum Entry diagonal" className="entry-image2" />
        </div>

        {/* NEXT SECTION */}
        <div id="next-section" className="gallery-section">
          <div className="room-grid">
            {roomList.map((room, idx) => (
              <div
                key={room.label}
                className={`room-card${openIndex === idx ? ' open-door' : ''}`}
                onClick={() => handleCardClick(idx, room.route)}
              >
                <img src={room.img} alt={room.label} style={room.style || {}} />
                <div className="room-label">{room.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Homepage;
