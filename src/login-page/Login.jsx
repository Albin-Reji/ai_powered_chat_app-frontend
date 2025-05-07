import React, { useState } from "react";
import "../register-page/Register.css"; // Reusing the same CSS for consistency
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:8081/api/auth/login", formData, {
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
            });
            const token = response.data.token;
            console.log("id ---------->" + response.data.id);
            console.log("Username ---------->" + response.data.username);
            localStorage.setItem("username", response.data.username)
            console.log("Token id ---------->" + token);

            localStorage.setItem("authToken", token);
            navigate("/c/" + response.data.id + "/chat/" + response.data.sessionId);

        } catch (error) {
            console.error("Error during login:", error);
            if (error.response && error.response.data) {
                alert("Login failed: " + error.response.data);
            } else {
                navigate("/error", { state: { errorMessage: "Login failed !!!!" } })
            }
        }
    };

    return (
        <div className="container">
            <div className="form-box">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h2>Welcome Back</h2>
                <p className="subtext">Login to your account and continue your journey.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <div className="checkbox-row">
                        <input type="checkbox" id="remember" />
                        <label htmlFor="remember">Remember me</label>
                    </div>
                    <button type="submit" className="primary-btn">Login now</button>
                </form>
                <div className="divider">
                    <hr />
                    <span>or</span>
                    <hr />
                </div>
                <button className="outline-btn"
                    onClick={() => window.location.href = '/register'}>Register now</button>
                <button
                    className="google-btn"
                    onClick={() => window.location.href = 'http://localhost:8081/oauth2/authorization/google'}
                >
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" />
                    Login with Google
                </button>

            </div>
        </div>
    );
};

export default Login;
