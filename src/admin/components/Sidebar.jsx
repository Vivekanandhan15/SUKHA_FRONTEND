// admin/components/Sidebar.jsx
import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <div className="w-64 h-screen bg-gray-900 text-white p-4">
            <h2 className="text-xl font-bold mb-6">Admin</h2>

            <ul className="space-y-4">
                <li><Link to="/admin">Dashboard</Link></li>
                <li><Link to="/admin/blogs">Blogs</Link></li>
                <li><Link to="/admin/gallery">Gallery</Link></li>
                <li><Link to="/admin/courses">Courses</Link></li>
            </ul>
        </div>
    );
};

export default Sidebar;