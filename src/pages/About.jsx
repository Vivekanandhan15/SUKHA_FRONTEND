import React, { useState, useEffect } from "react";
import "./About.css";
import API from "../services/api";

const About = () => {
    const [activeAccordion, setActiveAccordion] = useState("mission");
    const [data, setData] = useState(null);

    const getAboutData = async () => {
        try {
            const res = await API.get("/pages/about");
            setData(res.data.content);
        } catch (error) {
            console.error("Error fetching about page:", error);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getAboutData();
    }, []);

    if (!data) return <p>Loading...</p>;

    return (
        <section className="about-section section-padding">
            <div className="container">
                <h2 className="section-title text-center mb-lg">Our Story</h2>

                <div className="story-grid">
                    {/* Accordion */}
                    <div className="story-accordion">
                        {data.accordion?.map((item) => (
                            <div
                                key={item.id}
                                className={`accordion-item ${activeAccordion === item.id ? "active" : ""
                                    }`}
                                onClick={() => setActiveAccordion(item.id)}
                            >
                                <div className="accordion-header">
                                    <h3>{item.title}</h3>
                                    <span>
                                        {activeAccordion === item.id ? "−" : "+"}
                                    </span>
                                </div>

                                {activeAccordion === item.id && (
                                    <div className="accordion-content">
                                        <p>{item.content}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="story-text-block glass-effect">
                        <div className="story-image-placeholder">
                            <img src={data.description.imageUrl} alt="impact" />
                        </div>

                        <p className="mt-md">{data.description.para1}</p>
                        <p className="mt-sm">{data.description.para2}</p>
                    </div>

                    <div className="story-timeline">
                        <div className="timeline-track"></div>

                        {data.timeline?.map((item, index) => (
                            <div key={index} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-info">
                                    <span className="timeline-year">{item.year}</span>
                                    <p className="timeline-event">{item.event}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;