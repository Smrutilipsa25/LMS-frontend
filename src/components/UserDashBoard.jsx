import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UserDashBoard.css';

function UserDashBoard() {
    const navigate = useNavigate();
    const hasRedirected = useRef(false);
    const [subjects, setSubjects] = useState([]);
    const [searchTerm, setSearchTerm] = useState(""); // ✅ search state

    useEffect(() => {
        const role = localStorage.getItem('role');
        if ((!role || role !== 'user') && !hasRedirected.current) {
            hasRedirected.current = true;
            alert('You do not have permission to access this page');
            navigate('/');
        } else {
            fetchSubjects();
        }
    }, [navigate]);

    const fetchSubjects = async () => {
        try {
            const res = await axios.get('https://learning-management-system-backend-348o.onrender.com/api/fetchSubjects');
            setSubjects(res.data);
        } catch (err) {
            console.error('Failed to load subjects', err);
        }
    };

    const handleShowVideo = async (subjectId) => {
        const userId = localStorage.getItem('id');
        const res = await axios.get(`https://learning-management-system-backend-348o.onrender.com/api/showVideos/${subjectId}/${userId}`);

        if (res.data.message === 'verified') {
            navigate(`/watchVideo/${subjectId}`);
        } else {
            alert(res.data.message);
        }
    };

    const handlePurchase = async (subjectId) => {
        const userId = localStorage.getItem('id');
        const res = await axios.get(`https://learning-management-system-backend-348o.onrender.com/api/fetchPurchaseVideo/${subjectId}/${userId}`);

        if (res.data.message === 'pending') {
            alert('Payment is pending approval. Please wait.');
        }
        else if (res.data.message === 'verified') {
            alert('You have already purchased this video.');
            navigate(`/watchVideo/${subjectId}`);
        }
        else if (res.data.message === 'notpurchased') {
            navigate(`/purchase/${subjectId}`);
        }
    };

    // ✅ Filter subjects by search
    const filteredSubjects = subjects.filter((subj) =>
        subj.subjectName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="user-dashboard">
            <h2>Available Tutorials</h2>

            {/* ✅ Search Bar */}
            <input
                type="text"
                placeholder="Search subjects..."
                className="search-bar"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="subject-grid">
                {filteredSubjects.map((subj) => (
                    <div key={subj._id} className="subject-card">
                        <img src={`https://learning-management-system-backend-348o.onrender.com/subjects/${subj.thumbnail}`} alt={subj.subjectName} />
                        <h3>{subj.subjectName}</h3>
                        <p>{subj.description}</p>
                        <p>₹ {subj.price}</p>
                        <div className="subject-actions">
                            <button onClick={() => handleShowVideo(subj._id)}>Show Video</button>
                            <button onClick={() => handlePurchase(subj._id)}>Purchase</button>
                        </div>
                    </div>
                ))}

                {filteredSubjects.length === 0 && <p className="no-result">No subjects found.</p>}
            </div>
        </div>
    );
}

export default UserDashBoard;
