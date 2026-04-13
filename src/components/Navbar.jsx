import { Link } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-content container">
                <div className="brand">
                    <Link className="logo-text" to="/">SUKHS EDUCATION FOUNDATION</Link>
                </div>
                <div className="nav-menu">
                    <Link className="nav-link" to="/">Home</Link>
                    <Link className="nav-link" to="/about">About</Link>
                    <Link className="nav-link" to="/courses">Courses</Link>
                    <Link className="nav-link" to="/blog">Blog</Link>
                    <Link className="nav-link" to="/teachers">Teachers</Link>
                    <Link className="nav-link" to="/gallery">Gallery</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;