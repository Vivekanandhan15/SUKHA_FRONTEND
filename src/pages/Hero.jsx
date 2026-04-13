import React, { useEffect, useState } from "react";
import "./Hero.css";
import API from "../services/api";

const Hero = () => {
  const [data, setData] = useState(null);

  const getHomeData = async () => {
    try {
      const res = await API.get("/pages/home");
      setData(res.data.content);
    } catch (error) {
      console.error("Error fetching home data:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getHomeData();
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="hero-title">{data.hero.title}</h1>

            <p className="hero-subtitle">
              {data.hero.subtitle}
            </p>

            <div className="hero-cta">
              <button className="btn btn-primary">
                {data.hero.primaryBtnText}
              </button>

              <button className="btn btn-secondary">
                {data.hero.secondaryBtnText}
              </button>
            </div>

            <div className="hero-stats glass-effect">
              {data.hero.stats?.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-main-image">
              <img src={data.hero.mediaUrl} alt="hero" />
            </div>

            <div className="video-trigger glass-effect">
              <span>{data.hero.videoText}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;