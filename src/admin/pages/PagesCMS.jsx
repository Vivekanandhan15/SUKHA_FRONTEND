// admin/pages/PagesCMS.jsx — Static page content management
import { useEffect, useState } from "react";
import API from "../../services/api";

const PagesCMS = () => {
    const [pages, setPages] = useState([]);
    const [selectedSlug, setSelectedSlug] = useState("home");
    const [content, setContent] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadPages = async () => {
        try {
            const res = await API.get("/pages");
            setPages(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    const loadPageContent = async (slug) => {
        setLoading(true);
        setError("");
        try {
            const res = await API.get(`/pages/${slug}`);
            setContent(res.data.content);
        } catch (err) {
            console.error("Content fetch error:", err);
            // If 404, start with defaults based on slug
            if (slug === "home") {
                setContent({
                    hero: {
                        title: "Sukha Education Foundation",
                        subtitle: "Transforming lives through quality education.",
                        primaryBtnText: "Explore Courses",
                        secondaryBtnText: "Our Story",
                        mediaUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
                        videoText: "Watch Our Mission",
                        stats: [
                            { value: "10K+", label: "Students" },
                            { value: "500+", label: "Schools" }
                        ]
                    }
                });
            } else {
                setContent({});
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPages();
        loadPageContent(selectedSlug);
    }, [selectedSlug]);

    const handleSave = async () => {
        setLoading(true);
        try {
            await API.put(`/pages/${selectedSlug}`, { content });
            alert(`Page '${selectedSlug}' updated successfully!`);
            loadPages();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update page");
        } finally {
            setLoading(false);
        }
    };

    // Helper to update nested fields efficiently
    const updateField = (path, value) => {
        const newContent = { ...content };
        const keys = path.split('.');
        let current = newContent;
        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) current[keys[i]] = {};
            current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = value;
        setContent(newContent);
    };

    if (loading && pages.length === 0) return <div className="admin-shell">Loading...</div>;

    return (
        <div className="admin-view">
            <h2 className="admin-page-title">Page Content Management</h2>
            <p className="admin-page-subtitle">Edit text and media content for non-CMS pages like Home and About.</p>

            <div style={{ display: "flex", gap: "24px", marginBottom: "40px" }}>
                {["home", "about", "teachers-faq"].map(slug => (
                    <button 
                        key={slug} 
                        onClick={() => setSelectedSlug(slug)}
                        className={`admin-btn ${selectedSlug === slug ? 'admin-btn-primary' : ''}`}
                        style={{ padding: "12px 24px", minWidth: "150px" }}
                    >
                        {slug.toUpperCase()}
                    </button>
                ))}
            </div>

            <div className="admin-card">
                <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "24px" }}>
                    Editing: <span style={{ color: "var(--color-primary)" }}>{selectedSlug.toUpperCase()}</span>
                </h3>

                {error && <p style={{ color: "var(--color-accent)", marginBottom: "16px" }}>{error}</p>}

                {selectedSlug === "home" && content.hero && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <div className="admin-input-group">
                            <label>Hero Title</label>
                            <input 
                                className="admin-input" 
                                value={content.hero.title || ""} 
                                onChange={(e) => updateField('hero.title', e.target.value)} 
                            />
                        </div>
                        <div className="admin-input-group">
                            <label>Hero Subtitle</label>
                            <textarea 
                                className="admin-input" 
                                value={content.hero.subtitle || ""} 
                                onChange={(e) => updateField('hero.subtitle', e.target.value)}
                                style={{ minHeight: "80px" }}
                            />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div className="admin-input-group">
                                <label>Primary Button Text</label>
                                <input 
                                    className="admin-input" 
                                    value={content.hero.primaryBtnText || ""} 
                                    onChange={(e) => updateField('hero.primaryBtnText', e.target.value)} 
                                />
                            </div>
                            <div className="admin-input-group">
                                <label>Secondary Button Text</label>
                                <input 
                                    className="admin-input" 
                                    value={content.hero.secondaryBtnText || ""} 
                                    onChange={(e) => updateField('hero.secondaryBtnText', e.target.value)} 
                                />
                            </div>
                        </div>
                        <div className="admin-input-group">
                            <label>Hero Media URL (Image/Video)</label>
                            <input 
                                className="admin-input" 
                                value={content.hero.mediaUrl || ""} 
                                onChange={(e) => updateField('hero.mediaUrl', e.target.value)} 
                            />
                        </div>
                        <div className="admin-input-group">
                            <label>Video Trigger Text</label>
                            <input 
                                className="admin-input" 
                                value={content.hero.videoText || ""} 
                                onChange={(e) => updateField('hero.videoText', e.target.value)} 
                            />
                        </div>

                        <h4 style={{ fontSize: "16px", fontWeight: "700", marginTop: "12px", borderTop: "1px solid var(--glass-border)", paddingTop: "20px" }}>Statistics</h4>
                        {content.hero.stats?.map((stat, idx) => (
                            <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "16px" }}>
                                <div className="admin-input-group">
                                    <label>Value ({idx + 1})</label>
                                    <input 
                                        className="admin-input" 
                                        value={stat.value} 
                                        onChange={(e) => {
                                            const newStats = [...content.hero.stats];
                                            newStats[idx].value = e.target.value;
                                            updateField('hero.stats', newStats);
                                        }} 
                                    />
                                </div>
                                <div className="admin-input-group">
                                    <label>Label ({idx + 1})</label>
                                    <input 
                                        className="admin-input" 
                                        value={stat.label} 
                                        onChange={(e) => {
                                            const newStats = [...content.hero.stats];
                                            newStats[idx].label = e.target.value;
                                            updateField('hero.stats', newStats);
                                        }} 
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {selectedSlug !== "home" && (
                    <div className="admin-input-group">
                        <label>Page JSON Content (Advanced Mode)</label>
                        <textarea 
                            className="admin-input" 
                            style={{ minHeight: "400px", fontFamily: "monospace", fontSize: "14px" }}
                            value={JSON.stringify(content, null, 2)}
                            onChange={(e) => {
                                try {
                                    const parsed = JSON.parse(e.target.value);
                                    setContent(parsed);
                                } catch {
                                    // Ignore invalid JSON while typing
                                }
                            }}
                        />
                        <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "8px" }}>
                            Paste valid JSON here to update this page's content structure.
                        </p>
                    </div>
                )}

                <button 
                    onClick={handleSave} 
                    className="admin-btn admin-btn-primary" 
                    style={{ marginTop: "32px", width: "200px" }}
                    disabled={loading}
                >
                    {loading ? "Publishing..." : "Publish Changes"}
                </button>
            </div>
        </div>
    );
};

export default PagesCMS;
