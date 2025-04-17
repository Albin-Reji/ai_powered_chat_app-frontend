// Example: Logout.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
    const navigate = useNavigate();

    useEffect(() => {
        // Clear local/session storage
        localStorage.removeItem("authToken");

        // Call backend logout endpoint
        fetch("http://localhost:8081/api/auth/logout", {
            method: "POST",
            credentials: "include", // important to send cookies
        }).then(() => {
            navigate("/register"); // redirect to login
        });
    }, []);

    return <p>Logging out...</p>;
}

export default Logout;
