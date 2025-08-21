import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./WatchVideo.css";

function WatchVideo() {
  const { subjectId } = useParams(); // ✅ Get from URL
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    if (subjectId) {
      axios
        .get(`https://learning-management-system-backend-348o.onrender.com/api/watchVideo/${subjectId}`)
        .then((res) => {
          setChapters(res.data);
        })
        .catch((err) => {
          console.error("Error fetching chapters:", err);
        });
    }
  }, [subjectId]);

  const handleFullscreen = (videoRef) => {
    if (videoRef.requestFullscreen) {
      videoRef.requestFullscreen();
    } else if (videoRef.webkitRequestFullscreen) {
      videoRef.webkitRequestFullscreen();
    } else if (videoRef.msRequestFullscreen) {
      videoRef.msRequestFullscreen();
    }
  };

  return (
    <div className="grid-container">
      {chapters.map((chapter) => (
        <div className="video-card" key={chapter._id}>
          <h3>{chapter.ChapterName}</h3>
          <p>{chapter.ChapterDescription}</p>
          <video
            className="video-player"
            src={`https://learning-management-system-backend-348o.onrender.com/chapters/videos/${chapter.ChapterVideo}`}
            poster={`https://learning-management-system-backend-348o.onrender.com/chapters/thumbnails/${chapter.ChapterThumbnail}`}
            muted
            preload="none"
            onMouseOver={(e) => e.target.play()}
            onMouseOut={(e) => {
              e.target.pause();
              e.target.currentTime = 0;
            }}
            onClick={(e) => handleFullscreen(e.target)}
          />
        </div>
      ))}
    </div>
  );
}

export default WatchVideo;
