import { useRef, useEffect, useState } from "react";
import "./VideoShowcase.css";

const defaultContent = {
  heroVideo: {
    video: "/videos/hero.mp4",
    title: "MOTOPARK",
    subtitle: "Crafted for the Ride"
  },
  tile1: {
    image: "/images/carousel/carousel-1.png",
    tag: "URBAN GEAR"
  },
  tile2: {
    image: "/images/carousel/carousel-2.png",
    tag: "TOURING READY"
  },
  cinematic: {
    video: "/videos/cinematic.mp4",
    tag: "ENGINEERED PROTECTION"
  }
};

const VideoShowcase = () => {
  const heroRef = useRef(null);
  const cinematicRef = useRef(null);

  const [content, setContent] = useState(defaultContent);

  /* Load admin content */
  useEffect(() => {
    const saved = localStorage.getItem("showcaseContent");
    if (saved) setContent(JSON.parse(saved));
  }, []);

  /* Play hero video when visible */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          heroRef.current?.play();
        } else {
          heroRef.current?.pause();
        }
      },
      { threshold: 0.6 }
    );

    if (heroRef.current) observer.observe(heroRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="video-showcase">
      <div className="video-grid">

        {/* HERO VIDEO */}
        <div className="video-tile hero">
          <video
            ref={heroRef}
            src={content.heroVideo.video}
            muted
            loop
            playsInline
            preload="metadata"
          />

          <div className="video-overlay">
            <h2>{content.heroVideo.title}</h2>
            <p>{content.heroVideo.subtitle}</p>
          </div>
        </div>

        {/* IMAGE TILE */}
        <div className="video-tile image">
          <img
            src={content.tile1.image}
            alt=""
            loading="lazy"
          />
          <span className="tag">{content.tile1.tag}</span>
        </div>

        {/* IMAGE TILE */}
        <div className="video-tile image">
          <img
            src={content.tile2.image}
            alt=""
            loading="lazy"
          />
          <span className="tag">{content.tile2.tag}</span>
        </div>

        {/* CINEMATIC VIDEO */}
        <div
          className="video-tile wide"
          onMouseEnter={() => cinematicRef.current?.play()}
          onMouseLeave={() => cinematicRef.current?.pause()}
        >
          <video
            ref={cinematicRef}
            src={content.cinematic.video}
            muted
            loop
            playsInline
            preload="metadata"
          />
          <span className="tag">{content.cinematic.tag}</span>
        </div>

      </div>
    </section>
  );
};

export default VideoShowcase;