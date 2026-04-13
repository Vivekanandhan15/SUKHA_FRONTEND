// admin/pages/BlogCMS.jsx — Blog post management
import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminPages.css";

const BlogCMS = () => {
    const [blogs, setBlogs] = useState([]);
    const [form, setForm] = useState({ title: "", summary: "", content: "", imageUrl: "" });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    const getBlogs = async () => {
        try {
            const res = await API.get("/blogs");
            setBlogs(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => { getBlogs(); }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            if (editingId) {
                await API.put(`/blogs/${editingId}`, form);
            } else {
                await API.post("/blogs", form);
            }
            setForm({ title: "", summary: "", content: "", imageUrl: "" });
            setEditingId(null);
            getBlogs();
        } catch (err) {
            console.error("Submit error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (blog) => {
        setForm(blog);
        setEditingId(blog._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this blog post?")) return;
        try {
            await API.delete(`/blogs/${id}`);
            getBlogs();
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <div className="admin-view">
            <h2 className="admin-page-title">Blog Management</h2>
            <p className="admin-page-subtitle">Create, edit, and maintain your platform articles.</p>

            {/* FORM */}
            <div className="admin-card admin-card-header">
                <h3 className="admin-section-title">
                    {editingId ? "📝 Edit Post" : "➕ Create New Post"}
                </h3>
                
                <div className="admin-input-group">
                    <input
                        name="title"
                        className="admin-input"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Article Title"
                    />
                </div>

                <div className="admin-input-group">
                    <input
                        name="summary"
                        className="admin-input"
                        value={form.summary}
                        onChange={handleChange}
                        placeholder="Brief Summary (Max 150 chars)"
                    />
                </div>

                <div className="admin-input-group">
                    <textarea
                        name="content"
                        className="admin-input admin-textarea-large"
                        value={form.content}
                        onChange={handleChange}
                        placeholder="Detailed Content (Markdown support coming soon)"
                    />
                </div>

                <div className="admin-input-group">
                    <input
                        name="imageUrl"
                        className="admin-input"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="Featured Image URL"
                    />
                </div>

                <div className="admin-form-actions">
                    <button 
                        onClick={handleSubmit} 
                        className="admin-btn admin-btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : (editingId ? "Update Article" : "Publish Article")}
                    </button>
                    {editingId && (
                        <button 
                            onClick={() => { setEditingId(null); setForm({ title: "", summary: "", content: "", imageUrl: "" }); }} 
                            className="admin-btn admin-btn-disabled"
                        >
                            Cancel Edit
                        </button>
                    )}
                </div>
            </div>

            {/* LIST */}
            <h3 className="admin-section-title">Recent Articles</h3>
            <div className="admin-list-container">
                {blogs.length === 0 ? (
                    <p className="admin-text-muted">No articles found. Start by creating one!</p>
                ) : (
                    blogs.map((blog) => (
                        <div key={blog._id} className="admin-card admin-list-item">
                            <div className="admin-list-item-content">
                                <div className="admin-thumb-wrapper">
                                    {blog.imageUrl && <img src={blog.imageUrl} alt="" className="admin-thumb-img" />}
                                </div>
                                <div>
                                    <h4 className="admin-item-title">{blog.title}</h4>
                                    <p className="admin-item-summary">{blog.summary}</p>
                                </div>
                            </div>

                            <div className="admin-flex-row">
                                <button onClick={() => handleEdit(blog)} className="admin-btn admin-btn-outline">
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(blog._id)} className="admin-btn admin-btn-danger">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default BlogCMS;