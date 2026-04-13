import React, { useState, useEffect } from "react";
import "./Blog.css";
import API from "../services/api";

const Blog = () => {
    const [expandedPost, setExpandedPost] = useState(null);
    const [blogs, setBlogs] = useState([]);

    const getBlogs = async () => {
        try {
            const res = await API.get("/blogs");
            setBlogs(res.data);
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getBlogs();
    }, []);

    const toggleExpand = (id) => {
        setExpandedPost(expandedPost === id ? null : id);
    };

    if (!blogs.length) return <p>Loading...</p>;

    return (
        <section className="blog-section section-padding">
            <div className="container">
                <h2 className="section-title text-center mb-lg">Student Blog</h2>

                <div className="blog-grid">
                    {blogs.map((post) => (
                        <div
                            key={post._id}
                            className={`blog-card ${expandedPost === post._id ? "expanded" : ""
                                }`}
                        >
                            <div className="blog-image">
                                <img src={post.imageUrl} alt={post.title} />
                            </div>

                            <div className="blog-content">
                                <h3 className="blog-post-title">{post.title}</h3>
                                <p className="blog-summary">{post.summary}</p>

                                <div
                                    className={`full-content ${expandedPost === post._id ? "show" : ""
                                        }`}
                                >
                                    <p className="post-text">{post.content}</p>
                                </div>

                                <div className="blog-footer">
                                    <button
                                        className="btn-text-link"
                                        onClick={() => toggleExpand(post._id)}
                                    >
                                        {expandedPost === post._id
                                            ? "Show Less ↑"
                                            : "Read Full Post ↓"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;