import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ setRole }) {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    // Check session on component mount
    useEffect(() => {
        const storedRole = localStorage.getItem('role');
        if (storedRole === 'admin') {
            navigate('/admin');
        } else if (storedRole === 'user') {
            navigate('/user');
        }
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("https://learning-management-system-backend-348o.onrender.com/api/login", formData)
            .then(res => {
                localStorage.setItem('id', res.data.id);
                localStorage.setItem('name', res.data.name);
                localStorage.setItem('role', res.data.role);
                localStorage.setItem("profilePic", res.data.profilePic);
                setRole(res.data.role);
                alert(res.data.message);
                switch (res.data.role) {
                    case 'user':
                        navigate('/user');
                        break;
                    case 'admin':
                        navigate('/admin');
                        break;
                    default:
                        alert("Unknown role");
                        break;
                }
            }).catch(err => {
                console.log(err);
                alert("Login failed");
            });
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <form className="login-form" onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    <input
                        type="text"
                        name="email"
                        placeholder="Enter Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Your Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <input type="submit" value="Login" />
                </form>
            </div>
        </div>
    );
}

export default Login;
