import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AllSubjects.css";

function AllSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [editingSubject, setEditingSubject] = useState(null);
  const [formData, setFormData] = useState({
    subjectName: "",
    price: "",
    description: "",
    trainer: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = () => {
    axios
      .get("https://learning-management-system-backend-348o.onrender.com/api/fetchSubjects")
      .then((response) => setSubjects(response.data))
      .catch((error) => console.error("error fetching subjects:", error));
  };

  const handleEdit = (subject) => {
    axios
      .get(`https://learning-management-system-backend-348o.onrender.com/api/singleSubject/${subject._id}`)
      .then((response) => {
        const data = response.data;
        setEditingSubject(data._id);
        setFormData({
          subjectName: data.subjectName,
          price: data.price,
          description: data.description,
          trainer: data.trainer,
        });
      })
      .catch((error) => console.log("Error fetching single subject:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      axios
        .delete(`https://learning-management-system-backend-348o.onrender.com/api/deleteSubject/${id}`)
        .then(() => {
          alert("Subject deleted successfully");
          fetchSubjects();
        })
        .catch((error) => {
          console.error("Error deleting subject", error);
          alert("Failed to delete");
        });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleUpdate = () => {
    axios
      .put(`https://learning-management-system-backend-348o.onrender.com/api/updateSubject/${editingSubject}`, formData)
      .then(() => {
        alert("Subject updated successfully");
        setEditingSubject(null);
        fetchSubjects();
      })
      .catch((error) => {
        console.error("Error updating subject:", error);
        alert("Failed to update");
      });
  };

  return (
    <div className="subject-grid-container">
      <h1>Our Subjects</h1>

      {/* Popup Modal */}
      {editingSubject && (
        <div className="modal-overlay" onClick={() => setEditingSubject(null)}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="modal-title">✏️ Edit Subject</h2>

            <div className="modal-form">
              <label>
                Subject Name
                <input
                  type="text"
                  name="subjectName"
                  value={formData.subjectName}
                  onChange={handleChange}
                />
              </label>
              <label>
                Trainer
                <input
                  type="text"
                  name="trainer"
                  value={formData.trainer}
                  onChange={handleChange}
                />
              </label>
              <label>
                Description
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </label>
              <label>
                Price
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div className="modal-actions">
              <button className="btn update-btn" onClick={handleUpdate}>
                ✅ Update
              </button>
              <button
                className="btn cancel-btn"
                onClick={() => setEditingSubject(null)}
              >
                ❌ Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subjects List */}
      <div className="subject-grid">
        {subjects.map((subject) => (
          <div
            className="subject-card"
            key={subject._id}
            onClick={() => navigate(`/fetchChapter/${subject._id}`)}
          >
            <img
              src={`https://learning-management-system-backend-348o.onrender.com/subjects/${subject.thumbnail}`}
              alt={subject.subjectName}
              className="subject-thumbnail"
            />
            <h2>{subject.subjectName}</h2>
            <p className="subject-trainer">{subject.trainer}</p>
            <p className="subject-description">{subject.description}</p>
            <p className="subject-price">₹{subject.price}</p>
            <p className="subject-category">
              Category: {subject.category.categoryName}
            </p>

            <div className="subject-actions">
              <button
                className="edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(subject);
                }}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(subject._id);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllSubjects;
