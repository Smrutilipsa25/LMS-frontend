import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Header.css";

function Header({ role, setRole }) {
    const navigate = useNavigate();
    const [pendingCount, setPendingCount] = useState(0);
    const [profilePic, setProfilePic] = useState(null);

    const handleLogout = () => {
        localStorage.clear();
        setRole('');
        navigate('/');
    };
    useEffect(() => {
        const storedPic = localStorage.getItem("profilePic");
        if (storedPic) {
            setProfilePic(storedPic);
        }
    }, [role]);

    useEffect(() => {
        if (role === "admin") {
            axios.get("https://learning-management-system-backend-348o.onrender.com/api/approvePayment")
                .then((res) => {
                    setPendingCount(res.data.length || 0);
                })
                .catch((err) => {
                    console.error("Error fetching payment approvals:", err);
                    setPendingCount(0);
                });
        }
    }, [role]);

    return (
        <header className="header">
            <h1 className="logo">📚 LearnMate LMS</h1>
            <nav className="nav-links">
                {!role && (
                    <>
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/register" className="nav-link">Register</Link>
                    </>
                )}
                {role === 'admin' && (
                    <>
                        {profilePic && (
                            <img
                                src={`https://learning-management-system-backend-348o.onrender.com/profiles/${profilePic}`}
                                alt="Profile"
                                className="profile-pic"
                            />
                        )}
                        <Link to="/admin" className="nav-link">Admin Home</Link>
                        <Link to="/addCategory" className="nav-link">Add Category</Link>
                        <Link to="/addSubject" className="nav-link">Add Subject</Link>
                        <Link to="/allSubjects" className="nav-link">All Subjects</Link>
                        <Link to="/addChapter" className="nav-link">Add Chapter</Link>

                        {/* ✅ Approve Payments with Badge */}
                        <Link to="/approvePayment" className="nav-link">
                            Approve Payments
                            <span className="badge">{pendingCount}</span>
                        </Link>

                        <button onClick={handleLogout} className="logout-btn">Logout</button>
                    </>
                )}
                {role === 'user' && (
                    <>
                        {profilePic && (
                            <img
                                src={`https://learning-management-system-backend-348o.onrender.com/profiles/${profilePic}`}
                                alt="Profile"
                                className="profile-pic"
                            />
                        )}
                        <Link to="/user" className="nav-link">User Home</Link>
                        <Link to="/purchasedVideos" className="nav-link">Purchased Videos</Link>
                        <button onClick={handleLogout} className="logout-btn">Logout</button>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;
