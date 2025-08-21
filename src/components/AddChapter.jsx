import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddChapter.css";

function AddChapter() {
    const [formData, setFormData] = useState({
        ChapterName: "",
        ChapterDescription: "",
        SubjectId: ""
    });

    const [thumbnail, setThumbnail] = useState(null);
    const [video, setVideo] = useState(null);
    const [subjects, setSubjects] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        axios.get("https://learning-management-system-backend-348o.onrender.com/api/fetchSubjects")
            .then((res) => {
                setSubjects(res.data);
            })
            .catch((err) => console.error("Error fetching categories:", err));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (name === "ChapterThumbnail") {
            setThumbnail(files[0]);
        } else if (name === "ChapterVideo") {
            setVideo(files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("ChapterName", formData.ChapterName);
        data.append("ChapterDescription", formData.ChapterDescription);
        data.append("SubjectId", formData.SubjectId);
        data.append("ChapterThumbnail", thumbnail);
        data.append("ChapterVideo", video);

        axios.post("https://learning-management-system-backend-348o.onrender.com/api/addChapter", data)
            .then((res) => {
                setMessage(res.data.message);
                setFormData({
                    ChapterName: "",
                    ChapterDescription: "",
                    SubjectId: ""
                });
                setThumbnail(null);
                setVideo(null);
            })
            .catch((err) => {
                console.error("Upload error:", err);
                setMessage("Failed to add chapter.");
            });
    };

    return (
        <div className="chapter-form-container">
            <h2>Add New Chapter</h2>
            {message && <p className="message">{message}</p>}
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <input
                    type="text"
                    name="ChapterName"
                    placeholder="Chapter Name"
                    value={formData.ChapterName}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="ChapterDescription"
                    placeholder="Chapter Description"
                    value={formData.ChapterDescription}
                    onChange={handleChange}
                    required
                ></textarea>

                <select
                    name="SubjectId"
                    value={formData.SubjectId}
                    onChange={handleChange}
                    required
                >
                    <option value="">-- Select Subject --</option>
                    {subjects.map(subject => (
                        <option key={subject._id} value={subject._id}>
                            {subject.subjectName}
                        </option>
                    ))}
                </select>

                <label>Chapter Thumbnail:</label>
                <input
                    type="file"
                    name="ChapterThumbnail"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                />

                <label>Chapter Video:</label>
                <input
                    type="file"
                    name="ChapterVideo"
                    accept="video/*"
                    onChange={handleFileChange}
                    required
                />

                <button type="submit">Add Chapter</button>
            </form>
        </div>
    );
}

export default AddChapter;
