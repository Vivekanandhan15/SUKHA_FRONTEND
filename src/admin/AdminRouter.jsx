// admin/AdminRouter.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./AdminLayout";

import Dashboard from "./pages/Dashboard";
import BlogCMS from "./pages/BlogCMS";
import GalleryCMS from "./pages/GalleryCMS";
import CoursesCMS from "./pages/CoursesCMS";
import StoryCMS from "./pages/StoryCMS";
import PagesCMS from "./pages/PagesCMS";

const AdminRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<Dashboard />} />
                    <Route path="/admin/blogs" element={<BlogCMS />} />
                    <Route path="/admin/gallery" element={<GalleryCMS />} />
                    <Route path="/admin/courses" element={<CoursesCMS />} />
                    <Route path="/admin/stories" element={<StoryCMS />} />
                    <Route path="/admin/pages" element={<PagesCMS />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default AdminRouter;