import React, { useState, useEffect } from "react";
import "./Gallery.css";
import API from "../services/api";

const Gallery = () => {
    const [filter, setFilter] = useState("All");
    const [items, setItems] = useState([]);

    const getGallery = async () => {
        try {
            const res = await API.get("/gallery");
            setItems(res.data);
        } catch (error) {
            console.error("Gallery error:", error);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getGallery();
    }, []);

    // Dynamic categories from DB
    const categories = [
        "All",
        ...new Set(items.map((item) => item.category)),
    ];

    const filteredItems =
        filter === "All"
            ? items
            : items.filter((item) => item.category === filter);

    if (!items.length) return <p>Loading...</p>;

    return (
        <section className="gallery-section section-padding">
            <div className="container">
                <h2 className="section-title text-center mb-lg">
                    Our <span className="gradient-text">Gallery</span>
                </h2>

                <div className="gallery-layout">

                    {/* Sidebar */}
                    <div className="gallery-sidebar">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`gallery-filter-btn ${filter === cat ? "active" : ""
                                    }`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="gallery-main">
                        <div className="gallery-grid">
                            {filteredItems.map((item) => (
                                <div key={item._id} className="gallery-item glass-effect">
                                    <img src={item.imageUrl} alt={item.label} />

                                    <div className="gallery-item-info">
                                        <span>{item.category}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Gallery;