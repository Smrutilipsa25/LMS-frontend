import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './PurchasedVideos.css';

function PurchasedVideos() {
    const [purchasedVideos, setPurchasedVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const userId = localStorage.getItem('id');

    useEffect(() => {
        const fetchPurchasedVideos = async () => {
            try {
                const res = await axios.get(`https://learning-management-system-backend-348o.onrender.com/api/purchasedVideos/${userId}`);
                console.log("API Response:", res.data);

                if (Array.isArray(res.data)) {
                    setPurchasedVideos(res.data);
                } else if (Array.isArray(res.data.purchasedVideos)) {
                    setPurchasedVideos(res.data.purchasedVideos);
                } else {
                    setPurchasedVideos([]);
                }
            } catch (err) {
                console.error('Error fetching purchased videos', err);
                setError("Failed to fetch purchased videos.");
            } finally {
                setLoading(false);
            }
        };
        if (userId) {
            fetchPurchasedVideos();
        } else {
            setLoading(false);
            setError("No user logged in.");
        }
    }, [userId]);

    if (loading) return <div className="loader">⏳ Loading your purchased videos...</div>;
    if (error) return <p className="error">{error}</p>;
    if (!purchasedVideos.length) {
        return (
            <div className="empty-state">
                <img src="https://cdn-icons-png.flaticon.com/512/4076/4076505.png" alt="No videos" />
                <h2>No Purchased Videos Yet</h2>
                <p>🎬 You haven’t purchased any videos. Explore subjects and start learning!</p>
            </div>
        );
    }

    return (
        <div className="videos-container">
            {purchasedVideos.map((video) => (
                <div key={video._id} className="video-card">
                    <h3>{video.subjectId?.subjectName || "N/A"}</h3>
                    <p><strong>Price:</strong> ₹{video.price}</p>
                    <p><strong>UTR Number:</strong> {video.utrNumber}</p>
                    <p className={`status ${video.status.toLowerCase()}`}>
                        <strong>Status:</strong> {video.status}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default PurchasedVideos;
