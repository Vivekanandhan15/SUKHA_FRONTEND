// admin/pages/GalleryCMS.jsx — Gallery image management
import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminPages.css";

const GalleryCMS = () => {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ imageUrl: "", category: "", label: "" });
    const [loading, setLoading] = useState(false);

    const getGallery = async () => {
        try {
            const res = await API.get("/gallery");
            setItems(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => { getGallery(); }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!form.imageUrl || !form.category) return alert("Image URL and Category are required");
        setLoading(true);
        try {
            await API.post("/gallery", form);
            setForm({ imageUrl: "", category: "", label: "" });
            getGallery();
        } catch (err) {
            console.error("Submit error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this gallery item?")) return;
        try {
            await API.delete(`/gallery/${id}`);
            getGallery();
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <div className="admin-view">
            <h2 className="admin-page-title">Gallery Management</h2>
            <p className="admin-page-subtitle">Upload and categorize visual content for your audience.</p>

            {/* FORM */}
            <div className="admin-card admin-card-header">
                 <h3 className="admin-section-title">➕ Add New Item</h3>
                 <div className="admin-grid-half">
                    <div className="admin-input-group">
                        <input
                            name="imageUrl"
                            className="admin-input"
                            value={form.imageUrl}
                            onChange={handleChange}
                            placeholder="Image URL"
                        />
                    </div>
                    <div className="admin-input-group">
                        <input
                            name="category"
                            className="admin-input"
                            value={form.category}
                            onChange={handleChange}
                            placeholder="Category (e.g. book_club, btc, d2d)"
                        />
                    </div>
                 </div>

                 <div className="admin-input-group">
                    <input
                        name="label"
                        className="admin-input"
                        value={form.label}
                        onChange={handleChange}
                        placeholder="Label / Title"
                    />
                 </div>

                <button 
                    onClick={handleSubmit} 
                    className="admin-btn admin-btn-primary"
                    disabled={loading}
                >
                    {loading ? "Adding..." : "Add to Gallery"}
                </button>
            </div>

            {/* LIST */}
            <h3 className="admin-section-title">Visual Library</h3>
            <div className="admin-grid">
                {items.length === 0 ? (
                    <p className="admin-text-muted">Library is empty.</p>
                ) : (
                    items.map((item) => (
                        <div key={item._id} className="admin-card admin-gallery-card">
                            <div className="admin-gallery-img-wrapper">
                                <img
                                    src={item.imageUrl}
                                    alt={item.label}
                                    className="admin-thumb-img"
                                />
                            </div>

                            <div className="admin-px-1">
                                <h4 className="admin-gallery-title">{item.label || "Untitled"}</h4>
                                <span className="admin-badge">
                                    {item.category}
                                </span>
                            </div>

                            <button 
                                onClick={() => handleDelete(item._id)} 
                                className="admin-btn admin-btn-danger admin-btn-block"
                            >
                                Remove Item
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default GalleryCMS;