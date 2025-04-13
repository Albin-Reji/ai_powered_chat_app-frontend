import React from "react";
import "./Success.css";
import { useLocation } from "react-router-dom";

const Success = () => {

    const location=useLocation();
    const message=location.state?.message || "Something went Wrong";
    return (
        <div className="login-success-container">
            <div className="login-card">
                <h1>Welcome Back!</h1>
                <p>{message} 🎉</p>
                <button onClick={() => window.location.href = "/login"}>
                    Go to Login
                </button>
            </div>
        </div>
    );
};

export default Success;
