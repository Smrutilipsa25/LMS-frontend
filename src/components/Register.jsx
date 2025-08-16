import { useState } from "react";
import axios from 'axios';
import "./Register.css"; // Add this line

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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((formData) => ({
            ...formData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData)
        axios.post('http://localhost:8000/api/register', formData)
            .then(res => {
                alert(res.data.message)
            }).catch(err => {
                console.log(err)
            });
        setFormData({
            name: "",
            email: "",
            password: "",
            dob: "",
            phone: "",
            address: "",
            gender: ""
        });
    };

    return (
        <div className="register-page">
            <form className="register-form" onSubmit={handleSubmit}>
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

                <input type="submit" value="Register" />
            </form>
        </div>
    );
}

export default Register;
