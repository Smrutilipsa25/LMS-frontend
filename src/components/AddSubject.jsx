import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AddSubject.css';

function AddSubject() {
  const [formData, setFormData] = useState({
    subjectName: '',
    price: '',
    description: '',
    trainer: '',
    category: null, // Will hold selected category object
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState(null);

  // Fetch categories on component mount
  useEffect(() => {
    axios.get('https://learning-management-system-backend-348o.onrender.com/api/fetchCategory')
      .then(res => {
        setCategories(res.data);
      })
      .catch(err => {
        console.error('Error fetching categories:', err);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCategoryChange = async (e) => {
  const selectedId = e.target.value;

  if (!selectedId) {
    setFormData((prev) => ({ ...prev, category: null }));
    return;
  }

  try {
    const res = await axios.get(`https://learning-management-system-backend-348o.onrender.com/api/singleCategory/${selectedId}`);
    const categoryObject = res.data;

    setFormData((prev) => ({
      ...prev,
      category: categoryObject
    }));
  } catch (err) {
    console.error("Error fetching single category:", err);
  }
};


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setThumbnail(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!thumbnail || !formData.category) {
      setMessage("Please select an image and category.");
      return;
    }

    const data = new FormData();
    data.append('subjectName', formData.subjectName);
    data.append('price', formData.price);
    data.append('description', formData.description);
    data.append('trainer', formData.trainer);
    data.append('category', JSON.stringify(formData.category));
    data.append('thumbnail', thumbnail);

    try {
      const res = await axios.post('https://learning-management-system-backend-348o.onrender.com/api/addSubject', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage(res.data.message);
    } catch (error) {
      setMessage("Failed to add subject: " + error.message);
    }
  };

  return (
    <div className="add-subject-container">
      <h2>Add New Subject</h2>
      <form onSubmit={handleSubmit} className="subject-form" encType="multipart/form-data">
        <input type="text" name="subjectName" placeholder="Subject Name" value={formData.subjectName} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
        <input type="text" name="trainer" placeholder="Trainer Name" value={formData.trainer} onChange={handleChange} required />
        
        <select onChange={handleCategoryChange} required>
          <option value="">-- Select Category --</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>
              {cat.categoryName}
            </option>
          ))}
        </select>

        <input type="file" name="thumbnail" accept="image/*" onChange={handleFileChange} required />
        {preview && <img src={preview} alt="Preview" className="image-preview" />}

        <button type="submit">Add Subject</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default AddSubject;
