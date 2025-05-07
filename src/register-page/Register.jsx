import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import ErrorPage from "../error-page/ErrorPage";

const Register = () => {
    const [formData, setFormData] = useState({
        username: "",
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
            const response = await fetch("http://localhost:8081/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"

                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(errorMessage);
            }
            const result = await response.json();

            //auth token generated when registration is completed
            localStorage.setItem("authToken", result.token);

            navigate("/success", { state: { message: "Registration Successfull..... " } });
            await new Promise(resolve => setTimeout(resolve, 5000));
            navigate("/login");

        } catch (error) {
            console.error("Error during registration:", error);

        }
    };


    return (
        <div className="container">
            <div className="form-box">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h2>Get Started!</h2>
                <p className="subtext">
                    Cost-effective, process driven web and mobile development for you and your clients.
                </p>
                <form onSubmit={handleSubmit} method="post" >
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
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
                    <button type="submit" className="primary-btn">Register now</button>
                </form>
                <div className="divider">
                    <hr />
                    <span>or</span>
                    <hr />
                </div>
                <button className="outline-btn"
                    onClick={() => window.location.href = '/login'}>Login now</button>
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

export default Register;
