// admin/components/Topbar.jsx
const Topbar = () => {
    return (
        <div className="bg-white shadow p-4 flex justify-between">
            <h1 className="font-semibold">CMS Panel</h1>
            <button className="text-red-500">Logout</button>
        </div>
    );
};

export default Topbar;