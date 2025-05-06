// UserDetails.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./UserDetails.css";

function UserDetails() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state?.user;

    if (!user) {
        return (
            <div className="user-details-container">
                <p>No user data available.</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        );
    }

    return (
        <div className="user-details-container">
            <div className="user-card">
                <h2>User Details</h2>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <button onClick={() => navigate(-1)}>Back to Chat</button>
            </div>
        </div>
    );
}

export default UserDetails;
