import { useEffect, useState } from "react";
import axios from "axios";
import "./AddCategory.css";

function AddCategory() {
    const [category, setCategory] = useState("");
    const [categories, setCategories] = useState([]);
    const [message, setMessage] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Fetch all categories
    const fetchCategories = () => {
        axios.get("https://learning-management-system-backend-348o.onrender.com/api/fetchCategory")
            .then(res => {
                setCategories(res.data || []);
            })
            .catch(err => {
                console.error(err);
                setMessage("Failed to fetch categories.");
            });
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Add or update category
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!category.trim()) {
            setMessage("Category name cannot be empty.");
            return;
        }

        if (isEditing) {
            axios.put(`https://learning-management-system-backend-348o.onrender.com/api/updateCategory/${editId}`, { categoryName: category })
                .then(res => {
                    setMessage(res.data.message || "Category updated successfully!");
                    setCategory("");
                    setIsEditing(false);
                    setEditId(null);
                    fetchCategories();
                })
                .catch(err => {
                    console.error(err);
                    setMessage("Failed to update category.");
                });
        } else {
            axios.post("https://learning-management-system-backend-348o.onrender.com/api/addCategory", { categoryName: category })
                .then(res => {
                    setMessage(res.data.message || "Category added successfully!");
                    setCategory("");
                    fetchCategories();
                })
                .catch(err => {
                    console.error(err);
                    setMessage("Something went wrong. Please try again.");
                });
        }
    };

    // Load a single category for editing
    const handleEdit = (id) => {
        axios.get(`https://learning-management-system-backend-348o.onrender.com/api/singleCategory/${id}`)
            .then(res => {
                const data = res.data;
                setCategory(data.categoryName);
                setEditId(id);
                setIsEditing(true);
            })
            .catch(err => {
                console.error(err);
                setMessage("Failed to fetch category.");
            });
    };

    // Delete a category
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            axios.delete(`https://learning-management-system-backend-348o.onrender.com/api/deleteCategory/${id}`)
                .then(res => {
                    setMessage(res.data.message || "Category deleted successfully.");
                    fetchCategories();
                })
                .catch(err => {
                    console.error(err);
                    setMessage("Failed to delete category.");
                });
        }
    };

    return (
        <div className="add-category-page">
            <form className="add-category-form" onSubmit={handleSubmit}>
                <h2>{isEditing ? "Update Category" : "Add New Category"}</h2>
                <input
                    type="text"
                    placeholder="Enter Category Name"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
                <input type="submit" value={isEditing ? "Update" : "Add Category"} />
                {message && <p className="message">{message}</p>}
            </form>

            <div className="category-list">
                <h3>Category List</h3>
                <ul>
                    {categories.length === 0 && <p>No categories found.</p>}
                    {categories.map((cat) => (
                        <li key={cat._id}>
                            <span>{cat.categoryName}</span>
                            <div className="action-buttons">
                                <button onClick={() => handleEdit(cat._id)}>Edit</button>
                                <button onClick={() => handleDelete(cat._id)}>Delete</button>
                            </div>
                        </li>
                    ))}

                </ul>
            </div>
        </div>
    );
}

export default AddCategory;
