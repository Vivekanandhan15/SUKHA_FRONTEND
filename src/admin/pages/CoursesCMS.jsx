// admin/pages/CoursesCMS.jsx — Course management
import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminPages.css";

const CoursesCMS = () => {
    const [courses, setCourses] = useState([]);
    const [form, setForm] = useState({ title: "", summary: "", details: "", imageUrl: "" });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    const getCourses = async () => {
        try {
            const res = await API.get("/courses");
            setCourses(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => { getCourses(); }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            if (editingId) {
                await API.put(`/courses/${editingId}`, form);
            } else {
                await API.post("/courses", form);
            }
            setForm({ title: "", summary: "", details: "", imageUrl: "" });
            setEditingId(null);
            getCourses();
        } catch (err) {
            console.error("Submit error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (course) => {
        setForm(course);
        setEditingId(course._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this course?")) return;
        try {
            await API.delete(`/courses/${id}`);
            getCourses();
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <div className="admin-view">
            <h2 className="admin-page-title">Course Management</h2>
            <p className="admin-page-subtitle">Manage your educational programs and curriculum.</p>

            {/* FORM */}
            <div className="admin-card admin-card-header">
                 <h3 className="admin-section-title">
                    {editingId ? "📝 Edit Course" : "➕ Add New Course"}
                 </h3>
                 
                 <div className="admin-input-group">
                    <input
                        name="title"
                        className="admin-input"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Course Title"
                    />
                 </div>

                 <div className="admin-input-group">
                    <input
                        name="summary"
                        className="admin-input"
                        value={form.summary}
                        onChange={handleChange}
                        placeholder="Short Summary"
                    />
                 </div>

                 <div className="admin-input-group">
                    <textarea
                        name="details"
                        className="admin-input admin-textarea-medium"
                        value={form.details}
                        onChange={handleChange}
                        placeholder="Detailed Description"
                    />
                 </div>

                 <div className="admin-input-group">
                    <input
                        name="imageUrl"
                        className="admin-input"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="Cover Image URL"
                    />
                 </div>

                <div className="admin-form-actions">
                    <button 
                        onClick={handleSubmit} 
                        className="admin-btn admin-btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : (editingId ? "Update Course" : "Add Course")}
                    </button>
                    {editingId && (
                        <button onClick={() => { setEditingId(null); setForm({ title: "", summary: "", details: "", imageUrl: "" }); }} className="admin-btn">
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            {/* LIST */}
            <h3 className="admin-section-title">Academic Catalog</h3>
            <div className="admin-list-container">
                {courses.length === 0 ? (
                    <p className="admin-text-muted">No courses listed.</p>
                ) : (
                    courses.map((course) => (
                        <div key={course._id} className="admin-card admin-list-item">
                            <div className="admin-list-item-content">
                                <div className="admin-thumb-wrapper-wide">
                                    {course.imageUrl && <img src={course.imageUrl} alt="" className="admin-thumb-img" />}
                                </div>
                                <div>
                                    <h4 className="admin-item-title">{course.title}</h4>
                                    <p className="admin-item-summary">{course.summary}</p>
                                </div>
                            </div>

                            <div className="admin-flex-row">
                                <button onClick={() => handleEdit(course)} className="admin-btn admin-btn-outline">
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(course._id)} className="admin-btn admin-btn-danger">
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

export default CoursesCMS;