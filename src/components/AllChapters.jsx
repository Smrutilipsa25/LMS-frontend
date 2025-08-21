import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./AllChapters.css";

function AllChapters() {
    const { id } = useParams();
    const [chapters, setChapters] = useState([]);

    useEffect(() => {
        axios.get(`https://learning-management-system-backend-348o.onrender.com/api/fetchChapter/${id}`)
            .then(res => setChapters(res.data))
            .catch(err => console.error("Error fetching chapters", err));
    }, [id]);

    // ✅ Delete Chapter
    const handleDelete = async (chapterId) => {
        if (window.confirm("Are you sure you want to delete this chapter?")) {
            try {
                await axios.delete(`https://learning-management-system-backend-348o.onrender.com/api/deleteChapter/${chapterId}`);
                setChapters(chapters.filter(chapter => chapter._id !== chapterId));
            } catch (err) {
                console.error("Error deleting chapter", err);
            }
        }
    };

    return (
        <div className="chapter-grid-container">
            <h1>Chapters</h1>
            <div className="chapter-grid">
                {chapters.map(chapter => (
                    <div className="chapter-card" key={chapter._id}>
                        <video
                            className="chapter-video"
                            poster={`https://learning-management-system-backend-348o.onrender.com/chapters/thumbnails/${chapter.ChapterThumbnail}`}
                            src={`https://learning-management-system-backend-348o.onrender.com/chapters/videos/${chapter.ChapterVideo}`}
                            muted
                            onMouseOver={e => e.target.play()}
                            onMouseOut={e => e.target.pause()}
                            onClick={e => e.target.paused ? e.target.play() : e.target.pause()}
                        />
                        <h2>{chapter.ChapterName}</h2>
                        <p>{chapter.ChapterDescription}</p>

                        {/* ✅ Delete Button */}
                        <button 
                            className="delete-btn"
                            onClick={() => handleDelete(chapter._id)}
                        >
                            🗑 Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AllChapters;
