import React, { useState, useEffect } from "react";
import "./Courses.css";
import API from "../services/api";

const Courses = () => {
    const [expandedCard, setExpandedCard] = useState(null);
    const [courses, setCourses] = useState([]);

    const getCourses = async () => {
        try {
            const res = await API.get("/courses");
            setCourses(res.data);
        } catch (error) {
            console.error("Error fetching courses:", error);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getCourses();
    }, []);

    const toggleExpand = (id) => {
        setExpandedCard(expandedCard === id ? null : id);
    };

    if (!courses.length) return <p>Loading...</p>;

    return (
        <section className="courses-section section-padding">
            <div className="container">
                <h2 className="section-title text-center mb-lg">Our Courses</h2>

                <div className="courses-grid">
                    {courses.map((course) => (
                        <div
                            key={course._id}
                            className={`course-card ${expandedCard === course._id ? "expanded" : ""
                                }`}
                        >
                            <div className="course-image-container">
                                <img src={course.imageUrl} alt={course.title} />
                            </div>

                            <div className="course-content">
                                <h3>{course.title}</h3>
                                <p className="course-summary">{course.summary}</p>

                                <div
                                    className={`course-details ${expandedCard === course._id ? "show" : ""
                                        }`}
                                >
                                    <p>{course.details}</p>
                                </div>

                                <button
                                    className="btn-text-link mt-sm"
                                    onClick={() => toggleExpand(course._id)}
                                >
                                    {expandedCard === course._id
                                        ? "Read Less ↑"
                                        : "Read More ↓"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Courses;