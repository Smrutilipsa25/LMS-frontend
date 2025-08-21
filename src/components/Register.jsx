import { useState } from "react";
import axios from 'axios';
import "./Register.css";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        dob: "",
        phone: "",
        address: "",
        gender: ""
    });
    const [profilePic, setProfilePic] = useState(null); // ✅ profile pic file
    const [preview, setPreview] = useState(null); // ✅ image preview

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((formData) => ({
            ...formData,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setProfilePic(file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            data.append(key, value);
        });
        if (profilePic) {
            data.append("profilePic", profilePic); // ✅ send file to backend
        }

        try {
            const res = await axios.post("https://learning-management-system-backend-348o.onrender.com/api/register", data, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            alert(res.data.message);

            // reset form
            setFormData({
                name: "",
                email: "",
                password: "",
                dob: "",
                phone: "",
                address: "",
                gender: ""
            });
            setProfilePic(null);
            setPreview(null);
        } catch (err) {
            console.error(err);
            alert("Registration failed");
        }
    };

    return (
        <div className="register-page">
            <form className="register-form" onSubmit={handleSubmit} encType="multipart/form-data">
                <h2>Register</h2>
                <input type="text" name="name" placeholder="Enter Your Name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Enter Your Email" value={formData.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Enter Your Password" value={formData.password} onChange={handleChange} required />
                
                <label>Date of Birth:</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />

                <input type="number" name="phone" placeholder="Enter Your Phone" value={formData.phone} onChange={handleChange} required />
                <input type="text" name="address" placeholder="Enter Your Address" value={formData.address} onChange={handleChange} required />

                <label>Gender:</label>
                <div className="gender-options">
                    <label><input type="radio" name="gender" value="male" checked={formData.gender === "male"} onChange={handleChange} /> Male</label>
                    <label><input type="radio" name="gender" value="female" checked={formData.gender === "female"} onChange={handleChange} /> Female</label>
                    <label><input type="radio" name="gender" value="others" checked={formData.gender === "others"} onChange={handleChange} /> Others</label>
                </div>

                {/* ✅ Profile Picture Upload */}
                <label>Profile Picture:</label>
                <input type="file" accept="image/*" name="profilePic" onChange={handleFileChange} />
                {preview && <img src={preview} alt="Profile Preview" className="profile-preview" />}

                <input type="submit" value="Register" />
            </form>
        </div>
    );
}

export default Register;
