import React, { useState, useEffect } from "react";
import "./TeacherCorner.css";
import API from "../services/api";

const TeachersCorner = () => {
    const [faqOpen, setFaqOpen] = useState(0);
    const [faqs, setFaqs] = useState([]);
    const [stories, setStories] = useState([]);

    // Fetch FAQ
    const getFaqs = async () => {
        try {
            const res = await API.get("/pages/teachers-faq");
            setFaqs(res.data.content.faqs);
        } catch (err) {
            console.error("FAQ error:", err);
        }
    };

    // Fetch Stories
    const getStories = async () => {
        try {
            const res = await API.get("/stories");
            setStories(res.data);
        } catch (err) {
            console.error("Stories error:", err);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getFaqs();
        getStories();
    }, []);

    if (!stories.length || !faqs.length) return <p>Loading...</p>;

    return (
        <section className="teachers-section section-padding">
            <div className="container">
                <h2 className="section-title text-center mb-lg">
                    Teachers Corner
                </h2>

                <div className="teachers-layout">

                    {/* STORIES */}
                    <div className="teacher-featured">
                        {stories.map((story) => (
                            <div key={story._id} className="teacher-card glass-effect">
                                <div className="teacher-visual">
                                    <img src={story.mediaUrl} alt="story" />
                                </div>

                                <div className="teacher-content">
                                    <div className="teacher-meta-badges">
                                        <span className="badge">{story.date}</span>
                                        <span className="badge">{story.location}</span>
                                    </div>

                                    <p className="mt-sm">"{story.quote}"</p>

                                    <a
                                        href={story.link}
                                        className="btn-text-link mt-sm"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {story.buttonText} ↑
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* FAQ */}
                    <div className="faq-section">
                        <h3 className="faq-title">FAQ</h3>

                        <div className="faq-list">
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className={`faq-item ${faqOpen === index ? "active" : ""
                                        }`}
                                    onClick={() =>
                                        setFaqOpen(faqOpen === index ? -1 : index)
                                    }
                                >
                                    <div className="faq-question">
                                        <span>{faq.q}</span>
                                        <div className="faq-line"></div>
                                    </div>

                                    {faqOpen === index && (
                                        <div className="faq-answer">
                                            <p>{faq.a}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TeachersCorner;