// admin/pages/StoryCMS.jsx — Teacher stories (BTC) management
import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminPages.css";

const StoryCMS = () => {
    const [stories, setStories] = useState([]);
    const [form, setForm] = useState({
        title: "",
        quote: "",
        mediaUrl: "",
        type: "image",
        location: "rural",
        buttonText: "",
        link: ""
    });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    const getStories = async () => {
        try {
            const res = await API.get("/stories");
            setStories(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => { getStories(); }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!form.quote || !form.mediaUrl) return alert("Quote and Media URL are required");
        setLoading(true);
        try {
            if (editingId) {
                await API.put(`/stories/${editingId}`, form);
            } else {
                await API.post("/stories", form);
            }
            setForm({ title: "", quote: "", mediaUrl: "", type: "image", location: "rural", buttonText: "", link: "" });
            setEditingId(null);
            getStories();
        } catch (err) {
            console.error("Submit error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (story) => {
        setForm(story);
        setEditingId(story._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this story?")) return;
        try {
            await API.delete(`/stories/${id}`);
            getStories();
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <div className="admin-view">
            <h2 className="admin-page-title">Teacher Stories (BTC)</h2>
            <p className="admin-page-subtitle">Manage inspirational stories from teachers across various locations.</p>

            {/* FORM */}
            <div className="admin-card admin-card-header">
                 <h3 className="admin-section-title">
                    {editingId ? "📝 Edit Story" : "➕ Add New Story"}
                 </h3>
                 
                 <div className="admin-input-group">
                    <label className="admin-form-label">Teacher Name / Title</label>
                    <input name="title" className="admin-input" value={form.title} onChange={handleChange} placeholder="e.g. Senthil Kumar" />
                 </div>

                 <div className="admin-input-group">
                    <label className="admin-form-label">The Story / Quote</label>
                    <textarea name="quote" className="admin-input admin-textarea-small" value={form.quote} onChange={handleChange} placeholder="What is their story?" />
                 </div>

                 <div className="admin-grid-half">
                    <div className="admin-input-group">
                        <label className="admin-form-label">Media Type</label>
                        <select name="type" className="admin-input" value={form.type} onChange={handleChange}>
                            <option value="image">Image</option>
                            <option value="video">Video</option>
                        </select>
                    </div>
                    <div className="admin-input-group">
                        <label className="admin-form-label">Location</label>
                        <select name="location" className="admin-input" value={form.location} onChange={handleChange}>
                            <option value="rural">Rural</option>
                            <option value="urban">Urban</option>
                        </select>
                    </div>
                 </div>

                 <div className="admin-input-group">
                    <label className="admin-form-label">Media URL</label>
                    <input name="mediaUrl" className="admin-input" value={form.mediaUrl} onChange={handleChange} placeholder="Link to image/video" />
                 </div>

                 <div className="admin-grid-half">
                    <div className="admin-input-group">
                        <label className="admin-form-label">Button Text (Optional)</label>
                        <input name="buttonText" className="admin-input" value={form.buttonText} onChange={handleChange} placeholder="e.g. Watch Video" />
                    </div>
                    <div className="admin-input-group">
                        <label className="admin-form-label">External Link (Optional)</label>
                        <input name="link" className="admin-input" value={form.link} onChange={handleChange} placeholder="https://youtube.com..." />
                    </div>
                 </div>

                <div className="admin-form-actions">
                    <button onClick={handleSubmit} className="admin-btn admin-btn-primary" disabled={loading}>
                        {loading ? "Saving..." : (editingId ? "Update Story" : "Save Story")}
                    </button>
                    {editingId && (
                        <button onClick={() => { setEditingId(null); setForm({ title: "", quote: "", mediaUrl: "", type: "image", location: "rural", buttonText: "", link: "" }); }} className="admin-btn">
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            {/* LIST */}
            <h3 className="admin-section-title">Published Stories</h3>
            <div className="admin-grid">
                {stories.length === 0 ? (
                    <p className="admin-text-muted">No stories found.</p>
                ) : (
                    stories.map((s) => (
                        <div key={s._id} className="admin-card admin-story-card">
                            <div className="admin-story-img-wrapper">
                                {s.mediaUrl && <img src={s.mediaUrl} alt="" className="admin-thumb-img" />}
                                <div className="admin-story-type-badge">
                                    {s.type.toUpperCase()}
                                </div>
                            </div>
                            <div className="admin-story-content">
                                <div className="admin-story-header">
                                    <h4 className="admin-story-title">{s.title || "Story"}</h4>
                                    <span className={`admin-story-location location-${s.location}`}>
                                        {s.location.toUpperCase()}
                                    </span>
                                </div>
                                <p className="admin-story-quote">
                                    {s.quote}
                                </p>
                                <div className="admin-flex-row">
                                    <button onClick={() => handleEdit(s)} className="admin-btn admin-btn-outline admin-btn-sm-flex">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(s._id)} className="admin-btn admin-btn-danger admin-btn-sm-flex">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default StoryCMS;
