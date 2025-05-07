import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./UserDetails.css";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

function UserDetails() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state?.user;
    const MySwal = withReactContent(Swal);

    const handleLogout = async () => {
        const result = await MySwal.fire({
            title: 'Are you sure?',
            text: "You will be logged out of your session.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, logout!',
        });

        if (!result.isConfirmed) return;

        try {
            await fetch("http://localhost:8081/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });
            localStorage.removeItem("token");
            navigate("/");
        } catch (error) {
            console.error("Logout failed", error);
            MySwal.fire("Error", "Logout failed. Please try again.", "error");
        }
    };


    if (!user) {
        return (
            <div className="user-details-container black-white">
                <div className="user-card">
                    <p>No user data available.</p>
                    <div className="button-group">
                        <button onClick={() => navigate(-1)}>Go Back</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="user-details-container black-white">
            <div className="user-card">
                <h2> User Details</h2>
                <div className="user-info">
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                    <p><strong>Auth Type:</strong> {user.authType}</p>
                    <p><strong>Created At:</strong> {new Date(user.createdAt).toLocaleString()}</p>
                </div>
                <div className="button-group">
                    <button onClick={() => navigate(-1)}>Back to Chat</button>
                    <button className="logout" onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </div>
    );
}

export default UserDetails;
